/**
 * 模块名称：数据分析模块 (Analysis Module)
 * 功能描述：处理纤维数据的导入、解析、计算和质量评估
 * 核心算法：基于 Ding et al. (2020) 的 Krenchel 因子理论
 * 作者：李海龙
 * 版本：5.0
 * 最后修改：2025年
 */

/**
 * 全局数据存储
 * @type {Array} globalData - 存储所有纤维数据的数组
 * @type {Array} originHistogramData - 用于导出的直方图数据
 * @type {Array} originPieData - 用于导出的饼图数据
 */
let globalData = [];
let originHistogramData = [];
let originPieData = [];

/**
 * 函数名称：handleFile
 * 功能描述：处理用户上传的文件，支持 Excel 和 CSV 格式
 * 参数说明：
 *   @param {HTMLInputElement} input - 文件输入框元素
 * 返回值：无（通过全局变量传递数据）
 * 算法流程：
 *   1. 获取用户选择的文件
 *   2. 使用 FileReader API 读取文件内容
 *   3. 使用 SheetJS 库解析 Excel/CSV 数据
 *   4. 调用 processData 进行数据处理
 */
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

/**
 * 函数名称：processData
 * 功能描述：处理导入的原始数据，进行数据清洗、计算和分析
 * 参数说明：
 *   @param {Array<Array>} rows - 二维数组，表示 Excel 表格的行数据
 * 返回值：无（通过全局变量传递数据）
 * 
 * 数据处理流程：
 *   第一步：基础数据解析
 *     - 识别列标题（Major、Minor、X、Y）
 *     - 验证必要列的存在
 *   
 *   第二步：数据清洗与计算
 *     - 遍历每一行数据
 *     - 提取长轴(Major)和短轴(Minor)长度
 *     - 计算纤维倾角：θ = arccos(d_minor / d_major)
 *     - 计算取向系数：η = Σ(cos²θ) / n
 *     - 提取坐标信息（如有）
 *   
 *   第三步：质量评估与可视化
 *     - 评估数据质量
 *     - 更新仪表板 UI
 *     - 绘制纤维截面重构图
 *     - 绘制角度分布直方图
 *     - 准备导出数据
 */
function processData(rows) {
    // 验证数据行数
    if (rows.length < 2) {
        alert("数据行数不足");
        return;
    }

    // ========== 第一步：基础数据解析 ==========
    
    /**
     * 列索引映射
     * 功能：自动识别 Excel 表格中各列的位置
     * 支持的列名：
     *   - Major / major_axis / 长轴
     *   - Minor / minor_axis / 短轴
     *   - X / BX / x坐标
     *   - Y / BY / y坐标
     */
    const headers = rows[0].map(h => String(h).trim().toLowerCase());
    const idxMap = {
        major: headers.findIndex(h => h.includes('major')),
        minor: headers.findIndex(h => h.includes('minor')),
        x: headers.findIndex(h => h === 'x' || h === 'bx'),
        y: headers.findIndex(h => h === 'y' || h === 'by')
    };

    // 验证必要列
    if (idxMap.major === -1 || idxMap.minor === -1) {
        alert("错误：找不到 'Major' 或 'Minor' 列。");
        return;
    }

    // ========== 第二步：数据清洗与计算 ==========
    
    globalData = [];
    let sumAngle = 0;           // 角度累加和
    let sumCos2 = 0;            // cos²θ 累加和（用于计算取向系数）
    let sumMajor = 0;           // 长轴累加和
    let maxX = 0, maxY = 0;     // 坐标最大值
    const anglesDeg = [];       // 角度数组（度）
    const anglesRad = [];       // 角度数组（弧度）

    /**
     * 数据遍历与处理
     * 流程：
     *   1. 跳过表头行（i=0）
     *   2. 提取 Major 和 Minor 值
     *   3. 计算倾角：θ = arccos(Minor/Major)
     *   4. 累加统计量
     *   5. 存储处理后的数据
     */
    for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        
        // 提取数据
        let major = parseFloat(row[idxMap.major]);
        let minor = parseFloat(row[idxMap.minor]);
        let x = idxMap.x !== -1 ? parseFloat(row[idxMap.x]) : null;
        let y = idxMap.y !== -1 ? parseFloat(row[idxMap.y]) : null;

        // 数据验证：跳过无效行
        if (isNaN(major) || isNaN(minor) || major === 0) continue;
        
        // 更新坐标范围
        if (x !== null && x > maxX) maxX = x;
        if (y !== null && y > maxY) maxY = y;

        /**
         * 倾角计算算法
         * 基于论文：Ding et al. (2020)
         * 公式：θ = arccos(d_minor / d_major)
         * 说明：
         *   - 确保 Major >= Minor（取较大值为长轴）
         *   - 计算纵横比 ratio = Minor / Major ∈ [0, 1]
         *   - 反余弦得到弧度值
         *   - 转换为度数
         */
        const realMajor = Math.max(major, minor);
        const realMinor = Math.min(major, minor);
        const ratio = Math.min(1, Math.max(0, realMinor / realMajor));
        const radian = Math.acos(ratio);
        const degree = radian * (180 / Math.PI);

        // 存储处理后的数据
        globalData.push({
            id: i,
            major: realMajor,
            minor: realMinor,
            x: x,
            y: y,
            degree: degree,
            radian: radian
        });

        // 累加统计量
        sumAngle += degree;
        sumCos2 += Math.pow(Math.cos(radian), 2);
        sumMajor += realMajor;
        anglesDeg.push(degree);
        anglesRad.push(radian);
    }

    // ========== 第三步：质量评估与可视化 ==========
    
    // 自动调整图像尺寸
    if (maxX > 1024 || maxY > 943) {
        document.getElementById('imgW').value = Math.ceil(maxX);
        document.getElementById('imgH').value = Math.ceil(maxY);
    }

    // 计算统计指标
    const count = globalData.length;
    const avgAngle = sumAngle / count;
    const eta = sumCos2 / count;  // 取向系数 (Orientation Factor)
    const avgMajor = sumMajor / count;

    // 显示仪表板
    document.getElementById('dashboard').style.display = 'block';

    // 分步执行各个功能，防止一个出错导致全部失败
    try {
        assessDataQuality(count, avgAngle, avgMajor, anglesDeg);
    } catch(e) {
        console.error("数据质量评估错误", e);
    }
    
    try {
        updateDashboardUI(count, avgAngle, eta);
    } catch(e) {
        console.error("仪表板更新错误", e);
    }
    
    // 使用 requestAnimationFrame 确保 DOM 渲染完成后再绘图
    requestAnimationFrame(() => {
        try {
            redrawCanvas();
        } catch(e) {
            console.error("Canvas 绘制错误", e);
        }
        try {
            drawSimpleHistogram(anglesDeg);
        } catch(e) {
            console.error("直方图绘制错误", e);
        }
    });

    try {
        prepareOriginData(anglesDeg, anglesRad);
    } catch(e) {
        console.error("导出数据准备错误", e);
    }
}

