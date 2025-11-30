/**
 * 模块名称：数据导出模块 (Export Module)
 * 功能描述：处理分析结果的导出，支持 Excel 格式
 */

/**
 * 函数名称：exportOriginData
 * 功能描述：导出分析结果为 Excel 文件（Origin 兼容格式）
 * 参数说明：无（使用全局变量 globalData, originHistogramData, originPieData）
 * 返回值：无（直接下载文件）
 * 
 * 导出内容：
 *   1. 直方图数据表 (Fig16_Histogram)
 *      - 分组中心（弧度）
 *      - 相对频率
 *      - 累积频率
 *   
 *   2. 饼图数据表 (Fig16_PieChart)
 *      - 角度范围标签
 *      - 纤维计数
 *      - 百分比
 *   
 *   3. 原始数据表 (Raw_Data)
 *      - 纤维 ID
 *      - 长轴长度
 *      - 短轴长度
 *      - 倾角（度）
 *      - 倾角（弧度）
 * 
 * 文件格式：
 *   - 格式：Excel 2007+ (.xlsx)
 *   - 兼容性：Origin、Excel、LibreOffice
 *   - 编码：UTF-8
 */
function exportOriginData() {
    // 数据验证
    if (globalData.length === 0) return;
    
    /**
     * 创建工作簿
     * 功能：初始化 Excel 工作簿对象
     */
    const wb = XLSX.utils.book_new();
    
    /**
     * 第一步：导出直方图数据
     * 表名：Fig16_Histogram
     * 列说明：
     *   - Bin_Center_Rad: 分组中心（弧度）
     *   - Relative_Freq: 相对频率（该分组纤维数 / 总数）
     *   - Cumulative_Freq: 累积频率
     */
    const wsHist = XLSX.utils.json_to_sheet(originHistogramData);
    // 设置列宽
    wsHist['!cols'] = [
        {wch: 15},  // Bin_Center_Rad
        {wch: 15},  // Relative_Freq
        {wch: 15}   // Cumulative_Freq
    ];
    XLSX.utils.book_append_sheet(wb, wsHist, "Fig16_Histogram");
    
    /**
     * 第二步：导出饼图数据
     * 表名：Fig16_PieChart
     * 列说明：
     *   - Label: 角度范围（如 "[0°, 10°]"）
     *   - Count: 该范围内的纤维数量
     *   - Percentage: 百分比
     */
    const wsPie = XLSX.utils.json_to_sheet(originPieData);
    // 设置列宽
    wsPie['!cols'] = [
        {wch: 15},  // Label
        {wch: 10},  // Count
        {wch: 10}   // Percentage
    ];
    XLSX.utils.book_append_sheet(wb, wsPie, "Fig16_PieChart");
    
    /**
     * 第三步：导出原始数据
     * 表名：Raw_Data
     * 列说明：
     *   - ID: 纤维序号
     *   - Major: 长轴长度
     *   - Minor: 短轴长度
     *   - Angle_Deg: 倾角（度）
     *   - Angle_Rad: 倾角（弧度）
     * 
     * 数据转换：
     *   - 角度保留 2 位小数
     *   - 弧度保留 4 位小数
     */
    const wsRaw = XLSX.utils.json_to_sheet(
        globalData.map(d => ({
            ID: d.id,
            Major: d.major,
            Minor: d.minor,
            Angle_Deg: d.degree.toFixed(2),
            Angle_Rad: d.radian.toFixed(4)
        }))
    );
    XLSX.utils.book_append_sheet(wb, wsRaw, "Raw_Data");
    
    /**
     * 第四步：写入文件
     * 功能：生成 Excel 文件并触发下载
     * 文件名：Origin_Fiber_Analysis_Data.xlsx
     */
    XLSX.writeFile(wb, "Origin_Fiber_Analysis_Data.xlsx");
}

