// Auto-Dev Brain Dashboard JavaScript

const API_BASE = 'http://localhost:3000';
let currentProject = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    checkServerStatus();
    loadProjects();
    loadDocs();
    loadLogs();
    
    // Auto refresh every 5 seconds
    setInterval(() => {
        checkServerStatus();
        loadLogs();
    }, 5000);
});

// Check server status
async function checkServerStatus() {
    try {
        const response = await fetch(`${API_BASE}/health`);
        const data = await response.json();
        
        if (data.status === 'ok') {
            document.getElementById('serverStatus').textContent = '🟢 Server đang chạy';
            document.getElementById('serverStatus').className = 'status';
            
            // Update stats
            document.getElementById('projectCount').textContent = data.memory?.project ? 1 : 0;
            document.getElementById('taskCount').textContent = data.memory?.historyCount || 0;
            document.getElementById('uptime').textContent = formatUptime(data.uptime);
            document.getElementById('llmStatus').textContent = data.llm?.status === 'ok' ? '✅' : '❌';
        }
    } catch (error) {
        document.getElementById('serverStatus').textContent = '🔴 Server offline';
        document.getElementById('serverStatus').className = 'status offline';
    }
}

// Format uptime
function formatUptime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hours > 0) return `${hours}h ${minutes}m`;
    if (minutes > 0) return `${minutes}m ${secs}s`;
    return `${secs}s`;
}

// Load projects
async function loadProjects() {
    try {
        const response = await fetch(`${API_BASE}/memory`);
        const data = await response.json();
        
        const projectList = document.getElementById('projectList');
        projectList.innerHTML = '';
        
        if (data.project) {
            const li = document.createElement('li');
            li.className = 'project-item active';
            li.innerHTML = `
                <div>
                    <strong>${data.project}</strong><br>
                    <small>${data.goals?.length || 0} mục tiêu | ${data.history?.length || 0} tasks</small>
                </div>
                <button class="btn" onclick="switchProject('${data.project}')">Chọn</button>
            `;
            projectList.appendChild(li);
            currentProject = data.project;
        } else {
            projectList.innerHTML = '<li class="project-item">Chưa có dự án nào</li>';
        }
    } catch (error) {
        console.error('Load projects failed:', error);
    }
}

// Load documentation
function loadDocs() {
    const docs = [
        { name: 'README', file: 'README.md', icon: '📖' },
        { name: 'Quick Start', file: 'QUICKSTART.md', icon: '🚀' },
        { name: 'API Docs', file: 'API.md', icon: '📡' },
        { name: 'AutoHotkey', file: 'AUTOHOTKEY_GUIDE.md', icon: '🎮' },
        { name: 'Docker', file: 'DOCKER.md', icon: '🐳' },
        { name: 'FAQ', file: 'FAQ.md', icon: '❓' },
        { name: 'Security', file: 'SECURITY.md', icon: '🔒' },
        { name: 'Roadmap', file: 'ROADMAP.md', icon: '🗺️' }
    ];
    
    const docsList = document.getElementById('docsList');
    docsList.innerHTML = '';
    
    docs.forEach(doc => {
        const div = document.createElement('div');
        div.className = 'doc-card';
        div.innerHTML = `
            <h3>${doc.icon}</h3>
            <p>${doc.name}</p>
        `;
        div.onclick = () => openDoc(doc.file);
        docsList.appendChild(div);
    });
}

// Open documentation
function openDoc(filename) {
    window.open(`/${filename}`, '_blank');
}

// Scroll to section
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// ==================== AUTO-PILOT ====================

let autoPilotRunning = false;
let autoPilotMode = 'prompt'; // 'prompt' hoặc 'screen'

// Toggle auto-pilot
async function toggleAutoPilot() {
    try {
        const response = await fetch(`${API_BASE}/autopilot/toggle`, {
            method: 'POST'
        });
        
        const data = await response.json();
        
        if (data.success) {
            autoPilotRunning = data.status?.running || false;
            autoPilotMode = data.status?.mode || 'prompt';
            updateAutoPilotUI();
            
            if (autoPilotRunning) {
                showNotification('🚀 Auto-Pilot Started!', `Mode: ${autoPilotMode}. AI will work automatically`, 'success');
            } else {
                showNotification('⏹️ Auto-Pilot Stopped', `Completed ${data.stats?.success || 0} tasks`, 'info');
            }
        }
    } catch (error) {
        showNotification('❌ Error', 'Failed to toggle auto-pilot', 'error');
    }
}

// Start auto-pilot with mode
async function startAutoPilot(mode) {
    try {
        const response = await fetch(`${API_BASE}/autopilot/start`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mode })
        });
        
        const data = await response.json();
        
        if (data.success) {
            autoPilotRunning = true;
            autoPilotMode = mode;
            updateAutoPilotUI();
            showNotification('🚀 Auto-Pilot Started!', `Mode: ${mode}`, 'success');
        }
    } catch (error) {
        showNotification('❌ Error', 'Failed to start auto-pilot', 'error');
    }
}

