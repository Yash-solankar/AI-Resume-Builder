@echo off
echo Cleaning Python cache...
rd /s /q app\agent\__pycache__ 2>nul
rd /s /q app\schemas\__pycache__ 2>nul
rd /s /q __pycache__ 2>nul

echo Starting AI service...
python main.py
