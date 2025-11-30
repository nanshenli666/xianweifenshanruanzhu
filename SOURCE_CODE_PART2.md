# 基于BSE图像的水泥基复合材料纤维取向特征定量分析软件 V1.0
## 完整源代码 - 第2部分

---

## 2. style.css (494行)

```css
/**
 * 样式表：HDCC 纤维取向分析系统
 * 功能：定义整个应用的视觉风格、布局和交互效果
 */

body {
    font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background-color: #f0f2f5;
    margin: 0;
    padding: 20px;
    color: #333;
}

.container { max-width: 1200px; margin: 0 auto; }

header {
    background: white;
    padding: 20px 30px;
    border-radius: 12px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    margin-bottom: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

h1 { margin: 0; font-size: 22px; color: #2c3e50; }

.upload-btn-wrapper {
    position: relative;
    overflow: hidden;
    display: inline-block;
}

.btn-main {
    border: 2px solid #007bff;
    color: #007bff;
    background-color: white;
    padding: 8px 20px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

.btn-main:hover { background-color: #007bff; color: white; }

.upload-btn-wrapper input[type=file] {
    font-size: 100px;
    position: absolute;
    left: 0;
    top: 0;
    opacity: 0;
    cursor: pointer;
}

#dashboard { display: none; animation: fadeIn 0.5s; }

.quality-report {
    margin-bottom: 20px;
    border-radius: 12px;
    padding: 20px;
    display: flex;
    gap: 20px;
    align-items: flex-start;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    background: white;
}

.report-status {
    flex: 0 0 120px;
    text-align: center;
    padding-right: 20px;
    border-right: 1px solid rgba(0,0,0,0.1);
}

.status-icon { font-size: 40px; margin-bottom: 5px; display: block; }
.status-text { font-weight: bold; font-size: 16px; }

.report-details {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

.detail-group h4 { margin: 0 0 8px 0; font-size: 14px; color: #555; }

.detail-list {
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 13px;
    color: #666;
}

.detail-list li {
    margin-bottom: 4px;
    padding-left: 15px;
    position: relative;
}

.detail-list li::before {
    content: '•';
    position: absolute;
    left: 0;
    color: #ccc;
}

.status-good { background: #e8f5e9; border: 1px solid #c8e6c9; }
.status-good .status-text { color: #2e7d32; }

.status-warn { background: #fff3e0; border: 1px solid #ffe0b2; }
.status-warn .status-text { color: #ef6c00; }

.status-bad { background: #ffebee; border: 1px solid #ffcdd2; }
.status-bad .status-text { color: #c62828; }

.metrics-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-bottom: 20px;
}

.card {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.03);
    text-align: center;
    position: relative;
    overflow: hidden;
}

.card::before {
    content: '';
    position: absolute;
    left: 0;
    top: 15%;
    bottom: 15%;
    width: 4px;
    border-radius: 4px;
}

.card-blue::before { background: #007bff; }
.card-green::before { background: #28a745; }
.card-purple::before { background: #6f42c1; }
.card-orange::before { background: #fd7e14; }

.stat-value { font-size: 28px; font-weight: 800; margin-bottom: 5px; color: #2c3e50; }
.stat-label { font-size: 13px; color: #888; }

.insight-box {
    background: #e3f2fd;
    border-radius: 8px;
    padding: 15px 20px;
    font-size: 13px;
    color: #0d47a1;
    margin-bottom: 20px;
    line-height: 1.6;
    border-left: 4px solid #1976d2;
}

.viz-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
}

.panel {
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.03);
    display: flex;
    flex-direction: column;
}

.panel-viz { grid-column: 1 / 2; }
.panel-hist { grid-column: 2 / 3; height: 400px; }

.panel-title {
    margin: 0 0 15px 0;
    font-size: 16px;
    font-weight: 600;
    color: #333;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.canvas-controls {
    display: flex;
    gap: 10px;
    align-items: center;
    background: #f8f9fa;
    padding: 8px;
    border-radius: 6px;
    font-size: 12px;
}

.canvas-controls input {
    width: 60px;
    padding: 4px;
    border: 1px solid #ddd;
    border-radius: 4px;
}

.btn-update {
    background: #6c757d;
    color: white;
    border: none;
    padding: 4px 10px;
    border-radius: 4px;
    cursor: pointer;
}

#canvasContainer {
    flex: 1;
    background: #111;
    border-radius: 6px;
    position: relative;
    overflow: hidden;
    width: 100%;
    min-height: 300px;
    display: flex;
    justify-content: center;
    align-items: center;
}

canvas { box-shadow: 0 0 10px rgba(255,255,255,0.1); }

.legend {
    margin-top: 10px;
    display: flex;
    justify-content: center;
    gap: 15px;
    font-size: 12px;
    color: #666;
}

.dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
    margin-right: 4px;
}

.hist-container {
    flex: 1;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding-top: 20px;
    gap: 2px;
}

.bar-group {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    height: 100%;
}

.bar {
    width: 90%;
    border-radius: 3px 3px 0 0;
    transition: height 0.5s;
    position: relative;
}

.bar:hover::after {
    content: attr(data-val);
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 10px;
    color: #333;
    font-weight: bold;
}

.x-axis {
    display: flex;
    justify-content: space-between;
    width: 100%;
    margin-top: 5px;
    font-size: 11px;
    color: #999;
    border-top: 1px solid #eee;
    padding-top: 5px;
}

.action-bar {
    background: white;
    padding: 20px;
    border-radius: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.btn-download {
    background: #1abc9c;
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 15px;
    font-weight: bold;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: background 0.2s;
}

.btn-download:hover { background: #16a085; }

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 768px) {
    .metrics-grid { grid-template-columns: repeat(2, 1fr); }
    .viz-grid { grid-template-columns: 1fr; }
    .panel-hist { grid-column: 1 / 2; }
    .report-details { grid-template-columns: 1fr; }
}
```

