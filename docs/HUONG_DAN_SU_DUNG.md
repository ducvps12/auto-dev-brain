# 📖 HƯỚNG DẪN SỬ DỤNG - Auto-Dev Brain

Hướng dẫn đầy đủ từ A-Z để sử dụng Auto-Dev Brain.

---

## 🎯 Tổng quan

Auto-Dev Brain là hệ thống AI giúp bạn phát triển phần mềm tự động 24/7.

**Bạn sẽ học:**
1. Cách khởi động server
2. Cách sử dụng Dashboard
3. Cách tạo và quản lý dự án
4. Cách tích hợp với Kiro IDE
5. Cách sử dụng AutoHotkey

---

## 🚀 BƯỚC 1: Khởi động Server

### Cách 1: Chạy trực tiếp
```bash
# Mở terminal trong thư mục dự án
cd auto-dev-brain

# Start server
npm run dev
```

**Kết quả:**
```
🚀 Auto-dev brain server started on http://localhost:3000
Environment: development
LLM Provider: MegaLLM (gpt-4)
```

### Cách 2: Dùng Docker
```bash
# Build và run
docker-compose up -d

# Check logs
docker-compose logs -f
```

### Verify Server
```bash
# Test health endpoint
curl http://localhost:3000/health
```

**Response:**
```json
{
  "status": "ok",
  "time": "2025-11-17T...",
  "uptime": 123.45,
  "memory": {
    "project": "auto-dev-brain",
    "historyCount": 0,
    "goalsCount": 3
  },
  "llm": {
    "status": "ok",
    "model": "gpt-4"
  }
}
```

---

## 🎨 BƯỚC 2: Mở Dashboard

### Truy cập Dashboard
1. Mở trình duyệt
2. Vào: **http://localhost:3000**
3. Dashboard sẽ hiển thị

**Hoặc tự động mở:**
```bash
# Windows
start http://localhost:3000

# Mac
open http://localhost:3000

# Linux
xdg-open http://localhost:3000
```

### Giao diện Dashboard

**Header:**
- 🟢 Server status (online/offline)
- Stats: Projects, Tasks, Uptime, LLM

**Main sections:**
1. **Dự án của bạn** - Quản lý projects
2. **Thao tác nhanh** - Quick actions
3. **Điều khiển Server** - Server control
4. **Tài liệu học tập** - Documentation
5. **Server Logs** - Real-time logs

---

## 📁 BƯỚC 3: Tạo Dự Án Mới

### Cách 1: Qua Dashboard (Recommended)

**Steps:**
1. Click "➕ Tạo dự án mới"
2. Điền form:

**Ví dụ: E-commerce Website**
```
Tên dự án: E-commerce Website

Mục tiêu:
Xây dựng REST API cho sản phẩm
Tích hợp PostgreSQL database
Authentication với JWT
Payment gateway (Stripe)
Admin dashboard
Email notifications

Quy tắc coding:
Code phải có JSDoc comments
Tuân thủ REST best practices
Error handling đầy đủ
Test coverage > 80%
Security best practices
```

3. Click "✅ Tạo dự án"

**Kết quả:**
- Dự án được tạo
- Hiển thị trong danh sách
- Sẵn sàng xin task

### Cách 2: Qua API

```bash
curl -X POST http://localhost:3000/memory/init \
  -H "Content-Type: application/json" \
  -d '{
    "project": "E-commerce Website",
    "goals": [
      "Xây dựng REST API cho sản phẩm",
      "Tích hợp PostgreSQL database",
      "Authentication với JWT"
    ],
    "rules": [
      "Code phải có JSDoc comments",
      "Tuân thủ REST best practices",
      "Error handling đầy đủ"
    ]
  }'
```

---

## 🎯 BƯỚC 4: Workflow Cơ Bản

### Workflow 1: Sử dụng Dashboard

**Bước 1: Xin task tiếp theo**
1. Click "🎯 Xin task tiếp theo"
2. AI sẽ phân tích và sinh prompt
3. Popup hiển thị:
   ```
   ✅ Task mới:
   
   Tạo file models/Product.js với Sequelize schema:
   - id: UUID, primary key
   - name: String, required, max 255 chars
   - price: Decimal(10,2), required, min 0
   - description: Text, optional
   - stock: Integer, default 0
   - createdAt, updatedAt: timestamps
   
   Thêm validation và indexes.
   
   Step ID: abc-123-def-456
   ```
4. Copy Step ID: `abc-123-def-456`

**Bước 2: Thực hiện task**
1. Mở Kiro IDE
2. Tạo file `models/Product.js`
3. Viết code theo prompt
4. Test code
5. Commit (optional)

**Bước 3: Báo cáo kết quả**
1. Click "✅ Báo cáo kết quả"
2. Nhập Step ID: `abc-123-def-456`
3. Nhập kết quả:
   ```
   Đã tạo Product model thành công với:
   - Sequelize schema đầy đủ
   - Validation cho name, price
   - Indexes cho name, createdAt
   - Unit tests passed
   ```
