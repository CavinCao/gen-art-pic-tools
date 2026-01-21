# AI 生成艺术图片工具

一个基于 AI 的知识卡片生成工具，可以将文章内容自动转换为精美的可视化卡片图片。

## 📸 效果展示

<div align="center">
  <img src="docs/images/0c8b3d8f-63ed-4b9a-bf41-508e141d7a38.png" width="45%" />
  <img src="docs/images/52e23257-f0f6-4735-a33a-b7d8768f7014.png" width="45%" />
</div>

<div align="center">
  <img src="docs/images/bd1b0229-175e-42d3-82f1-52cd035e8f88.png" width="45%" />
  <img src="docs/images/f727f30c-9478-47db-a99b-15c5f4c2e9d9.png" width="45%" />
</div>

## ✨ 功能特点

- 🤖 **AI 智能分析**：使用 AI 模型自动提取文章核心内容并结构化
- 🎨 **多种渐变配色**：支持蓝色、紫色、粉色、橙色、绿色、红色等 6 种渐变主题
- 📱 **响应式设计**：适配桌面和移动设备，提供流畅的用户体验
- 🖼️ **高质量导出**：生成高分辨率 PNG 图片，适合社交媒体分享
- ⚙️ **灵活配置**：支持多种 AI 服务商（硅基流动、OpenAI、自定义）
- 💬 **实时预览**：流式显示 AI 处理过程，实时查看生成进度

## 🎯 使用场景

- 知识博主制作文章配图
- 社交媒体内容可视化
- 学习笔记卡片化
- 产品功能介绍图制作
- 教学材料可视化

## 🚀 快速开始

### 在线使用

直接在浏览器中打开 `index.html` 文件即可使用，无需安装任何依赖。

### 配置 AI 服务

1. 点击右上角的设置按钮 ⚙️
2. 在"AI 模型设置"标签页中配置：
   - **厂商选择**：选择 AI 服务提供商
     - 硅基流动（推荐）
     - OpenAI
     - 自定义
   - **API 地址**：填写 API 端点地址
   - **API 密钥**：填写你的 API Key
   - **模型名称**：选择要使用的模型

3. 在"基础信息"标签页中配置：
   - **默认作者**：设置卡片底部显示的作者信息
   - **系统提示词**：自定义 AI 处理内容的方式（可选）

4. 点击"保存设置"按钮

### 生成卡片

1. 在左侧"AI 分析"区域输入文章内容或链接
2. 选择喜欢的渐变颜色主题
3. 点击"预览"按钮，AI 将自动分析并生成卡片预览
4. 点击"生成图片"按钮，将卡片转换为高清图片
5. 点击"下载全部图片"按钮，保存所有生成的卡片

## 📦 项目结构

```
gen-art-pic-tools/
├── index.html              # 主页面
├── assets/
│   ├── css/
│   │   ├── style.css       # 自定义样式
│   │   └── tailwind.min.css # Tailwind CSS 框架
│   ├── fonts/              # 字体文件
│   │   ├── DingTalk_JinBuTi_Regular.ttf
│   │   └── ZhuqueFangsong-Regular.ttf
│   ├── img/
│   │   └── favicon.png     # 网站图标
│   └── js/
│       ├── script.js       # 主要业务逻辑
│       ├── html2canvas.min.js  # 截图库
│       └── FileSaver.js    # 文件保存库
└── README.md               # 项目说明文档
```

## 🛠️ 技术栈

- **前端框架**：原生 JavaScript + HTML5 + CSS3
- **UI 框架**：Tailwind CSS
- **图片生成**：html2canvas
- **文件保存**：FileSaver.js
- **AI 集成**：OpenAI Compatible API（流式响应）

## 📋 卡片类型

工具会生成以下类型的卡片：

1. **封面卡片（Cover Card）**
   - 顶部小标题
   - 主标题
   - 产品图标（Emoji）
   - 产品名称
   - 副标题
   - 作者信息

2. **详情卡片（Detail Cards）**
   - 卡片标题
   - 章节小标题
   - 知识点列表（标题 + 描述）
   - 作者信息

## 🎨 渐变配色方案

| 主题 | 颜色组合 |
|------|---------|
| 蓝色 | 深蓝 → 亮蓝 → 浅蓝 → 极浅蓝 |
| 紫色 | 深紫 → 亮紫 → 浅紫 → 极浅紫 |
| 粉色 | 深粉 → 亮粉 → 浅粉 → 极浅粉 |
| 橙色 | 深橙 → 亮橙 → 浅橙 → 极浅橙 |
| 绿色 | 深绿 → 亮绿 → 浅绿 → 极浅绿 |
| 红色 | 深红 → 亮红 → 浅红 → 极浅红 |

## 💡 AI 提示词说明

工具使用金字塔原理对文章内容进行结构化处理，确保：

- 信息层次清晰
- 表达通俗易懂
- 保留文章金句
- 知识点连贯性强

你可以在设置中自定义系统提示词，以适应不同的内容处理需求。

## 🔧 配置说明

### 推荐配置（硅基流动）

```
API 地址: https://api.siliconflow.cn/v1
模型名称: Pro/deepseek-ai/DeepSeek-V3.2
```

### OpenAI 配置

```
API 地址: https://api.openai.com/v1
模型名称: gpt-4o-mini 或 gpt-4
```

### 自定义配置

支持任何兼容 OpenAI API 格式的服务商。

## 📝 数据存储

所有配置信息（API 密钥、提示词等）都保存在浏览器的 `localStorage` 中，不会上传到任何服务器。

## ⚠️ 注意事项

- API 密钥请妥善保管，不要分享给他人
- 生成图片的质量取决于输入内容的质量
- 建议使用现代浏览器（Chrome、Firefox、Safari、Edge）
- 首次使用需要配置 AI 服务才能正常工作

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

本项目采用 MIT 许可证。

## 🙏 致谢

- [Tailwind CSS](https://tailwindcss.com/) - UI 框架
- [html2canvas](https://html2canvas.hertzen.com/) - 截图库
- [FileSaver.js](https://github.com/eligrey/FileSaver.js/) - 文件保存库
- [硅基流动](https://siliconflow.cn/) - AI 服务提供商

## 📮 联系方式

如有问题或建议，欢迎通过 Issue 反馈。

---

**Made with ❤️ by Bug生活2048**
