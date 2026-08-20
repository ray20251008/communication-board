@echo off
chcp 65001 >nul
title 溝通板上傳至 GitHub 輔助工具

echo ====================================================
echo           溝通板一鍵 Git 初始化與提交
echo ====================================================
echo.

git init
git add index.html style.css app.js README.md
git commit -m "Initial commit of AAC Communication Board"
git branch -M main

echo.
echo ====================================================
echo  [步驟 1] 本地 Git 儲存庫已初始化完成！
echo.
echo  [步驟 2] 請開啟 GitHub (https://github.com/new) 建立新 Repository：
echo         1. 填寫儲存庫名稱 (例如: communication-board)
echo         2. 點擊 "Create repository"
echo.
echo  [步驟 3] 複製 GitHub 提供的網址並在底下貼上：
echo ====================================================
echo.

set /p REPO_URL=請貼上 GitHub 儲存庫網址 (例如 https://github.com/使用者名稱/communication-board.git): 

if "%REPO_URL%"=="" (
    echo [警告] 未輸入網址，請手動執行 git remote add origin ^<網址^> 與 git push -u origin main
    pause
    exit
)

git remote add origin %REPO_URL%
git push -u origin main

echo.
echo ====================================================
echo  上傳完成！您可以在 GitHub 設置中開啟 GitHub Pages，
echo  讓任何人都能透過手機/電腦免費線上開啟溝通板！
echo ====================================================
pause
