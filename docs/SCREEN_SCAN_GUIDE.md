# 📸 Screen Scan Mode - Hướng Dẫn Sử Dụng

## 🎯 Tính Năng Mới: AI Scan Màn Hình Tự Động

Auto-Dev Brain giờ có thể **scan màn hình, phân tích bằng AI Vision, và tự động thực hiện hành động**!

---

## ✨ Cách Hoạt Động

### Workflow:
```
1. Chụp màn hình → 2. AI phân tích → 3. Đề xuất hành động → 4. Tự động thực hiện → 5. Lặp lại
```

**Chi tiết:**
1. **Screen Capture**: Chụp toàn bộ màn hình
2. **AI Vision Analysis**: Gửi ảnh cho GPT-4 Vision để phân tích
3. **Action Suggestions**: AI đề xuất các hành động (click, type, wait, etc.)
4. **Auto Execute**: Tự động thực hiện các hành động
5. **Repeat**: Lặp lại sau 3 giây

---

## 🚀 Cách Sử Dụng

### Cách 1: Qua Dashboard

1. Mở Dashboard: http://localhost:3000
2. Chọn **"Screen Scan Mode"** trong Auto-Pilot Mode section
3. Click **"Start with Selected Mode"**
4. AI sẽ tự động scan và thực hiện hành động!

### Cách 2: Qua API

```bash
# Start screen scan mode
curl -X POST http://localhost:3000/autopilot/start \
  -H "Content-Type: application/json" \
  -d '{"mode": "screen"}'

# Manual screen scan
curl -X POST http://localhost:3000/screen/scan \
  -H "Content-Type: application/json" \
  -d '{"context": "Analyze current screen"}'
```

### Cách 3: Manual Scan

1. Click nút **"Manual Screen Scan"** trong Dashboard
2. Xem kết quả phân tích và hành động đề xuất

---

## 🎨 Các Hành Động Được Hỗ Trợ

### 1. Click
```json
{
  "type": "click",
  "x": 100,
  "y": 200,
  "reason": "Click vào button Submit"
}
```

### 2. Type Text
```json
{
  "type": "type",
  "text": "Hello World",
  "reason": "Nhập text vào input field"
}
```

### 3. Press Key
```json
{
  "type": "key",
  "key": "enter",
  "reason": "Nhấn Enter để submit"
}
```

### 4. Key Combination
```json
{
  "type": "keyCombo",
  "key1": "control",
  "key2": "s",
  "reason": "Save file (Ctrl+S)"
}
```

### 5. Wait
```json
{
  "type": "wait",
  "duration": 2000,
  "reason": "Đợi page load"
}
```

### 6. Scroll
```json
{
  "type": "scroll",
  "x": 0,
  "y": -100,
  "reason": "Scroll xuống"
}
```

---

## ⚙️ Cấu Hình

### Environment Variables

Thêm vào `.env`:
```env
# Vision model (optional, default: gpt-4-vision-preview)
MEGALLM_VISION_MODEL=gpt-4-vision-preview
```

### Timing

- **Scan interval**: 3 giây (có thể tùy chỉnh trong `autopilot.js`)
- **Action delay**: 500ms giữa các hành động
- **Execution timeout**: 30 giây

---

## 📊 Monitoring

### Dashboard
- Xem real-time status trong Auto-Pilot Status panel
- Mode hiển thị: "screen" khi đang chạy screen scan mode
- Stats: Tasks, Success, Failed

### Logs
```bash
# Xem logs
tail -f logs/combined.log

# Filter screen scan logs
grep "Screen scan" logs/combined.log
```

---

## 🎯 Use Cases

### 1. Tự Động Test UI
```
- Mở website
- Bật Screen Scan Mode
- AI sẽ tự động click, type, test các chức năng
```

### 2. Tự Động Fill Form
```
- Mở form
- AI scan và tự động điền thông tin
- Submit form
```

### 3. Tự Động Navigate
```
- AI scan menu
- Click vào các mục cần thiết
- Navigate qua các trang
```