---

## 3. analysis.js (349行)

```javascript
/**
 * 模块名称：数据分析模块 (Analysis Module)
 * 功能描述：处理纤维数据的导入、解析、计算和质量评估
 * 核心算法：基于 Ding et al. (2020) 的 Krenchel 因子理论
 */

let globalData = [];
let originHistogramData = [];
let originPieData = [];

function handleFile(input) {
    const file = input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, {type: 'array'});
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet, {header: 1});
            processData(jsonData);
        } catch (err) {
            alert("文件解析失败: " + err.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

function processData(rows) {
    if (rows.length < 2) { alert("数据行数不足"); return; }

    const headers = rows[0].map(h => String(h).trim().toLowerCase());
    const idxMap = {
        major: headers.findIndex(h => h.includes('major')),
        minor: headers.findIndex(h => h.includes('minor')),
        x: headers.findIndex(h => h === 'x' || h === 'bx'),
        y: headers.findIndex(h => h === 'y' || h === 'by')
    };

    if (idxMap.major === -1 || idxMap.minor === -1) {
        alert("错误：找不到 'Major' 或 'Minor' 列。");
        return;
    }

    globalData = [];
    let sumAngle = 0, sumCos2 = 0, sumMajor = 0, maxX = 0, maxY = 0;
    const anglesDeg = [], anglesRad = [];

    for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        let major = parseFloat(row[idxMap.major]);
        let minor = parseFloat(row[idxMap.minor]);
        let x = idxMap.x !== -1 ? parseFloat(row[idxMap.x]) : null;
        let y = idxMap.y !== -1 ? parseFloat(row[idxMap.y]) : null;

        if (isNaN(major) || isNaN(minor) || major === 0) continue;
        if (x !== null && x > maxX) maxX = x;
        if (y !== null && y > maxY) maxY = y;

        const realMajor = Math.max(major, minor);
        const realMinor = Math.min(major, minor);
        const ratio = Math.min(1, Math.max(0, realMinor / realMajor));
        const radian = Math.acos(ratio);
        const degree = radian * (180 / Math.PI);

        globalData.push({
            id: i,
            major: realMajor,
            minor: realMinor,
            x: x,
            y: y,
            degree: degree,
            radian: radian
        });

        sumAngle += degree;
        sumCos2 += Math.pow(Math.cos(radian), 2);
        sumMajor += realMajor;
        anglesDeg.push(degree);
        anglesRad.push(radian);
    }

    if (maxX > 1024 || maxY > 943) {
        document.getElementById('imgW').value = Math.ceil(maxX);
        document.getElementById('imgH').value = Math.ceil(maxY);
    }

    const count = globalData.length;
    const avgAngle = sumAngle / count;
    const eta = sumCos2 / count;
    const avgMajor = sumMajor / count;

    document.getElementById('dashboard').style.display = 'block';

    try { assessDataQuality(count, avgAngle, avgMajor, anglesDeg); } catch(e) { console.error("数据质量评估错误", e); }
    try { updateDashboardUI(count, avgAngle, eta); } catch(e) { console.error("仪表板更新错误", e); }
    
    requestAnimationFrame(() => {
        try { redrawCanvas(); } catch(e) { console.error("Canvas 绘制错误", e); }
        try { drawSimpleHistogram(anglesDeg); } catch(e) { console.error("直方图绘制错误", e); }
    });

    try { prepareOriginData(anglesDeg, anglesRad); } catch(e) { console.error("导出数据准备错误", e); }
}

function assessDataQuality(count, avgAngle, avgMajor, angles) {
    const reportBox = document.getElementById('qualityReport');
    const icon = document.getElementById('qaIcon');
    const title = document.getElementById('qaTitle');
    const issueList = document.getElementById('qaIssues');
    const featList = document.getElementById('qaFeatures');
    
    let issues = [], features = [], status = 'good';

    if (count < 50) {
        issues.push(`样本量不足 (n=${count})`);
        status = 'bad';
    } else {
        features.push(`样本量充足 (n=${count})`);
    }

    if (avgMajor < 2.5) {
        issues.push(`颗粒尺寸过小 (Avg=${avgMajor.toFixed(1)})`);
        status = 'bad';
    } else {
        features.push(`尺寸分布合理 (Avg=${avgMajor.toFixed(1)})`);
    }

    if (Math.abs(avgAngle - 45) < 2 && count > 100) {
        issues.push(`分布接近随机 (Avg≈45°)`);
        if(status !== 'bad') status = 'warn';
    } else if (avgAngle < 40) {
        features.push(`呈现小角度取向 (Avg=${avgAngle.toFixed(1)}°)`);
    }

    issueList.innerHTML = issues.length > 0 ? issues.map(i => `<li>${i}</li>`).join('') : '<li>✅ 无明显异常</li>';
    featList.innerHTML = features.length > 0 ? features.map(f => `<li>${f}</li>`).join('') : '<li>正常</li>';

    reportBox.className = 'quality-report';
    if (status === 'good') {
        reportBox.classList.add('status-good');
        icon.textContent = '✅';
        title.textContent = '数据可用';
    } else if (status === 'warn') {
        reportBox.classList.add('status-warn');
        icon.textContent = '⚠️';
        title.textContent = '建议检查';
    } else {
        reportBox.classList.add('status-bad');
        icon.textContent = '❌';
        title.textContent = '不可用';
    }
}

function updateDashboardUI(count, avgAngle, eta) {
    document.getElementById('valCount').textContent = count || 0;
    document.getElementById('valAvgAngle').textContent = (avgAngle || 0).toFixed(1) + "°";
    document.getElementById('valOrientation').textContent = (eta || 0).toFixed(3);
    document.getElementById('valEfficiency').textContent = ((eta || 0) * 100).toFixed(1) + "%";
    document.getElementById('insightEta').textContent = (eta || 0).toFixed(3);
}
```