// Set auto-pilot mode
async function setAutoPilotMode(mode) {
    try {
        const response = await fetch(`${API_BASE}/autopilot/mode`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mode })
        });
        
        const data = await response.json();
        
        if (data.success) {
            autoPilotMode = mode;
            updateModeSelector();
            showNotification('✅ Mode Changed', `Auto-pilot mode set to: ${mode}`, 'success');
        }
    } catch (error) {
        showNotification('❌ Error', 'Failed to set mode', 'error');
    }
}

// Update mode selector UI
function updateModeSelector() {
    const promptBtn = document.getElementById('modePrompt');
    const screenBtn = document.getElementById('modeScreen');
    
    if (promptBtn && screenBtn) {
        promptBtn.classList.toggle('active', autoPilotMode === 'prompt');
        screenBtn.classList.toggle('active', autoPilotMode === 'screen');
    }
}

// Update auto-pilot UI
function updateAutoPilotUI() {
    const btn = document.getElementById('autopilotBtn');
    const statusDiv = document.getElementById('autopilotStatus');
    
    if (autoPilotRunning) {
        btn.classList.add('running');
        btn.innerHTML = '<i class="fas fa-stop"></i>';
        btn.title = 'Stop Auto-Pilot (F8)';
        statusDiv.classList.add('show');
    } else {
        btn.classList.remove('running');
        btn.innerHTML = '<i class="fas fa-robot"></i>';
        btn.title = 'Start Auto-Pilot (F8)';
        statusDiv.classList.remove('show');
    }
}

// Update auto-pilot status
async function updateAutoPilotStatus() {
    if (!autoPilotRunning) return;
    
    try {
        const response = await fetch(`${API_BASE}/autopilot/status`);
        const data = await response.json();
        
        document.getElementById('apStatus').textContent = data.running ? 'Running' : 'Stopped';
        document.getElementById('apStatus').style.color = data.running ? 'var(--success)' : 'var(--gray)';
        document.getElementById('apTasks').textContent = data.taskCount || 0;
        document.getElementById('apSuccess').textContent = data.successCount || 0;
        document.getElementById('apFailed').textContent = data.failCount || 0;
        
        // Update mode display
        const modeDisplay = document.getElementById('apMode');
        if (modeDisplay) {
            modeDisplay.textContent = data.mode || 'prompt';
        }
        
        autoPilotRunning = data.running;
        autoPilotMode = data.mode || 'prompt';
        updateAutoPilotUI();
        updateModeSelector();
    } catch (error) {
        console.error('Failed to update auto-pilot status:', error);
    }
}

// Manual screen scan
async function scanScreen() {
    try {
        showNotification('📸 Scanning...', 'Please wait', 'info');
        const response = await fetch(`${API_BASE}/screen/scan`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ context: 'Manual scan request' })
        });
        
        const data = await response.json();
        
        if (data.success) {
            const analysis = data.analysis;
            let message = `Description: ${analysis.description.substring(0, 200)}...\n\n`;
            message += `Suggested Actions: ${analysis.suggestedActions.length}\n`;
            if (analysis.suggestedActions.length > 0) {
                message += analysis.suggestedActions.map(a => `- ${a.type}: ${a.target || a.text || a.key || ''}`).join('\n');
            }
            showNotification('✅ Screen Scanned', message, 'success');
        }
    } catch (error) {
        showNotification('❌ Error', 'Failed to scan screen', 'error');
    }
}

// Show notification
function showNotification(title, message, type = 'info') {
    // Simple alert for now (can be replaced with toast notification)
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    alert(`${icon} ${title}\n\n${message}`);
}

// Keyboard shortcut: F8 to toggle auto-pilot
document.addEventListener('keydown', (e) => {
    if (e.key === 'F8') {
        e.preventDefault();
        toggleAutoPilot();
    }
});

// Update auto-pilot status every 2 seconds
setInterval(updateAutoPilotStatus, 2000);

