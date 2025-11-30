/**
 * 文件名称：main.js
 * 模块名称：主程序入口 (Main Entry Point)
 * 功能描述：应用初始化、事件绑定和主要流程控制
 * 作者：李海龙
 * 版本：5.0
 * 最后修改：2025年
 * 
 * 文件说明：
 * 这是应用的主入口文件，负责：
 * 1. 页面加载完成后的初始化
 * 2. 事件监听器的注册
 * 3. 用户交互的处理
 * 4. 各个模块的协调
 * 
 * 依赖模块：
 * - analysis.js: 数据分析模块
 * - visualization.js: 可视化模块
 * - export.js: 导出模块
 * - style.css: 样式文件
 */

/**
 * 页面加载完成事件
 * 功能：在 DOM 完全加载后执行初始化代码
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeApplication();
});

/**
 * 函数名称：initializeApplication
 * 功能描述：应用初始化函数
 * 参数说明：无
 * 返回值：无
 * 
 * 初始化流程：
 *   1. 检查浏览器兼容性
 *   2. 注册事件监听器
 *   3. 初始化 UI 状态
 *   4. 加载配置（如有）
 */
function initializeApplication() {
    console.log('HDCC 纤维取向分析系统 v5.0 - 初始化中...');
    
    /**
     * 浏览器兼容性检查
     * 检查项：
     *   - Canvas 支持
     *   - FileReader API 支持
     *   - ES6 特性支持
     */
    if (!checkBrowserCompatibility()) {
        alert('您的浏览器版本过低，请升级到最新版本（Chrome 80+, Firefox 75+, Edge 80+）');
        return;
    }
    
    /**
     * 注册事件监听器
     */
    registerEventListeners();
    
    /**
     * 初始化 UI 状态
     */
    initializeUIState();
    
    console.log('✅ 应用初始化完成');
}

/**
 * 函数名称：checkBrowserCompatibility
 * 功能描述：检查浏览器是否支持必要的 API
 * 参数说明：无
 * 返回值：{boolean} true 表示兼容，false 表示不兼容
 * 
 * 检查项：
 *   1. Canvas 2D Context
 *   2. FileReader API
 *   3. Blob API
 *   4. ArrayBuffer
 */
function checkBrowserCompatibility() {
    // 检查 Canvas 支持
    const canvas = document.createElement('canvas');
    if (!canvas.getContext) {
        console.error('浏览器不支持 Canvas');
        return false;
    }
    
    // 检查 FileReader 支持
    if (typeof FileReader === 'undefined') {
        console.error('浏览器不支持 FileReader API');
        return false;
    }
    
    // 检查 Blob 支持
    if (typeof Blob === 'undefined') {
        console.error('浏览器不支持 Blob API');
        return false;
    }
    
    console.log('✅ 浏览器兼容性检查通过');
    return true;
}

/**
 * 函数名称：registerEventListeners
 * 功能描述：注册所有事件监听器
 * 参数说明：无
 * 返回值：无
 * 
 * 注册的事件：
 *   1. 文件上传事件
 *   2. Canvas 更新事件
 *   3. 导出按钮事件
 *   4. 窗口调整事件
 */
function registerEventListeners() {
    /**
     * 文件输入事件
     * 功能：监听文件选择
     * 注意：onchange 事件已在 HTML 中绑定
     */
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            console.log('📁 用户选择了文件:', this.files[0]?.name);
        });
    }
    
    /**
     * 窗口调整事件
     * 功能：当窗口大小改变时，重新绘制 Canvas
     * 目的：实现响应式设计
     */
    window.addEventListener('resize', function() {
        if (globalData.length > 0) {
            // 防抖：避免频繁重绘
            clearTimeout(window.resizeTimer);
            window.resizeTimer = setTimeout(function() {
                console.log('🔄 窗口大小改变，重新绘制...');
                redrawCanvas();
            }, 300);
        }
    });
    
    console.log('✅ 事件监听器注册完成');
}

/**
 * 函数名称：initializeUIState
 * 功能描述：初始化 UI 状态
 * 参数说明：无
 * 返回值：无
 * 
 * 初始化项：
 *   1. 隐藏仪表板
 *   2. 设置默认值
 *   3. 初始化样式
 */
