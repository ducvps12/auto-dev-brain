# 🎮 AutoHotkey Integration Guide

Hướng dẫn chi tiết cách tích hợp AutoHotkey với auto-dev-brain và Kiro IDE.

---

## 📋 Tổng quan

AutoHotkey cho phép bạn:
- **F8** → Xin prompt tiếp theo từ brain server
- **F9** → Báo cáo kết quả hoàn thành

Workflow:
```
[Nhấn F8] → Kiro gọi MCP → Brain server → LLM → Trả về prompt
           → Kiro thực hiện task
[Nhấn F9] → Kiro gọi MCP → Brain server → Lưu kết quả
```

---

## 🔧 Cài đặt AutoHotkey

### Windows

1. **Download AutoHotkey v2.0+**
   - Truy cập: https://www.autohotkey.com/
   - Download "AutoHotkey v2.0" (không phải v1.1)
   - Chạy installer

2. **Verify installation**
   ```powershell
   # Mở PowerShell
   Get-Command autohotkey
   ```

3. **Test AutoHotkey**
   - Tạo file `test.ahk`:
   ```autohotkey
   F1::MsgBox "Hello from AutoHotkey!"
   ```
   - Double-click file
   - Nhấn F1 → Phải thấy message box

---

## 📝 Tạo Script

### Basic Script

Tạo file `kiro-brain.ahk` trong thư mục dự án:

```autohotkey
; ============================================
; Auto-Dev Brain - Kiro IDE Integration
; ============================================

; F8: Request next prompt from brain
F8::
{
    ; Activate Kiro window
    if WinExist("ahk_exe Kiro.exe")
    {
        WinActivate
        Sleep 100
        
        ; Open command palette
        Send "^+p"
        Sleep 200
        
        ; Type command
        SendText "Kiro: Request Next Task"
        Sleep 100
        Send "{Enter}"
        
        ; Show notification
        TrayTip "Auto-Dev Brain", "Requesting next task...", 1
    }
    else
    {
        MsgBox "Kiro IDE is not running!"
    }
}

; F9: Report task result
F9::
{
    ; Activate Kiro window
    if WinExist("ahk_exe Kiro.exe")
    {
        WinActivate
        Sleep 100
        
        ; Open command palette
        Send "^+p"
        Sleep 200
        
        ; Type command
        SendText "Kiro: Report Task Result"
        Sleep 100
        Send "{Enter}"
        
        ; Show notification
        TrayTip "Auto-Dev Brain", "Reporting task result...", 1
    }
    else
    {
        MsgBox "Kiro IDE is not running!"
    }
}

; F10: Show status
F10::
{
    ; Open browser to debug endpoint
    Run "http://localhost:3000/debug"
}

; Ctrl+F8: Reset memory
^F8::
{
    result := MsgBox("Reset memory? This will delete all history!", "Confirm Reset", "YesNo")
    if result = "Yes"
    {
        ; Call reset endpoint
        Run "curl -X POST http://localhost:3000/memory/reset"
        TrayTip "Auto-Dev Brain", "Memory reset!", 1
    }
}

; Show startup notification
TrayTip "Auto-Dev Brain", "Hotkeys active: F8=Next, F9=Report, F10=Status", 3
```

### Advanced Script với HTTP Requests

