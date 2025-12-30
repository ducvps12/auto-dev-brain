# ✅ Deployment Checklist

Checklist đầy đủ để deploy auto-dev-brain lên production.

---

## 📋 Pre-Deployment

### Environment Setup
- [ ] Node.js >= 16.x installed
- [ ] npm >= 8.x installed
- [ ] Git installed (optional)
- [ ] AutoHotkey v2.0+ installed (if using hotkeys)

### Project Setup
- [ ] Clone/download project
- [ ] Run `npm install`
- [ ] Copy `.env.example` to `.env`
- [ ] Configure `MEGALLM_API_KEY` in `.env`
- [ ] Run `npm run verify` → All checks pass

### Configuration
- [ ] `.env` file configured correctly
- [ ] PORT không conflict với services khác
- [ ] LOG_LEVEL phù hợp (info cho production)
- [ ] MEGALLM_MODEL đã chọn (gpt-4 recommended)

---

## 🧪 Testing

### Basic Tests
- [ ] `npm run dev` → Server starts without errors
- [ ] `curl http://localhost:3000/health` → Returns 200 OK
- [ ] `curl http://localhost:3000/debug` → Returns debug info
- [ ] `curl http://localhost:3000/memory` → Returns memory data

### API Tests
- [ ] POST /memory/init → Success
- [ ] GET /history → Returns empty array
- [ ] POST /mcp/next-prompt → Returns prompt (requires API key)
- [ ] POST /mcp/report-result → Updates history

### Error Handling Tests
- [ ] Invalid request body → Returns 400
- [ ] Invalid stepId → Returns 404
- [ ] Server handles errors gracefully
- [ ] Logs errors to `logs/error.log`

### Integration Tests
- [ ] Kiro IDE MCP configured
- [ ] AutoHotkey script working
- [ ] F8 → Request task works
- [ ] F9 → Report result works

---

## 🚀 Deployment

### Production Setup
- [ ] Set `NODE_ENV=production` in `.env`
- [ ] Set appropriate `LOG_LEVEL` (warn or error)
- [ ] Ensure `data/` directory writable
- [ ] Ensure `logs/` directory writable

### Process Management

#### Option 1: PM2 (Recommended)
```bash
# Install PM2
npm install -g pm2

# Start server
pm2 start src/index.js --name auto-dev-brain

# Save configuration
pm2 save

# Setup auto-start
pm2 startup
```

Checklist:
- [ ] PM2 installed
- [ ] Server started with PM2
- [ ] PM2 auto-start configured
- [ ] `pm2 list` shows server running

#### Option 2: Windows Service
```bash
# Install node-windows
npm install -g node-windows

# Create service (see docs)
```

Checklist:
- [ ] Service installed
- [ ] Service starts automatically
- [ ] Service restarts on failure

