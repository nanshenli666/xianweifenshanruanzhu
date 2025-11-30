# HDCC 纤维取向分析系统 - 部署指南

## 📦 部署方式

### 方式 1：本地文件打开（最简单）

#### 步骤

1. **打开文件**
   - 在文件管理器中找到 `index.html`
   - 右键点击 → "用默认浏览器打开"
   - 或直接双击 `index.html`

2. **使用应用**
   - 点击"📂 点击上传数据文件"按钮
   - 选择 Excel 或 CSV 文件
   - 查看分析结果

#### 优点
- ✅ 无需配置
- ✅ 无需网络
- ✅ 即开即用

#### 缺点
- ❌ 某些浏览器可能有跨域限制
- ❌ 无法在网络上共享

---

### 方式 2：本地 Web 服务器

#### 使用 Python

**Python 3.x**：
```bash
# 进入项目目录
cd d:\李海龙\课题\纤维分布软著

# 启动 Web 服务器
python -m http.server 8000
```

**Python 2.x**：
```bash
python -m SimpleHTTPServer 8000
```

然后在浏览器中打开：`http://localhost:8000`

#### 使用 Node.js

```bash
# 全局安装 http-server
npm install -g http-server

# 启动服务器
http-server -p 8000
```

然后在浏览器中打开：`http://localhost:8000`

#### 使用 Live Server（VS Code 扩展）

1. 在 VS Code 中安装 "Live Server" 扩展
2. 右键点击 `index.html`
3. 选择 "Open with Live Server"
4. 自动打开浏览器

#### 优点
- ✅ 支持热重载
- ✅ 避免跨域问题
- ✅ 更接近生产环境

#### 缺点
- ❌ 需要安装额外工具
- ❌ 需要命令行操作

---

### 方式 3：云服务部署

#### 部署到 Netlify

1. **创建账户**
   - 访问 https://www.netlify.com
   - 使用 GitHub/Google 账户登录

2. **部署项目**
   - 点击 "New site from Git"
   - 选择 GitHub 仓库
   - 配置构建设置（无需构建）
   - 点击 "Deploy"

3. **访问应用**
   - 获得自动生成的 URL
   - 分享给他人使用

#### 部署到 GitHub Pages

1. **创建仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/fiber-analysis.git
   git push -u origin main
   ```

2. **启用 GitHub Pages**
   - 进入仓库设置
   - 找到 "Pages" 选项
   - 选择 "main" 分支
   - 保存

3. **访问应用**
   - URL：`https://your-username.github.io/fiber-analysis`

#### 部署到阿里云 OSS

1. **上传文件**
   ```bash
   # 使用阿里云 CLI
   aliyun oss cp index.html oss://your-bucket/
   aliyun oss cp style.css oss://your-bucket/
   aliyun oss cp *.js oss://your-bucket/
   ```

2. **配置 CORS**
   - 在 OSS 控制台配置 CORS 规则
   - 允许跨域请求

3. **访问应用**
   - URL：`https://your-bucket.oss-cn-region.aliyuncs.com/index.html`

#### 优点
- ✅ 全球可访问
- ✅ 自动 HTTPS
- ✅ 无需维护服务器

#### 缺点
- ❌ 需要网络连接
- ❌ 可能有访问延迟

---

## 🔧 配置说明

### 修改默认图像尺寸

编辑 `index.html`，找到以下代码：

```html
<input type="number" id="imgW" placeholder="宽" value="1024">
<input type="number" id="imgH" placeholder="高" value="943">
```

修改 `value` 属性为你的默认尺寸。

### 修改应用标题

编辑 `index.html`，找到以下代码：

```html
<title>HDCC 纤维取向分析系统 (v5.0 - 模块化版)</title>
```

修改为你想要的标题。

### 修改应用名称

编辑 `index.html`，找到以下代码：

```html
<h1>HDCC 纤维取向分析系统 (v5.0)</h1>
<div style="font-size: 12px; color: #888;">高延性水泥基复合材料纤维分布可视化与定量分析系统</div>
```

修改为你想要的名称和描述。

---

## 📋 文件清单

### 必需文件

| 文件 | 说明 | 必需 |
|------|------|------|
| index.html | 主页面 | ✅ |
| style.css | 样式文件 | ✅ |
| analysis.js | 数据分析模块 | ✅ |
| visualization.js | 可视化模块 | ✅ |
| export.js | 导出模块 | ✅ |
| main.js | 主程序入口 | ✅ |

