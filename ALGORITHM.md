# 基于BSE图像的水泥基复合材料纤维取向特征定量分析软件 - 算法说明文档

## 📖 文档信息

- **文档名称**：算法说明文档
- **适用版本**：V1.0
- **编写日期**：2025 年
- **编写者**：李海龙
- **用途**：软著申请、技术文档

---

## 1. 概述

本文档详细说明 HDCC 纤维取向分析系统的核心算法。该系统基于 **Krenchel 因子理论**，用于定量分析高延性水泥基复合材料（HDCC）中纤维的取向特征。

### 1.1 理论基础

**Krenchel 因子理论** 是一种经典的纤维增强复合材料分析方法，通过计算纤维的取向系数来评估纤维对材料力学性能的贡献。

**参考文献**：
- Krenchel, H. (1964). Fibre reinforced concrete. Akademiet for de Tekniske Videnskaber, Copenhagen.
- Ding, Y., et al. (2020). Fiber orientation and its effects on mechanical properties of high-ductility cementitious composites. Cement and Concrete Research, 128, 105952.

---

## 2. 数据输入格式

### 2.1 支持的文件格式

- **Excel 2007+** (.xlsx)
- **Excel 97-2003** (.xls)
- **逗号分隔值** (.csv)

### 2.2 数据列要求

#### 必需列

| 列名 | 别名 | 数据类型 | 说明 |
|------|------|--------|------|
| Major | major_axis, 长轴 | 数值 | 纤维的长轴长度 |
| Minor | minor_axis, 短轴 | 数值 | 纤维的短轴长度 |

#### 可选列

| 列名 | 别名 | 数据类型 | 说明 |
|------|------|--------|------|
| X | BX, x坐标 | 数值 | 纤维中心的 X 坐标 |
| Y | BY, y坐标 | 数值 | 纤维中心的 Y 坐标 |

### 2.3 数据示例

```
ID,Major,Minor,X,Y
1,5.2,3.1,100,150
2,4.8,2.9,200,180
3,6.1,3.5,150,200
...
```

### 2.4 数据验证规则

系统在导入数据时进行以下验证：

1. **列名识别**：自动识别列名（不区分大小写）
2. **数据类型检查**：确保 Major 和 Minor 为数值类型
3. **有效性检查**：
   - Major > 0
   - Minor > 0
   - Major ≥ Minor（自动调整）
4. **坐标检查**：如果提供了 X、Y 坐标，则进行坐标范围检查

---

## 3. 核心算法

### 3.1 倾角计算

#### 3.1.1 算法原理

纤维的倾角（Fiber Orientation Angle）是指纤维与参考方向（通常为水平方向）的夹角。基于纤维的长轴和短轴长度，可以计算出倾角。

#### 3.1.2 数学公式

```
θ = arccos(d_minor / d_major)
```

其中：
- θ：纤维倾角（弧度或度）
- d_major：纤维长轴长度
- d_minor：纤维短轴长度

#### 3.1.3 推导过程

假设纤维为椭圆形截面，长轴长度为 a，短轴长度为 b，则：

1. **纵横比**：
   ```
   aspect_ratio = b / a = d_minor / d_major
   ```

2. **倾角与纵横比的关系**：
   ```
   cos(θ) = aspect_ratio
   ```

3. **求解倾角**：
   ```
   θ = arccos(aspect_ratio)
   ```

#### 3.1.4 取值范围

- **θ 的范围**：[0°, 90°] 或 [0, π/2] 弧度
- **特殊情况**：
  - θ = 0°：完全平行（d_minor = d_major）
  - θ = 90°：完全垂直（d_minor → 0）

#### 3.1.5 代码实现

```javascript
// 确保 Major >= Minor
const realMajor = Math.max(major, minor);
const realMinor = Math.min(major, minor);

// 计算纵横比
const ratio = Math.min(1, Math.max(0, realMinor / realMajor));

// 计算弧度
const radian = Math.acos(ratio);

// 转换为度
const degree = radian * (180 / Math.PI);
```

