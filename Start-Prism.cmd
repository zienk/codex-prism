@echo off
cd /d "%~dp0"
echo Codex Prism - independent Windows preview based on Obsidian Prism by RMvdesi
echo Starts a separate Codex profile with a local debugging port. Use on a trusted PC only.
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $app=(Get-AppxPackage OpenAI.Codex).InstallLocation; if(!$app){throw 'Install Codex Desktop for Windows first.'}; $node=Join-Path $app 'app/resources/cua_node/bin/node.exe'; if(!(Test-Path $node)){$node=(Get-Command node.exe).Source}; & $node ./codex/launch.mjs; exit $LASTEXITCODE"
if errorlevel 1 pause
