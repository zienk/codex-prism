@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $path=Join-Path ([Environment]::GetFolderPath('Programs')) 'Codex Prism Preview.lnk'; $s=(New-Object -ComObject WScript.Shell).CreateShortcut($path); $s.TargetPath=(Resolve-Path Start-Prism.cmd).Path; $s.WorkingDirectory=(Get-Location).Path; $s.Description='Codex Prism - independent preview, separate profile, local debugging enabled'; $s.Save(); Write-Host 'Start menu shortcut created. Keep this folder in place.'"
pause
