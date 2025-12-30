# 📡 API Reference

Complete API documentation cho auto-dev-brain server.

**Base URL:** `http://localhost:3000`

---

## 🏥 Health & Debug

### GET /health

Health check với thông tin chi tiết về server và LLM.

**Request:**
```http
GET /health
```

**Response:** `200 OK`
```json
{
  "status": "ok",
  "time": "2025-11-17T10:00:00.000Z",
  "uptime": 3600.5,
  "memory": {
    "project": "auto-dev-brain",
    "historyCount": 10,
    "goalsCount": 3
  },
  "llm": {
    "status": "ok",
    "model": "gpt-4",
    "baseURL": "https://ai.megallm.io/v1",
    "response": "Hello"
  }
}
```

**Errors:**
- `500` - Server error

---

### GET /debug

Debug information chi tiết về server, project, history, environment.

**Request:**
```http
GET /debug
```

**Response:** `200 OK`
```json
{
  "server": {
    "uptime": 3600.5,
    "nodeVersion": "v18.0.0",
    "platform": "win32",
    "memory": {
      "rss": 50000000,
      "heapTotal": 20000000,
      "heapUsed": 15000000
    }
  },
  "project": {
    "name": "auto-dev-brain",
    "goals": ["Goal 1", "Goal 2"],
    "rules": ["Rule 1", "Rule 2"],
    "createdAt": "2025-11-17T00:00:00.000Z",
    "updatedAt": "2025-11-17T10:00:00.000Z"
  },
  "history": {
    "total": 10,
    "completed": 8,
    "failed": 1,
    "pending": 1,
    "recent": [...]
  },
  "env": {
    "port": 3000,
    "llmProvider": "megallm",
    "llmModel": "gpt-4",
    "llmBaseUrl": "https://ai.megallm.io/v1"
  }
}
```

---

## 💾 Memory Management

### GET /memory

Lấy toàn bộ memory (project info + history).

**Request:**
```http
GET /memory
```

**Response:** `200 OK`
```json
{
  "project": "My Project",
  "goals": [
    "Goal 1",
    "Goal 2"
  ],
  "rules": [
    "Rule 1",
    "Rule 2"
  ],
  "history": [
    {
      "id": "uuid-1",
      "step": 1,
      "promptForKiro": "...",
      "status": "done",
      "createdAt": "...",
      "finishedAt": "..."
    }
  ],
  "createdAt": "2025-11-17T00:00:00.000Z",
  "updatedAt": "2025-11-17T10:00:00.000Z"
}
```

---

### POST /memory/init

Khởi tạo hoặc cập nhật memory (project, goals, rules).

**Request:**
```http
POST /memory/init
Content-Type: application/json

{
  "project": "E-commerce API",
  "goals": [
    "Xây dựng REST API",
    "Tích hợp PostgreSQL",
    "Authentication với JWT"
  ],
  "rules": [
    "Code phải có JSDoc comments",
    "Tuân thủ REST best practices",
    "Error handling đầy đủ"
  ]
}
```

**Response:** `200 OK`
```json
{
  "project": "E-commerce API",
  "goals": [...],
  "rules": [...],
  "history": [],
  "createdAt": "...",
  "updatedAt": "..."
}
```

**Validation:**
- `project` - string (optional)
- `goals` - array of strings (optional)
- `rules` - array of strings (optional)

**Errors:**
- `400` - Validation failed
- `500` - Server error

---

### POST /memory/reset

Reset memory về trạng thái ban đầu (xóa toàn bộ history).

**Request:**
```http
POST /memory/reset
```

**Response:** `200 OK`
```json
{
  "project": "Unnamed Project",
  "goals": [],
  "rules": [],
  "history": [],
  "createdAt": "2025-11-17T10:00:00.000Z",
  "updatedAt": "2025-11-17T10:00:00.000Z"
}
```

**⚠️ Warning:** Hành động này không thể hoàn tác!

---

## 📜 History

### GET /history

Lấy history với pagination.

**Request:**
```http
GET /history?limit=50
```

**Query Parameters:**
- `limit` - number (default: 50, max: 100)

**Response:** `200 OK`
```json
{
  "total": 100,
  "limit": 50,
  "items": [
    {
      "id": "uuid-1",
      "step": 1,
      "createdAt": "2025-11-17T09:00:00.000Z",
      "promptForKiro": "Tạo UserController với CRUD",
      "kiroSummaryBefore": "...",
      "lastPrompt": null,
      "lastResult": null,
      "status": "done",
      "resultSummary": "Đã tạo UserController thành công",
      "kiroSummaryAfter": "...",
      "finishedAt": "2025-11-17T09:05:00.000Z"
    }
  ]
}
```

---

## 🤖 MCP Endpoints

### POST /mcp/next-prompt

Generate prompt tiếp theo từ LLM dựa trên context hiện tại.

**Request:**
```http
POST /mcp/next-prompt
Content-Type: application/json

{
  "project": "E-commerce API",
  "kiroSummary": "Đã tạo xong models, đang ở controllers",
  "lastPrompt": "Tạo UserController với CRUD",
  "lastResult": "Đã tạo UserController thành công với 5 methods"
}
```

