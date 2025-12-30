# 🎨 Dashboard Guide - Auto-Dev Brain

Hướng dẫn sử dụng Web Dashboard để quản lý dự án.

---

## 🚀 Khởi động Dashboard

### Bước 1: Start Server
```bash
npm run dev
```

### Bước 2: Mở Dashboard
Truy cập: **http://localhost:3000**

Dashboard sẽ tự động mở trong trình duyệt!

---

## 📊 Giao diện Dashboard

### 1. Header - Trạng thái Server
- **🟢 Server đang chạy** - Server hoạt động bình thường
- **🔴 Server offline** - Server không chạy

**Stats hiển thị:**
- Số dự án
- Tasks hoàn thành
- Uptime
- LLM status

### 2. Dự án của bạn
**Tính năng:**
- ➕ **Tạo dự án mới** - Tạo dự án với mục tiêu và quy tắc
- 📁 **Danh sách dự án** - Xem tất cả dự án
- ✅ **Chọn dự án** - Chuyển đổi giữa các dự án

**Cách tạo dự án mới:**
1. Click "➕ Tạo dự án mới"
2. Nhập tên dự án (ví dụ: "E-commerce Website")
3. Nhập mục tiêu (mỗi dòng 1 mục tiêu):
   ```
   Xây dựng REST API
   Tích hợp database
   Viết tests
   ```
4. Nhập quy tắc coding (tùy chọn):
   ```
   Code phải có comments
   Tuân thủ ESLint
   Test coverage > 80%
   ```
5. Click "✅ Tạo dự án"

### 3. Thao tác nhanh
**Các nút:**
- 🎯 **Xin task tiếp theo** - Yêu cầu AI sinh task mới
- ✅ **Báo cáo kết quả** - Báo cáo task đã hoàn thành
- 📜 **Xem lịch sử** - Xem tất cả tasks đã làm
- 🔄 **Reset memory** - Xóa toàn bộ lịch sử (cẩn thận!)

**Workflow:**
1. Click "🎯 Xin task tiếp theo"
2. AI sẽ sinh prompt mới
3. Copy prompt và thực hiện trong Kiro IDE
4. Sau khi xong, click "✅ Báo cáo kết quả"
5. Nhập Step ID và kết quả
6. Lặp lại từ bước 1

### 4. Điều khiển Server
**Các nút:**
- ▶️ **Start Server** - Hướng dẫn start server
- ⏹️ **Stop Server** - Hướng dẫn stop server
- 🔄 **Restart** - Hướng dẫn restart server
- 📋 **Xem Logs** - Mở file logs

### 5. Tài liệu học tập
**8 tài liệu chính:**
- 📖 **README** - Hướng dẫn chính
- 🚀 **Quick Start** - Bắt đầu nhanh
- 📡 **API Docs** - Tài liệu API
- 🎮 **AutoHotkey** - Tích hợp AutoHotkey
- 🐳 **Docker** - Deploy với Docker
- ❓ **FAQ** - Câu hỏi thường gặp
- 🔒 **Security** - Bảo mật
- 🗺️ **Roadmap** - Kế hoạch tương lai

**Cách dùng:**
- Click vào bất kỳ tài liệu nào để mở trong tab mới

### 6. Server Logs (Real-time)
**Hiển thị:**
- Server uptime
- Project hiện tại
- Số tasks (total, completed, failed, pending)
- Lịch sử tasks gần nhất

**Các nút:**
- 🔄 **Refresh** - Làm mới logs
- 🗑️ **Clear** - Xóa logs hiển thị

---

## 🎯 Use Cases

### Use Case 1: Tạo dự án mới
**Scenario:** Bạn muốn bắt đầu dự án E-commerce mới

**Steps:**
1. Mở Dashboard: http://localhost:3000
2. Click "➕ Tạo dự án mới"
3. Nhập:
   - Tên: "E-commerce Website"
   - Mục tiêu:
     ```
     Xây dựng REST API cho sản phẩm
     Tích hợp PostgreSQL
     Authentication với JWT
     Payment gateway integration
     ```
   - Quy tắc:
     ```
     Code phải có JSDoc comments
     Tuân thủ REST best practices
     Error handling đầy đủ
     ```
4. Click "✅ Tạo dự án"
5. Dự án được tạo và hiển thị trong danh sách

### Use Case 2: Xin task và thực hiện
**Scenario:** Bạn muốn AI gợi ý task tiếp theo

**Steps:**
1. Click "🎯 Xin task tiếp theo"
2. AI sinh prompt, ví dụ:
   ```
   Tạo file models/Product.js với schema:
   - id (UUID)
   - name (String, required)
   - price (Number, required)
   - description (Text)
   - createdAt, updatedAt
   ```
3. Copy Step ID (ví dụ: `abc-123-def`)
4. Thực hiện task trong Kiro IDE
5. Sau khi xong, click "✅ Báo cáo kết quả"
6. Nhập:
   - Step ID: `abc-123-def`
   - Kết quả: "Đã tạo Product model thành công với validation"
