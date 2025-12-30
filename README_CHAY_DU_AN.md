# 🚀 Chạy Dự Án - Hướng Dẫn Nhanh

## ✨ Script Một Cú Click

### `CHAY_TAT_CA.bat` - Chạy Toàn Bộ Dự Án

**Đây là script chính để chạy dự án!** Chỉ cần double-click và mọi thứ sẽ tự động:

✅ Kiểm tra và dừng process đang dùng port 3000  
✅ Kiểm tra và cài dependencies nếu thiếu  
✅ Kiểm tra file .env  
✅ Tự động mở browser  
✅ Khởi động server  

### Cách Sử Dụng

1. **Double-click** file `CHAY_TAT_CA.bat`
2. Đợi script tự động chuẩn bị
3. Server sẽ tự động khởi động
4. Browser sẽ tự động mở http://localhost:3000

### Các Script Khác

- **`CHAY_DU_AN.bat`** - Script đơn giản hơn (chỉ chạy server)
- **`TEST_APP.bat`** - Test Electron desktop app
- **`BUILD.bat`** - Build Windows executable

## 🔧 Script Tự Động Làm Gì?

### 1. Kiểm Tra Port 3000
- Tự động tìm process đang dùng port 3000
- Tự động dừng process đó (nếu có)
- Tránh lỗi "port already in use"

### 2. Kiểm Tra Dependencies
- Kiểm tra `node_modules/` có tồn tại không
- Tự động cài đặt nếu thiếu
- Bỏ qua robotjs nếu không cài được (không sao)

### 3. Kiểm Tra Cấu Hình
- Kiểm tra file `.env`
- Tự động tạo từ `.env.example` nếu thiếu
- Cảnh báo nếu thiếu API key

### 4. Khởi Động Server
- Chạy `node src/index.js`
- Tự động mở browser sau 3 giây
- Hiển thị logs real-time

## ⚠️ Lưu Ý

### Lần Đầu Chạy
- Script sẽ cài dependencies (có thể mất vài phút)
- Có thể cần chỉnh sửa file `.env` để thêm API key

### Port 3000 Đang Dùng
- Script sẽ tự động dừng process cũ
- Nếu không dừng được, có thể cần chạy với quyền Admin

### Dừng Server
- Nhấn `Ctrl+C` trong terminal
- Hoặc đóng cửa sổ terminal

## 🎯 Kết Quả

Sau khi chạy script, bạn sẽ có:
- ✅ Server chạy tại http://localhost:3000
- ✅ Dashboard tự động mở trong browser
- ✅ API endpoints sẵn sàng sử dụng
- ✅ Logs hiển thị real-time

## 📝 Troubleshooting

### Lỗi: Port 3000 vẫn đang dùng
```bash
# Tìm process
netstat -ano | findstr :3000

# Dừng process (thay PID bằng số thực tế)
taskkill /F /PID [PID]
```

### Lỗi: Dependencies không cài được
```bash
# Cài lại
npm install --ignore-scripts
```

### Lỗi: Module not found
```bash
# Xóa và cài lại
rmdir /s /q node_modules
npm install --ignore-scripts
```

## 🚀 Bắt Đầu Ngay!

**Chỉ cần double-click `CHAY_TAT_CA.bat` và thưởng thức!** 🎉