**Request Body:**
- `project` - string (optional) - Tên project
- `kiroSummary` - string (optional) - Tóm tắt trạng thái IDE
- `lastPrompt` - string (optional) - Prompt trước đó
- `lastResult` - string (optional) - Kết quả của prompt trước

**Response:** `200 OK`
```json
{
  "stepId": "550e8400-e29b-41d4-a716-446655440000",
  "prompt": "Tạo UserService để xử lý business logic cho User. Bao gồm: validateUser, hashPassword, generateToken, và các helper methods cần thiết. Đảm bảo error handling đầy đủ.",
  "step": 11
}
```

**Validation:**
- `lastPrompt` - max 10,000 chars
- `lastResult` - max 50,000 chars

**Errors:**
- `400` - Validation failed
- `500` - LLM request failed

**Notes:**
- Tự động tạo history entry với status "pending"
- Gọi MegaLLM để generate prompt
- Retry 3 lần nếu LLM fail
- Timeout: 30 seconds

---

### POST /mcp/report-result

Báo cáo kết quả sau khi hoàn thành nhiệm vụ.

**Request:**
```http
POST /mcp/report-result
Content-Type: application/json

{
  "stepId": "550e8400-e29b-41d4-a716-446655440000",
  "status": "done",
  "resultSummary": "Đã tạo UserService thành công với 5 methods: validateUser, hashPassword, generateToken, refreshToken, revokeToken. Tất cả đều có error handling và JSDoc comments.",
  "kiroSummary": "Project có 15 files, 800 lines of code"
}
```

**Request Body:**
- `stepId` - string (required) - ID từ /mcp/next-prompt
- `status` - enum (optional, default: "done") - "done" | "failed" | "pending" | "skipped"
- `resultSummary` - string (optional) - Tóm tắt kết quả
- `kiroSummary` - string (optional) - Tóm tắt trạng thái IDE sau khi hoàn thành

**Response:** `200 OK`
```json
{
  "success": true,
  "step": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "step": 11,
    "status": "done",
    "promptForKiro": "...",
    "resultSummary": "...",
    "kiroSummaryAfter": "...",
    "finishedAt": "2025-11-17T10:05:00.000Z",
    "createdAt": "2025-11-17T10:00:00.000Z"
  }
}
```

**Validation:**
- `stepId` - required, min 10 chars
- `status` - must be one of: done, failed, pending, skipped

**Errors:**
- `400` - Validation failed
- `404` - Step not found
- `500` - Server error

---

## 🔐 Error Responses

Tất cả errors trả về format:

```json
{
  "error": "Error message",
  "detail": "Detailed error message",
  "details": ["Validation error 1", "Validation error 2"]
}
```

**HTTP Status Codes:**
- `200` - Success
- `400` - Bad Request (validation failed)
- `404` - Not Found
- `500` - Internal Server Error

---

## 📊 Rate Limits

Hiện tại chưa có rate limiting. Sẽ được thêm trong version tương lai.

**Recommended limits:**
- `/mcp/next-prompt` - 10 requests/minute
- `/mcp/report-result` - 20 requests/minute
- Other endpoints - 100 requests/minute

---

## 🔄 Workflow Example

### Complete dev cycle

```bash
# 1. Init project
curl -X POST http://localhost:3000/memory/init \
  -H "Content-Type: application/json" \
  -d '{
    "project": "E-commerce API",
    "goals": ["Build REST API", "Add auth"],
    "rules": ["Use JSDoc", "Error handling"]
  }'

# 2. Get first prompt
curl -X POST http://localhost:3000/mcp/next-prompt \
  -H "Content-Type: application/json" \
  -d '{
    "project": "E-commerce API",
    "kiroSummary": "Empty project"
  }'

# Response: { "stepId": "abc-123", "prompt": "..." }

# 3. Report result
curl -X POST http://localhost:3000/mcp/report-result \
  -H "Content-Type: application/json" \
  -d '{
    "stepId": "abc-123",
    "status": "done",
    "resultSummary": "Completed successfully"
  }'

# 4. Get next prompt
curl -X POST http://localhost:3000/mcp/next-prompt \
  -H "Content-Type: application/json" \
  -d '{
    "lastPrompt": "...",
    "lastResult": "Completed successfully"
  }'

# 5. Repeat steps 3-4...
```

---

## 🧪 Testing

Test tất cả endpoints:

```bash
npm run test
```

Hoặc test thủ công:

```bash
# Health check
curl http://localhost:3000/health

# Debug info
curl http://localhost:3000/debug

# Get memory
curl http://localhost:3000/memory

# Get history
curl http://localhost:3000/history?limit=10
```

---

## 📝 Notes

- Tất cả timestamps theo ISO 8601 format
- Tất cả responses là JSON
- Content-Type phải là `application/json` cho POST requests
- Server log tất cả requests vào `logs/combined.log`
- Errors được log vào `logs/error.log`

---

**Version:** 1.0.0  
**Last Updated:** 2025-11-17
