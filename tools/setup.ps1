[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$DataRoot,
    [string]$Archive,
    [string]$Python,
    [string]$AnalysisPython,
    [string]$SpatialPython,
    [string]$FFmpeg,
    [ValidateRange(1024, 65535)][int]$Port,
    [switch]$InstallPython,
    [string]$TorchIndexUrl,
    [switch]$SkipWeb,
    [switch]$SkipNpmCi
)
$ErrorActionPreference = 'Stop'
$entry = Join-Path $PSScriptRoot 'deployment\setup_host.py'
$parameters = @('-X','utf8','-B',$entry,'--data-root',$DataRoot)
if ($Archive) { $parameters += @('--archive',$Archive) }
if ($AnalysisPython) { $parameters += @('--analysis-python',$AnalysisPython) }
if ($SpatialPython) { $parameters += @('--spatial-python',$SpatialPython) }
if ($FFmpeg) { $parameters += @('--ffmpeg',$FFmpeg) }
if ($Port) { $parameters += @('--port',"$Port") }
if ($InstallPython) { $parameters += '--install-python' }
if ($TorchIndexUrl) { $parameters += @('--torch-index-url',$TorchIndexUrl) }
if ($SkipWeb) { $parameters += '--skip-web' }
if ($SkipNpmCi) { $parameters += '--skip-npm-ci' }
if ($Python) { & $Python @parameters }
elseif (Get-Command py.exe -ErrorAction SilentlyContinue) { & py.exe -3.11 @parameters }
else { & python.exe @parameters }
if ($LASTEXITCODE -ne 0) { throw "Setup failed ($LASTEXITCODE). See docs/DEPLOYMENT.md." }
