# 构建 Windows 应用程序

本指南将帮助您将 Auto-Dev Brain 构建为独立的 Windows 可执行文件（.exe）。

## 前置要求

1. **Node.js** (v16 或更高版本)
   - 下载: https://nodejs.org/

2. **npm** (通常随 Node.js 一起安装)

## 快速开始

### 方法 1: 使用构建脚本（推荐）

1. 双击运行 `BUILD.bat`
2. 脚本会自动：
   - 检查 Node.js 是否安装
   - 安装必要的依赖（electron, electron-builder）
   - 构建 Windows 应用程序
3. 构建完成后，在 `dist` 文件夹中找到：
   - **Auto-Dev Brain Setup X.X.X.exe** - 安装程序
   - **Auto-Dev Brain X.X.X.exe** - 便携版（无需安装）

### 方法 2: 使用命令行

```bash
# 安装依赖
npm install

# 构建 Windows 应用（安装程序 + 便携版）
npm run build:win

# 或只构建便携版
npm run build:win:portable
```

## 构建输出

构建完成后，您会在 `dist` 文件夹中找到：

- **Auto-Dev Brain Setup X.X.X.exe** - NSIS 安装程序
  - 可以安装到系统
  - 创建桌面快捷方式
  - 添加到开始菜单

- **Auto-Dev Brain X.X.X.exe** - 便携版
  - 无需安装，直接运行
  - 可以放在任何位置
  - 适合 USB 驱动器

## 自定义图标

1. 准备一个图标文件（.ico 格式，建议 256x256 或更大）
2. 将图标文件重命名为 `icon.ico`
3. 放置到 `build/` 文件夹中
4. 重新构建应用

如果没有图标文件，electron-builder 会使用默认图标。

## 故障排除

### 错误: Cannot find module 'electron'

**解决方案:**
```bash
npm install
```

### 错误: robotjs 编译失败

robotjs 需要 Visual Studio Build Tools 来编译。如果遇到此错误：

1. **选项 1**: 安装 Visual Studio Build Tools
   - 下载: https://visualstudio.microsoft.com/downloads/
   - 选择 "Desktop development with C++" 工作负载

2. **选项 2**: 跳过 robotjs（如果不需要）
   - 构建仍然可以继续，但 robotjs 功能将不可用
   - 使用 `npm install --no-optional` 跳过可选依赖

### 构建速度慢

首次构建会下载 Electron 二进制文件，可能需要几分钟。后续构建会更快。

### 杀毒软件误报

某些杀毒软件可能会标记新构建的 .exe 文件。这是误报，因为：
- 代码是您自己的
- Electron 应用包含 Node.js 运行时
- 可以添加到杀毒软件白名单

## 分发应用

构建的 .exe 文件可以：
- 直接分发给其他用户
- 上传到文件共享服务
- 打包到 ZIP 文件分发

**注意**: 用户需要：
- Windows 7 或更高版本
- 不需要安装 Node.js（已包含在应用中）

## 技术细节

- **构建工具**: electron-builder
- **打包格式**: NSIS (安装程序) + Portable (便携版)
- **架构**: x64 (64位)
- **Node.js**: 包含在 Electron 运行时中

## 更新应用

要更新应用版本：

1. 编辑 `package.json` 中的 `version` 字段
2. 重新运行构建脚本
3. 新的版本号会自动应用到构建输出

