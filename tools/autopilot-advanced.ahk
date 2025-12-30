; ============================================
; Auto-Pilot Advanced - Tự động điều khiển Kiro IDE
; Tự động: Request task → Paste vào Kiro → Execute → Report
; ============================================

#Requires AutoHotkey v2.0
#SingleInstance Force

; Configuration
BRAIN_URL := "http://localhost:3000"
KIRO_EXE := "Kiro.exe"
KIRO_WINDOW := "ahk_exe Kiro.exe"

; Global variables
global autoPilotRunning := false
global currentStepId := ""
global taskCount := 0

; ============================================
; F8: Toggle Auto-Pilot
; ============================================
F8::
{
    global autoPilotRunning
    
    if (autoPilotRunning) {
        StopAutoPilot()
    } else {
        StartAutoPilot()
    }
}

; ============================================
; Start Auto-Pilot
; ============================================
StartAutoPilot()
{
    global autoPilotRunning, taskCount
    
    if (!CheckKiroRunning()) {
        ShowError("Kiro IDE is not running!`n`nPlease start Kiro IDE first.")
        return
    }
    
    if (!CheckBrainServer()) {
        ShowError("Brain server is not running!`n`nPlease run: npm run dev")
        return
    }
    
    autoPilotRunning := true
    taskCount := 0
    
    ShowNotification("🤖 Auto-Pilot Started!", "AI will control Kiro IDE automatically")
    
    ; Start the loop
    SetTimer(AutoPilotLoop, 1000)
}

; ============================================
; Stop Auto-Pilot
; ============================================
StopAutoPilot()
{
    global autoPilotRunning, taskCount
    
    autoPilotRunning := false
    SetTimer(AutoPilotLoop, 0)
    
    ShowNotification("⏹️ Auto-Pilot Stopped", "Completed " . taskCount . " tasks")
}

; ============================================
; Main Auto-Pilot Loop
; ============================================
AutoPilotLoop()
{
    global autoPilotRunning, currentStepId, taskCount
    
    if (!autoPilotRunning) {
        return
    }
    
    ; Stop timer while processing
    SetTimer(AutoPilotLoop, 0)
    
    try {
        ; Step 1: Request next task from Brain
        taskData := RequestNextTask()
        
        if (!taskData) {
            ShowError("Failed to get next task!`n`nRetrying in 10 seconds...")
            SetTimer(AutoPilotLoop, 10000)
            return
        }
        
        currentStepId := taskData["stepId"]
        prompt := taskData["prompt"]
        taskCount++
        
        ShowNotification("📝 Task #" . taskCount, "Received new task from AI")
        
        ; Step 2: Paste prompt into Kiro IDE
        success := PastePromptToKiro(prompt)
        
        if (!success) {
            ShowError("Failed to paste prompt to Kiro!`n`nRetrying...")
            SetTimer(AutoPilotLoop, 5000)
            return
        }
        
        ; Step 3: Wait for Kiro to execute (simulate)
        ShowNotification("⚙️ Executing...", "Kiro is processing the task")
        Sleep(10000) ; Wait 10 seconds for execution
        
        ; Step 4: Report result back to Brain
        ReportResult(currentStepId, "done", "Task completed by auto-pilot")
        
        ShowNotification("✅ Task #" . taskCount . " Done", "Moving to next task...")
        
        ; Step 5: Schedule next task
        SetTimer(AutoPilotLoop, 5000) ; Next task after 5 seconds
        
    } catch as err {
        ShowError("Error in auto-pilot loop:`n`n" . err.Message)
        SetTimer(AutoPilotLoop, 10000)
    }
}

; ============================================
; Request Next Task from Brain Server
; ============================================
RequestNextTask()
{
    try {
        ; Call Brain API
        cmd := 'powershell -Command "$response = Invoke-RestMethod -Uri ''' . BRAIN_URL . '/mcp/next-prompt'' -Method Post -ContentType ''application/json'' -Body ''{\""project\"":\""Auto-Pilot\"",\""kiroSummary\"":\""Auto-pilot task\""}'' ; $response | ConvertTo-Json"'
        
        result := RunWaitOutput(cmd)
        
        if (result = "") {
            return false
        }
        
        ; Parse JSON response
        data := Map()
        
        ; Extract stepId
        if (RegExMatch(result, '"stepId"\s*:\s*"([^"]+)"', &match)) {
            data["stepId"] := match[1]
        }
        
        ; Extract prompt
        if (RegExMatch(result, '"prompt"\s*:\s*"([^"]+)"', &match)) {
            data["prompt"] := match[1]
        }
        
        if (!data.Has("stepId") || !data.Has("prompt")) {
            return false
        }
        
        return data
        
    } catch {
        return false
    }
}

; ============================================
; Paste Prompt to Kiro IDE
; ============================================
PastePromptToKiro(prompt)
{
    try {
        ; Activate Kiro window
        if (!WinExist(KIRO_WINDOW)) {
            return false
        }
        
        WinActivate(KIRO_WINDOW)
        Sleep(500)
        
        ; Open Kiro chat/command input
        ; Method 1: Try Ctrl+L (chat input)
        Send("^l")
        Sleep(500)
        
        ; Clear any existing text
        Send("^a")
        Sleep(100)
        
        ; Paste the prompt
        A_Clipboard := prompt
        Sleep(100)
        Send("^v")
        Sleep(500)
        
        ; Submit (Enter)
        Send("{Enter}")
        Sleep(500)
        
        return true
        
    } catch {
        return false
    }
}

; ============================================
; Report Result to Brain Server
; ============================================
ReportResult(stepId, status, summary)
{
    try {
        cmd := 'powershell -Command "Invoke-RestMethod -Uri ''' . BRAIN_URL . '/mcp/report-result'' -Method Post -ContentType ''application/json'' -Body ''{\""stepId\"":\""' . stepId . '\"",\""status\"":\""' . status . '\"",\""resultSummary\"":\""' . summary . '\""}'' "'
        
        RunWait(cmd, , "Hide")
        return true
        
    } catch {
        return false
    }
}

; ============================================
; Helper Functions
; ============================================

CheckKiroRunning()
{
    return WinExist(KIRO_WINDOW) ? true : false
}

CheckBrainServer()
{
    try {
        cmd := 'powershell -Command "try { $r = Invoke-RestMethod -Uri ''' . BRAIN_URL . '/health'' -TimeoutSec 2; exit 0 } catch { exit 1 }"'
        result := RunWait(cmd, , "Hide")
        return result = 0
    } catch {
        return false
    }
}

RunWaitOutput(cmd)
{
    shell := ComObject("WScript.Shell")
    exec := shell.Exec(cmd)
    output := exec.StdOut.ReadAll()
    return output
}

ShowNotification(title, message)
{
    TrayTip(title, message, 1)
}

ShowError(message)
{
    MsgBox(message, "Auto-Pilot Error", "Icon!")
}

; ============================================
; Startup
; ============================================
ShowNotification("Auto-Pilot Ready", "Press F8 to start/stop`n`nMake sure Kiro IDE and Brain server are running")
