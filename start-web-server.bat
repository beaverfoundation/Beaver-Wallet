@echo off
echo 🐾 Beaver Wallet - Web Server Starter
echo ======================================
echo.
echo Starting web server for multi-PC testing...
echo.
echo Your PC's IP Address: 192.168.1.169
echo Web Interface URL: http://192.168.1.169:8080/web-bluetooth-test.html
echo.
echo Other PCs on the same network can access:
echo - http://192.168.1.169:8080/web-bluetooth-test.html
echo.
echo Press Ctrl+C to stop the server
echo.
python -m http.server 8080
pause