4. Click OK

**Bước 4: Lặp lại**
- Quay lại Bước 1
- Xin task tiếp theo
- Cứ thế tiếp tục...

### Workflow 2: Sử dụng AutoHotkey + Kiro IDE

**Setup:**
1. Cài AutoHotkey v2.0
2. Double-click `kiro-brain.ahk`
3. Mở Kiro IDE

**Workflow:**
1. **Nhấn F8** → Kiro gọi API → Nhận prompt mới
2. **Kiro hiển thị prompt** → Bạn review
3. **Accept prompt** → Kiro thực hiện
4. **Nhấn F9** → Báo cáo kết quả
5. **Lặp lại từ bước 1**

**Hotkeys:**
- `F8` - Xin task tiếp theo
- `F9` - Báo cáo kết quả
- `F10` - Xem debug info
- `F11` - Xem history
- `Ctrl+F8` - Reset memory
- `Ctrl+F10` - Check server

---

## 📊 BƯỚC 5: Monitoring & Debug

### Xem Logs Real-time

**Dashboard:**
- Scroll xuống "Server Logs"
- Logs tự động refresh mỗi 5s
- Click "🔄 Refresh" để làm mới ngay

**Terminal:**
```bash
# Xem logs trực tiếp
tail -f logs/combined.log

# Chỉ xem errors
tail -f logs/error.log
```

### Xem Lịch Sử

**Dashboard:**
1. Click "📜 Xem lịch sử"
2. Popup hiển thị 20 tasks gần nhất
3. Xem status: done, failed, pending

**API:**
```bash
# Xem 50 tasks gần nhất
curl http://localhost:3000/history?limit=50
```

### Debug Info

**Dashboard:**
- Click "F10" hoặc vào http://localhost:3000/debug

**API:**
```bash
curl http://localhost:3000/debug
```

**Response:**
```json
{
  "server": {
    "uptime": 3600,
    "nodeVersion": "v20.0.0",
    "platform": "win32",
    "memory": {...}
  },
  "project": {
    "name": "E-commerce Website",
    "goals": [...],
    "rules": [...]
  },
  "history": {
    "total": 10,
    "completed": 8,
    "failed": 1,
    "pending": 1,
    "recent": [...]
  }
}
```

---

## 🔧 BƯỚC 6: Quản Lý Dự Án

### Xem Danh Sách Dự Án

**Dashboard:**
- Xem trong card "📁 Dự án của bạn"
- Hiển thị: tên, số mục tiêu, số tasks

**API:**
```bash
curl http://localhost:3000/memory
```

### Chuyển Đổi Dự Án

**Dashboard:**
1. Click "Chọn" trên dự án muốn làm việc
2. Dự án được highlight (màu xanh)
3. Tất cả thao tác áp dụng cho dự án này

**Note:** Hiện tại chỉ hỗ trợ 1 dự án active. Version 1.2.0 sẽ hỗ trợ multi-project.

### Reset Dự Án

**Dashboard:**
1. Click "🔄 Reset memory"
2. Confirm "Có"
3. Tất cả lịch sử bị xóa
4. Dự án về trạng thái ban đầu

**API:**
```bash
curl -X POST http://localhost:3000/memory/reset
```

**⚠️ Cảnh báo:** Không thể undo!

---

## 📚 BƯỚC 7: Học Tập & Tài Liệu

### Truy Cập Tài Liệu

**Dashboard:**
- Scroll xuống "📚 Tài liệu học tập"
- Click vào bất kỳ tài liệu nào
- Tài liệu mở trong tab mới

**8 tài liệu chính:**
1. **README** - Hướng dẫn tổng quan
2. **Quick Start** - Bắt đầu trong 5 phút
3. **API Docs** - Tài liệu API đầy đủ
4. **AutoHotkey** - Tích hợp AutoHotkey
5. **Docker** - Deploy với Docker
6. **FAQ** - 50+ câu hỏi thường gặp
7. **Security** - Bảo mật
8. **Roadmap** - Kế hoạch tương lai

### Đọc Offline

**Clone docs:**
```bash
# Tất cả docs đã có trong thư mục
ls *.md

# Mở bằng editor
code README.md
```

---

## 🎮 BƯỚC 8: Tích Hợp AutoHotkey

### Cài Đặt AutoHotkey

**Download:**
1. Vào https://www.autohotkey.com/
2. Download AutoHotkey v2.0
3. Chạy installer
4. Verify: `autohotkey --version`

### Chạy Script

**Cách 1: Double-click**
```
Double-click file: kiro-brain.ahk
```

**Cách 2: Command line**
```bash
autohotkey kiro-brain.ahk
```