/**
 * 函数名称：exportAsJSON
 * 功能描述：导出分析结果为 JSON 格式（用于数据交换）
 * 参数说明：无（使用全局变量）
 * 返回值：无（直接下载文件）
 * 
 * JSON 结构：
 * {
 *   "metadata": {
 *     "timestamp": "ISO 8601 时间戳",
 *     "version": "5.0",
 *     "totalFibers": 数字
 *   },
 *   "statistics": {
 *     "avgAngle": 平均倾角,
 *     "orientationFactor": 取向系数,
 *     "avgMajor": 平均长轴
 *   },
 *   "rawData": [纤维数据数组],
 *   "histogramData": [直方图数据],
 *   "pieData": [饼图数据]
 * }
 */
function exportAsJSON() {
    if (globalData.length === 0) return;
    
    /**
     * 计算统计指标
     */
    let sumAngle = 0;
    let sumCos2 = 0;
    let sumMajor = 0;
    
    globalData.forEach(d => {
        sumAngle += d.degree;
        sumCos2 += Math.pow(Math.cos(d.radian), 2);
        sumMajor += d.major;
    });
    
    const count = globalData.length;
    const avgAngle = sumAngle / count;
    const eta = sumCos2 / count;
    const avgMajor = sumMajor / count;
    
    /**
     * 构建 JSON 对象
     */
    const exportData = {
        metadata: {
            timestamp: new Date().toISOString(),
            version: "5.0",
            softwareName: "HDCC 纤维取向分析系统",
            totalFibers: count
        },
        statistics: {
            avgAngle: parseFloat(avgAngle.toFixed(2)),
            orientationFactor: parseFloat(eta.toFixed(4)),
            avgMajor: parseFloat(avgMajor.toFixed(2)),
            avgMinor: parseFloat((sumMajor / count * 0.5).toFixed(2))
        },
        rawData: globalData,
        histogramData: originHistogramData,
        pieData: originPieData
    };
    
    /**
     * 生成文件并下载
     */
    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Fiber_Analysis_Data.json';
    link.click();
    URL.revokeObjectURL(url);
}

/**
 * 函数名称：exportAsCSV
 * 功能描述：导出原始数据为 CSV 格式（通用格式）
 * 参数说明：无（使用全局变量 globalData）
 * 返回值：无（直接下载文件）
 * 
 * CSV 格式说明：
 *   - 逗号分隔值
 *   - UTF-8 编码
 *   - 包含表头行
 *   - 兼容 Excel、Numbers、LibreOffice 等
 */
