![alt text](image.png)# ⚡ Quick Start Guide

Hướng dẫn khởi động nhanh trong 5 phút.

## 🎯 Mục tiêu

Chạy được server auto-dev-brain và test endpoint đầu tiên.

## 📋 Checklist

- [ ] Node.js đã cài đặt (>= 16.x)
- [ ] npm đã cài đặt (>= 8.x)
- [ ] Có MegaLLM API key

## 🚀 5 Bước Nhanh

### 1️⃣ Cài đặt dependencies (30 giây)

```bash
npm install
```

### 2️⃣ Cấu hình .env (1 phút)

```bash
# Windows
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

Mở `.env` và sửa dòng này:
```env
MEGALLM_API_KEY=sk-mega-xxxxxxxxxxxxxxxx
```

**Lấy API key:** https://ai.megallm.io → API Keys → Create New

### 3️⃣ Verify setup (10 giây)

```bash
npm run verify
```

Phải thấy: `✅ All checks passed!`

### 4️⃣ Khởi động server (5 giây)

```bash
npm run dev
```

Phải thấy:
```
🚀 Auto-dev brain server started on http://localhost:3000
```

### 5️⃣ Test endpoint (5 giây)

Mở browser: http://localhost:3000/health

Hoặc dùng curl:
```bash
curl http://localhost:3000/health
```

Phải thấy:
```json
{
  "status": "ok",
  "time": "...",
  "llm": {"status": "ok"}
}
```

## ✅ Xong!

Server đã chạy thành công. Bây giờ bạn có thể:

### Test thêm endpoints

```bash
# Xem memory
curl http://localhost:3000/memory

# Xem debug info
curl http://localhost:3000/debug

# Init project
curl -X POST http://localhost:3000/memory/init \
  -H "Content-Type: application/json" \
  -d '{"project":"My Project","goals":["Goal 1"]}'
```

### Tích hợp với Kiro IDE

Xem hướng dẫn chi tiết trong [README.md](README.md) phần "Tích hợp với Kiro IDE".

### Sử dụng AutoHotkey

1. Cài AutoHotkey v2.0+
2. Tạo file `kiro-brain.ahk` (xem README.md)
3. Chạy script
4. Nhấn F8 trong Kiro để xin prompt
5. Nhấn F9 để báo cáo kết quả

## 🐛 Gặp vấn đề?

### npm không tìm thấy
→ Cài Node.js: https://nodejs.org/

### Port 3000 đã được sử dụng
→ Đổi PORT trong .env thành 3001

### MEGALLM_API_KEY chưa cấu hình
→ Kiểm tra file .env có dòng MEGALLM_API_KEY=...

### LLM request failed
→ Kiểm tra API key có đúng không
→ Kiểm tra balance tại https://ai.megallm.io

## 📚 Đọc thêm

- [README.md](README.md) - Tài liệu đầy đủ
- [INSTALL.md](INSTALL.md) - Hướng dẫn cài đặt chi tiết
- [CHANGELOG.md](CHANGELOG.md) - Lịch sử thay đổi

## 💡 Tips

- Dùng `npm run test` để test tất cả endpoints
- Dùng `npm run clean` để xóa logs
- Dùng `npm run reset-memory` để reset dự án
- Xem logs trong `logs/combined.log`
- Xem errors trong `logs/error.log`

---

**Happy coding! 🎉**
