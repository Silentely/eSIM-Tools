<div align="center">
<h1 align="center">eSIM Tools 🚀<br><img align='middle' src='https://anay.cosr.eu.org/?text=@Silentely/eSIM-Tools'></img></h1>
<img align='middle' src='https://anay.cosr.eu.org/?repo=Silentely/eSIM-Tools'></img>
<br>
<img src="https://img.shields.io/github/forks/Silentely/eSIM-Tools?color=orange" alt="GitHub forks">
<img src="https://img.shields.io/github/issues/Silentely/eSIM-Tools?color=green" alt="GitHub issues">
<br>
<img src="https://img.shields.io/github/license/Silentely/eSIM-Tools?color=ff69b4" alt="License">
<img src="https://img.shields.io/github/languages/code-size/Silentely/eSIM-Tools?color=blueviolet" alt="Code size">
<img src="https://img.shields.io/github/last-commit/Silentely/eSIM-Tools/main?label=%E4%B8%8A%E6%AC%A1%E6%9B%B4%E6%96%B0&color=success" alt="上次更新">
<img src="https://api.netlify.com/api/v1/badges/8fc159e2-3996-4e1b-bf9d-1945a3474682/deploy-status" alt="Netlify Status">
<br>
<a href="./README_EN.md">🇺🇸 English Version</a>
<br>
</div>

<p align="center">
  <img src="src/assets/og-image.png" alt="eSIM Tools - Giffgaff & Simyo eSIM 在线管理工具" width="600">
</p>

## 📱 What is this?

**eSIM Tools** is a free online tool designed to help **existing Giffgaff or Simyo users** with the following:

- 🔄 Converting a physical SIM card to an eSIM (no need for a new SIM card)
- 📲 Quickly transferring an eSIM when switching devices
- 📷 Generating an eSIM QR code for instant activation via scanning

> 💡 **Takes only 1–2 minutes**—fully automated, no need to contact customer support.

> ⚠️ **Scope of Use**: This tool is exclusively for existing Giffgaff or Simyo users looking to switch devices or convert a physical SIM to an eSIM. It does not support new user registrations. If you are a new user, Giffgaff customers can obtain an eSIM QR code using a third-party modified APK/module, while Simyo customers should use the official app.

---

## 🎁 Offers for New Users

If you don’t have a number yet, you can sign up via the links below to receive bonus credit:

