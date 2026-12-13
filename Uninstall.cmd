@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $path=Join-Path ([Environment]::GetFolderPath('Programs')) 'Codex Prism Preview.lnk'; if(Test-Path -LiteralPath $path){$s=(New-Object -ComObject WScript.Shell).CreateShortcut($path); if($s.TargetPath -eq (Resolve-Path Start-Prism.cmd).Path){Remove-Item -LiteralPath $path}}; Write-Host 'Profile preserved. Quit the separate Codex app to close its debugging port.'"
pause