**Verify:**
- Xem system tray có icon AutoHotkey
- Nhấn F8 → Popup "Kiro IDE is not running!" (nếu chưa mở Kiro)

### Sử Dụng Hotkeys

**F8 - Xin task tiếp theo:**
1. Mở Kiro IDE
2. Nhấn F8
3. Kiro mở command palette
4. Gõ "Kiro: Request Next Task"
5. Enter
6. Kiro gọi API và nhận prompt

**F9 - Báo cáo kết quả:**
1. Sau khi hoàn thành task
2. Nhấn F9
3. Kiro mở command palette
4. Gõ "Kiro: Report Task Result"
5. Enter
6. Kiro gửi kết quả lên server

**F10 - Debug info:**
- Nhấn F10
- Browser mở http://localhost:3000/debug

**F11 - History:**
- Nhấn F11
- Browser mở http://localhost:3000/history

**Ctrl+F8 - Reset memory:**
- Nhấn Ctrl+F8
- Confirm "Yes"
- Memory được reset

**Ctrl+F10 - Check server:**
- Nhấn Ctrl+F10
- Popup hiển thị server status

---

## 🐛 BƯỚC 9: Troubleshooting

### Server không khởi động

**Lỗi:**
```
Error: MEGALLM_API_KEY chưa được cấu hình
```

**Fix:**
1. Check file `.env` có tồn tại
2. Check `MEGALLM_API_KEY=...` có trong `.env`
3. Restart server

**Lỗi:**
```
Error: Port 3000 already in use
```

**Fix:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Hoặc đổi port
# Sửa .env: PORT=3001
```

### Dashboard không mở

**Lỗi:** "This site can't be reached"

**Fix:**
1. Check server có chạy: `curl http://localhost:3000/health`
2. Start server: `npm run dev`
3. Clear browser cache
4. Thử browser khác

### LLM request failed

**Lỗi:** "LLM request failed after 3 attempts"

**Nguyên nhân:**
- API key không hợp lệ
- Hết quota
- Network issue

**Fix:**
1. Check API key trong `.env`
2. Check balance tại https://ai.megallm.io
3. Check internet connection
4. Xem logs: `logs/error.log`

### AutoHotkey không hoạt động

**Lỗi:** Nhấn F8 không có gì xảy ra

**Fix:**
1. Check AutoHotkey có chạy: `Get-Process | Where-Object {$_.Name -like "*autohotkey*"}`
2. Double-click lại `kiro-brain.ahk`
3. Check Kiro IDE có đang chạy
4. Check server có đang chạy

---

## 💡 BƯỚC 10: Tips & Best Practices

### Tips

**1. Bookmark Dashboard**
- Thêm http://localhost:3000 vào bookmarks
- Truy cập nhanh

**2. Multiple Terminals**
- Terminal 1: Server (`npm run dev`)
- Terminal 2: Commands (curl, git, etc.)

**3. Git Workflow**
```bash
# Sau mỗi task hoàn thành
git add .
git commit -m "feat: complete task X"
```

**4. Backup Memory**
```bash
# Backup trước khi reset
cp data/memory.json backup/memory-$(date +%Y%m%d).json
```

**5. Monitor Logs**
```bash
# Terminal riêng để xem logs
tail -f logs/combined.log
```

### Best Practices

**1. Mục tiêu rõ ràng**
- Viết mục tiêu cụ thể, đo lường được
- Ví dụ: "Xây dựng REST API với 5 endpoints" thay vì "Làm API"

**2. Quy tắc nhất quán**
- Định nghĩa coding standards từ đầu
- Tuân thủ xuyên suốt dự án

**3. Báo cáo chi tiết**
- Khi báo cáo kết quả, viết rõ ràng
- Ví dụ: "Đã tạo User model với validation, tests passed" thay vì "Xong"

**4. Review trước khi accept**
- Đọc kỹ prompt từ AI
- Đảm bảo hiểu rõ yêu cầu
- Hỏi lại nếu không rõ

**5. Test thường xuyên**
- Test sau mỗi task
- Đảm bảo code chạy được
- Fix bugs ngay

---

## 🎉 Kết Luận

Bạn đã học:
- ✅ Cách khởi động server
- ✅ Cách sử dụng Dashboard
- ✅ Cách tạo và quản lý dự án
- ✅ Workflow cơ bản
- ✅ Monitoring và debug
- ✅ Tích hợp AutoHotkey
- ✅ Troubleshooting
- ✅ Tips & best practices

**Bắt đầu ngay:**
```bash
npm run dev
# Mở http://localhost:3000
# Click "➕ Tạo dự án mới"
# Bắt đầu coding!
```

**Cần help?**
- Đọc FAQ.md
- Xem DASHBOARD_GUIDE.md
- Tạo GitHub Issue

**Happy coding! 🚀**

---

**Version:** 1.0.0  
**Last Updated:** 2025-11-17