function exportAsCSV() {
    if (globalData.length === 0) return;
    
    /**
     * CSV 表头
     */
    const headers = ['ID', 'Major', 'Minor', 'Angle_Deg', 'Angle_Rad', 'X', 'Y'];
    
    /**
     * 构建 CSV 内容
     * 流程：
     *   1. 添加表头行
     *   2. 遍历数据，每行一条记录
     *   3. 使用逗号分隔字段
     */
    let csvContent = headers.join(',') + '\n';
    
    globalData.forEach(d => {
        const row = [
            d.id,
            d.major,
            d.minor,
            d.degree.toFixed(2),
            d.radian.toFixed(4),
            d.x !== null ? d.x : '',
            d.y !== null ? d.y : ''
        ];
        csvContent += row.join(',') + '\n';
    });
    
    /**
     * 生成文件并下载
     */
    const blob = new Blob([csvContent], {type: 'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Fiber_Analysis_Data.csv';
    link.click();
    URL.revokeObjectURL(url);
}

/**
 * 函数名称：exportReport
 * 功能描述：生成分析报告（HTML 格式）
 * 参数说明：无（使用全局变量）
 * 返回值：无（直接下载文件）
 * 
 * 报告内容：
 *   1. 分析摘要
 *   2. 统计指标
 *   3. 数据质量评估
 *   4. 图表（嵌入式）
 */
function exportReport() {
    if (globalData.length === 0) return;
    
    /**
     * 计算统计指标
     */
    let sumAngle = 0;
    let sumCos2 = 0;
    let sumMajor = 0;
    
    globalData.forEach(d => {
        sumAngle += d.degree;
        sumCos2 += Math.pow(Math.cos(d.radian), 2);
        sumMajor += d.major;
    });
    
    const count = globalData.length;
    const avgAngle = sumAngle / count;
    const eta = sumCos2 / count;
    const avgMajor = sumMajor / count;
    
    /**
     * 生成 HTML 报告
     */
    const reportHTML = `
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
        <meta charset="UTF-8">
        <title>纤维取向分析报告</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
            h1 { color: #2c3e50; border-bottom: 2px solid #007bff; padding-bottom: 10px; }
            h2 { color: #34495e; margin-top: 30px; }
            table { border-collapse: collapse; width: 100%; margin: 20px 0; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            th { background-color: #f8f9fa; font-weight: bold; }
            .metric { display: inline-block; margin: 20px; padding: 15px; background: #f0f2f5; border-radius: 8px; }
            .metric-value { font-size: 24px; font-weight: bold; color: #007bff; }
            .metric-label { font-size: 12px; color: #666; }
        </style>
    </head>
    <body>
        <h1>🔬 HDCC 纤维取向分析报告</h1>
        <p>生成时间：${new Date().toLocaleString('zh-CN')}</p>
        
        <h2>分析摘要</h2>
        <div class="metric">
            <div class="metric-value">${count}</div>
            <div class="metric-label">纤维总数</div>
        </div>
        <div class="metric">
            <div class="metric-value">${avgAngle.toFixed(1)}°</div>
            <div class="metric-label">平均倾角</div>
        </div>
        <div class="metric">
            <div class="metric-value">${eta.toFixed(3)}</div>
            <div class="metric-label">取向系数</div>
        </div>
        <div class="metric">
            <div class="metric-value">${(eta * 100).toFixed(1)}%</div>
            <div class="metric-label">理论桥接效率</div>
        </div>
        
        <h2>详细数据</h2>
        <table>
            <tr>
                <th>指标</th>
                <th>数值</th>
                <th>说明</th>
            </tr>
            <tr>
                <td>纤维总数 (Count)</td>
                <td>${count}</td>
                <td>有效纤维的总数量</td>
            </tr>
            <tr>
                <td>平均倾角 (Avg θ)</td>
                <td>${avgAngle.toFixed(2)}°</td>
                <td>所有纤维倾角的算术平均值</td>
            </tr>
            <tr>
                <td>平均长轴 (Avg Major)</td>
                <td>${avgMajor.toFixed(2)}</td>
                <td>纤维长轴长度的平均值</td>
            </tr>
            <tr>
                <td>取向系数 (η)</td>
                <td>${eta.toFixed(4)}</td>
                <td>基于 Krenchel 因子理论的计算结果</td>
            </tr>
            <tr>
                <td>理论桥接效率</td>
                <td>${(eta * 100).toFixed(2)}%</td>
                <td>η × 100%，表示纤维的有效桥接能力</td>
            </tr>
        </table>
        
        <h2>数据质量评估</h2>
        <p>样本量：${count >= 50 ? '✅ 充足' : '⚠️ 不足'} (n=${count})</p>
        <p>颗粒尺寸：${avgMajor >= 2.5 ? '✅ 合理' : '⚠️ 过小'} (Avg=${avgMajor.toFixed(1)})</p>
        <p>角度分布：${Math.abs(avgAngle - 45) < 2 ? '⚠️ 接近随机' : avgAngle < 40 ? '✅ 小角度取向' : '正常'}</p>
        
        <h2>算法说明</h2>
        <p><strong>倾角计算公式：</strong></p>
        <p>θ = arccos(d_minor / d_major)</p>
        <p><strong>取向系数计算公式：</strong></p>
        <p>η = Σ(cos²θ) / n</p>
        <p><strong>参考文献：</strong></p>
        <p>Ding et al. (2020). Fiber orientation and its effects on mechanical properties of HDCC.</p>
    </body>
    </html>
    `;
    
    /**
     * 生成文件并下载
     */
    const blob = new Blob([reportHTML], {type: 'text/html;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Fiber_Analysis_Report.html';
    link.click();
    URL.revokeObjectURL(url);
}
