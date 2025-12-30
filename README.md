# 🧠 Auto-Dev Brain

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

Server NodeJS dùng **MegaLLM** để tự động sinh prompt cho **Kiro IDE** - giúp phát triển dự án liên tục 24/7 với sự hỗ trợ của AI.

🎨 **[Dashboard](http://localhost:3000)** | 📚 **[Documentation](#-documentation)** | 🚀 **[Quick Start](QUICKSTART.md)** | 🐳 **[Docker](DOCKER.md)** | 🤝 **[Contributing](CONTRIBUTING.md)** | ❓ **[FAQ](FAQ.md)**

## 📋 Tổng quan

Auto-Dev Brain là "bộ não" trung tâm điều phối quá trình phát triển phần mềm tự động:

1. **Nhận context** từ Kiro IDE (trạng thái dự án, code hiện tại)
2. **Phân tích** lịch sử và mục tiêu dự án
3. **Sinh prompt** thông minh cho bước tiếp theo qua MegaLLM
4. **Lưu trữ** lịch sử và kết quả để học hỏi

## 🏗️ Kiến trúc

```
auto-dev-brain/
├── src/
│   ├── index.js           # Express server, routes chính
│   ├── llmClient.js       # Gọi MegaLLM với retry logic
│   ├── memoryStore.js     # Quản lý memory.json (project + history)
│   ├── promptBuilder.js   # Xây dựng prompt tối ưu cho LLM
│   └── utils/
│       ├── logger.js      # Winston logger với file rotation
│       ├── validator.js   # Input validation
│       └── helpers.js     # Common utilities
├── config/
│   └── constants.js       # Centralized constants
├── data/
│   ├── memory.json        # Lưu trữ project info + history
│   └── memory.backup.json # Backup tự động
├── logs/
│   ├── combined.log       # Tất cả logs
│   └── error.log          # Chỉ errors
├── scripts/
│   ├── clean.js           # Clean logs
│   ├── reset-memory.js    # Reset memory
│   └── test-endpoints.js  # Test API
├── .env                   # Config (không commit)
├── .env.example           # Template config
└── package.json
```

## 🚀 Cách chạy

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Cấu hình .env

Copy `.env.example` thành `.env` và điền thông tin:

```env
PORT=3000
NODE_ENV=development
LOG_LEVEL=info

# MegaLLM (BẮT BUỘC)
MEGALLM_API_KEY=your_api_key_here
MEGALLM_BASE_URL=https://ai.megallm.io/v1
MEGALLM_MODEL=gpt-4
```

**Lấy API key:**
- Truy cập https://ai.megallm.io
- Đăng ký/đăng nhập
- Tạo API key mới
- Copy vào `.env`

### 3. Khởi động server

**Development:**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server sẽ chạy tại `http://localhost:3000`

**🎨 Mở Dashboard:**
- Truy cập: http://localhost:3000
- Giao diện web để quản lý dự án, xem logs, tài liệu
- Xem [DASHBOARD_GUIDE.md](DASHBOARD_GUIDE.md) để biết cách sử dụng

## 🔌 Tích hợp với Kiro IDE

### Luồng hoạt động

```
[AutoHotkey F8] → [Kiro IDE] → [MCP] → [POST /mcp/next-prompt]
                                              ↓
                                        [MegaLLM]
                                              ↓
                                    [Trả về prompt mới]
                                              ↓
                                        [Kiro thực hiện]
                                              ↓
[AutoHotkey F9] → [Kiro IDE] → [MCP] → [POST /mcp/report-result]
```

### Cấu hình AutoHotkey

Tạo file `kiro-brain.ahk`:

```autohotkey
; F8: Xin prompt tiếp theo
F8::
{
    ; Kiro sẽ gọi MCP tool để POST /mcp/next-prompt
    ; Nhận prompt mới và thực hiện
    Send, ^+p  ; Mở command palette
    Sleep, 100
    Send, Kiro: Request Next Task
    Send, {Enter}
}

; F9: Báo cáo kết quả
F9::
{
    ; Kiro sẽ gọi MCP tool để POST /mcp/report-result
    ; Gửi kết quả vừa làm xong
    Send, ^+p
    Sleep, 100
    Send, Kiro: Report Task Result
    Send, {Enter}
}
```

### Cấu hình MCP trong Kiro

File `.kiro/settings/mcp.json`:

```json
{
  "mcpServers": {
    "auto-dev-brain": {
      "command": "node",
      "args": ["path/to/auto-dev-brain/src/index.js"],
      "env": {
        "PORT": "3000"
      },
      "disabled": false,
      "autoApprove": ["next-prompt", "report-result"]
    }
  }
}
```

## 📡 API Documentation

### 1. Health Check

```http
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "time": "2025-11-17T10:00:00.000Z",
  "uptime": 3600,
  "memory": {
    "project": "auto-dev-brain",
    "historyCount": 10,
    "goalsCount": 3
  },
  "llm": {
    "status": "ok",
    "model": "gpt-4"
  }
}
```

### 2. Debug Info

```http
GET /debug
```

Trả về thông tin chi tiết về server, project, history, environment.

### 3. Get Memory

```http
GET /memory
```

**Response:**
```json
{
  "project": "My Project",
  "goals": ["Goal 1", "Goal 2"],
  "rules": ["Rule 1", "Rule 2"],
  "history": [...],
  "createdAt": "...",
  "updatedAt": "..."
}
```

### 4. Initialize Memory

```http
POST /memory/init
Content-Type: application/json

{
  "project": "My Awesome Project",
  "goals": [
    "Xây dựng REST API",
    "Tích hợp database",
    "Viết tests"
  ],
  "rules": [
    "Code phải có comments",
    "Tuân thủ ESLint",
    "Test coverage > 80%"
  ]
}
```

### 5. Reset Memory

```http
POST /memory/reset
```

Reset memory về trạng thái ban đầu (xóa toàn bộ history).

### 6. Get History

```http
GET /history?limit=50
```

**Response:**
```json
{
  "total": 100,
  "limit": 50,
  "items": [...]
}
```

### 7. Next Prompt (MCP)

```http
POST /mcp/next-prompt
Content-Type: application/json

{
  "project": "My Project",
  "kiroSummary": "Đã tạo xong models, đang ở controllers",
  "lastPrompt": "Tạo UserController với CRUD",
  "lastResult": "Đã tạo UserController thành công"
}
```

**Response:**
```json
{
  "stepId": "uuid-here",
  "prompt": "Tạo UserService để xử lý business logic...",
  "step": 11
}
```

### 8. Report Result (MCP)

```http
POST /mcp/report-result
Content-Type: application/json

{
  "stepId": "uuid-here",
  "status": "done",
  "resultSummary": "Đã tạo UserService thành công với 5 methods",
  "kiroSummary": "Project có 10 files, 500 lines"
}
```

**Response:**
```json
{
  "success": true,
  "step": {
    "id": "uuid-here",
    "status": "done",
    "finishedAt": "..."
  }
}
```

## 🛠️ Scripts

### Clean logs

```bash
npm run clean
```

Xóa tất cả file logs.

### Reset memory

```bash
npm run reset-memory
```

Reset memory.json về trạng thái ban đầu.

### Test endpoints

```bash
npm run test
```

Test các endpoints cơ bản (không test LLM).

## 📊 Logging

Logs được lưu trong thư mục `logs/`:

- `combined.log` - Tất cả logs (info, warn, error)
- `error.log` - Chỉ errors

**Log rotation:**
- Max size: 10MB
- Max files: 7 days

**Log levels:**
- `error` - Lỗi nghiêm trọng
- `warn` - Cảnh báo
- `info` - Thông tin chung
- `debug` - Chi tiết debug

Cấu hình log level trong `.env`:
```env
LOG_LEVEL=info  # hoặc debug, warn, error
```

## 🔒 Error Handling

Server có error handling toàn diện:

1. **Input validation** - Validate tất cả request body
2. **LLM retry logic** - Tự động retry 3 lần nếu LLM fail
3. **Safe JSON operations** - Backup tự động trước khi ghi
4. **Graceful shutdown** - Cleanup khi tắt server
5. **Error boundaries** - Không crash toàn bộ server nếu 1 route lỗi

## 🐛 Troubleshooting

### Server không khởi động

**Lỗi:** `MEGALLM_API_KEY chưa được cấu hình`

**Giải pháp:** Kiểm tra file `.env` có đúng API key chưa.

---

**Lỗi:** `Port 3000 already in use`

**Giải pháp:** 
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Hoặc đổi port trong .env
PORT=3001
```

### LLM request failed

**Lỗi:** `LLM request failed after 3 attempts`

**Nguyên nhân:**
- API key không hợp lệ
- Hết quota
- Network issue
- MegaLLM service down

**Giải pháp:**
1. Kiểm tra API key
2. Kiểm tra balance tại https://ai.megallm.io
3. Kiểm tra network connection
4. Xem logs chi tiết trong `logs/error.log`

### Memory.json bị corrupt

**Lỗi:** `Lỗi đọc memory.json`

**Giải pháp:** Server tự động restore từ `memory.backup.json`. Nếu vẫn lỗi:

```bash
npm run reset-memory
```

### AutoHotkey không hoạt động

**Kiểm tra:**
1. AutoHotkey đã cài đặt chưa?
2. Script `.ahk` đã chạy chưa?
3. Kiro IDE đã cấu hình MCP chưa?
4. Server đang chạy chưa? (`GET /health`)

## 📈 Performance

**Metrics:**
- LLM latency: ~2-5s (tùy model)
- Memory operations: <10ms
- Request handling: <50ms (không tính LLM)

**Optimization:**
- History được trim xuống 100 entries
- Logs rotation tự động
- Backup chỉ khi cần
- Connection pooling cho LLM

## 🔄 Workflow Example

### Khởi tạo dự án mới

```bash
# 1. Init memory
curl -X POST http://localhost:3000/memory/init \
  -H "Content-Type: application/json" \
  -d '{
    "project": "E-commerce API",
    "goals": [
      "Xây dựng REST API cho e-commerce",
      "Tích hợp PostgreSQL",
      "Authentication với JWT",
      "Payment gateway integration"
    ],
    "rules": [
      "Code phải có JSDoc comments",
      "Tuân thủ REST best practices",
      "Error handling đầy đủ",
      "Test coverage > 80%"
    ]
  }'

