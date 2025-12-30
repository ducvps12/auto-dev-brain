# Cài Đặt Visual Studio Build Tools

## ⚠️ Lưu Ý Quan Trọng

- **Visual Studio Code** (VS Code) - Là editor code, KHÔNG đủ để build robotjs
- **Visual Studio Build Tools** - Là công cụ build C++, CẦN để build robotjs
- **Visual Studio** (đầy đủ) - Cũng được, nhưng nặng hơn

## 🤔 Có Cần Cài Không?

**KHÔNG BẮT BUỘC!** 

App vẫn chạy bình thường mà không cần robotjs. Chỉ mất tính năng:
- Tự động click chuột
- Tự động gõ phím
- Tự động di chuyển chuột
- Các tính năng automation màn hình

Nếu bạn **KHÔNG CẦN** các tính năng automation này, **KHÔNG CẦN** cài Visual Studio Build Tools.

## 📥 Cách Cài Visual Studio Build Tools

### Cách 1: Tải và Cài Thủ Công (Khuyến nghị)

1. **Tải Visual Studio Build Tools:**
   - Link: https://visualstudio.microsoft.com/downloads/
   - Tìm phần "Tools for Visual Studio"
   - Chọn "Build Tools for Visual Studio 2022" (hoặc 2019)

2. **Cài đặt:**
   - Chạy file installer đã tải
   - Chọn workload: **"Desktop development with C++"**
   - Đảm bảo các components sau được chọn:
     - MSVC v143 - VS 2022 C++ x64/x86 build tools
     - Windows 10/11 SDK
     - C++ CMake tools for Windows
   - Click "Install"

3. **Sau khi cài xong:**
   ```bash
   npm install
   ```

### Cách 2: Dùng Chocolatey (Nếu đã có)

```bash
choco install visualstudio2022buildtools --package-parameters "--add Microsoft.VisualStudio.Workload.VCTools"
```

### Cách 3: Dùng Winget (Windows 10/11)

```bash
winget install Microsoft.VisualStudio.2022.BuildTools --override "--add Microsoft.VisualStudio.Workload.VCTools --quiet"
```

## ✅ Kiểm Tra Đã Cài Đúng Chưa

Sau khi cài, chạy lệnh này để kiểm tra:

```bash
npm install robotjs
```

Nếu không có lỗi, nghĩa là đã cài đúng!

## 🔧 Sau Khi Cài Xong

1. **Cài lại dependencies:**
   ```bash
   npm install
   ```

2. **Hoặc chỉ cài robotjs:**
   ```bash
   npm install robotjs
   ```

3. **Test app:**
   ```bash
   npm run app
   ```

## 📝 Lưu Ý

- Visual Studio Build Tools khá nặng (~3-6 GB)
- Cần kết nối internet để tải
- Có thể mất 15-30 phút để cài
- Không cần mở Visual Studio, chỉ cần cài tools

## 🎯 Tóm Tắt

- **Không cần automation?** → Không cần cài
- **Cần automation?** → Cài Visual Studio Build Tools
- **Đã có Visual Studio?** → Không cần cài thêm, chỉ cần đảm bảo có workload C++

## 💡 Gợi Ý

Nếu không chắc có cần không, hãy:
1. Chạy app trước (không cần robotjs)
2. Nếu thấy thiếu tính năng automation, mới cài Build Tools

