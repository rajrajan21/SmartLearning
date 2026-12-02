@echo off
setlocal
cd /d "%~dp0"
echo === Step 1: Recording SharpStudy Virtual Lab screen clip ===
node tools\tour\record-vlab-clip.mjs %*
if errorlevel 1 (
  echo [ERROR] record-vlab-clip.mjs failed.
  exit /b 1
)
echo.
echo === Step 2: Compositing monitor overlay and splicing into tour-en.mp4 ===
node tools\tour\insert-vlab-into-tour.mjs %*
if errorlevel 1 (
  echo [ERROR] insert-vlab-into-tour.mjs failed.
  exit /b 1
)
echo.
echo === DONE! Check .codex-project\tour-v2\vlab-tour-report.txt and .codex-project\tour-v2\out\tour-en.mp4 ===
endlocal
