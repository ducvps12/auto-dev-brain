# 📁 Tái Cơ Cấu Dự Án

## ✅ Đã Hoàn Thành

### 1. Tổ Chức Lại Cấu Trúc Thư Mục

#### Thư Mục Mới:
- **`docs/`** - Tất cả tài liệu markdown (trừ README.md và QUICKSTART.md ở root)
- **`tools/`** - Tất cả các file batch (.bat), AutoHotkey (.ahk), và executable (.exe)

#### Cấu Trúc Mới:
```
auto-dev-brain/
├── README.md              # Tài liệu chính (giữ ở root)
├── QUICKSTART.md          # Hướng dẫn nhanh (giữ ở root)
├── LICENSE                # Giấy phép
├── DASHBOARD.bat          # Quick launcher cho Dashboard
│
├── docs/                  # 📚 Tài liệu
│   ├── API.md
│   ├── AUTOHOTKEY_GUIDE.md
│   ├── AUTOPILOT_GUIDE.md
│   ├── ... (tất cả tài liệu khác)
│
├── tools/                 # 🛠️ Công cụ
│   ├── run.bat            # Khởi động server
│   ├── stop.bat           # Dừng server
│   ├── restart.bat        # Khởi động lại server
│   ├── dashboard.bat      # Mở Dashboard
│   ├── verify.bat         # Kiểm tra setup
│   ├── START_AUTOPILOT.bat
│   ├── *.ahk              # AutoHotkey scripts
│   └── *.exe              # Executable files
│
├── src/                   # 💻 Source code
├── public/                # 🎨 Dashboard frontend
├── config/                # ⚙️ Configuration
├── scripts/               # 📜 Utility scripts
├── data/                  # 💾 Data storage
└── logs/                  # 📋 Logs
```

### 2. Tạo Dashboard Tool

#### File Mới:
- **`tools/dashboard.bat`** - Tool chính để mở Dashboard
  - Tự động kiểm tra server có đang chạy không
  - Nếu chưa chạy, hỏi có muốn khởi động không
  - Tự động mở Dashboard trong browser

- **`DASHBOARD.bat`** - Quick launcher ở thư mục gốc
  - Double-click để mở Dashboard ngay
  - Tự động gọi `tools/dashboard.bat`

#### Cách Sử Dụng:
1. **Cách 1:** Double-click `DASHBOARD.bat` ở thư mục gốc
2. **Cách 2:** Double-click `tools/dashboard.bat`
3. **Cách 3:** Chạy `tools/run.bat` để khởi động server (tự động mở Dashboard)

### 3. Cập Nhật Các File Batch

Đã cập nhật tất cả các file batch trong `tools/` để:
- Tự động chuyển về thư mục gốc khi cần
- Sử dụng đường dẫn tương đối đúng
- Hoạt động từ bất kỳ đâu

### 4. Chạy Dự Án

✅ Server đã được khởi động
✅ Dashboard đã được mở trong browser tại: http://localhost:3000

## 🎯 Cách Sử Dụng

### Khởi Động Server:
```bash
# Cách 1: Dùng batch file
tools\run.bat

# Cách 2: Dùng npm
npm run dev
```

### Mở Dashboard:
```bash
# Cách 1: Quick launcher
DASHBOARD.bat

# Cách 2: Tool chính
tools\dashboard.bat

# Cách 3: Trực tiếp
start http://localhost:3000
```

### Dừng Server:
```bash
tools\stop.bat
```

## 📝 Lưu Ý

- Tất cả tài liệu đã được di chuyển vào `docs/`
- Tất cả công cụ đã được di chuyển vào `tools/`
- README.md và QUICKSTART.md vẫn ở root để dễ tìm
- DASHBOARD.bat ở root để truy cập nhanh

## 🚀 Tiếp Theo

Bạn có thể:
1. Sử dụng `DASHBOARD.bat` để mở Dashboard bất cứ lúc nào
2. Sử dụng `tools/run.bat` để khởi động server
3. Xem tài liệu trong thư mục `docs/`
4. Sử dụng các công cụ trong thư mục `tools/`

