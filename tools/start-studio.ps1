$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
$web = Join-Path $repo 'apps\web'
$configFile = Join-Path $repo '.local\deployment.json'
if (-not (Test-Path -LiteralPath $configFile -PathType Leaf)) {
    throw '尚未配置这台主机。请按 docs\DEPLOYMENT.md 运行 tools\setup.ps1。'
}
$config = Get-Content -LiteralPath $configFile -Raw -Encoding UTF8 | ConvertFrom-Json
$port = [int]$config.port
if ($config.version -ne 1 -or $port -lt 1024 -or $port -gt 65535 -or
    -not [IO.Path]::IsPathRooted($config.dataRoot) -or -not $config.env.ASMR_DIRECTOR_RUNTIME_ROOT) {
    throw '本机部署配置无效，请检查 .local\deployment.json。'
}
$url = "http://127.0.0.1:$port/"
$serviceDir = Join-Path $config.dataRoot 'service'
$buildFile = Join-Path $web '.next\BUILD_ID'
if (-not (Test-Path -LiteralPath $serviceDir -PathType Container) -or
    -not (Test-Path -LiteralPath $buildFile -PathType Leaf) -or
    -not (Test-Path -LiteralPath (Join-Path $web 'node_modules\next\dist\bin\next') -PathType Leaf)) {
    throw '数据盘或 Web 构建不可用。请检查磁盘连接并运行 tools\doctor.ps1。'
}
$buildId = (Get-Content -LiteralPath $buildFile -Raw).Trim()

function Test-DirectorReady {
    try {
        $response = Invoke-WebRequest -UseBasicParsing -Uri $url -TimeoutSec 3 -MaximumRedirection 0
        return $response.StatusCode -eq 200 -and $response.Content.Contains($buildId)
    } catch { return $false }
}

$lock = [Threading.Mutex]::new($false, "Local\ASMRDirector-Start-$port")
$acquired = $false
$previous = @{}
try {
    try { $acquired = $lock.WaitOne(60000) }
    catch [Threading.AbandonedMutexException] { $acquired = $true }
    if (-not $acquired) { throw '另一个窗口正在启动工作台，请稍后再试。' }
    if (Test-DirectorReady) {
        Write-Host "工作台已在运行。 $url"
        return
    }
    if (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {
        throw "端口 $port 已被其他服务或不同版本占用。请检查后重试。"
    }
    foreach ($item in $config.env.PSObject.Properties) {
        if ($item.Name -cnotmatch '^ASMR_[A-Z0-9_]+$') { throw '配置含未知环境变量。' }
        $previous[$item.Name] = [Environment]::GetEnvironmentVariable($item.Name, 'Process')
        [Environment]::SetEnvironmentVariable($item.Name, [string]$item.Value, 'Process')
    }
    $stdout = Join-Path $serviceDir "studio-$port.stdout.log"
    $stderr = Join-Path $serviceDir "studio-$port.stderr.log"
    $node = @(Get-Command node.exe -CommandType Application -ErrorAction Stop)[0].Source
    $server = Start-Process -FilePath $node -WindowStyle Hidden -PassThru -WorkingDirectory $web -ArgumentList @(
        'node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', "$port"
    ) -RedirectStandardOutput $stdout -RedirectStandardError $stderr
    $deadline = [DateTime]::UtcNow.AddSeconds(45)
    do {
        if ($server.HasExited) { throw "服务启动失败。日志在 $stderr 和 $stdout" }
        if (Test-DirectorReady) {
            Write-Host "工作台已启动。 $url"
            return
        }
        Start-Sleep -Milliseconds 350
    } while ([DateTime]::UtcNow -lt $deadline)
    throw "等待工作台首页超时。日志在 $stderr 和 $stdout"
} finally {
    foreach ($name in $previous.Keys) {
        [Environment]::SetEnvironmentVariable($name, $previous[$name], 'Process')
    }
    if ($acquired) { $lock.ReleaseMutex() }
    $lock.Dispose()
}
