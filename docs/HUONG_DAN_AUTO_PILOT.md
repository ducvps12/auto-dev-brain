# 🤖 Hướng Dẫn Sử Dụng Auto-Pilot

## 🎯 Auto-Pilot Là Gì?

Auto-Pilot là tool tự động điều khiển Kiro IDE để:
- ✅ Tự động xin task từ Brain server
- ✅ Tự động paste prompt vào Kiro IDE
- ✅ Tự động báo cáo kết quả
- ✅ Chạy liên tục 24/7 không cần can thiệp

---

## 🚀 Cách Sử Dụng

### Bước 1: Khởi Động Auto-Pilot

**Cách 1: Dùng Quick Launcher (Đơn giản nhất)**
```
👉 Double-click: AUTO_PILOT.bat
```

**Cách 2: Dùng Tool chính**
```
👉 Double-click: tools\START_AUTO_PILOT.bat
```

**Cách 3: Dùng Tool cũ**
```
👉 Double-click: tools\START_AUTOPILOT.bat
```

### Bước 2: Kiểm Tra Yêu Cầu

Tool sẽ tự động kiểm tra:
- ✅ AutoHotkey đã cài đặt chưa
- ✅ Brain server có đang chạy không
- ✅ Kiro IDE có đang mở không

Nếu thiếu gì, tool sẽ hướng dẫn bạn cài đặt.

### Bước 3: Bắt Đầu Auto-Pilot

Sau khi tool khởi động:
1. **Nhấn F8** trong Kiro IDE để **BẬT** Auto-Pilot
2. Auto-Pilot sẽ tự động:
   - Request task từ Brain
   - Paste prompt vào Kiro
   - Đợi Kiro thực hiện (10 giây)
   - Báo cáo kết quả
   - Lặp lại liên tục

3. **Nhấn F8** lần nữa để **TẮT** Auto-Pilot

---

## ⌨️ Hotkeys

### F8 - Bật/Tắt Auto-Pilot
- Nhấn lần 1: Bật Auto-Pilot
- Nhấn lần 2: Tắt Auto-Pilot

### F9 - Báo cáo kết quả thủ công (nếu cần)
- Dùng khi Auto-Pilot không tự động báo cáo

### F10 - Mở Debug Info
- Xem thông tin chi tiết về server

### F11 - Xem Lịch Sử
- Xem tất cả tasks đã làm

---

## 📊 Monitor Auto-Pilot

### 1. Kiro IDE Window
- Xem AI paste prompts vào Kiro
- Xem Kiro thực hiện tasks

### 2. Brain Server Terminal
- Xem logs real-time
- Xem requests/responses

### 3. Dashboard
- Truy cập: http://localhost:3000
- Xem stats, history, logs

---

## ⚙️ Cấu Hình

### Thay Đổi Thời Gian Đợi

Mở file `tools\autopilot-advanced.ahk` và sửa:

```autohotkey
; Đợi Kiro thực hiện (mặc định: 10 giây)
Sleep(10000) ; Thay đổi số này (milliseconds)

; Thời gian giữa các tasks (mặc định: 5 giây)
SetTimer(AutoPilotLoop, 5000) ; Thay đổi số này
```

### Thay Đổi Hotkey

Mở file `tools\autopilot-advanced.ahk` và sửa:

```autohotkey
; Thay đổi F8 thành phím khác
F8::  ; Đổi thành F9:: hoặc ^F8:: (Ctrl+F8)
```

---

## 🐛 Xử Lý Lỗi

### Lỗi: AutoHotkey chưa cài đặt

**Giải pháp:**
1. Tool sẽ tự động phát hiện
2. Chọn Y để cài đặt AutoHotkey
3. Hoặc tải từ: https://www.autohotkey.com/

### Lỗi: Brain server chưa chạy

**Giải pháp:**
1. Tool sẽ hỏi có muốn khởi động không
2. Chọn Y để khởi động
3. Hoặc chạy: `tools\run.bat`

### Lỗi: Kiro IDE chưa mở

**Giải pháp:**
1. Mở Kiro IDE
2. Chạy lại tool

### Lỗi: Auto-Pilot không paste vào Kiro

**Nguyên nhân:**
- Kiro window không active
- Hotkey bị conflict
- Kiro chat input không mở được

**Giải pháp:**
1. Đảm bảo Kiro window đang active
2. Thử đổi hotkey trong script
3. Tăng Sleep time trong script

---

## 💡 Tips

### 1. Tối Ưu Performance
- Giảm thời gian đợi nếu tasks đơn giản
- Tăng thời gian đợi nếu tasks phức tạp

### 2. Monitor Hiệu Quả
- Mở Dashboard để xem stats
- Check logs để debug

### 3. Backup Thường Xuyên
- Backup `data/memory.json` trước khi chạy lâu
- Git commit sau mỗi session

### 4. Chạy Qua Đêm
- Để máy không sleep
- Đảm bảo Kiro không tự đóng
- Check logs sáng hôm sau

---

## 📈 Workflow

```
1. Khởi động Brain server → tools\run.bat
   ↓
2. Mở Kiro IDE
   ↓
3. Khởi động Auto-Pilot → AUTO_PILOT.bat
   ↓
4. Nhấn F8 trong Kiro để bật
   ↓
5. Auto-Pilot tự động làm việc:
   - Request task
   - Paste prompt
   - Đợi execution
   - Report result
   - Lặp lại
   ↓
6. Nhấn F8 để tắt khi cần
```

---

## 🎯 Use Cases

### Use Case 1: Development 24/7
```
1. Tạo dự án với 100 tasks
2. Bật Auto-Pilot
3. Để máy chạy qua đêm
4. Sáng dậy: Dự án hoàn thành!
```

### Use Case 2: Testing
```
1. Tạo dự án test
2. Bật Auto-Pilot
3. Xem AI làm việc real-time
4. Học từ cách AI code
```

### Use Case 3: Demo
```
1. Mở Kiro trên projector
2. Bật Auto-Pilot
3. Khách hàng xem AI code live
4. Impressive presentation!
```

---

## 📞 Cần Giúp Đỡ?

- 📚 Đọc `docs/AUTOPILOT_REAL.md` - Hướng dẫn chi tiết
- ❓ Xem `docs/FAQ.md` - Câu hỏi thường gặp
- 🐛 Check logs trong `logs/error.log`
- 🔍 Chạy `tools\verify.bat` để kiểm tra setup

---

**Happy automating! 🤖**