### 3.2 取向系数计算

#### 3.2.1 算法原理

取向系数（Orientation Factor）是一个标量值，用于量化纤维群体的取向程度。它基于 Krenchel 因子理论，定义为所有纤维 cos²θ 的平均值。

#### 3.2.2 数学公式

```
η = Σ(cos²θ) / n
```

其中：
- η：取向系数（0 ≤ η ≤ 1）
- θ：纤维倾角（弧度）
- n：纤维总数

#### 3.2.3 物理意义

取向系数反映了纤维对材料强度的有效贡献：

- **η = 1.0**：所有纤维完全平行，强度贡献最大
- **η = 0.5**：纤维在二维平面内随机分布
- **η = 0.375**：纤维在三维空间内随机分布
- **η = 0**：所有纤维完全垂直，强度贡献为零

#### 3.2.4 代码实现

```javascript
let sumCos2 = 0;
const count = globalData.length;

globalData.forEach(d => {
    sumCos2 += Math.pow(Math.cos(d.radian), 2);
});

const eta = sumCos2 / count;
```

### 3.3 理论桥接效率

#### 3.3.1 定义

理论桥接效率是取向系数的百分比表示，用于评估纤维的有效桥接能力。

#### 3.3.2 计算公式

```
理论桥接效率 = η × 100%
```

#### 3.3.3 应用

该指标可用于：
- 评估纤维增强效果
- 比较不同材料的纤维取向
- 优化纤维配置

---

## 4. 数据处理流程

### 4.1 总体流程图

```
输入文件
    ↓
文件解析 (SheetJS)
    ↓
列名识别与映射
    ↓
数据清洗与验证
    ↓
倾角计算 (θ = arccos(d_minor / d_major))
    ↓
统计指标计算 (η, 平均角度等)
    ↓
数据质量评估
    ↓
可视化展示
    ↓
结果导出
```

### 4.2 详细步骤

#### 步骤 1：文件解析

```javascript
const data = new Uint8Array(e.target.result);
const workbook = XLSX.read(data, {type: 'array'});
const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
const jsonData = XLSX.utils.sheet_to_json(firstSheet, {header: 1});
```

**说明**：
- 使用 SheetJS 库解析 Excel 文件
- 将数据转换为二维数组
- 支持多种文件格式

#### 步骤 2：列名识别

```javascript
const headers = rows[0].map(h => String(h).trim().toLowerCase());
const idxMap = {
    major: headers.findIndex(h => h.includes('major')),
    minor: headers.findIndex(h => h.includes('minor')),
    x: headers.findIndex(h => h === 'x' || h === 'bx'),
    y: headers.findIndex(h => h === 'y' || h === 'by')
};
```

**说明**：
- 自动识别列名（不区分大小写）
- 支持多种列名别名
- 生成列索引映射表

#### 步骤 3：数据清洗与计算

```javascript
for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    let major = parseFloat(row[idxMap.major]);
    let minor = parseFloat(row[idxMap.minor]);
    
    // 数据验证
    if (isNaN(major) || isNaN(minor) || major === 0) continue;
    
    // 倾角计算
    const realMajor = Math.max(major, minor);
    const realMinor = Math.min(major, minor);
    const ratio = Math.min(1, Math.max(0, realMinor / realMajor));
    const radian = Math.acos(ratio);
    const degree = radian * (180 / Math.PI);
    
    // 数据存储
    globalData.push({
        id: i,
        major: realMajor,
        minor: realMinor,
        degree: degree,
        radian: radian
    });
}
```

**说明**：
- 遍历每一行数据
- 提取 Major 和 Minor 值
- 计算倾角
- 存储处理后的数据

#### 步骤 4：统计指标计算

```javascript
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
```

**说明**：
- 计算平均倾角
- 计算取向系数
- 计算平均长轴长度

---

## 5. 数据质量评估

