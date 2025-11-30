# 基于BSE图像的水泥基复合材料纤维取向特征定量分析软件 V1.0
## 完整源代码 - 第1部分

---

## 文件清单

本软件由以下6个源代码文件组成，总代码行数：1,977行

### 1. index.html (115行)
### 2. style.css (494行)
### 3. analysis.js (349行)
### 4. visualization.js (314行)
### 5. export.js (384行)
### 6. main.js (321行)

---

## 1. index.html

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>基于BSE图像的水泥基复合材料纤维取向特征定量分析软件 V1.0</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
</head>
<body>

<div class="container">
    <header>
        <div style="display: flex; align-items: center; gap: 10px;">
            <div style="font-size: 24px;">🔬</div>
            <div>
                <h1>BSE-FiberAnalysis V1.0</h1>
                <div style="font-size: 12px; color: #888;">基于BSE图像的水泥基复合材料纤维取向特征定量分析软件</div>
            </div>
        </div>
        <div class="upload-btn-wrapper">
            <button class="btn-main">📂 点击上传数据文件</button>
            <input type="file" id="fileInput" accept=".xlsx, .xls, .csv" onchange="handleFile(this)">
        </div>
    </header>

    <div id="dashboard">
        
        <div id="qualityReport" class="quality-report status-good">
            <div class="report-status">
                <span class="status-icon" id="qaIcon">✅</span>
                <div class="status-text" id="qaTitle">分析完成</div>
            </div>
            <div class="report-details">
                <div class="detail-group">
                    <h4>⚠️ 潜在问题 (Issues)</h4>
                    <ul class="detail-list" id="qaIssues"></ul>
                </div>
                <div class="detail-group">
                    <h4>📝 数据特点 (Features)</h4>
                    <ul class="detail-list" id="qaFeatures"></ul>
                </div>
            </div>
        </div>

        <div class="metrics-grid">
            <div class="card card-blue">
                <div class="stat-value" id="valCount">0</div>
                <div class="stat-label">纤维总数 (Count)</div>
            </div>
            <div class="card card-green">
                <div class="stat-value" id="valAvgAngle">0°</div>
                <div class="stat-label">平均倾角 (Avg θ)</div>
            </div>
            <div class="card card-purple">
                <div class="stat-value" id="valOrientation">0.000</div>
                <div class="stat-label">取向系数 (η)</div>
            </div>
            <div class="card card-orange">
                <div class="stat-value" id="valEfficiency">0%</div>
                <div class="stat-label">理论桥接效率</div>
            </div>
        </div>

        <div class="insight-box">
            <strong>📊 说明：</strong>若下方重构图显示为纯黑，可能是因为数据不含坐标信息，程序将进行随机分布模拟。请确保已输入正确的原图尺寸。
            <br>取向系数 (η): <strong id="insightEta">--</strong>
        </div>

        <div class="viz-grid">
            <div class="panel panel-viz">
                <div class="panel-title">
                    <span>👁️ 纤维截面重构</span>
                    <div class="canvas-controls">
                        <span>原图:</span>
                        <input type="number" id="imgW" placeholder="宽" value="1024">
                        <span>x</span>
                        <input type="number" id="imgH" placeholder="高" value="943">
                        <button class="btn-update" onclick="redrawCanvas()">更新</button>
                    </div>
                </div>
                <div id="canvasContainer"><canvas id="fiberCanvas"></canvas></div>
                <div class="legend">
                    <span><span class="dot" style="background:#4caf50"></span>0°-30° (优)</span>
                    <span><span class="dot" style="background:#ffeb3b"></span>30°-60° (中)</span>
                    <span><span class="dot" style="background:#f44336"></span>60°-90° (差)</span>
                </div>
            </div>

            <div class="panel panel-hist">
                <div class="panel-title">📈 角度分布 (Distribution)</div>
                <div id="histogramChart" class="hist-container"></div>
                <div class="x-axis"><span>0°</span><span>45°</span><span>90°</span></div>
            </div>
        </div>

        <div class="action-bar">
            <div>
                <div style="font-weight: bold; color: #2c3e50;">导出结果</div>
                <div style="font-size: 12px; color: #666;">下载 Origin 格式数据 (.xlsx)。</div>
            </div>
            <button class="btn-download" onclick="exportOriginData()"><span>📥 下载 Origin 数据</span></button>
        </div>
    </div>
</div>

<script src="analysis.js"></script>
<script src="visualization.js"></script>
<script src="export.js"></script>
<script src="main.js"></script>

</body>
</html>
```

---

## 2. style.css (494行)

详见 SOURCE_CODE_PART2.md 文件

---

## 3. analysis.js (349行)

详见 SOURCE_CODE_PART2.md 文件

---

## 4. visualization.js (314行)

详见 SOURCE_CODE_PART2.md 文件

---

## 5. export.js (384行)

详见 SOURCE_CODE_PART3.md 文件

---

## 6. main.js (321行)

详见 SOURCE_CODE_PART3.md 文件

---

**总代码行数：1,977行**
**软件名称：基于BSE图像的水泥基复合材料纤维取向特征定量分析软件 V1.0**
**简称：BSE-FiberAnalysis**
**版本：1.0**
