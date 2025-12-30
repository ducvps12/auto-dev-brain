# 🧠 Auto-Dev Brain - Windows App

Ứng dụng Windows desktop để điều khiển Auto-Dev Brain server một cách dễ dàng.

## ✨ Tính Năng

- 🖥️ **Giao diện đẹp** - Control panel hiện đại, dễ sử dụng
- 🚀 **Tự động khởi động** - Server tự động chạy khi mở app
- 📊 **Thống kê real-time** - Xem logs và thống kê ngay trong app
- 🎯 **System Tray** - Chạy ở background, không chiếm taskbar
- ⚡ **Điều khiển nhanh** - Khởi động/dừng server chỉ với 1 click
- 🌐 **Tích hợp Web Dashboard** - Mở web dashboard từ app

## 🚀 Cài Đặt & Sử Dụng

### Bước 1: Cài Electron (Lần Đầu)

Chạy file `FIX_ELECTRON.bat` hoặc:

```bash
npm install electron electron-builder --save-dev --ignore-scripts
```

### Bước 2: Chạy App

**Cách 1: Dùng Script**
```
TEST_APP.bat
```

**Cách 2: Dùng Lệnh**
```bash
npm run app
```

### Bước 3: Build Windows Executable

**Cách 1: Dùng Script (Khuyến nghị)**
```
BUILD.bat
```

**Cách 2: Dùng Lệnh**
```bash
npm run build:win
```

## 📦 File Build

Sau khi build, bạn sẽ có trong thư mục `dist`:

1. **Auto-Dev Brain Setup X.X.X.exe**
   - File cài đặt (NSIS installer)
   - Cài vào Program Files
   - Tạo shortcut trên desktop và start menu

2. **Auto-Dev Brain X.X.X.exe**
   - Portable version
   - Không cần cài đặt
   - Chạy trực tiếp từ bất kỳ đâu

## 🎮 Cách Sử Dụng

### Khi Mở App

1. App sẽ tự động khởi động server
2. Control panel hiển thị với các nút điều khiển:
   - ▶️ Khởi động Server
   - ⏹️ Dừng Server
   - 🚀 Bắt đầu Auto-Pilot
   - 📸 Scan Màn hình
   - Và nhiều tính năng khác...

### System Tray

- Click phải vào icon ở system tray để:
  - Mở Control Panel
  - Mở Web Dashboard
  - Điều khiển server
  - Thoát app

### Đóng App

- Đóng cửa sổ không thoát app (chỉ ẩn vào tray)
- Click phải system tray → Thoát để đóng hoàn toàn

## 📁 Cấu Trúc File

```
auto-dev-brain/
├── app/                    # Electron app
│   ├── main.js            # Main process
│   └── index.html         # UI
├── build/                  # Build resources
│   └── icon.ico           # App icon (tùy chọn)
├── dist/                   # Build output (sau khi build)
├── BUILD.bat              # Script build Windows app
├── FIX_ELECTRON.bat       # Script cài Electron
├── TEST_APP.bat           # Script test app
└── package.json           # Cấu hình build
```

## ⚙️ Tùy Chỉnh

### Thay Đổi Icon

1. Tạo file `icon.ico` (256x256 hoặc lớn hơn)
2. Đặt vào `build/icon.ico`
3. Build lại app

### Thay Đổi Port

Sửa file `app/main.js`:
```javascript
const API_PORT = 3000; // Đổi thành port bạn muốn
```

### Thay Đổi Tên App

Sửa file `package.json`:
```json
{
  "productName": "Tên App Của Bạn"
}
```

## 🔧 Xử Lý Sự Cố

### ❌ Lỗi: Cannot find module 'electron'

**Giải pháp:**
```bash
npm install electron electron-builder --save-dev --ignore-scripts
```
Hoặc chạy `FIX_ELECTRON.bat`

### ❌ Lỗi: robotjs không cài được

**Không sao!** Robotjs cần Visual Studio Build Tools. App vẫn chạy bình thường, chỉ tính năng robotjs không hoạt động.

### ❌ Build thất bại

1. Đảm bảo đã cài Electron
2. Kiểm tra dung lượng ổ đĩa (cần ~500MB)
3. Đóng các ứng dụng khác
4. Chạy lại `BUILD.bat`

### ⚠️ Windows Defender cảnh báo

Đây là false positive. File exe mới build có thể bị cảnh báo. Có thể:
- Thêm vào whitelist
- Hoặc tắt tạm thời khi build

## 📚 Tài Liệu

- [Hướng dẫn sử dụng app](HUONG_DAN_SU_DUNG_APP.md)
- [Hướng dẫn build chi tiết](docs/BUILD_WINDOWS_APP.md)
- [Quick start](QUICK_START_APP.md)

## 🎯 Mục Đích

App này giúp bạn:
- ✅ Quản lý Auto-Dev Brain server dễ dàng
- ✅ Không cần terminal/command prompt
- ✅ Giao diện đẹp, dễ sử dụng
- ✅ Chạy như ứng dụng Windows thông thường
- ✅ Phân phối cho người khác dễ dàng

## 📝 Lưu Ý

- Lần đầu build sẽ mất vài phút (tải Electron binary)
- File exe có thể lớn (~100-200MB) vì chứa Node.js runtime
- App cần Node.js để chạy ở development mode
- File exe đã build không cần Node.js

## 🚀 Bắt Đầu Ngay

1. Chạy `FIX_ELECTRON.bat` để cài Electron
2. Chạy `TEST_APP.bat` để test app
3. Chạy `BUILD.bat` để build Windows executable

**Chúc bạn sử dụng vui vẻ! 🎉**