```autohotkey
; ============================================
; Auto-Dev Brain - Advanced Integration
; ============================================

#Requires AutoHotkey v2.0

; Configuration
BRAIN_URL := "http://localhost:3000"
KIRO_EXE := "Kiro.exe"

; F8: Request next prompt
F8::
{
    if !WinExist("ahk_exe " . KIRO_EXE)
    {
        ShowError("Kiro IDE is not running!")
        return
    }
    
    ; Check if brain server is running
    if !CheckBrainServer()
    {
        ShowError("Brain server is not running! Start with: npm run dev")
        return
    }
    
    ; Activate Kiro and request task
    WinActivate "ahk_exe " . KIRO_EXE
    Sleep 100
    
    Send "^+p"
    Sleep 200
    SendText "Kiro: Request Next Task"
    Send "{Enter}"
    
    ShowNotification("Requesting next task...")
}

; F9: Report result
F9::
{
    if !WinExist("ahk_exe " . KIRO_EXE)
    {
        ShowError("Kiro IDE is not running!")
        return
    }
    
    WinActivate "ahk_exe " . KIRO_EXE
    Sleep 100
    
    Send "^+p"
    Sleep 200
    SendText "Kiro: Report Task Result"
    Send "{Enter}"
    
    ShowNotification("Reporting task result...")
}

; F10: Show debug info
F10::
{
    Run "http://localhost:3000/debug"
}

; F11: Show history
F11::
{
    Run "http://localhost:3000/history"
}

; Ctrl+F8: Quick reset
^F8::
{
    result := MsgBox("Reset memory? This will delete all history!", "Confirm Reset", "YesNo Icon!")
    if result = "Yes"
    {
        ; Use PowerShell to call API
        cmd := 'powershell -Command "Invoke-RestMethod -Uri ' . BRAIN_URL . '/memory/reset -Method Post"'
        RunWait cmd, , "Hide"
        ShowNotification("Memory reset successfully!")
    }
}

; Helper: Check if brain server is running
CheckBrainServer()
{
    try
    {
        cmd := 'powershell -Command "Invoke-RestMethod -Uri ' . BRAIN_URL . '/health"'
        result := RunWait(cmd, , "Hide")
        return result = 0
    }
    catch
    {
        return false
    }
}

; Helper: Show notification
ShowNotification(message)
{
    TrayTip "Auto-Dev Brain", message, 1
}

; Helper: Show error
ShowError(message)
{
    MsgBox message, "Error", "Icon!"
}

; Startup
ShowNotification("Hotkeys active!`nF8=Next | F9=Report | F10=Debug | F11=History")
```

---

## 🎯 Cấu hình Kiro IDE

### 1. Cấu hình MCP

File `.kiro/settings/mcp.json`:

```json
{
  "mcpServers": {
    "auto-dev-brain": {
      "command": "node",
      "args": ["C:/path/to/auto-dev-brain/src/index.js"],
      "env": {
        "PORT": "3000",
        "NODE_ENV": "production"
      },
      "disabled": false,
      "autoApprove": [
        "next-prompt",
        "report-result"
      ]
    }
  }
}
```

**Lưu ý:** Thay `C:/path/to/auto-dev-brain` bằng đường dẫn thực tế.

### 2. Tạo MCP Tools

Kiro sẽ tự động detect các tools từ MCP server. Bạn cần tạo 2 tools:

**Tool 1: Request Next Task**
```javascript
// Trong Kiro MCP extension
{
  name: "request-next-task",
  description: "Request next development task from brain server",
  handler: async () => {
    const response = await fetch('http://localhost:3000/mcp/next-prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        project: getCurrentProject(),
        kiroSummary: getWorkspaceSummary(),
        lastPrompt: getLastPrompt(),
        lastResult: getLastResult()
      })
    });
    
    const data = await response.json();
    return data.prompt;
  }
}
```

**Tool 2: Report Task Result**
```javascript
{
  name: "report-task-result",
  description: "Report task completion to brain server",
  handler: async (stepId, result) => {
    const response = await fetch('http://localhost:3000/mcp/report-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        stepId,
        status: 'done',
        resultSummary: result,
        kiroSummary: getWorkspaceSummary()
      })
    });
    
    return await response.json();
  }
}
```

---

## 🚀 Sử dụng

### 1. Khởi động

```bash
# Terminal 1: Start brain server
cd auto-dev-brain
npm run dev

# Terminal 2: Start Kiro IDE
kiro .

# Double-click kiro-brain.ahk để chạy hotkeys
```

### 2. Workflow

1. **Mở project trong Kiro**
2. **Nhấn F8** → Brain server sinh prompt mới
3. **Kiro hiển thị prompt** → Bạn review và accept
4. **Kiro thực hiện task** → Code được generate
5. **Nhấn F9** → Báo cáo kết quả cho brain
6. **Lặp lại từ bước 2**

### 3. Monitoring

- **F10** → Xem debug info trong browser
- **F11** → Xem history
- **Ctrl+F8** → Reset memory (cẩn thận!)

---

## 🐛 Troubleshooting

### AutoHotkey script không chạy

**Kiểm tra:**
```powershell
# Xem AutoHotkey có chạy không
Get-Process | Where-Object {$_.Name -like "*autohotkey*"}
```

**Fix:**
- Double-click lại file `.ahk`
- Kiểm tra version (phải v2.0+)
- Xem system tray có icon AutoHotkey không

### F8/F9 không hoạt động

**Kiểm tra:**
1. Kiro IDE có đang chạy không?
2. Brain server có đang chạy không? (`curl http://localhost:3000/health`)
3. MCP có được cấu hình đúng không?
4. AutoHotkey script có đang chạy không?

