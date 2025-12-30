; ============================================
; Auto-Dev Brain - Kiro IDE Integration
; AutoHotkey v2.0+ Script
; ============================================

#Requires AutoHotkey v2.0

; Configuration
BRAIN_URL := "http://localhost:3000"
KIRO_EXE := "Kiro.exe"

; ============================================
; HOTKEYS
; ============================================

; F8: Request next prompt from brain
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
        ShowError("Brain server is not running!`nStart with: npm run dev")
        return
    }
    
    ; Activate Kiro and request task
    WinActivate "ahk_exe " . KIRO_EXE
    Sleep 100
    
    ; Open command palette
    Send "^+p"
    Sleep 200
    
    ; Type command
    SendText "Kiro: Request Next Task"
    Sleep 100
    Send "{Enter}"
    
    ShowNotification("Requesting next task...")
}

; F9: Report task result
F9::
{
    if !WinExist("ahk_exe " . KIRO_EXE)
    {
        ShowError("Kiro IDE is not running!")
        return
    }
    
    WinActivate "ahk_exe " . KIRO_EXE
    Sleep 100
    
    ; Open command palette
    Send "^+p"
    Sleep 200
    
    ; Type command
    SendText "Kiro: Report Task Result"
    Sleep 100
    Send "{Enter}"
    
    ShowNotification("Reporting task result...")
}

; F10: Show debug info in browser
F10::
{
    Run BRAIN_URL . "/debug"
}

; F11: Show history in browser
F11::
{
    Run BRAIN_URL . "/history"
}

; Ctrl+F8: Reset memory (with confirmation)
^F8::
{
    result := MsgBox("Reset memory? This will delete all history!", "Confirm Reset", "YesNo Icon!")
    if result = "Yes"
    {
        ; Use PowerShell to call API
        cmd := 'powershell -Command "Invoke-RestMethod -Uri ' . BRAIN_URL . '/memory/reset -Method Post"'
        try {
            RunWait cmd, , "Hide"
            ShowNotification("Memory reset successfully!")
        } catch {
            ShowError("Failed to reset memory!")
        }
    }
}

; Ctrl+F10: Check server health
^F10::
{
    if CheckBrainServer()
    {
        ShowNotification("Brain server is running! ✓")
    }
    else
    {
        ShowError("Brain server is NOT running! ✗")
    }
}

; ============================================
; HELPER FUNCTIONS
; ============================================

; Check if brain server is running
CheckBrainServer()
{
    try
    {
        cmd := 'powershell -Command "try { $r = Invoke-RestMethod -Uri ' . BRAIN_URL . '/health -TimeoutSec 2; exit 0 } catch { exit 1 }"'
        result := RunWait(cmd, , "Hide")
        return result = 0
    }
    catch
    {
        return false
    }
}

; Show notification
ShowNotification(message)
{
    TrayTip "Auto-Dev Brain", message, 1
}

; Show error
ShowError(message)
{
    MsgBox message, "Error", "Icon!"
}

; ============================================
; STARTUP
; ============================================

; Show startup notification
ShowNotification("Hotkeys active!`n`nF8 = Request Next Task`nF9 = Report Result`nF10 = Debug Info`nF11 = History`nCtrl+F8 = Reset Memory`nCtrl+F10 = Check Server")

; Optional: Check server on startup
if !CheckBrainServer()
{
    ShowError("Warning: Brain server is not running!`n`nStart with: npm run dev")
}