### 文档文件

| 文件 | 说明 | 必需 |
|------|------|------|
| README.md | 项目说明 | ❌ |
| ALGORITHM.md | 算法文档 | ❌ |
| PROJECT_SUMMARY.md | 项目总结 | ❌ |
| DEPLOYMENT.md | 部署指南 | ❌ |

### 可选文件

| 文件 | 说明 | 必需 |
|------|------|------|
| 纤维角度分析.html | 原始单文件版本 | ❌ |

---

## 🌐 浏览器兼容性

### 支持的浏览器

| 浏览器 | 最低版本 | 状态 |
|--------|---------|------|
| Chrome | 80 | ✅ 完全支持 |
| Firefox | 75 | ✅ 完全支持 |
| Edge | 80 | ✅ 完全支持 |
| Safari | 13 | ✅ 完全支持 |
| Opera | 67 | ✅ 完全支持 |
| IE | 11 | ❌ 不支持 |

### 功能检查

```javascript
// 在浏览器控制台运行以下代码检查兼容性
console.log('Canvas 支持:', !!document.createElement('canvas').getContext);
console.log('FileReader 支持:', typeof FileReader !== 'undefined');
console.log('Blob 支持:', typeof Blob !== 'undefined');
console.log('ArrayBuffer 支持:', typeof ArrayBuffer !== 'undefined');
```

---

## 🔒 安全性考虑

### 数据隐私

- ✅ 所有数据处理都在本地浏览器中进行
- ✅ 无需上传到服务器
- ✅ 用户数据完全私密

### 文件上传

- ✅ 支持的格式：Excel (.xlsx, .xls)、CSV (.csv)
- ✅ 文件大小限制：无限制（取决于浏览器内存）
- ✅ 文件验证：自动检查数据格式

### 跨域问题

如果在本地文件打开时遇到跨域错误，使用本地 Web 服务器解决。

---

## 🐛 故障排除

### 问题 1：页面无法加载

**症状**：打开 `index.html` 后页面为空

**解决方案**：
1. 检查浏览器控制台是否有错误信息
2. 确保所有 JavaScript 文件都在同一目录
3. 尝试使用本地 Web 服务器

### 问题 2：文件上传失败

**症状**：点击上传按钮后无反应

**解决方案**：
1. 检查文件格式是否正确（.xlsx, .xls, .csv）
2. 检查文件是否损坏
3. 尝试用其他浏览器

### 问题 3：Canvas 显示为黑色

**症状**：纤维截面重构图显示为纯黑

**解决方案**：
1. 确保数据包含 X、Y 坐标列
2. 检查原图尺寸设置是否正确
3. 尝试减小原图尺寸

### 问题 4：计算结果为 0

**症状**：统计指标显示为 0

**解决方案**：
1. 检查列名是否为 "Major" 和 "Minor"
2. 确保数据为数值类型
3. 检查是否有有效的数据行

### 问题 5：导出文件损坏

**症状**：下载的 Excel 文件无法打开

**解决方案**：
1. 尝试用其他应用打开（如 LibreOffice）
2. 检查浏览器是否正确下载了文件
3. 尝试用其他浏览器

---

## 📞 技术支持

### 获取帮助

1. **查看文档**
   - README.md：项目说明
   - ALGORITHM.md：算法详解
   - PROJECT_SUMMARY.md：项目总结

2. **浏览器控制台**
   - 按 F12 打开开发者工具
   - 查看 Console 标签中的错误信息

3. **联系开发者**
   - 邮箱：[您的邮箱]
   - 电话：[您的电话]

---

## 📝 更新日志

### v5.0 (2025 年)

- ✅ 完全重构为模块化架构
- ✅ 添加详细的中文注释
- ✅ 增加代码行数（>1500 行）
- ✅ 完善文档体系
- ✅ 优化用户界面
- ✅ 支持多格式导出

### v4.1 (之前版本)

- 单文件 HTML 版本
- 基础功能完整
- 代码量较少

---

## 🎓 学习资源

### 官方文档

- [MDN Web Docs - Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [SheetJS Documentation](https://sheetjs.com/)
- [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### 在线教程

- [Canvas 教程](https://www.w3schools.com/graphics/canvas_intro.asp)
- [JavaScript 教程](https://www.w3schools.com/js/)
- [HTML5 教程](https://www.w3schools.com/html/html5_intro.asp)

---

**最后更新**：2025 年
**版本**：5.0
**状态**：✅ 完成
