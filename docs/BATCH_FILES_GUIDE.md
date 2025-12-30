# 🚀 Hướng Dẫn Sử Dụng Batch Files

Các file `.bat` giúp bạn chạy server nhanh chóng chỉ bằng 1 cú double-click!

---

## 📁 Các File Batch

### 1. `run.bat` - Khởi động Server ⭐
**Cách dùng:** Double-click file `run.bat`

**Chức năng:**
- ✅ Kiểm tra Node.js đã cài chưa
- ✅ Tự động cài dependencies (nếu chưa có)
- ✅ Kiểm tra file `.env`
- ✅ Khởi động server
- ✅ Tự động mở Dashboard trong browser

**Kết quả:**
```
🚀 Server will start at: http://localhost:3000
🎨 Dashboard will open automatically in your browser
```

---

### 2. `stop.bat` - Dừng Server 🛑
**Cách dùng:** Double-click file `stop.bat`

**Chức năng:**
- ✅ Tìm tất cả processes Node.js
- ✅ Dừng server
- ✅ Giải phóng port 3000

**Khi nào dùng:**
- Server bị treo
- Muốn dừng server
- Cần restart

---

### 3. `restart.bat` - Khởi động lại Server 🔄
**Cách dùng:** Double-click file `restart.bat`

**Chức năng:**
- ✅ Dừng server hiện tại
- ✅ Đợi 2 giây
- ✅ Khởi động lại server

**Khi nào dùng:**
- Sau khi sửa code
- Sau khi đổi `.env`
- Server bị lỗi

---

### 4. `verify.bat` - Kiểm tra Setup 🔍
**Cách dùng:** Double-click file `verify.bat`

**Chức năng:**
- ✅ Kiểm tra tất cả files cần thiết
- ✅ Kiểm tra dependencies
- ✅ Kiểm tra cấu hình
- ✅ Hiển thị kết quả 25/25 checks

**Khi nào dùng:**
- Lần đầu setup
- Sau khi update code
- Khi có lỗi không rõ nguyên nhân

---

### 5. `open-dashboard.bat` - Mở Dashboard 🎨
**Cách dùng:** Double-click file `open-dashboard.bat`

**Chức năng:**
- ✅ Mở http://localhost:3000 trong browser

**Khi nào dùng:**
- Server đang chạy
- Muốn mở Dashboard nhanh
- Đã đóng tab Dashboard

---

## 🎯 Workflow Thông Dụng

### Lần đầu sử dụng
```
1. Double-click: verify.bat
   → Kiểm tra setup

2. Double-click: run.bat
   → Khởi động server + mở Dashboard

3. Bắt đầu sử dụng!
```

### Sử dụng hàng ngày
```
1. Double-click: run.bat
   → Server chạy + Dashboard mở

2. Làm việc...

3. Khi xong, đóng terminal (hoặc Ctrl+C)
```

### Khi cần restart
```
1. Double-click: restart.bat
   → Tự động stop + start lại
```

### Khi có lỗi
```
1. Double-click: stop.bat
   → Dừng server

2. Double-click: verify.bat
   → Kiểm tra lỗi

3. Fix lỗi

4. Double-click: run.bat
   → Chạy lại
```

---

## 💡 Tips & Tricks

### 1. Tạo Shortcut
**Để truy cập nhanh hơn:**
1. Right-click `run.bat`
2. Chọn "Create shortcut"
3. Kéo shortcut ra Desktop
4. Đổi tên: "Start Auto-Dev Brain"
5. Đổi icon (optional)

### 2. Pin to Taskbar
**Windows 10/11:**
1. Tạo shortcut của `run.bat`
2. Right-click shortcut
3. Chọn "Pin to taskbar"

### 3. Startup Folder
**Tự động chạy khi khởi động Windows:**
1. Nhấn `Win+R`
2. Gõ: `shell:startup`
3. Copy shortcut của `run.bat` vào đây

### 4. Multiple Instances
**Chạy nhiều instances (khác port):**
1. Copy thư mục dự án
2. Sửa `.env`: `PORT=3001`
3. Chạy `run.bat` trong thư mục mới

---

## 🐛 Troubleshooting

### Lỗi: "Node.js is not installed"
**Fix:**
1. Download Node.js: https://nodejs.org/
2. Cài đặt
3. Restart terminal
4. Chạy lại `run.bat`

### Lỗi: "Port 3000 already in use"
**Fix:**
1. Chạy `stop.bat`
2. Hoặc đổi port trong `.env`: `PORT=3001`
3. Chạy lại `run.bat`

### Lỗi: "Failed to install dependencies"
**Fix:**
```bash
# Xóa node_modules
rmdir /s /q node_modules

# Xóa package-lock.json
del package-lock.json

# Chạy lại run.bat
```

### Server không tự động mở browser
**Fix:**
1. Đợi server khởi động xong (5-10 giây)
2. Chạy `open-dashboard.bat`
3. Hoặc mở thủ công: http://localhost:3000

### Batch file không chạy
**Fix:**
1. Right-click file `.bat`
2. Chọn "Run as administrator"
3. Hoặc check antivirus có block không

---

## 🔒 Security Notes

### 1. Antivirus
Một số antivirus có thể block `.bat` files:
- Thêm thư mục vào whitelist
- Hoặc tạm tắt antivirus khi chạy

### 2. Execution Policy
Nếu bị block:
```powershell
# Mở PowerShell as Admin
Set-ExecutionPolicy RemoteSigned
```

### 3. Safe to Use
Tất cả batch files đều:
- ✅ Open source (xem được code)
- ✅ Không có malware
- ✅ Chỉ chạy Node.js server
- ✅ Không modify system files

---

## 📚 Advanced Usage

### Custom Port
**Chạy trên port khác:**
1. Sửa `.env`: `PORT=3001`
2. Chạy `run.bat`
3. Mở: http://localhost:3001

### Background Mode
**Chạy server ẩn (không hiện terminal):**
Tạo file `run-hidden.vbs`:
```vbscript
Set WshShell = CreateObject("WScript.Shell")
WshShell.Run "cmd /c run.bat", 0, False
```
Double-click `run-hidden.vbs`

### Auto Restart on Crash
**Tự động restart nếu crash:**
Tạo file `run-forever.bat`:
```batch
@echo off
:loop
call run.bat
timeout /t 5 /nobreak >nul
goto loop
```

---

## 🎉 Kết Luận

Với các batch files, bạn có thể:
- ✅ Khởi động server chỉ 1 click
- ✅ Dừng/restart dễ dàng
- ✅ Verify setup nhanh chóng
- ✅ Mở Dashboard ngay lập tức

**Bắt đầu ngay:**
```
Double-click: run.bat
```

**Happy coding! 🚀**

---

**Version:** 1.0.0  
**Last Updated:** 2025-11-17
