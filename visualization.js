/**
 * 模块名称：可视化模块 (Visualization Module)
 * 功能描述：处理纤维截面重构图和角度分布直方图的绘制
 * 作者：李海龙
 * 版本：5.0
 * 最后修改：2025年
 */

/**
 * 函数名称：redrawCanvas
 * 功能描述：绘制纤维截面重构图（Canvas 2D 绘图）
 * 参数说明：无（使用全局变量 globalData）
 * 返回值：无（直接绘制到 Canvas 元素）
 * 
 * 绘制流程：
 *   1. 获取 Canvas 元素和容器
 *   2. 计算 Canvas 尺寸（响应式设计）
 *   3. 设置高分辨率显示（DPR 处理）
 *   4. 绘制背景
 *   5. 遍历纤维数据，绘制椭圆
 *   6. 根据倾角着色
 * 
 * 着色规则：
 *   - 0°-30°：绿色 (#4caf50) - 优势取向
 *   - 30°-60°：黄色 (#ffeb3b) - 中等取向
 *   - 60°-90°：红色 (#f44336) - 弱取向
 */
function redrawCanvas() {
    // 数据验证
    if (globalData.length === 0) return;
    
    const canvas = document.getElementById('fiberCanvas');
    const container = document.getElementById('canvasContainer');
    
    /**
     * Canvas 尺寸计算
     * 流程：
     *   1. 获取容器宽度（响应式）
     *   2. 获取用户输入的原图尺寸
     *   3. 计算宽高比
     *   4. 计算最终 Canvas 尺寸
     */
    let containerW = container.offsetWidth || 500;
    
    let targetW = parseFloat(document.getElementById('imgW').value) || 1024;
    let targetH = parseFloat(document.getElementById('imgH').value) || 943;
    const aspectRatio = targetW / targetH;
    let finalCanvasWidth = containerW;
    let finalCanvasHeight = containerW / aspectRatio;

    /**
     * 高分辨率显示处理 (Device Pixel Ratio)
     * 功能：在高分辨率屏幕上保持清晰度
     * 方法：
     *   - 获取设备像素比 (DPR)
     *   - Canvas 内部分辨率 = 显示分辨率 × DPR
     *   - 通过 CSS 缩放显示
     */
    const dpr = window.devicePixelRatio || 1;
    canvas.width = finalCanvasWidth * dpr;
    canvas.height = finalCanvasHeight * dpr;
    canvas.style.width = finalCanvasWidth + 'px';
    canvas.style.height = finalCanvasHeight + 'px';
    
    // 获取 2D 绘图上下文
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    
    /**
     * 绘制背景
     * 颜色：深灰色 (#111)
     * 目的：提供对比度，使纤维颜色更清晰
     */
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, finalCanvasWidth, finalCanvasHeight);

    /**
     * 坐标系统转换
     * 功能：将原图坐标映射到 Canvas 坐标
     * 公式：scaleFactor = Canvas宽度 / 原图宽度
     */
    const scaleFactor = finalCanvasWidth / targetW;
    
    /**
     * 坐标数据检测
     * 功能：判断数据是否包含坐标信息
     * 如果无坐标，则使用随机分布模拟
     */
    let hasCoords = globalData[0].x !== null && globalData[0].x !== undefined;

    /**
     * 纤维绘制循环
     * 流程：
     *   1. 遍历每条纤维
     *   2. 计算屏幕坐标
     *   3. 根据倾角选择颜色
     *   4. 绘制椭圆
     */
    globalData.forEach(d => {
        let cx, cy;
        
        /**
         * 坐标计算
         * 情况 1：有坐标数据 - 使用原始坐标
         * 情况 2：无坐标数据 - 随机生成坐标
         */
        if (hasCoords) {
            cx = d.x * scaleFactor;
            cy = d.y * scaleFactor;
        } else {
            let randX = Math.random() * targetW;
            let randY = Math.random() * targetH;
            cx = randX * scaleFactor;
            cy = randY * scaleFactor;
        }
        
        /**
         * 颜色选择规则
         * 基于倾角的三级分类：
         *   - 0°-30°：绿色 (#4caf50) - 优势取向
         *   - 30°-60°：黄色 (#ffeb3b) - 中等取向
         *   - 60°-90°：红色 (#f44336) - 弱取向
         */
        let color;
        if (d.degree < 30) {
            color = "#4caf50";  // 绿色 - 优
        } else if (d.degree < 60) {
            color = "#ffeb3b";  // 黄色 - 中
        } else {
            color = "#f44336";  // 红色 - 差
        }
        
        /**
         * 椭圆绘制
         * 算法：
         *   1. 开始路径
         *   2. 使用 ellipse 方法绘制椭圆
         *   3. 参数说明：
         *      - cx, cy: 椭圆中心
         *      - radiusX, radiusY: 椭圆半轴长
         *      - rotation: 旋转角度（随机）
         *      - startAngle, endAngle: 起始和结束角度
         *   4. 设置边框颜色和宽度
         *   5. 描边
         */
        ctx.beginPath();
        let displayMajor = Math.max(1.5, d.major * scaleFactor);
        let displayMinor = Math.max(1.5, d.minor * scaleFactor);
        ctx.ellipse(cx, cy, displayMajor/2, displayMinor/2, Math.random() * Math.PI, 0, 2 * Math.PI);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
    });
}