/**
 * 函数名称：assessDataQuality
 * 功能描述：评估导入数据的质量，生成质量报告
 * 参数说明：
 *   @param {number} count - 纤维总数
 *   @param {number} avgAngle - 平均倾角（度）
 *   @param {number} avgMajor - 平均长轴长度
 *   @param {Array<number>} angles - 所有倾角数组
 * 返回值：无（直接更新 DOM）
 * 
 * 质量评估标准：
 *   1. 样本量：n >= 50 为良好，n < 50 为不可用
 *   2. 颗粒尺寸：Avg >= 2.5 为良好，< 2.5 为不可用
 *   3. 分布特征：Avg ≈ 45° 且 n > 100 表示随机分布（警告）
 *                Avg < 40° 表示小角度取向（优势特征）
 */
function assessDataQuality(count, avgAngle, avgMajor, angles) {
    const reportBox = document.getElementById('qualityReport');
    const icon = document.getElementById('qaIcon');
    const title = document.getElementById('qaTitle');
    const issueList = document.getElementById('qaIssues');
    const featList = document.getElementById('qaFeatures');
    
    let issues = [];
    let features = [];
    let status = 'good';

    /**
     * 质量评估规则 1：样本量
     * 规则：样本量 >= 50 为可用，< 50 为不可用
     */
    if (count < 50) {
        issues.push(`样本量不足 (n=${count})`);
        status = 'bad';
    } else {
        features.push(`样本量充足 (n=${count})`);
    }

    /**
     * 质量评估规则 2：颗粒尺寸
     * 规则：平均长轴 >= 2.5 为合理，< 2.5 为过小
     */
    if (avgMajor < 2.5) {
        issues.push(`颗粒尺寸过小 (Avg=${avgMajor.toFixed(1)})`);
        status = 'bad';
    } else {
        features.push(`尺寸分布合理 (Avg=${avgMajor.toFixed(1)})`);
    }

    /**
     * 质量评估规则 3：角度分布特征
     * 规则：
     *   - 若平均角度接近 45° 且样本量 > 100，表示随机分布（警告）
     *   - 若平均角度 < 40°，表示呈现小角度取向（优势特征）
     */
    if (Math.abs(avgAngle - 45) < 2 && count > 100) {
        issues.push(`分布接近随机 (Avg≈45°)`);
        if(status !== 'bad') status = 'warn';
    } else if (avgAngle < 40) {
        features.push(`呈现小角度取向 (Avg=${avgAngle.toFixed(1)}°)`);
    }

    // 更新 DOM
    issueList.innerHTML = issues.length > 0 
        ? issues.map(i => `<li>${i}</li>`).join('') 
        : '<li>✅ 无明显异常</li>';
    
    featList.innerHTML = features.length > 0 
        ? features.map(f => `<li>${f}</li>`).join('') 
        : '<li>正常</li>';

    // 更新报告样式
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

/**
 * 函数名称：updateDashboardUI
 * 功能描述：更新仪表板中的统计指标显示
 * 参数说明：
 *   @param {number} count - 纤维总数
 *   @param {number} avgAngle - 平均倾角（度）
 *   @param {number} eta - 取向系数（0-1）
 * 返回值：无（直接更新 DOM）
 * 
 * 更新的指标：
 *   1. 纤维总数 (Count)
 *   2. 平均倾角 (Avg θ)
 *   3. 取向系数 (η)
 *   4. 理论桥接效率 (η × 100%)
 */
function updateDashboardUI(count, avgAngle, eta) {
    // 纤维总数
    document.getElementById('valCount').textContent = count || 0;
    
    // 平均倾角（保留1位小数）
    document.getElementById('valAvgAngle').textContent = (avgAngle || 0).toFixed(1) + "°";
    
    // 取向系数（保留3位小数）
    document.getElementById('valOrientation').textContent = (eta || 0).toFixed(3);
    
    // 理论桥接效率（百分比）
    document.getElementById('valEfficiency').textContent = ((eta || 0) * 100).toFixed(1) + "%";
    
    // 更新信息框中的取向系数
    document.getElementById('insightEta').textContent = (eta || 0).toFixed(3);
}
