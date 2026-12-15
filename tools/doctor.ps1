[CmdletBinding()]
param([string]$ComfyUrl, [string]$Python)
$ErrorActionPreference = 'Stop'
$entry = Join-Path $PSScriptRoot 'deployment\doctor.py'
$parameters = @('-X','utf8','-B',$entry)
if ($ComfyUrl) { $parameters += @('--comfy-url',$ComfyUrl) }
if ($Python) { & $Python @parameters }
elseif (Get-Command py.exe -ErrorAction SilentlyContinue) { & py.exe -3.11 @parameters }
else { & python.exe @parameters }
if ($LASTEXITCODE -ne 0) { throw "Host check failed ($LASTEXITCODE). Review the missing components above." }
