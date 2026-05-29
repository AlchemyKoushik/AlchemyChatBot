@echo off
setlocal enabledelayedexpansion

set ROOT=%~dp0
set FRONTEND_DIR=%ROOT%frontend
set BACKEND_DIR=%ROOT%backend
set VENV_DIR=%BACKEND_DIR%\.venv
set FRONTEND_LOCK=%FRONTEND_DIR%\package-lock.json
set PYTHON_LAUNCHER=py -3.11

echo ==========================================
echo   Alchemy Chatbot Local Launcher
echo ==========================================

where py >nul 2>nul
if %errorlevel% neq 0 (
  echo Python launcher ^(py^) was not found. Please install Python 3.11+ and retry.
  pause
  exit /b 1
)

%PYTHON_LAUNCHER% --version >nul 2>nul
if %errorlevel% neq 0 (
  set PYTHON_LAUNCHER=py -3
)

where npm >nul 2>nul
if %errorlevel% neq 0 (
  echo npm was not found. Please install Node.js 20+ and retry.
  pause
  exit /b 1
)

if not exist "%VENV_DIR%\Scripts\python.exe" (
  echo Creating backend virtual environment...
  call %PYTHON_LAUNCHER% -m venv "%VENV_DIR%"
)

echo Installing backend dependencies...
call "%VENV_DIR%\Scripts\python.exe" -m pip install --upgrade pip >nul
call "%VENV_DIR%\Scripts\python.exe" -m pip install -r "%BACKEND_DIR%\requirements.txt"
if %errorlevel% neq 0 exit /b %errorlevel%

if not exist "%FRONTEND_DIR%\node_modules" (
  echo Installing frontend dependencies...
  if exist "%FRONTEND_LOCK%" (
    call npm ci --prefix "%FRONTEND_DIR%"
  ) else (
    call npm install --prefix "%FRONTEND_DIR%"
  )
  if %errorlevel% neq 0 exit /b %errorlevel%
)

echo Starting backend on http://localhost:8000 ...
start "Alchemy Backend" cmd /k "cd /d "%BACKEND_DIR%" && "%VENV_DIR%\Scripts\python.exe" -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"

echo Starting frontend on http://localhost:5173 ...
start "Alchemy Frontend" cmd /k "cd /d "%FRONTEND_DIR%" && npm run dev -- --host 127.0.0.1 --port 5173"

timeout /t 5 /nobreak >nul
start "" "http://localhost:5173"

echo Both services were launched in separate terminal windows.
exit /b 0
