# 🔒 Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

---

## Reporting a Vulnerability

**Please DO NOT report security vulnerabilities through public GitHub issues.**

Instead, please report them via:
- Email: (your security email)
- GitHub Security Advisory: https://github.com/your-repo/security/advisories/new

You should receive a response within 48 hours. If the issue is confirmed, we will:
1. Release a patch as soon as possible
2. Credit you in the security advisory (unless you prefer to remain anonymous)

---

## Security Best Practices

### API Keys

**Never commit API keys to Git:**

```bash
# ✅ Good - Use .env
MEGALLM_API_KEY=your_key_here

# ❌ Bad - Hardcoded in code
const apiKey = "sk-mega-abc123...";
```

**Check .gitignore:**
```
.env
.env.local
.env.*.local
```

### Environment Variables

**Production:**
```bash
# Use environment variables
export MEGALLM_API_KEY=your_key
export NODE_ENV=production

# Or use secrets management
docker secret create megallm_key your_key
```

### Input Validation

All user inputs are validated:

```javascript
// Validation in src/utils/validator.js
export function validateNextPromptRequest(body) {
  const errors = [];
  
  if (body.project && typeof body.project !== 'string') {
    errors.push('project must be string');
  }
  
  // Length limits
  if (body.lastPrompt && body.lastPrompt.length > 10000) {
    errors.push('lastPrompt too long');
  }
  
  return { valid: errors.length === 0, errors };
}
```

### Error Handling

Never expose sensitive information in errors:

```javascript
// ✅ Good
catch (error) {
  logger.error(`Operation failed: ${error.message}`);
  res.status(500).json({ error: 'Internal server error' });
}

// ❌ Bad
catch (error) {
  res.status(500).json({ 
    error: error.stack,  // Exposes internal details
    apiKey: process.env.MEGALLM_API_KEY  // Exposes secrets
  });
}
```

### CORS

CORS is enabled but should be restricted in production:

```javascript
// Development - Allow all
app.use(cors());

// Production - Restrict origins
app.use(cors({
  origin: ['https://your-domain.com'],
  credentials: true
}));
```

### Rate Limiting

Consider adding rate limiting for production:

```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/mcp/', limiter);
```

### HTTPS

Always use HTTPS in production:

```javascript
// Use reverse proxy (nginx, Caddy)
// Or use Node.js HTTPS
import https from 'https';
import fs from 'fs';

const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

https.createServer(options, app).listen(443);
```

---

## Known Security Considerations

### 1. LLM API Keys

- API keys are stored in `.env` file
- Never commit `.env` to Git
- Use environment variables in production
- Rotate keys regularly

### 2. Memory Storage

- `memory.json` contains project data
- No sensitive data should be stored
- Backup files are created automatically
- Consider encryption for sensitive projects

### 3. Logging

- Logs may contain request data
- Never log API keys or passwords
- Rotate logs regularly (configured: 7 days)
- Secure log files with proper permissions

### 4. Dependencies

- Regularly update dependencies: `npm audit`
- Review security advisories
- Use `npm audit fix` to auto-fix vulnerabilities

---

## Security Checklist

### Development

- [ ] Never commit `.env` file
- [ ] Use `.env.example` for templates
- [ ] Validate all user inputs
- [ ] Handle errors safely
- [ ] Don't log sensitive data
- [ ] Use HTTPS for API calls

### Production

- [ ] Use environment variables for secrets
- [ ] Enable CORS restrictions
- [ ] Add rate limiting
- [ ] Use HTTPS
- [ ] Secure log files
- [ ] Regular security updates
- [ ] Monitor for suspicious activity
- [ ] Backup data regularly

---

## Vulnerability Disclosure Timeline

1. **Day 0:** Vulnerability reported
2. **Day 1-2:** Acknowledge receipt
3. **Day 3-7:** Investigate and confirm
4. **Day 8-14:** Develop and test patch
5. **Day 15:** Release patch and advisory
6. **Day 30:** Public disclosure (if applicable)

---

## Contact

For security concerns, contact:
- Email: (your security email)
- GitHub: (your GitHub username)

---

**Thank you for helping keep Auto-Dev Brain secure! 🔒**
