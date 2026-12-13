@echo off
cd /d "%~dp0"
echo Codex Prism - native colors and fonts for your existing Codex profile
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $app=(Get-AppxPackage OpenAI.Codex).InstallLocation; if(!$app){throw 'Install Codex Desktop for Windows first.'}; $node=Join-Path $app 'app/resources/cua_node/bin/node.exe'; if(!(Test-Path $node)){$node=(Get-Command node.exe).Source}; & $node ./codex/native.mjs install; exit $LASTEXITCODE"
if errorlevel 1 (pause & exit /b 1)
pause