- **🇳🇱 Simyo Users**: Get an **extra €5 in credit** when you sign up [here](https://vriendendeal.simyo.nl/prepaid/AZzwPzb).
- **🇬🇧 Giffgaff Users**: Get an **extra £5 in credit** when you sign up [here](https://www.giffgaff.com/orders/affiliate/mowal44_1653194386268).

---

## ✨ Who is this for?

### 🇬🇧 Giffgaff Users

- ✅ Already have a Giffgaff number (UK carrier)
- ✅ Want to switch from a physical SIM to an eSIM
- ✅ Need to reactivate an eSIM after getting a new phone
- ❌ New users looking to get a number (must first obtain one via official or third-party channels)

### 🇳🇱 Simyo Users

- ✅ Already have a Simyo number (Dutch carrier, starting with '06')
- ✅ Need to switch devices or convert to an eSIM
- ❌ New users looking to get a number (must first register via the official app)

</details>

<details>
<summary><strong>Q: 需要多久完成？</strong></summary>

**A**: 通常 1-2 分钟。发送验证码 → 输入验证码 → 自动激活 → 获取二维码。
</details>

<details>
<summary><strong>Q: 手动激活方式还能用吗？</strong></summary>

**A**: 手动激活已于 2025 年 10 月 8 日被 Giffgaff 官方停用，请使用短信验证码激活。
</details>

<details>
<summary><strong>Q: 误关页面怎么办？</strong></summary>

**A**: 重新登录后系统会从可恢复节点继续。建议激活完成前保持页面开启。
</details>

<details>
<summary><strong>Q: 什么时间可以激活？</strong></summary>

**A**: Giffgaff 服务窗口为英国时间 04:30 - 21:30。窗口外操作可能失败，页面会显示本地时间与英国时间对比。
</details>

<details>
<summary><strong>Q: 支持哪些设备？</strong></summary>

**A**:

- **Apple**: iPhone XS/XR 及更新机型、iPhone SE 2 及更新
- **Android**: Samsung Galaxy S20+、Google Pixel 3+、部分 OnePlus/华为机型
- 详细兼容性请查看设备说明书

</details>

### Simyo 相关

<details>
<summary><strong>Q: 支持哪些手机号格式？</strong></summary>

**A**: 仅支持荷兰手机号（06 开头的 10 位数字）。
</details>

<details>
<summary><strong>Q: 验证码收不到怎么办？</strong></summary>

**A**: 可选择客服验证码选项，或检查短信拦截设置。
</details>

### 安全与隐私

<details>
<summary><strong>Q: 数据安全吗？</strong></summary>

**A**:

- ✅ 所有数据处理均在本地进行
- ✅ 不存储用户凭据信息
- ✅ 开源透明，代码可审计
- ✅ 建议在安全网络环境下使用

</details>

---

## 🛠️ 本地部署（开发者）

<details>
<summary>点击展开查看部署说明</summary>

### 快速开始

```bash
# 1. 克隆仓库
git clone https://github.com/Silentely/eSIM-Tools.git
cd eSIM-Tools

# 2. 安装依赖
pnpm install

# 3. 配置环境变量
cp env.example .env
# 编辑 .env 填写必要配置

# 4. 启动开发服务器
pnpm run dev

# 5. 访问 http://localhost:3000
```

### 环境要求

- **Node.js** >= 18.0.0
- **npm** >= 8.0.0
- **现代浏览器**: Chrome 88+, Firefox 85+, Safari 14+, Edge 88+

### Netlify 部署

1. Fork 此仓库到你的 GitHub 账户
2. 在 [Netlify](https://app.netlify.com) 中连接 GitHub 仓库
3. 构建设置：
   - Build command: `pnpm run build`
   - Publish directory: `dist`
4. 配置环境变量（参考 `env.example`）
5. 部署完成

</details>

---

## 📚 详细文档

- **使用教程**
  - [Giffgaff 使用教程](./docs/User_Guide.md) | [English](./docs/User_Guide_EN.md)

- **技术参考**（开发者）
  - [通知系统使用指南](./docs/guides/notification-system.md)
  - [安全指南](./docs/SECURITY.md)

---

## 🔧 技术特性

- 🚀 **极简设计** - 原生 JavaScript，无框架依赖，打包体积小
- ⚡ **快速响应** - 全球 CDN 加速，首屏加载 < 1.2 秒
- 🔒 **隐私安全** - 所有数据本地处理，不上传服务器
- 📦 **离线可用** - 支持断网使用，网络波动不影响操作
- 🎯 **现代标准** - PWA、Web Vitals 优化，移动端友好

> 💻 **开发者文档**: 查看 [通知系统指南](./docs/guides/notification-system.md) 和 [安全指南](./docs/SECURITY.md)

---

## 🤝 贡献指南

欢迎贡献代码和提出建议！

### 参与方式

1. 🍴 Fork 项目仓库
2. 🌿 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 💾 按规范提交 (`git commit -m '✨ feat(core): 新增二维码缓存逻辑'`)
4. 📤 推送分支 (`git push origin feature/AmazingFeature`)
5. 🔃 创建 Pull Request

### 提交规范

```bash
# 格式：<emoji> <type>(scope): <中文描述>
✨ feat(auth): 新增登录态自动续期
🐛 fix(simyo): 修复验证码重试逻辑
📝 docs(readme): 更新安装说明
```

**可用命令**：

- `pnpm run hooks:install` - 安装 Git 钩子
- `npm test` - 运行测试
- `pnpm run quality-check` - 代码质量检查
- `pnpm run security-check` - 安全扫描

---

## 📞 支持与反馈

遇到问题或有建议？

- 📋 [提交 Issue](https://github.com/Silentely/eSIM-Tools/issues)
- 📖 查看 [项目文档](./docs/)
- 💬 参与社区讨论

---

## 📈 Star History

<a href="https://www.star-history.com/?repos=silentely%2Fesim-tools&type=date&logscale=&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=silentely/esim-tools&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=silentely/esim-tools&type=date&legend=bottom-right" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=silentely/esim-tools&type=date&legend=bottom-right" />
 </picture>
</a>

---

## 🤝 贡献者公约

本项目遵循[贡献者公约](CODE_OF_CONDUCT.md)行为准则。

## 许可证

- 本项目的所有代码除另有说明外,均按照 [MIT License](LICENSE) 发布。
- 本项目的README.md，wiki等资源基于 [CC BY-NC-SA 4.0][CC-NC-SA-4.0] 这意味着你可以拷贝、并再发行本项目的内容，<br/>
  但是你将必须同样**提供原作者信息以及协议声明**。同时你也**不能将本项目用于商业用途**，按照我们狭义的理解<br/>
  (增加附属条款)，凡是**任何盈利的活动皆属于商业用途**。
- 请在遵守当地相关法律法规的前提下使用本项目。

## 免责声明
<p align="center">
  <img src="https://github.com/docker/dockercraft/raw/master/docs/img/contribute.png?raw=true" alt="贡献图示">
</p>
本工具仅供学习和个人使用，请遵守相关服务条款。使用本工具产生的任何问题，开发者不承担责任。请在遵守当地法律法规的前提下使用。

[github-hosts]: https://raw.githubusercontent.com/racaljk/hosts/master/hosts "hosts on Github"
[CC-NC-SA-4.0]: https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh

---

<div align="center">
  <sub>Made with ❤️ by <a href="https://github.com/Silentely">Silentely</a></sub>
</div>