**Debug:**
```autohotkey
; Thêm vào script để debug
F8::
{
    MsgBox "F8 pressed!"  ; Test xem hotkey có hoạt động
    ; ... rest of code
}
```

### Kiro không nhận được prompt

**Kiểm tra:**
1. MCP server có running không? (Xem Kiro MCP panel)
2. API endpoint có hoạt động không?
   ```bash
   curl -X POST http://localhost:3000/mcp/next-prompt \
     -H "Content-Type: application/json" \
     -d '{"project":"test"}'
   ```
3. Xem logs: `logs/combined.log`

### Brain server không response

**Kiểm tra:**
1. Server có chạy không? `curl http://localhost:3000/health`
2. API key có đúng không? Check `.env`
3. Network có vấn đề không?
4. Xem error logs: `logs/error.log`

---

## 💡 Tips & Tricks

### 1. Custom Hotkeys

Đổi hotkeys nếu F8/F9 conflict:

```autohotkey
; Dùng Ctrl+Shift+N thay vì F8
^+n::
{
    ; Request next task
}

; Dùng Ctrl+Shift+R thay vì F9
^+r::
{
    ; Report result
}
```

### 2. Auto-start Script

Thêm vào Windows Startup:

1. Nhấn `Win+R`
2. Gõ `shell:startup`
3. Copy shortcut của `kiro-brain.ahk` vào đây

### 3. Multiple Projects

```autohotkey
; F8: Project A
F8::
{
    global currentProject := "ProjectA"
    RequestNextTask()
}

; Shift+F8: Project B
+F8::
{
    global currentProject := "ProjectB"
    RequestNextTask()
}

RequestNextTask()
{
    ; Use global currentProject variable
    ; ...
}
```

### 4. Notification Sound

```autohotkey
F8::
{
    ; ... request task ...
    
    ; Play sound when done
    SoundBeep 1000, 100
}
```

### 5. Logging

```autohotkey
LogToFile(message)
{
    FileAppend FormatTime() . " - " . message . "`n", "ahk-log.txt"
}

F8::
{
    LogToFile("F8 pressed - requesting task")
    ; ... rest of code ...
}
```

---

## 📚 Resources

### AutoHotkey
- **Docs:** https://www.autohotkey.com/docs/v2/
- **Forum:** https://www.autohotkey.com/boards/
- **Tutorial:** https://www.autohotkey.com/docs/v2/Tutorial.htm

### Kiro IDE
- **Docs:** (Kiro documentation)
- **MCP Guide:** (MCP integration guide)

### Brain Server
- **API Docs:** API.md
- **README:** README.md

---

## 🎓 Advanced Examples

### Example 1: Auto-commit after task

```autohotkey
F9::
{
    ; Report result
    ReportTaskResult()
    
    ; Auto git commit
    Sleep 1000
    Run "git add ."
    Sleep 500
    Run 'git commit -m "Auto: Task completed"'
    
    ShowNotification("Task reported and committed!")
}
```

### Example 2: Time tracking

```autohotkey
global taskStartTime := 0

F8::
{
    ; Request task
    RequestNextTask()
    
    ; Start timer
    taskStartTime := A_TickCount
}

F9::
{
    ; Calculate duration
    duration := (A_TickCount - taskStartTime) / 1000
    
    ; Report with duration
    ReportTaskResult("Completed in " . duration . " seconds")
}
```

### Example 3: Batch processing

```autohotkey
; Ctrl+F8: Auto-pilot mode (10 tasks)
^F8::
{
    Loop 10
    {
        ; Request task
        Send "{F8}"
        Sleep 5000  ; Wait for Kiro to process
        
        ; Report result
        Send "{F9}"
        Sleep 2000
    }
    
    ShowNotification("Batch completed!")
}
```

---

**Happy automating! 🎉**
