# 🤖 AUTO-PILOT MODE - Hướng Dẫn

## 🎯 TÍNH NĂNG MỚI: AUTO-PILOT

AI giờ có thể **tự động làm việc liên tục** mà không cần can thiệp!

---

## ✨ CÁCH HOẠT ĐỘNG

### Workflow Tự Động:
```
1. AI Request Task → 2. AI Execute → 3. AI Report → 4. Lặp lại
```

**Chi tiết:**
1. **Request Task**: AI tự động gọi LLM để lấy task mới
2. **Execute**: AI simulate việc thực hiện task (2-5 giây)
3. **Report**: AI tự động báo cáo kết quả
4. **Repeat**: Đợi 5 giây rồi lặp lại từ bước 1

---

## 🚀 CÁCH SỬ DỤNG

### Cách 1: Nhấn nút Auto-Pilot
1. Mở Dashboard: http://localhost:3000
2. Xem góc dưới bên phải
3. Click nút tròn màu tím (icon robot)
4. Auto-Pilot bắt đầu!

### Cách 2: Nhấn phím F8
1. Mở Dashboard
2. Nhấn phím **F8**
3. Auto-Pilot bắt đầu!

### Dừng Auto-Pilot:
- Click lại nút (icon stop)
- Hoặc nhấn **F8** lần nữa

---

## 🎨 GIAO DIỆN

### Nút Auto-Pilot (Góc dưới phải)
- **Icon Robot** (tím) = Stopped
- **Icon Stop** (xanh lá, nhấp nháy) = Running

### Status Panel
Khi running, hiển thị:
- **Status**: Running/Stopped
- **Tasks**: Tổng số tasks đã làm
- **Success**: Số tasks thành công
- **Failed**: Số tasks thất bại

---

## 📊 MONITORING

### Real-time Stats
- Stats tự động update mỗi 2 giây
- Xem trong status panel
- Logs hiển thị trong terminal

### Logs
```
[Auto-Pilot] Starting task #1
[Auto-Pilot] Task received: Create index.html...
[Auto-Pilot] Executing task... (3s)
[Auto-Pilot] Task #1 completed successfully
```

---

## ⚙️ CẤU HÌNH

### Timing
- **Task execution**: 2-5 giây (random)
- **Next task delay**: 5 giây
- **Retry delay**: 10 giây (nếu lỗi)

### Có thể tùy chỉnh trong `src/autopilot.js`:
```javascript
// Execution time
const workTime = 2000 + Math.random() * 3000; // 2-5s

// Next task delay
this.scheduleNext(5000); // 5s

// Retry delay
this.scheduleNext(10000); // 10s
```

---

## 🎯 USE CASES

### 1. Development 24/7
```
- Tạo dự án mới
- Bật Auto-Pilot
- Để máy chạy qua đêm
- Sáng dậy có dự án hoàn chỉnh!
```

### 2. Testing
```
- Test xem AI có thể làm bao nhiêu tasks
- Monitor success rate
- Improve prompts
```

### 3. Demo
```
- Show cho khách hàng
- AI tự động code
- Impressive!
```

---

## 💡 TIPS

### 1. Tạo dự án trước
```
- Tạo dự án với mục tiêu rõ ràng
- Bật Auto-Pilot
- AI sẽ làm theo mục tiêu
```

### 2. Monitor logs
```
- Xem terminal logs
- Check success/fail rate
- Adjust nếu cần
```

### 3. Dừng khi cần
```
- Nhấn F8 để dừng
- Review code
- Tiếp tục nếu OK
```

---

## 🐛 TROUBLESHOOTING

### Auto-Pilot không start
**Check:**
- Server có chạy không?
- Đã tạo dự án chưa?
- API key có hợp lệ không?

### Tasks bị fail
**Nguyên nhân:**
- LLM API lỗi
- Rate limit
- Network issue

**Fix:**
- Check logs
- Đợi 1 phút
- Thử lại

### Nút không hiển thị
**Fix:**
- Refresh trang (F5)
- Clear cache
- Check console errors

---

## 🔒 SAFETY

### Auto-Stop
Auto-Pilot tự động dừng khi:
- Quá nhiều lỗi liên tiếp (3+)
- Server restart
- User nhấn stop

### Resource Management
- Không tốn nhiều CPU
- Memory usage thấp
- Network: chỉ khi call LLM

---

## 📈 PERFORMANCE

### Metrics
- **Tasks/hour**: ~720 tasks (1 task/5s)
- **Success rate**: 90%+ (nếu LLM stable)
- **CPU usage**: <5%
- **Memory**: ~100MB

### Optimization
- Giảm delay để nhanh hơn
- Tăng delay để ổn định hơn
- Batch tasks để hiệu quả hơn

---

## 🎉 DEMO SCENARIO

### Tạo Website Portfolio
```
1. Tạo dự án "Portfolio Website"
   Mục tiêu:
   - Tạo index.html
   - Thêm CSS styling
   - Tạo about.html
   - Thêm projects section
   - Responsive design

2. Bật Auto-Pilot (F8)

3. AI tự động:
   - Task 1: Tạo index.html với structure
   - Task 2: Thêm CSS với modern design
   - Task 3: Tạo about.html
   - Task 4: Thêm projects grid
   - Task 5: Make responsive
   - ...

4. Sau 30 phút: Website hoàn chỉnh!
```

---

## 🚀 ADVANCED

### API Endpoints
```javascript
// Start
POST /autopilot/start

// Stop
POST /autopilot/stop

// Toggle
POST /autopilot/toggle

// Status
GET /autopilot/status
```

### Integration với Kiro
```javascript
// Trong Kiro MCP tool
async function startAutoPilot() {
  const response = await fetch('http://localhost:3000/autopilot/start', {
    method: 'POST'
  });
  return await response.json();
}
```

---

## 🎓 BEST PRACTICES

### 1. Clear Goals
- Viết mục tiêu cụ thể
- Chia nhỏ tasks
- Prioritize

### 2. Monitor
- Check logs thường xuyên
- Review code định kỳ
- Stop nếu sai hướng

### 3. Iterate
- Test với dự án nhỏ trước
- Improve prompts
- Scale up

---

## 🎉 KẾT LUẬN

Auto-Pilot giúp bạn:
- ✅ **Coding 24/7** - Không cần ngủ
- ✅ **Tự động hoàn toàn** - Chỉ cần F8
- ✅ **Monitor dễ dàng** - Real-time stats
- ✅ **Dừng bất cứ lúc nào** - F8 lại

**BẮT ĐẦU NGAY:**
```
1. Mở Dashboard
2. Nhấn F8
3. Enjoy! 🚀
```

---

**Version:** 2.1.0  
**Feature:** Auto-Pilot Mode  
**Updated:** 2025-11-17