### 5.1 评估标准

系统根据以下标准评估数据质量：

#### 标准 1：样本量

```
if (count >= 50) {
    status = 'good';
} else if (count >= 30) {
    status = 'warn';
} else {
    status = 'bad';
}
```

**说明**：
- n ≥ 50：样本量充足
- 30 ≤ n < 50：样本量不足（警告）
- n < 30：样本量严重不足（不可用）

#### 标准 2：颗粒尺寸

```
if (avgMajor >= 2.5) {
    status = 'good';
} else if (avgMajor >= 1.5) {
    status = 'warn';
} else {
    status = 'bad';
}
```

**说明**：
- Avg ≥ 2.5：尺寸分布合理
- 1.5 ≤ Avg < 2.5：尺寸过小（警告）
- Avg < 1.5：尺寸严重过小（不可用）

#### 标准 3：角度分布

```
if (Math.abs(avgAngle - 45) < 2 && count > 100) {
    status = 'warn';  // 分布接近随机
} else if (avgAngle < 40) {
    status = 'good';  // 呈现小角度取向
}
```

**说明**：
- Avg ≈ 45°（±2°）且 n > 100：分布接近随机（警告）
- Avg < 40°：呈现小角度取向（优势特征）

### 5.2 评估结果

系统生成三种评估结果：

| 结果 | 图标 | 说明 |
|------|------|------|
| 优秀 (Good) | ✅ | 数据质量好，可用于分析 |
| 警告 (Warn) | ⚠️ | 数据质量一般，建议检查 |
| 不可用 (Bad) | ❌ | 数据质量差，不建议使用 |

---

## 6. 可视化算法

### 6.1 纤维截面重构

#### 6.1.1 绘制原理

在 Canvas 上绘制椭圆，表示纤维的截面形状。

#### 6.1.2 坐标转换

```javascript
// 计算缩放因子
const scaleFactor = canvasWidth / imageWidth;

// 原图坐标 → Canvas 坐标
const canvasX = originalX * scaleFactor;
const canvasY = originalY * scaleFactor;
```

#### 6.1.3 颜色编码

根据倾角对纤维进行着色：

```javascript
if (degree < 30) {
    color = "#4caf50";  // 绿色 - 优势取向
} else if (degree < 60) {
    color = "#ffeb3b";  // 黄色 - 中等取向
} else {
    color = "#f44336";  // 红色 - 弱取向
}
```

#### 6.1.4 椭圆绘制

```javascript
ctx.beginPath();
ctx.ellipse(cx, cy, majorRadius, minorRadius, rotation, 0, 2 * Math.PI);
ctx.strokeStyle = color;
ctx.lineWidth = 1.5;
ctx.stroke();
```

### 6.2 角度分布直方图

#### 6.2.1 分组规则

将 0°-90° 分为 9 个等宽分组，每组 10°：

```
分组 0: [0°, 10°)
分组 1: [10°, 20°)
...
分组 8: [80°, 90°]
```

#### 6.2.2 统计算法

```javascript
const bins = new Array(9).fill(0);
angles.forEach(a => {
    let idx = Math.floor(a / 10);
    if (idx >= 9) idx = 8;
    bins[idx]++;
});
```

#### 6.2.3 颜色渐变

从绿色（0°）到红色（90°）的颜色渐变：

```javascript
const hue = 100 - (i * 10);  // i: 分组索引
const color = `hsl(${hue}, 70%, 50%)`;
```

---

## 7. 数据导出格式

### 7.1 Excel 格式

#### 工作表 1：Fig16_Histogram

| Bin_Center_Rad | Relative_Freq | Cumulative_Freq |
|---|---|---|
| 0.010 | 0.0523 | 0.0523 |
| 0.030 | 0.0891 | 0.1414 |
| ... | ... | ... |

**说明**：
- Bin_Center_Rad：分组中心（弧度）
- Relative_Freq：相对频率
- Cumulative_Freq：累积频率