#### Option 3: Docker (Advanced)
```dockerfile
# Create Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Checklist:
- [ ] Dockerfile created
- [ ] Image built successfully
- [ ] Container runs correctly
- [ ] Volumes configured for data/ and logs/

### Monitoring
- [ ] Server logs to `logs/combined.log`
- [ ] Errors logged to `logs/error.log`
- [ ] Log rotation working (7 days, 10MB)
- [ ] Can access `/health` endpoint
- [ ] Can access `/debug` endpoint

---

## 🔒 Security

### API Security
- [ ] Server chỉ listen trên localhost (không expose ra internet)
- [ ] `.env` file không commit vào git
- [ ] API key được bảo mật
- [ ] Không có sensitive data trong logs

### File Permissions
- [ ] `data/` directory: read/write cho server
- [ ] `logs/` directory: read/write cho server
- [ ] `.env` file: read-only, chỉ owner

### Network Security
- [ ] Firewall rules configured (nếu cần)
- [ ] Chỉ Kiro IDE có thể access server
- [ ] HTTPS nếu expose ra internet (không khuyến khích)

---

## 📊 Performance

### Resource Limits
- [ ] Memory usage < 100MB idle
- [ ] CPU usage < 5% idle
- [ ] Disk space sufficient cho logs (>1GB free)
- [ ] Network latency < 100ms to MegaLLM

### Optimization
- [ ] History trimmed to 100 entries
- [ ] Log rotation enabled
- [ ] Backup mechanism working
- [ ] No memory leaks (monitor over time)

---

## 🔄 Backup & Recovery

### Backup Strategy
- [ ] `data/memory.json` backed up regularly
- [ ] Backup location configured
- [ ] Backup retention policy (7 days recommended)
- [ ] Test restore from backup

### Recovery Plan
- [ ] Know how to restore from backup
- [ ] Know how to reset memory (`npm run reset-memory`)
- [ ] Know how to clean logs (`npm run clean`)
- [ ] Have rollback plan

---

## 📱 Monitoring & Alerts

### Health Checks
- [ ] `/health` endpoint monitored
- [ ] Alert if server down
- [ ] Alert if LLM failing
- [ ] Alert if disk space low

### Logging
- [ ] Logs reviewed regularly
- [ ] Error patterns identified
- [ ] Performance metrics tracked
- [ ] LLM latency monitored

### Metrics to Track
- [ ] Request count per hour
- [ ] Error rate
- [ ] LLM success rate
- [ ] Average response time
- [ ] Memory usage trend
- [ ] Disk usage trend

---

## 🎯 Post-Deployment

### Verification
- [ ] Server running for 24 hours without issues
- [ ] No memory leaks detected
- [ ] Logs look healthy
- [ ] All endpoints responding

### Documentation
- [ ] Team knows how to use system
- [ ] Troubleshooting guide accessible
- [ ] Contact info for support
- [ ] Runbook created

### Maintenance Plan
- [ ] Weekly log review scheduled
- [ ] Monthly backup verification
- [ ] Quarterly dependency updates
- [ ] Annual security audit

---

## 🆘 Emergency Procedures

### Server Down
```bash
# Check status
pm2 status

# View logs
pm2 logs auto-dev-brain

# Restart
pm2 restart auto-dev-brain

# If still failing
npm run dev  # Run manually to see errors
```

### Memory Corrupted
```bash
# Restore from backup
copy data\memory.backup.json data\memory.json

# Or reset
npm run reset-memory
```

### Logs Too Large
```bash
# Clean logs
npm run clean

# Or manually
del logs\*.log
```

### LLM Failing
1. Check API key in `.env`
2. Check balance at https://ai.megallm.io
3. Check network connectivity
4. Check `logs/error.log` for details
5. Try different model in `.env`

---

## 📞 Support Contacts

### Internal
- **Developer:** [Your Name]
- **Team Lead:** [Team Lead Name]
- **On-call:** [On-call Contact]

### External
- **MegaLLM Support:** https://ai.megallm.io/support
- **Kiro IDE Support:** [Kiro Support]
- **Node.js Issues:** https://nodejs.org/en/docs/

---

## 📝 Sign-off

### Deployment Team
- [ ] Developer: _________________ Date: _______
- [ ] QA: _________________ Date: _______
- [ ] DevOps: _________________ Date: _______
- [ ] Manager: _________________ Date: _______

### Production Readiness
- [ ] All checklist items completed
- [ ] All tests passing
- [ ] Documentation complete
- [ ] Team trained
- [ ] Monitoring configured
- [ ] Backup strategy in place
- [ ] Emergency procedures documented

### Go-Live Approval
- [ ] Approved by: _________________ 
- [ ] Date: _______
- [ ] Time: _______

---

## 🎉 Post-Launch

### Week 1
- [ ] Monitor daily
- [ ] Review logs daily
- [ ] Check performance metrics
- [ ] Gather user feedback

### Month 1
- [ ] Review weekly
- [ ] Analyze usage patterns
- [ ] Identify optimization opportunities
- [ ] Plan improvements

### Quarter 1
- [ ] Full system review
- [ ] Update documentation
- [ ] Plan next version
- [ ] Security audit

---

**Deployment Date:** __________  
**Deployed By:** __________  
**Version:** 1.0.0  
**Status:** ☐ Pending ☐ In Progress ☐ Complete

---

**Good luck with your deployment! 🚀**
