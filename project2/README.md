# 弱密码识别工具

一个纯前端实现的密码强度检测工具，帮助用户识别密码强弱并提供详细改进建议。

## 功能特点

- ✅ **密码强度分析** - 多维度分析密码安全性
- ✅ **详细改进建议** - 针对密码弱点提供具体改进方案
- ✅ **强密码生成** - 可自定义生成强密码
- ✅ **多语言支持** - 支持中文/英文切换
- ✅ **隐私保护** - 所有密码处理均在本地完成，不上传服务器
- ✅ **响应式设计** - 支持桌面和移动设备

## 快速开始

### 方法一：直接打开

1. 下载项目文件
2. 用浏览器打开 [`index.html`](index.html:1) 即可使用

### 方法二：使用本地服务器

```bash
# 使用 Python 3
python -m http.server 8000

# 使用 Python 2
python -m SimpleHTTPServer 8000

# 使用 Node.js (如已安装)
npx serve .

# 使用 PHP
php -S localhost:8000
```

然后在浏览器中访问 `http://localhost:8000`

### 方法三：部署到静态网站托管服务

可以部署到以下平台：
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

## 项目结构

```
.
├── index.html                      # 主页面
├── css/
│   └── style.css                   # 样式文件
├── js/
│   ├── app.js                      # 主应用逻辑
│   ├── password-analyzer.js        # 密码分析核心模块
│   ├── common-passwords.js         # 常见密码库
│   └── keyboard-patterns.js        # 键盘模式检测
├── README.md                       # 项目说明
└── 弱密码识别软件需求文档.md       # 软件需求文档
```

## 使用说明

### 检测密码强度

1. 在输入框中输入待检测的密码
2. 点击"检测密码强度"按钮或按 Enter 键
3. 查看检测结果和改进建议

### 生成强密码

1. 点击"生成强密码"按钮
2. 设置密码长度和字符类型
3. 点击"生成"按钮
4. 点击"复制"按钮复制生成的密码

### 切换语言

点击右上角的 "EN/中" 按钮切换中英文界面。

## 密码强度等级

| 等级 | 名称 | 颜色 | 判定标准 |
|------|------|------|----------|
| 1 | 极弱 | 🔴 红色 | 长度<6或纯数字/字母 |
| 2 | 弱 | 🟠 橙色 | 长度6-7，字符类型单一 |
| 3 | 中等 | 🟡 黄色 | 长度8-11，包含2-3种字符类型 |
| 4 | 强 | 🟢 绿色 | 长度12-15，包含3-4种字符类型 |
| 5 | 极强 | 🔵 蓝色 | 长度≥16，包含4种字符类型且无重复 |

## 技术栈

- **前端**: HTML5 + CSS3 + JavaScript (ES6+)
- **无依赖**: 纯原生实现，无需 Node.js 或其他构建工具

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 安全说明

- 所有密码处理均在浏览器本地完成
- 密码不会上传到任何服务器
- 使用加密安全的随机数生成器生成密码

## 开发

### 修改密码强度算法

编辑 [`js/password-analyzer.js`](js/password-analyzer.js:1) 中的 [`_calculateScores`](js/password-analyzer.js:109)、[`_calculateTotalScore`](js/password-analyzer.js:139) 和 [`_determineStrength`](js/password-analyzer.js:158) 方法。

### 添加常见密码

编辑 [`js/common-passwords.js`](js/common-passwords.js:1) 中的 `COMMON_PASSWORDS` 数组。

### 添加键盘模式

编辑 [`js/keyboard-patterns.js`](js/keyboard-patterns.js:1) 中的 `COMMON_SEQUENCES` 数组。

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 Issue
- 发送邮件

---

**注意**: 本工具仅用于密码强度评估，请妥善保管您的密码，不要在不安全的地方输入或存储。