---

## 4. visualization.js (314行)

```javascript
/**
 * 模块名称：可视化模块 (Visualization Module)
 * 功能描述：处理纤维截面重构图和角度分布直方图的绘制
 */

function redrawCanvas() {
    if (globalData.length === 0) return;
    
    const canvas = document.getElementById('fiberCanvas');
    const container = document.getElementById('canvasContainer');
    
    let containerW = container.offsetWidth || 500;
    let targetW = parseFloat(document.getElementById('imgW').value) || 1024;
    let targetH = parseFloat(document.getElementById('imgH').value) || 943;
    const aspectRatio = targetW / targetH;
    let finalCanvasWidth = containerW;
    let finalCanvasHeight = containerW / aspectRatio;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = finalCanvasWidth * dpr;
    canvas.height = finalCanvasHeight * dpr;
    canvas.style.width = finalCanvasWidth + 'px';
    canvas.style.height = finalCanvasHeight + 'px';
    
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, finalCanvasWidth, finalCanvasHeight);

    const scaleFactor = finalCanvasWidth / targetW;
    let hasCoords = globalData[0].x !== null && globalData[0].x !== undefined;

    globalData.forEach(d => {
        let cx, cy;
        
        if (hasCoords) {
            cx = d.x * scaleFactor;
            cy = d.y * scaleFactor;
        } else {
            let randX = Math.random() * targetW;
            let randY = Math.random() * targetH;
            cx = randX * scaleFactor;
            cy = randY * scaleFactor;
        }
        
        let color;
        if (d.degree < 30) {
            color = "#4caf50";
        } else if (d.degree < 60) {
            color = "#ffeb3b";
        } else {
            color = "#f44336";
        }
        
        ctx.beginPath();
        let displayMajor = Math.max(1.5, d.major * scaleFactor);
        let displayMinor = Math.max(1.5, d.minor * scaleFactor);
        ctx.ellipse(cx, cy, displayMajor/2, displayMinor/2, Math.random() * Math.PI, 0, 2 * Math.PI);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
    });
}

function drawSimpleHistogram(angles) {
    const container = document.getElementById('histogramChart');
    container.innerHTML = '';
    
    const bins = new Array(9).fill(0);
    angles.forEach(a => {
        let idx = Math.floor(a / 10);
        if (idx >= 9) idx = 8;
        bins[idx]++;
    });
    
    const maxVal = Math.max(...bins);
    
    bins.forEach((val, i) => {
        const heightPct = maxVal > 0 ? (val / maxVal) * 100 : 0;
        const hue = 100 - (i * 10);
        
        const barGroup = document.createElement('div');
        barGroup.className = 'bar-group';
        
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${Math.max(heightPct, 1)}%`;
        bar.style.backgroundColor = `hsl(${hue}, 70%, 50%)`;
        bar.setAttribute('data-val', val);
        
        barGroup.appendChild(bar);
        container.appendChild(barGroup);
    });
}