7. Click OK

### Use Case 3: Xem lịch sử và debug
**Scenario:** Bạn muốn xem lại những gì đã làm

**Steps:**
1. Click "📜 Xem lịch sử"
2. Popup hiển thị 20 tasks gần nhất
3. Xem status: done, failed, pending
4. Nếu có task failed, xem lý do
5. Quyết định task tiếp theo

### Use Case 4: Chuyển đổi dự án
**Scenario:** Bạn có nhiều dự án và muốn chuyển

**Steps:**
1. Xem danh sách dự án
2. Click "Chọn" trên dự án muốn làm việc
3. Dự án được highlight (màu xanh)
4. Tất cả thao tác tiếp theo áp dụng cho dự án này

### Use Case 5: Reset và bắt đầu lại
**Scenario:** Dự án bị lỗi, muốn bắt đầu lại

**Steps:**
1. Click "🔄 Reset memory"
2. Confirm "Có"
3. Tất cả lịch sử bị xóa
4. Click "➕ Tạo dự án mới"
5. Bắt đầu lại từ đầu

---

## 💡 Tips & Tricks

### 1. Keyboard Shortcuts
- `Ctrl+R` - Refresh trang
- `F5` - Reload dashboard
- `F12` - Mở DevTools (debug)

### 2. Auto Refresh
Dashboard tự động refresh mỗi 5 giây:
- Server status
- Logs
- Stats

### 3. Multiple Tabs
Bạn có thể mở nhiều tabs:
- Tab 1: Dashboard chính
- Tab 2: Tài liệu
- Tab 3: Logs

### 4. Mobile Friendly
Dashboard responsive, có thể dùng trên:
- Desktop
- Tablet
- Mobile (hạn chế)

### 5. Bookmark
Thêm bookmark: http://localhost:3000
- Truy cập nhanh
- Không cần nhớ URL

---

## 🐛 Troubleshooting

### Dashboard không mở được

**Lỗi:** "This site can't be reached"

**Nguyên nhân:**
- Server chưa chạy
- Port 3000 bị chiếm

**Fix:**
```bash
# Check server
curl http://localhost:3000/health

# Start server
npm run dev

# Đổi port (nếu cần)
# Sửa .env: PORT=3001
```

### Server status hiển thị offline

**Lỗi:** 🔴 Server offline

**Nguyên nhân:**
- Server bị crash
- API key không hợp lệ
- Network issue

**Fix:**
1. Check terminal có lỗi không
2. Restart server: `npm run dev`
3. Check logs: `logs/error.log`

### Không tạo được dự án

**Lỗi:** "❌ Lỗi khi tạo dự án"

**Nguyên nhân:**
- Server không chạy
- Validation failed
- Memory.json bị lock

**Fix:**
1. Check server status
2. Kiểm tra input (tên dự án không rỗng)
3. Restart server

### Logs không hiển thị

**Lỗi:** "Đang tải logs..." mãi

**Nguyên nhân:**
- Server không response
- CORS issue
- Network timeout

**Fix:**
1. Refresh trang (F5)
2. Check server logs
3. Clear browser cache

---

## 🔒 Security Notes

### 1. Local Only
Dashboard chỉ chạy local:
- Không expose ra internet
- Chỉ truy cập từ localhost
- An toàn cho development

### 2. No Authentication
Dashboard không có authentication:
- Không cần login
- Ai cũng có thể truy cập (nếu có URL)
- Phù hợp cho single user

### 3. Production
Nếu deploy production:
- Thêm authentication (JWT, OAuth)
- Enable HTTPS
- Restrict CORS
- Add rate limiting

---

## 🚀 Advanced Features (Coming Soon)

### Version 1.1.0
- [ ] Real-time updates (WebSocket)
- [ ] Dark mode
- [ ] Export history (JSON, CSV)
- [ ] Import/Export projects
- [ ] Drag & drop file upload

### Version 1.2.0
- [ ] Multi-user support
- [ ] Authentication (login/logout)
- [ ] Project sharing
- [ ] Team collaboration
- [ ] Comments & notes

### Version 2.0.0
- [ ] AI chat interface
- [ ] Voice commands
- [ ] Mobile app
- [ ] Cloud sync
- [ ] Analytics dashboard

---

## 📚 Resources

### Documentation
- **README.md** - Main docs
- **API.md** - API reference
- **FAQ.md** - Common questions

### Support
- **GitHub Issues** - Bug reports
- **GitHub Discussions** - Questions

### Video Tutorials
- Coming soon!

---

## 🎉 Conclusion

Dashboard giúp bạn:
- ✅ Quản lý dự án dễ dàng
- ✅ Tạo dự án mới nhanh chóng
- ✅ Xem lịch sử và logs
- ✅ Truy cập tài liệu ngay lập tức
- ✅ Điều khiển server tiện lợi

**Bắt đầu ngay:**
```bash
npm run dev
# Mở http://localhost:3000
```

**Happy coding! 🚀**

---

**Version:** 1.0.0  
**Last Updated:** 2025-11-17
