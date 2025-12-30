/**
 * Electron Desktop App - Điều khiển Auto-Dev Brain nhanh
 */
const { app, BrowserWindow, Tray, Menu, ipcMain, nativeImage } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow = null;
let tray = null;
let serverProcess = null;
const API_PORT = 3000;
const API_BASE = `http://localhost:${API_PORT}`;

// Tạo cửa sổ chính
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 900,
    height: 700,
    minWidth: 800,
    minHeight: 600,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true
    },
    titleBarStyle: 'default',
    backgroundColor: '#0f172a'
  });

  // Load UI
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Mở DevTools trong dev mode
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Tối ưu hóa hiệu suất
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.setZoomFactor(1.0);
  });
}

// Tạo system tray
function createTray() {
  const icon = nativeImage.createEmpty();
  tray = new Tray(icon);
  
  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Mở Control Panel',
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
        } else {
          createWindow();
        }
      }
    },
    {
      label: 'Mở Web Dashboard',
      click: () => {
        const { shell } = require('electron');
        shell.openExternal(API_BASE);
      }
    },
    { type: 'separator' },
    {
      label: 'Khởi động Server',
      click: startServer,
      enabled: !isServerRunning()
    },
    {
      label: 'Dừng Server',
      click: stopServer,
      enabled: isServerRunning()
    },
    { type: 'separator' },
    {
      label: 'Thoát',
      click: () => {
        stopServer();
        app.quit();
      }
    }
  ]);

  tray.setToolTip('Auto-Dev Brain Control');
  tray.setContextMenu(contextMenu);
}

// Kiểm tra server đang chạy
function isServerRunning() {
  return serverProcess !== null && serverProcess.exitCode === null;
}

// Khởi động server
function startServer() {
  if (isServerRunning()) {
    console.log('Server đã đang chạy');
    return;
  }

  console.log('Đang khởi động server...');
  const serverPath = path.join(__dirname, '..', 'src', 'index.js');
  
  serverProcess = spawn('node', [serverPath], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: API_PORT }
  });

  serverProcess.stdout.on('data', (data) => {
    console.log(`[Server] ${data}`);
    if (mainWindow) {
      mainWindow.webContents.send('server-log', data.toString());
    }
  });

  serverProcess.stderr.on('data', (data) => {
    console.error(`[Server Error] ${data}`);
    if (mainWindow) {
      mainWindow.webContents.send('server-error', data.toString());
    }
  });

  serverProcess.on('exit', (code) => {
    console.log(`Server đã dừng với code ${code}`);
    serverProcess = null;
    if (mainWindow) {
      mainWindow.webContents.send('server-status', { running: false });
    }
    updateTrayMenu();
  });

  // Chờ server khởi động
  setTimeout(() => {
    if (mainWindow) {
      mainWindow.webContents.send('server-status', { running: true });
    }
    updateTrayMenu();
  }, 2000);
}

// Dừng server
function stopServer() {
  if (serverProcess) {
    console.log('Đang dừng server...');
    serverProcess.kill();
    serverProcess = null;
    if (mainWindow) {
      mainWindow.webContents.send('server-status', { running: false });
    }
    updateTrayMenu();
  }
}

// Cập nhật tray menu
function updateTrayMenu() {
  if (tray) {
    createTray(); // Recreate menu
  }
}

// IPC Handlers - Giao tiếp với renderer process
ipcMain.handle('start-server', async () => {
  startServer();
  return { success: true };
});

ipcMain.handle('stop-server', async () => {
  stopServer();
  return { success: true };
});

ipcMain.handle('check-server', async () => {
  try {
    // Use simple HTTP request
    const http = require('http');
    return new Promise((resolve) => {
      const req = http.get(`${API_BASE}/health`, { timeout: 2000 }, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
          try {
            resolve({ running: true, data: JSON.parse(data) });
          } catch {
            resolve({ running: true });
          }
        });
      });
      req.on('error', () => resolve({ running: false }));
      req.on('timeout', () => {
        req.destroy();
        resolve({ running: false });
      });
    });
  } catch {
    return { running: isServerRunning() };
  }
});

ipcMain.handle('api-request', async (event, { method, path, body }) => {
  try {
    const http = require('http');
    
    return new Promise((resolve, reject) => {
      const options = {
        hostname: 'localhost',
        port: API_PORT,
        path: path || '/health',
        method: method || 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      };

      const req = http.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, data });
          }
        });
      });

      req.on('error', (error) => {
        resolve({ status: 0, error: error.message });
      });

      req.on('timeout', () => {
        req.destroy();
        resolve({ status: 0, error: 'Timeout' });
      });

      req.setTimeout(10000);

      if (body) {
        req.write(JSON.stringify(body));
      }
      req.end();
    });
  } catch (error) {
    return { status: 0, error: error.message };
  }
});

// App lifecycle
app.whenReady().then(() => {
  createWindow();
  createTray();

  // Tự động khởi động server khi app mở
  setTimeout(() => {
    startServer();
  }, 1000);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  // Không thoát khi đóng cửa sổ, chỉ ẩn vào tray
  if (process.platform !== 'darwin') {
    // mainWindow = null;
  }
});

app.on('before-quit', () => {
  stopServer();
});

app.on('will-quit', () => {
  stopServer();
});

