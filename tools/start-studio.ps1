$ErrorActionPreference = 'Stop'
$url = 'http://127.0.0.1:3001/'
$serviceDir = 'I:\AI\asmr_director\service'
$launcher = Join-Path $serviceDir '2026-10-16\start-production.ps1'

function Test-StudioReady {
    try {
        $page = Invoke-WebRequest -UseBasicParsing -Uri $url -TimeoutSec 2 -MaximumRedirection 0
        return $page.StatusCode -eq 200 -and $page.Content.Contains('<title>AI ASMR 导演台</title>')
    } catch {
        return $false
    }
}

# Serialize double-clicks so only one launcher can claim port 3001.
$lock = [Threading.Mutex]::new($false, 'Local\ASMRDirector-Start-3001')
$acquired = $false
try {
    try { $acquired = $lock.WaitOne(45000) }
    catch [Threading.AbandonedMutexException] { $acquired = $true }
    if (-not $acquired) { throw '另一个启动窗口还在等待服务，请稍后再试。' }

    if (Test-StudioReady) {
        Write-Host "工作台已在运行。 $url"
        return
    }
    if (Get-NetTCPConnection -LocalPort 3001 -State Listen -ErrorAction SilentlyContinue) {
        throw '3001 端口有服务在监听，但未能读到 ASMR 工作台首页。'
    }
    if (-not (Test-Path -LiteralPath $launcher -PathType Leaf)) {
        throw "找不到正式启动配置。请检查项目数据盘和文件 $launcher"
    }

    $stdout = Join-Path $serviceDir 'studio.stdout.log'
    $stderr = Join-Path $serviceDir 'studio.stderr.log'
    Write-Host '正在启动 ASMR 工作台…'
    $server = Start-Process -FilePath "$PSHOME\powershell.exe" -WindowStyle Hidden -PassThru `
        -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"{0}"' -f $launcher), '-Port', '3001') `
        -WorkingDirectory $serviceDir -RedirectStandardOutput $stdout -RedirectStandardError $stderr
    $deadline = [DateTime]::UtcNow.AddSeconds(30)
    do {
        if ($server.HasExited) { throw "服务启动失败。日志在 $stderr 和 $stdout" }
        if (Test-StudioReady) {
            Write-Host "工作台已启动。 $url"
            return
        }
        Start-Sleep -Milliseconds 300
    } while ([DateTime]::UtcNow -lt $deadline)
    throw "等待工作台首页超时。日志在 $stderr 和 $stdout"
} finally {
    if ($acquired) { $lock.ReleaseMutex() }
    $lock.Dispose()
}