function initializeUIState() {
    // 确保仪表板初始状态为隐藏
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
        dashboard.style.display = 'none';
    }
    
    // 设置默认的图像尺寸
    const imgW = document.getElementById('imgW');
    const imgH = document.getElementById('imgH');
    if (imgW && imgH) {
        imgW.value = 1024;
        imgH.value = 943;
    }
    
    console.log('✅ UI 状态初始化完成');
}

/**
 * 函数名称：showNotification
 * 功能描述：显示通知消息
 * 参数说明：
 *   @param {string} message - 消息内容
 *   @param {string} type - 消息类型 ('success', 'error', 'warning', 'info')
 *   @param {number} duration - 显示时长（毫秒），默认 3000
 * 返回值：无
 * 
 * 消息类型说明：
 *   - success: 绿色，表示成功
 *   - error: 红色，表示错误
 *   - warning: 黄色，表示警告
 *   - info: 蓝色，表示信息
 */
function showNotification(message, type = 'info', duration = 3000) {
    // 创建通知容器
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // 样式设置
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: bold;
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
    `;
    
    // 根据类型设置背景色
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 自动移除
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, duration);
}

/**
 * 函数名称：logAnalysis
 * 功能描述：记录分析过程的日志
 * 参数说明：
 *   @param {string} message - 日志消息
 *   @param {string} level - 日志级别 ('log', 'warn', 'error')
 * 返回值：无
 * 
 * 日志级别说明：
 *   - log: 普通日志
 *   - warn: 警告日志
 *   - error: 错误日志
 */
function logAnalysis(message, level = 'log') {
    const timestamp = new Date().toLocaleTimeString('zh-CN');
    const logMessage = `[${timestamp}] ${message}`;
    
    if (level === 'warn') {
        console.warn(logMessage);
    } else if (level === 'error') {
        console.error(logMessage);
    } else {
        console.log(logMessage);
    }
}

/**
 * 函数名称：getApplicationInfo
 * 功能描述：获取应用信息
 * 参数说明：无
 * 返回值：{Object} 包含应用信息的对象
 */
function getApplicationInfo() {
    return {
        name: '基于BSE图像的水泥基复合材料纤维取向特征定量分析软件',
        shortName: 'BSE-FiberAnalysis',
        version: '1.0',
        author: '李海龙',
        description: '基于BSE图像的水泥基复合材料纤维取向特征定量分析软件',
        releaseDate: '2025年',
        features: [
            '纤维数据导入与解析',
            '倾角自动计算',
            '取向系数定量分析',
            '纤维截面重构可视化',
            '角度分布直方图',
            '多格式数据导出'
        ],
        algorithm: {
            name: 'Krenchel 因子理论',
            reference: 'Ding et al. (2020)',
            formula: 'θ = arccos(d_minor / d_major), η = Σ(cos²θ) / n'
        }
    };
}

/**
 * 函数名称：printApplicationInfo
 * 功能描述：在控制台打印应用信息
 * 参数说明：无
 * 返回值：无
 */
function printApplicationInfo() {
    const info = getApplicationInfo();
    console.log('%c' + info.shortName + ' v' + info.version, 'font-size: 16px; font-weight: bold; color: #007bff;');
    console.log('作者: ' + info.author);
    console.log('描述: ' + info.description);
    console.log('功能特性:');
    info.features.forEach(f => console.log('  ✓ ' + f));
    console.log('算法: ' + info.algorithm.name);
    console.log('参考文献: ' + info.algorithm.reference);
}

// 应用启动时打印信息
printApplicationInfo();

/**
 * 导出全局函数（供 HTML 事件绑定使用）
 * 这些函数已在各个模块中定义，这里只是确保它们在全局作用域中可用
 */
window.handleFile = handleFile;
window.redrawCanvas = redrawCanvas;
window.exportOriginData = exportOriginData;
window.exportAsJSON = exportAsJSON;
window.exportAsCSV = exportAsCSV;
window.exportReport = exportReport;