function prepareOriginData(degrees, radians) {
    const total = degrees.length;
    
    const pieBins = new Array(9).fill(0);
    degrees.forEach(d => {
        let idx = Math.floor(d / 10);
        if (idx >= 9) idx = 8;
        pieBins[idx]++;
    });
    
    originPieData = pieBins.map((count, i) => ({
        Label: `[${i*10}°, ${(i+1)*10}°]`,
        Count: count,
        Percentage: (count / total).toFixed(4)
    }));
    
    const binSize = 0.02;
    const numBins = Math.ceil((Math.PI / 2 + 0.05) / binSize);
    const histCounts = new Array(numBins).fill(0);
    let cumulative = 0;
    
    radians.forEach(r => {
        let idx = Math.floor(r / binSize);
        if (idx < numBins) histCounts[idx]++;
    });
    
    originHistogramData = histCounts.map((count, i) => {
        cumulative += count;
        const binCenter = (i * binSize) + (binSize / 2);
        return {
            Bin_Center_Rad: binCenter.toFixed(3),
            Relative_Freq: (count / total).toFixed(4),
            Cumulative_Freq: (cumulative / total).toFixed(4)
        };
    });
}
```

---

**继续查看 SOURCE_CODE_PART3.md 获取 export.js 和 main.js**
