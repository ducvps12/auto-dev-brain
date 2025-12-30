# 🚀 Hướng dẫn cài đặt nhanh

## Yêu cầu hệ thống

- **Node.js** >= 16.x
- **npm** >= 8.x
- **Windows** (hoặc Linux/Mac)

## Các bước cài đặt

### 1. Kiểm tra Node.js

```bash
node --version
npm --version
```

Nếu chưa có Node.js, tải tại: https://nodejs.org/

### 2. Cài đặt dependencies

```bash
npm install
```

Sẽ cài đặt:
- express (web framework)
- cors (CORS middleware)
- dotenv (environment variables)
- uuid (unique IDs)
- openai (LLM client)
- winston (logging)

### 3. Cấu hình .env

```bash
# Copy template
copy .env.example .env

# Hoặc trên Linux/Mac
cp .env.example .env
```

Mở `.env` và điền:

```env
PORT=3000
MEGALLM_API_KEY=sk-mega-xxxxxxxxxxxxxxxx
MEGALLM_MODEL=gpt-4
```

**Lấy API key:**
1. Truy cập https://ai.megallm.io
2. Đăng ký/đăng nhập
3. Vào "API Keys" → "Create New Key"
4. Copy key và paste vào `.env`

### 4. Khởi động server

```bash
npm run dev
```

Bạn sẽ thấy:
```
🚀 Auto-dev brain server started on http://localhost:3000
Environment: development
LLM Provider: MegaLLM (gpt-4)
```

### 5. Test server

Mở browser hoặc dùng curl:

```bash
curl http://localhost:3000/health
```

Kết quả:
```json
{
  "status": "ok",
  "time": "2025-11-17T...",
  "uptime": 5.2,
  "memory": {...},
  "llm": {"status": "ok"}
}
```

## Troubleshooting

### Lỗi: npm không tìm thấy

**Windows:**
1. Cài đặt Node.js từ https://nodejs.org/
2. Restart terminal
3. Chạy lại `npm install`

### Lỗi: MEGALLM_API_KEY chưa cấu hình

Kiểm tra:
1. File `.env` có tồn tại không?
2. Có dòng `MEGALLM_API_KEY=...` không?
3. API key có đúng format không? (bắt đầu bằng `sk-mega-`)

### Lỗi: Port 3000 đã được sử dụng

Đổi port trong `.env`:
```env
PORT=3001
```

Hoặc kill process đang dùng port 3000:

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
lsof -ti:3000 | xargs kill -9
```

## Cài đặt AutoHotkey (Optional)

Để dùng F8/F9 automation:

1. Tải AutoHotkey: https://www.autohotkey.com/
2. Cài đặt AutoHotkey v2.0+
3. Tạo file `kiro-brain.ahk` (xem README.md)
4. Double-click để chạy script

## Kiểm tra cài đặt thành công

Chạy test script:

```bash
npm run test
```

Nếu thấy tất cả tests pass → Cài đặt thành công! ✅

## Next Steps

1. Đọc [README.md](README.md) để hiểu cách sử dụng
2. Cấu hình Kiro IDE MCP (xem README.md)
3. Khởi tạo project: `POST /memory/init`
4. Bắt đầu dev loop với F8/F9

---

**Cần hỗ trợ?** Xem phần Troubleshooting trong README.md