### 4. Tự Động Code Review
```
- Mở IDE
- AI scan code
- Đề xuất improvements
- Tự động apply fixes
```

---

## 💡 Tips

### 1. Tạo Project Context
Trước khi bật Screen Scan Mode, hãy:
- Tạo project với mục tiêu rõ ràng
- AI sẽ dựa vào context để đưa ra hành động phù hợp

### 2. Monitor Closely
- Xem logs để biết AI đang làm gì
- Stop ngay nếu thấy hành động không đúng

### 3. Test với Simple Tasks
- Bắt đầu với tasks đơn giản
- Tăng độ phức tạp dần

### 4. Adjust Timing
Nếu AI quá nhanh/chậm:
- Sửa `scheduleNext(3000)` trong `autopilot.js`
- Tăng delay giữa các hành động

---

## 🐛 Troubleshooting

### Screen capture failed
**Nguyên nhân:**
- Permissions issue
- Multiple monitors

**Fix:**
- Check permissions
- Specify screen index trong `screenScanner.js`

### Vision API failed
**Nguyên nhân:**
- API key không hợp lệ
- Hết quota
- Network issue

**Fix:**
- Check API key trong `.env`
- Check balance tại https://ai.megallm.io
- Check network connection

### Actions không thực hiện
**Nguyên nhân:**
- Robotjs permissions
- Coordinates sai
- Window không active

**Fix:**
- Run với admin permissions (nếu cần)
- Check coordinates trong logs
- Đảm bảo window đang active

---

## 🔒 Security

### Permissions
- Screen capture cần permissions
- Robotjs cần permissions để control mouse/keyboard
- Trên macOS: System Preferences → Security → Accessibility

### Safety
- AI chỉ thực hiện hành động được đề xuất
- Có thể stop bất cứ lúc nào (F8 hoặc Dashboard)
- Logs đầy đủ để audit

---

## 📈 Performance

### Metrics
- **Scan time**: ~2-5s (tùy Vision API)
- **Action execution**: <100ms per action
- **Total cycle**: ~3-8s

### Optimization
- Giảm scan interval để nhanh hơn
- Tăng delay để ổn định hơn
- Batch actions để hiệu quả hơn

---

## 🎓 Best Practices

### 1. Clear Context
- Viết mục tiêu rõ ràng trong project
- AI sẽ hiểu và hành động phù hợp

### 2. Start Simple
- Test với tasks đơn giản trước
- Tăng độ phức tạp dần

### 3. Monitor & Adjust
- Xem logs thường xuyên
- Adjust timing nếu cần
- Stop nếu sai hướng

### 4. Use Manual Scan
- Test manual scan trước
- Xem AI đề xuất gì
- Adjust context nếu cần

---

## 🚀 Advanced

### Custom Actions
Có thể extend `autoExecutor.js` để thêm custom actions:
```javascript
case 'custom':
  // Your custom action
  break;
```

### OCR Integration
Có thể thêm OCR để tìm text trên màn hình:
```javascript
// TODO: Implement OCR
export async function findTextPosition(text) {
  // Use Tesseract.js or similar
}
```

### Multi-Monitor Support
```javascript
// Capture specific monitor
const img = await screenshot({ screen: 1 }); // Monitor 2
```

---

## 🎉 Kết Luận

Screen Scan Mode giúp bạn:
- ✅ **Tự động hoàn toàn** - AI scan và execute
- ✅ **Thông minh** - Dựa vào context và màn hình
- ✅ **Linh hoạt** - Nhiều loại hành động
- ✅ **An toàn** - Có thể stop bất cứ lúc nào

**BẮT ĐẦU NGAY:**
```
1. Mở Dashboard
2. Chọn Screen Scan Mode
3. Click Start
4. Watch AI work! 🚀
```

---

**Version:** 2.2.0  
**Feature:** Screen Scan Mode  
**Updated:** 2025-11-17