// Load logs
async function loadLogs() {
    try {
        const response = await fetch(`${API_BASE}/debug`);
        const data = await response.json();
        
        const logViewer = document.getElementById('logViewer');
        logViewer.innerHTML = `
            <div class="log-line">Server uptime: ${formatUptime(data.server?.uptime || 0)}</div>
            <div class="log-line">Project: ${data.project?.name || 'N/A'}</div>
            <div class="log-line">Total tasks: ${data.history?.total || 0}</div>
            <div class="log-line">Completed: ${data.history?.completed || 0}</div>
            <div class="log-line">Failed: ${data.history?.failed || 0}</div>
            <div class="log-line">Pending: ${data.history?.pending || 0}</div>
        `;
        
        // Add recent history
        if (data.history?.recent) {
            data.history.recent.forEach(item => {
                const div = document.createElement('div');
                div.className = `log-line ${item.status === 'failed' ? 'error' : ''}`;
                div.textContent = `[${item.status}] Step ${item.step}: ${item.promptForKiro?.substring(0, 80)}...`;
                logViewer.appendChild(div);
            });
        }
    } catch (error) {
        console.error('Load logs failed:', error);
    }
}

// Refresh logs
function refreshLogs() {
    loadLogs();
}

// Clear logs
function clearLogs() {
    document.getElementById('logViewer').innerHTML = '<div class="log-line">Logs cleared</div>';
}

// Show new project modal
function showNewProjectModal() {
    document.getElementById('newProjectModal').style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('newProjectModal').style.display = 'none';
}

// Create project
async function createProject(event) {
    event.preventDefault();
    
    const name = document.getElementById('projectName').value;
    const goalsText = document.getElementById('projectGoals').value;
    const rulesText = document.getElementById('projectRules').value;
    
    const goals = goalsText.split('\n').filter(g => g.trim());
    const rules = rulesText.split('\n').filter(r => r.trim());
    
    try {
        const response = await fetch(`${API_BASE}/memory/init`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ project: name, goals, rules })
        });
        
        if (response.ok) {
            alert('✅ Dự án đã được tạo thành công!');
            closeModal();
            loadProjects();
        } else {
            alert('❌ Lỗi khi tạo dự án');
        }
    } catch (error) {
        alert('❌ Không thể kết nối đến server');
    }
}

// Request next task
async function requestNextTask() {
    if (!currentProject) {
        alert('⚠️ Vui lòng tạo dự án trước!');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/mcp/next-prompt`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                project: currentProject,
                kiroSummary: 'Dashboard request',
                lastPrompt: null,
                lastResult: null
            })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert(`✅ Task mới:\n\n${data.prompt}\n\nStep ID: ${data.stepId}`);
            loadProjects();
            loadLogs();
        } else {
            alert(`❌ Lỗi: ${data.error}`);
        }
    } catch (error) {
        alert('❌ Không thể kết nối đến server');
    }
}

// Report result
async function reportResult() {
    const stepId = prompt('Nhập Step ID:');
    if (!stepId) return;
    
    const result = prompt('Nhập kết quả:');
    if (!result) return;
    
    try {
        const response = await fetch(`${API_BASE}/mcp/report-result`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                stepId,
                status: 'done',
                resultSummary: result
            })
        });
        
        if (response.ok) {
            alert('✅ Đã báo cáo kết quả thành công!');
            loadProjects();
            loadLogs();
        } else {
            alert('❌ Lỗi khi báo cáo kết quả');
        }
    } catch (error) {
        alert('❌ Không thể kết nối đến server');
    }
}

// View history
async function viewHistory() {
    try {
        const response = await fetch(`${API_BASE}/history?limit=20`);
        const data = await response.json();
        
        let historyText = `📜 Lịch sử (${data.total} tasks)\n\n`;
        
        data.items.forEach(item => {
            historyText += `[${item.status}] Step ${item.step}\n`;
            historyText += `Prompt: ${item.promptForKiro?.substring(0, 100)}...\n`;
            if (item.resultSummary) {
                historyText += `Result: ${item.resultSummary.substring(0, 100)}...\n`;
            }
            historyText += `\n`;
        });
        
        alert(historyText);
    } catch (error) {
        alert('❌ Không thể tải lịch sử');
    }
}

// Reset memory
async function resetMemory() {
    if (!confirm('⚠️ Bạn có chắc muốn reset memory? Tất cả lịch sử sẽ bị xóa!')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/memory/reset`, {
            method: 'POST'
        });
        
        if (response.ok) {
            alert('✅ Memory đã được reset!');
            loadProjects();
            loadLogs();
        } else {
            alert('❌ Lỗi khi reset memory');
        }
    } catch (error) {
        alert('❌ Không thể kết nối đến server');
    }
}

// Server control functions
function startServer() {
    alert('ℹ️ Để start server, chạy lệnh: npm run dev');
}

function stopServer() {
    alert('ℹ️ Để stop server, nhấn Ctrl+C trong terminal');
}

function restartServer() {
    alert('ℹ️ Để restart server:\n1. Nhấn Ctrl+C\n2. Chạy: npm run dev');
}

function viewLogs() {
    window.open('../logs/combined.log', '_blank');
}

// Switch project
function switchProject(projectName) {
    currentProject = projectName;
    alert(`✅ Đã chuyển sang dự án: ${projectName}`);
}
