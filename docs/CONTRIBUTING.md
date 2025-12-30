# 🤝 Contributing to Auto-Dev Brain

Cảm ơn bạn quan tâm đến việc đóng góp cho dự án! Đây là hướng dẫn để bắt đầu.

---

## 📋 Quy trình đóng góp

### 1. Fork & Clone

```bash
# Fork repo trên GitHub
# Clone về máy
git clone https://github.com/your-username/auto-dev-brain.git
cd auto-dev-brain

# Add upstream
git remote add upstream https://github.com/original/auto-dev-brain.git
```

### 2. Setup Development Environment

```bash
# Install dependencies
npm install

# Copy .env
cp .env.example .env
# Edit .env với API keys của bạn

# Verify setup
npm run verify

# Start dev server
npm run dev
```

### 3. Create Branch

```bash
# Tạo branch mới từ main
git checkout -b feature/your-feature-name

# Hoặc cho bugfix
git checkout -b fix/bug-description
```

### 4. Make Changes

- Viết code theo coding standards (xem bên dưới)
- Thêm comments cho code phức tạp
- Update documentation nếu cần
- Test kỹ trước khi commit

### 5. Commit

```bash
# Stage changes
git add .

# Commit với message rõ ràng
git commit -m "feat: add new feature X"
# hoặc
git commit -m "fix: resolve issue with Y"
```

**Commit message format:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

### 6. Push & Pull Request

```bash
# Push to your fork
git push origin feature/your-feature-name

# Tạo Pull Request trên GitHub
# Mô tả rõ ràng những gì bạn đã thay đổi
```

---

## 💻 Coding Standards

### JavaScript Style

```javascript
// ✅ Good
export async function loadMemory() {
  try {
    const data = await fs.readFile(MEMORY_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    logger.error(`Failed to load memory: ${error.message}`);
    throw error;
  }
}

// ❌ Bad
export async function loadMemory(){
  const data=await fs.readFile(MEMORY_FILE,'utf8')
  return JSON.parse(data)
}
```

**Rules:**
- Use ESM (import/export)
- Use async/await (không dùng callbacks)
- Always handle errors
- Add JSDoc comments cho functions
- Use meaningful variable names
- Keep functions small (<50 lines)

### File Structure

```
src/
├── index.js           # Main server, routes
├── llmClient.js       # LLM integration
├── memoryStore.js     # Data persistence
├── promptBuilder.js   # Prompt generation
└── utils/
    ├── logger.js      # Logging
    ├── validator.js   # Validation
    └── helpers.js     # Utilities
```

### Error Handling

```javascript
// ✅ Always use try-catch
app.post('/api/endpoint', async (req, res) => {
  try {
    // Validate input
    const validation = validateInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.errors });
    }
    
    // Process
    const result = await processData(req.body);
    
    // Log success
    logger.info('Endpoint success');
    
    // Return
    res.json(result);
  } catch (error) {
    logger.error(`Endpoint failed: ${error.message}`);
    res.status(500).json({ error: error.message });
  }
});
```

### Logging

```javascript
// ✅ Log important events
logger.info('Server started');
logger.warn('API key not configured');
logger.error('Database connection failed', { error });
logger.debug('Processing request', { data });

// ❌ Don't log sensitive data
logger.info(`API key: ${apiKey}`); // NO!
```

---

## 🧪 Testing

### Manual Testing

```bash
# Test all endpoints
npm run test

# Test specific endpoint
curl http://localhost:3000/health
```

### Before Submitting PR

- [ ] Code chạy không lỗi
- [ ] Tất cả endpoints hoạt động
- [ ] Không có syntax errors
- [ ] Logs không có errors
- [ ] Documentation updated
- [ ] .env.example updated (nếu thêm config mới)

---

## 📝 Documentation

### Code Comments

```javascript
/**
 * Load memory from file with error recovery
 * @returns {Promise<Object>} Memory object
 * @throws {Error} If file cannot be read and backup fails
 */
export async function loadMemory() {
  // Implementation
}
```

### README Updates

Nếu thêm feature mới, update:
- README.md - Main documentation
- API.md - API reference
- CHANGELOG.md - Version history

---

## 🐛 Bug Reports

### Template

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '....'
3. See error

**Expected behavior**
What you expected to happen.

**Actual behavior**
What actually happened.

**Logs**
```
Paste relevant logs from logs/error.log
```

**Environment**
- OS: [e.g. Windows 11]
- Node version: [e.g. 18.0.0]
- npm version: [e.g. 9.0.0]
```

---

## 💡 Feature Requests

### Template

```markdown
**Feature description**
Clear description of the feature.

**Use case**
Why is this feature needed?

**Proposed solution**
How should it work?

**Alternatives**
Other solutions you've considered.
```

---

## 🎯 Areas for Contribution

### High Priority

- [ ] Web UI dashboard
- [ ] Multiple LLM providers support
- [ ] Rate limiting
- [ ] Caching layer
- [ ] Better error messages

### Medium Priority

- [ ] Metrics & analytics
- [ ] Webhook notifications
- [ ] Multi-project support
- [ ] Team collaboration features
- [ ] Docker support

### Low Priority

- [ ] Database integration
- [ ] Real-time updates (WebSocket)
- [ ] Plugin system
- [ ] Cloud deployment guides
- [ ] Mobile app

---

## 📚 Resources

### Learning

- **Node.js:** https://nodejs.org/docs
- **Express:** https://expressjs.com/
- **Winston:** https://github.com/winstonjs/winston
- **OpenAI SDK:** https://github.com/openai/openai-node

### Tools

- **VS Code:** Recommended editor
- **Postman:** API testing
- **Git:** Version control
- **npm:** Package manager

---

## 🙏 Recognition

Contributors will be:
- Listed in README.md
- Mentioned in CHANGELOG.md
- Credited in release notes

---

## 📧 Contact

- **Issues:** GitHub Issues
- **Discussions:** GitHub Discussions
- **Email:** (your email)

---

**Thank you for contributing! 🎉**
