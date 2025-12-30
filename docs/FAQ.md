# ❓ Frequently Asked Questions (FAQ)

Câu hỏi thường gặp về Auto-Dev Brain.

---

## 🚀 Getting Started

### Q: Auto-Dev Brain là gì?

**A:** Auto-Dev Brain là một server NodeJS sử dụng AI (MegaLLM) để tự động sinh prompt cho Kiro IDE, giúp phát triển phần mềm liên tục 24/7 với sự hỗ trợ của AI.

### Q: Tôi cần gì để bắt đầu?

**A:** Bạn cần:
1. Node.js 18+ và npm
2. MegaLLM API key (miễn phí tại https://ai.megallm.io)
3. Kiro IDE (tùy chọn, để tích hợp)
4. AutoHotkey (tùy chọn, để automation)

### Q: Mất bao lâu để setup?

**A:** Khoảng 5-10 phút:
```bash
npm install
cp .env.example .env
# Edit .env với API key
npm run dev
```

---

## 🔧 Configuration

### Q: Làm sao lấy MegaLLM API key?

**A:**
1. Truy cập https://ai.megallm.io
2. Đăng ký/đăng nhập
3. Vào "API Keys" → "Create New Key"
4. Copy key và paste vào `.env`:
   ```env
   MEGALLM_API_KEY=sk-mega-your-key-here
   ```

### Q: Tôi có thể dùng OpenAI thay vì MegaLLM không?

**A:** Có! MegaLLM là gateway hỗ trợ nhiều providers. Bạn chỉ cần đổi model:
```env
MEGALLM_MODEL=gpt-4        # OpenAI
MEGALLM_MODEL=claude-3     # Anthropic
MEGALLM_MODEL=gemini-pro   # Google
```

### Q: Port 3000 đã bị chiếm, làm sao đổi?

**A:** Sửa trong `.env`:
```env
PORT=3001  # Hoặc port khác
```

---

## 🐛 Troubleshooting

### Q: Server không khởi động được?

**A:** Kiểm tra:
1. Node.js version: `node --version` (cần 18+)
2. Dependencies: `npm install`
3. API key: Check `.env` file
4. Port: Đổi PORT nếu bị conflict
5. Logs: Xem `logs/error.log`

### Q: "MEGALLM_API_KEY chưa được cấu hình"?

**A:** 
1. Kiểm tra file `.env` có tồn tại không
2. Kiểm tra `MEGALLM_API_KEY=...` có trong `.env`
3. Restart server sau khi sửa `.env`

### Q: LLM request failed?

**A:** Nguyên nhân có thể:
- API key không hợp lệ → Check key
- Hết quota → Check balance tại https://ai.megallm.io
- Network issue → Check internet connection
- Service down → Check MegaLLM status

**Debug:**
```bash
# Test API key
curl -X POST http://localhost:3000/mcp/next-prompt \
  -H "Content-Type: application/json" \
  -d '{"project":"test"}'
```

### Q: Memory.json bị corrupt?

**A:** Server tự động restore từ backup:
1. Check `data/memory.backup.json`
2. Nếu vẫn lỗi: `npm run reset-memory`
3. Hoặc xóa `data/memory.json` và restart

---

## 🎯 Usage

### Q: Làm sao để xin prompt tiếp theo?

**A:** 3 cách:

**1. API call:**
```bash
curl -X POST http://localhost:3000/mcp/next-prompt \
  -H "Content-Type: application/json" \
  -d '{
    "project": "My Project",
    "kiroSummary": "Current state...",
    "lastPrompt": "Previous task...",
    "lastResult": "Task completed"
  }'
```

**2. Kiro IDE:** Nhấn F8 (với AutoHotkey)

**3. Web UI:** (Coming soon)

### Q: Làm sao báo cáo kết quả?

**A:**
```bash
curl -X POST http://localhost:3000/mcp/report-result \
  -H "Content-Type: application/json" \
  -d '{
    "stepId": "uuid-from-previous-step",
    "status": "done",
    "resultSummary": "Task completed successfully"
  }'
```

### Q: Xem lịch sử thực hiện ở đâu?

**A:**
```bash
# API
curl http://localhost:3000/history

# Debug info
curl http://localhost:3000/debug

# Logs
cat logs/combined.log
```

---

## 🔄 Integration

### Q: Tích hợp với Kiro IDE như thế nào?

**A:** Xem chi tiết trong `AUTOHOTKEY_GUIDE.md`:
1. Cấu hình MCP trong `.kiro/settings/mcp.json`
2. Tạo AutoHotkey script
3. Nhấn F8 để xin prompt, F9 để báo cáo

### Q: Có thể dùng với VS Code không?

**A:** Hiện tại chỉ hỗ trợ Kiro IDE. Nhưng bạn có thể:
1. Gọi API trực tiếp từ VS Code extension
2. Dùng REST Client extension
3. Tạo custom integration

### Q: Có thể chạy nhiều projects cùng lúc không?

**A:** Hiện tại chỉ hỗ trợ 1 project. Để chạy nhiều projects:
1. Chạy nhiều instances trên các ports khác nhau
2. Hoặc đợi version 1.2.0 (multi-project support)

---

## 📊 Performance

### Q: Server tốn bao nhiêu RAM?

**A:** Khoảng 50-100MB tùy workload.

### Q: LLM response mất bao lâu?

**A:** 2-5 giây tùy model:
- GPT-3.5: ~2s
- GPT-4: ~3-5s
- Claude: ~3s
- Gemini: ~2-3s

### Q: Có giới hạn số requests không?

**A:** 
- Server: Không giới hạn
- MegaLLM: Tùy plan (check tại https://ai.megallm.io)
- Có thể thêm rate limiting nếu cần

---

## 💰 Cost

### Q: Auto-Dev Brain có miễn phí không?

**A:** 
- Code: Miễn phí, open source (MIT license)
- MegaLLM: Có free tier, sau đó pay-as-you-go
- Hosting: Tùy bạn (local, VPS, cloud)

### Q: Chi phí MegaLLM là bao nhiêu?

**A:** Xem pricing tại https://ai.megallm.io/pricing
- Free tier: 100 requests/day
- Pay-as-you-go: $0.002-0.06 per request (tùy model)

### Q: Làm sao giảm chi phí?

**A:**
1. Dùng model rẻ hơn (GPT-3.5 thay vì GPT-4)
2. Giảm temperature (ít random hơn)
3. Cache responses
4. Batch requests

---

## 🔒 Security

### Q: API key có an toàn không?

**A:** 
- Lưu trong `.env` (không commit lên Git)
- Server chỉ chạy local (không expose ra internet)
- Nếu deploy: dùng HTTPS + environment variables

### Q: Memory.json có chứa dữ liệu nhạy cảm không?

**A:** Không, chỉ chứa:
- Project name
- Goals và rules
- History (prompts và results)
- Không có code, passwords, API keys

### Q: Logs có an toàn không?

**A:**
- Logs không chứa API keys
- Logs rotate sau 7 ngày
- Nếu lo lắng: xóa logs thường xuyên với `npm run clean`

---

## 🚀 Deployment

### Q: Deploy lên production như thế nào?

**A:** Xem `DEPLOYMENT_CHECKLIST.md`. Tóm tắt:
1. Setup VPS (DigitalOcean, AWS, etc.)
2. Install Node.js
3. Clone repo
4. Configure `.env`
5. Run with PM2: `pm2 start src/index.js`

### Q: Có hỗ trợ Docker không?

**A:** Có! Xem `DOCKER.md`:
```bash
docker-compose up -d
```

### Q: Chạy 24/7 như thế nào?

**A:** Dùng process manager:

**PM2:**
```bash
npm install -g pm2
pm2 start src/index.js --name auto-dev-brain
pm2 save
pm2 startup
```

**Docker:**
```bash
docker-compose up -d
```

---

## 🔄 Updates

### Q: Làm sao update lên version mới?

**A:**
```bash
git pull
npm install
npm run verify
npm run dev
```

### Q: Có breaking changes không?

**A:** Xem `CHANGELOG.md` trước khi update. Major versions (2.0, 3.0) có thể có breaking changes.

### Q: Backup data trước khi update?

**A:**
```bash
# Backup memory
cp data/memory.json backup/

# Backup logs
cp -r logs backup/
```

---

## 🤝 Contributing

### Q: Làm sao contribute?

**A:** Xem `CONTRIBUTING.md`:
1. Fork repo
2. Create branch
3. Make changes
4. Submit PR

### Q: Tôi có ý tưởng feature mới?

**A:** Tuyệt! Tạo GitHub Issue với template "Feature Request".

### Q: Tìm thấy bug?

**A:** Báo cáo qua GitHub Issues với template "Bug Report".

---

## 📚 Resources

### Q: Tài liệu ở đâu?

**A:**
- **README.md** - Tổng quan
- **QUICKSTART.md** - Bắt đầu nhanh
- **API.md** - API reference
- **INSTALL.md** - Cài đặt chi tiết
- **AUTOHOTKEY_GUIDE.md** - Tích hợp AutoHotkey
- **DOCKER.md** - Docker deployment

### Q: Có video hướng dẫn không?

**A:** Chưa có. Contributions welcome!

### Q: Có Discord/Slack không?

**A:** Chưa có. Dùng GitHub Discussions để thảo luận.

---

## 🎓 Advanced

### Q: Customize prompt generation?

**A:** Sửa `src/promptBuilder.js`:
```javascript
export function buildNextPrompt(memory, context) {
  // Custom logic here
  return `Your custom prompt...`;
}
```

### Q: Thêm LLM provider mới?

**A:** Sửa `src/llmClient.js`:
```javascript
// Add new provider
if (provider === 'custom') {
  // Custom API call
}
```

### Q: Tích hợp với database?

**A:** Thay `memoryStore.js`:
```javascript
// Replace file operations with DB queries
export async function loadMemory() {
  return await db.query('SELECT * FROM memory');
}
```

---

## 🆘 Support

### Q: Cần help, liên hệ ai?

**A:**
- **GitHub Issues:** Bug reports, feature requests
- **GitHub Discussions:** Questions, ideas
- **Email:** (your email)

### Q: Response time?

**A:** 
- Critical bugs: 24-48 hours
- Feature requests: 1-2 weeks
- Questions: 2-3 days

---

**Không tìm thấy câu trả lời? Tạo GitHub Issue! 🙋**