# 2. Bắt đầu dev loop
# - Nhấn F8 trong Kiro → Nhận prompt đầu tiên
# - Kiro thực hiện task
# - Nhấn F9 → Báo cáo kết quả
# - Nhấn F8 → Nhận prompt tiếp theo
# - Lặp lại...
```

### Xem tiến độ

```bash
# Xem debug info
curl http://localhost:3000/debug

# Xem history
curl http://localhost:3000/history?limit=10
```

## 📚 Documentation

### Getting Started
- **[README.md](README.md)** - Main documentation (you are here)
- **[QUICKSTART.md](QUICKSTART.md)** - 5-minute quick start guide
- **[docs/INSTALL.md](docs/INSTALL.md)** - Detailed installation guide
- **[docs/HUONG_DAN_SU_DUNG.md](docs/HUONG_DAN_SU_DUNG.md)** - Complete usage guide (Vietnamese)
- **[docs/FAQ.md](docs/FAQ.md)** - Frequently asked questions

### Features & Integration
- **[docs/API.md](docs/API.md)** - Complete API reference
- **[docs/AUTOHOTKEY_GUIDE.md](docs/AUTOHOTKEY_GUIDE.md)** - AutoHotkey integration guide
- **[docs/AUTOPILOT_GUIDE.md](docs/AUTOPILOT_GUIDE.md)** - Auto-Pilot mode guide
- **[docs/AUTOPILOT_REAL.md](docs/AUTOPILOT_REAL.md)** - Real Kiro control guide
- **[docs/SCREEN_SCAN_GUIDE.md](docs/SCREEN_SCAN_GUIDE.md)** - Screen scan mode guide
- **[docs/DASHBOARD_GUIDE.md](docs/DASHBOARD_GUIDE.md)** - Dashboard usage guide
- **[docs/BATCH_FILES_GUIDE.md](docs/BATCH_FILES_GUIDE.md)** - Batch files guide

### Deployment
- **[docs/DOCKER.md](docs/DOCKER.md)** - Docker deployment guide
- **[docs/DEPLOYMENT_CHECKLIST.md](docs/DEPLOYMENT_CHECKLIST.md)** - Production deployment checklist

### Development
- **[docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)** - How to contribute
- **[docs/CHANGELOG.md](docs/CHANGELOG.md)** - Version history
- **[docs/ROADMAP.md](docs/ROADMAP.md)** - Future plans
- **[docs/SECURITY.md](docs/SECURITY.md)** - Security policy

### Project Info
- **[docs/PROJECT_SUMMARY.md](docs/PROJECT_SUMMARY.md)** - Project overview
- **[LICENSE](LICENSE)** - MIT License

---

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

**Roadmap:** Check [ROADMAP.md](ROADMAP.md) for planned features:
- [ ] Web UI dashboard
- [ ] Multiple LLM providers
- [ ] Database integration
- [ ] Rate limiting & caching
- [ ] Multi-project support
- [ ] Team collaboration

## 📝 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Credits

- **MegaLLM** - AI Gateway (https://ai.megallm.io)
- **Kiro IDE** - AI-powered IDE
- **OpenAI SDK** - LLM client
- **Winston** - Logging
- **Express** - Web framework

## 🌟 Star History

If you find this project useful, please consider giving it a star! ⭐

## 📧 Contact

- **Issues:** [GitHub Issues](https://github.com/your-repo/issues)
- **Discussions:** [GitHub Discussions](https://github.com/your-repo/discussions)
- **Security:** See [SECURITY.md](SECURITY.md)

---

**Made with ❤️ for autonomous development**

**Version:** 1.0.0 | **Last Updated:** 2025-11-17