#### 工作表 2：Fig16_PieChart

| Label | Count | Percentage |
|---|---|---|
| [0°, 10°] | 15 | 0.1234 |
| [10°, 20°] | 22 | 0.1807 |
| ... | ... | ... |

#### 工作表 3：Raw_Data

| ID | Major | Minor | Angle_Deg | Angle_Rad |
|---|---|---|---|---|
| 1 | 5.20 | 3.10 | 53.13 | 0.9273 |
| 2 | 4.80 | 2.90 | 52.41 | 0.9141 |
| ... | ... | ... | ... | ... |

### 7.2 JSON 格式

```json
{
  "metadata": {
    "timestamp": "2025-01-01T12:00:00Z",
    "version": "5.0",
    "totalFibers": 122
  },
  "statistics": {
    "avgAngle": 35.42,
    "orientationFactor": 0.7234,
    "avgMajor": 5.15
  },
  "rawData": [
    {
      "id": 1,
      "major": 5.20,
      "minor": 3.10,
      "degree": 53.13,
      "radian": 0.9273
    }
  ]
}
```

---

## 8. 性能优化

### 8.1 算法复杂度

| 操作 | 时间复杂度 | 空间复杂度 |
|------|-----------|-----------|
| 文件解析 | O(n) | O(n) |
| 数据清洗 | O(n) | O(n) |
| 倾角计算 | O(n) | O(1) |
| 统计指标 | O(n) | O(1) |
| Canvas 绘制 | O(n) | O(1) |
| 直方图绘制 | O(n) | O(1) |

其中 n 为纤维总数。

### 8.2 优化策略

1. **分步执行**：使用 try-catch 分离各个功能，防止一个出错导致全部失败
2. **异步绘制**：使用 requestAnimationFrame 确保 DOM 渲染完成后再绘图
3. **防抖处理**：窗口调整时使用防抖避免频繁重绘
4. **高分辨率显示**：使用 Device Pixel Ratio 处理高分辨率屏幕

---

## 9. 测试用例

### 9.1 单位测试

#### 测试 1：倾角计算

```javascript
// 测试用例
const testCases = [
    {major: 10, minor: 10, expected: 0},      // 完全平行
    {major: 10, minor: 0, expected: 90},      // 完全垂直
    {major: 10, minor: 5, expected: 60}       // 中间值
];

testCases.forEach(tc => {
    const ratio = tc.minor / tc.major;
    const radian = Math.acos(ratio);
    const degree = radian * (180 / Math.PI);
    console.assert(Math.abs(degree - tc.expected) < 0.01, `倾角计算失败: ${degree}`);
});
```

#### 测试 2：取向系数计算

```javascript
// 测试用例：所有纤维平行
const angles = [0, 0, 0];
let sumCos2 = 0;
angles.forEach(a => {
    const radian = a * (Math.PI / 180);
    sumCos2 += Math.pow(Math.cos(radian), 2);
});
const eta = sumCos2 / angles.length;
console.assert(Math.abs(eta - 1.0) < 0.01, `取向系数计算失败: ${eta}`);
```

### 9.2 集成测试

1. **导入测试**：导入标准格式的 Excel 文件
2. **计算测试**：验证计算结果的正确性
3. **导出测试**：验证导出的数据格式
4. **可视化测试**：验证图表显示是否正确

---

## 10. 参考资料

### 10.1 论文

1. Krenchel, H. (1964). Fibre reinforced concrete. Akademiet for de Tekniske Videnskaber, Copenhagen.

2. Ding, Y., et al. (2020). Fiber orientation and its effects on mechanical properties of high-ductility cementitious composites. Cement and Concrete Research, 128, 105952.

### 10.2 技术文档

1. [Canvas API - MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
2. [SheetJS Documentation](https://sheetjs.com/)
3. [JavaScript Math Object - MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)

---

**文档版本**：1.0
**最后更新**：2025 年
**维护者**：李海龙