/**
 * 函数名称：drawSimpleHistogram
 * 功能描述：绘制角度分布直方图（柱状图）
 * 参数说明：
 *   @param {Array<number>} angles - 所有纤维倾角数组（度）
 * 返回值：无（直接更新 DOM）
 * 
 * 直方图绘制流程：
 *   1. 清空容器
 *   2. 初始化 9 个分组（0°-10°, 10°-20°, ..., 80°-90°）
 *   3. 统计每个分组的纤维数量
 *   4. 计算每个柱子的高度（相对于最大值）
 *   5. 为每个柱子分配颜色
 *   6. 创建 DOM 元素并添加到容器
 * 
 * 分组规则：
 *   - 9 个等宽分组，每组 10°
 *   - 分组 0: 0°-10°
 *   - 分组 1: 10°-20°
 *   - ...
 *   - 分组 8: 80°-90°
 */
function drawSimpleHistogram(angles) {
    const container = document.getElementById('histogramChart');
    container.innerHTML = '';
    
    /**
     * 初始化分组数组
     * bins[i] 表示第 i 个分组中的纤维数量
     */
    const bins = new Array(9).fill(0);
    
    /**
     * 数据分组
     * 流程：
     *   1. 遍历所有角度
     *   2. 计算所属分组索引
     *   3. 累加计数
     */
    angles.forEach(a => {
        let idx = Math.floor(a / 10);
        if (idx >= 9) idx = 8;  // 确保索引在 0-8 范围内
        bins[idx]++;
    });
    
    /**
     * 计算最大值（用于归一化）
     * 目的：使柱子高度相对于最大值
     */
    const maxVal = Math.max(...bins);
    
    /**
     * 柱子绘制循环
     * 流程：
     *   1. 遍历每个分组
     *   2. 计算柱子高度百分比
     *   3. 计算柱子颜色（从绿到红的渐变）
     *   4. 创建 DOM 元素
     *   5. 添加到容器
     */
    bins.forEach((val, i) => {
        // 计算高度百分比
        const heightPct = maxVal > 0 ? (val / maxVal) * 100 : 0;
        
        /**
         * 颜色计算
         * 公式：hue = 100 - (i * 10)
         * 效果：
         *   - i=0 (0°-10°): hue=100 (绿色)
         *   - i=4 (40°-50°): hue=60 (黄色)
         *   - i=8 (80°-90°): hue=20 (红色)
         */
        const hue = 100 - (i * 10);
        
        // 创建柱子容器
        const barGroup = document.createElement('div');
        barGroup.className = 'bar-group';
        
        // 创建柱子
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${Math.max(heightPct, 1)}%`;
        bar.style.backgroundColor = `hsl(${hue}, 70%, 50%)`;
        bar.setAttribute('data-val', val);
        
        // 组合并添加到容器
        barGroup.appendChild(bar);
        container.appendChild(barGroup);
    });
}

/**
 * 函数名称：prepareOriginData
 * 功能描述：准备用于导出的 Origin 格式数据
 * 参数说明：
 *   @param {Array<number>} degrees - 所有纤维倾角数组（度）
 *   @param {Array<number>} radians - 所有纤维倾角数组（弧度）
 * 返回值：无（更新全局变量 originHistogramData 和 originPieData）
 * 
 * 导出数据包括：
 *   1. 饼图数据：按 10° 分组统计
 *   2. 直方图数据：按 0.02 弧度分组统计
 *   3. 原始数据：每条纤维的详细信息
 */
function prepareOriginData(degrees, radians) {
    const total = degrees.length;
    
    /**
     * 饼图数据准备
     * 流程：
     *   1. 初始化 9 个分组
     *   2. 统计每个分组的纤维数量
     *   3. 计算百分比
     *   4. 生成数据对象数组
     */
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
    
    /**
     * 直方图数据准备
     * 流程：
     *   1. 定义分组宽度（0.02 弧度）
     *   2. 计算总分组数
     *   3. 初始化计数数组
     *   4. 统计每个分组的纤维数量
     *   5. 计算相对频率和累积频率
     *   6. 生成数据对象数组
     */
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
