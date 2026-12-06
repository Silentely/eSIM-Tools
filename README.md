<div align="center">
<h1 align="center">eSIM Tools 🚀<br><img align='middle' src='https://anay.cosr.eu.org/?text=@Silentely/eSIM-Tools'></img></h1>
<img align='middle' src='https://anay.cosr.eu.org/?repo=Silentely/eSIM-Tools'></img>
<br>
<img src="https://img.shields.io/github/forks/Silentely/eSIM-Tools?color=orange" alt="GitHub forks">
<img src="https://img.shields.io/github/issues/Silentely/eSIM-Tools?color=green" alt="GitHub issues">
<br>
<img src="https://img.shields.io/github/license/Silentely/eSIM-Tools?color=ff69b4" alt="License">
<img src="https://img.shields.io/github/languages/code-size/Silentely/eSIM-Tools?color=blueviolet" alt="Code size">
<img src="https://img.shields.io/github/last-commit/Silentely/eSIM-Tools/main?label=Last%20Update&color=success" alt="Last Update">
<img src="https://api.netlify.com/api/v1/badges/8fc159e2-3996-4e1b-bf9d-1945a3474682/deploy-status" alt="Netlify Status">
<br>
<br>
<strong>🇺🇸 English</strong> | <a href="./README_ZH.md">🇨🇳 简体中文</a>
<br>
</div>

<p align="center">
  <img src="src/assets/og-image.png" alt="eSIM Tools - Giffgaff & Simyo eSIM Online Management" width="600">
</p>

## 📱 What is this?

**eSIM Tools** is a free online toolkit that helps **existing Giffgaff or Simyo subscribers**:

- 🔄 Convert physical SIM cards to eSIM (no card replacement needed)
- 📲 Quickly transfer eSIM when changing devices
- 📥 Direct eSIM fetch for Giffgaff users who already paid £10 in the official app
- 📷 Generate eSIM QR codes and LPA strings for instant activation

> 💡 **Complete in 1–2 minutes**, no customer service contact needed, fully automated.

> ⚠️ **Scope**: This tool is for **existing Giffgaff or Simyo subscribers only**. It supports eSIM device changes, physical SIM to eSIM conversion, and direct eSIM fetch (for Giffgaff £10 paid users) — not new number registration. To get a new eSIM, Giffgaff users can obtain the QR code via third-party modified APK/modules and scan it directly; Simyo users should use the official app.

---

## 🎁 New User Offers

If you don't have a number yet, register through these links to receive bonus credit:

- **🇳🇱 Simyo users**: New SIM activation gets [extra €5 credit](https://vriendendeal.simyo.nl/prepaid/AZzwPzb)
- **🇬🇧 Giffgaff users**: New SIM activation gets [extra £5 credit](https://www.giffgaff.com/orders/affiliate/mowal44_1653194386268)

---

## ✨ Who is this for?

### 🇬🇧 Giffgaff Users

- ✅ Have an existing Giffgaff number (UK carrier)
- ✅ Want to switch from physical SIM to eSIM
- ✅ Need to reactivate eSIM on a new device
- ✅ Paid £10 in the official Giffgaff app and need to fetch the eSIM QR code directly
- ❌ New users registering a number (must obtain a number through official or third-party channels first)

### 🇳🇱 Simyo Users

- ✅ Have an existing Simyo number (Netherlands carrier, starting with `06`)
- ✅ Need to change device or convert to eSIM
- ❌ New users registering a number (must register through the official app first)

---

## 🚀 Quick Start

### Online Usage (Recommended)

**👉 Visit: [https://esim.cosr.eu.org](https://esim.cosr.eu.org)**

- ✅ No installation needed, ready to use
- ✅ Full feature support, regular updates
- ✅ Bilingual UI (English / 简体中文), switchable at the top right
- ✅ Offline-friendly PWA, local data processing

### Usage Flow

#### 🇬🇧 Giffgaff (Recommended: SMS Verification Activation)

1. **Login** - Sign in via OAuth 2.0 PKCE (recommended) or Cookies
2. **Email/SMS MFA Verification** - Enter the verification code received
3. **Activate or Fetch eSIM** - Use SMS verification activation (6-digit code), or choose direct eSIM fetch if you already paid £10 in the official app
4. **Get QR Code** - Automatically generated QR code & LPA string; scan to activate

> 📖 **Step-by-Step Guide**: [Giffgaff User Guide](./docs/User_Guide_EN.md) (with video demo) | [中文教程](./docs/User_Guide.md)

#### 🇳🇱 Simyo

1. **Account Login** - Enter your Dutch phone number (starting with `06`) and password
2. **Select Service** - Device change or retrieve existing eSIM
3. **Verification Code** - Enter the email/SMS verification code
4. **Scan to Install** - Scan the generated QR code on your new device and confirm installation

---

## 🖼️ Interface Preview

### Home

![Home - Feature Overview](./src/assets/images/home-preview-en.jpg)

### Giffgaff eSIM Tool

![Giffgaff - Tool Interface](./src/assets/images/giffgaff-preview-en.jpg)

### Simyo eSIM Tool

![Simyo - Tool Interface](./src/assets/images/simyo-preview-en.jpg)

---

## ❓ FAQ

> 📌 For more user-reported issues and troubleshooting, see [GitHub FAQ Issue #88](https://github.com/Silentely/eSIM-Tools/issues/88) (recommended reading before use).

### Giffgaff

<details>
<summary><strong>Q: Which activation method is recommended?</strong></summary>

**A**: "SMS Verification Activation" is recommended for most users. It is fully automated — just enter the 6-digit SMS code and all steps complete automatically. If you already paid £10 in the official app without receiving the eSIM, try "Fetch eSIM Directly".
</details>

<details>
<summary><strong>Q: How long does it take?</strong></summary>

**A**: Usually 1–2 minutes: send code → enter code → auto activation → get QR code.
</details>

<details>
<summary><strong>Q: Is manual activation still available?</strong></summary>

**A**: No. Manual activation was officially disabled by Giffgaff on October 8, 2025. Please use SMS verification activation or direct eSIM fetch.
</details>

<details>
<summary><strong>Q: What if I accidentally close the page?</strong></summary>

**A**: After logging in again, the system resumes from recoverable checkpoints. Keeping the page open until activation completes is still recommended.
</details>

<details>
<summary><strong>Q: When can I activate?</strong></summary>

**A**: Giffgaff's service window is **04:30 – 21:30 UK time**. Operations outside this window may fail. The UI displays your local time alongside UK time for reference.
</details>

<details>
<summary><strong>Q: Which devices are supported?</strong></summary>

**A**:

- **Apple**: iPhone XS/XR and newer, iPhone SE (2nd gen) and newer
- **Android**: Samsung Galaxy S20+, Google Pixel 3+, and selected OnePlus/Huawei models
- Check your device manual for detailed eSIM compatibility

</details>

### Simyo

<details>
<summary><strong>Q: Which phone number formats are supported?</strong></summary>

**A**: Only Dutch mobile numbers (10 digits starting with `06`).
</details>

<details>
<summary><strong>Q: What if I cannot receive the verification code?</strong></summary>

**A**: Check your email/SMS spam filters, or use the customer service verification option if available.
</details>

### Security & Privacy

<details>
<summary><strong>Q: Is my data safe?</strong></summary>

**A**:

- ✅ All data processing is performed locally in your browser
- ✅ No user credentials are stored on any server
- ✅ Open source and transparent — code is fully auditable
- ✅ Recommended to use in a trusted network environment

</details>

---

## 🛠️ Local Deployment (Developers)

<details>
<summary>Click to view deployment instructions</summary>

### Quick Start

```bash
# 1. Clone repository
git clone https://github.com/Silentely/eSIM-Tools.git
cd eSIM-Tools

# 2. Install dependencies
pnpm install

# 3. Configure environment variables
cp env.example .env
# Edit .env to fill in required configuration

# 4. Start development server
pnpm run dev

# 5. Visit http://localhost:3000
```

### Requirements

- **Node.js** >= 18.0.0
- **pnpm** >= 10.0.0
- **Modern browser**: Chrome 90+, Firefox 85+, Safari 14+, Edge 90+

### Netlify Deployment

1. Fork this repository to your GitHub account
2. Connect the GitHub repository in [Netlify](https://app.netlify.com)
3. Build settings:
   - Build command: `pnpm run build`
   - Publish directory: `dist`
4. Configure environment variables (refer to `env.example`)
5. Deploy complete

</details>

---

## 📚 Documentation

- **README**
  - [English (Default)](./README.md) | [简体中文](./README_ZH.md)

- **User Guides**
  - [Giffgaff User Guide (EN)](./docs/User_Guide_EN.md) | [Giffgaff 使用教程 (中文)](./docs/User_Guide.md)

- **Technical Reference** (Developers)
  - [Notification System Guide](./docs/guides/notification-system.md)
  - [Security Guide](./docs/SECURITY.md)

---

## 🔧 Technical Features

- 🚀 **Minimalist Design** - Vanilla JavaScript, zero frontend framework dependencies, small bundle size
- ⚡ **Fast Response** - Global CDN acceleration, First Contentful Paint < 1.2s
- 🔒 **Privacy & Security** - Local data processing, no server-side credential storage
- 📦 **Offline Ready** - PWA support with resilient state recovery
- 🎯 **Modern Standards** - Bilingual i18n (EN/ZH), Web Vitals optimized, mobile-friendly

> 💻 **Developer Documentation**: See [Notification System Guide](./docs/guides/notification-system.md) and [Security Guide](./docs/SECURITY.md)

---

## 🤝 Contributing

Contributions and suggestions are welcome!

### How to Contribute

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. 💾 Commit following the convention (`git commit -m '✨ feat(core): add QR code caching'`)
4. 📤 Push your branch (`git push origin feature/AmazingFeature`)
5. 🔃 Open a Pull Request

### Commit Convention

```bash
# Format: <emoji> <type>(scope): <description>
✨ feat(auth): add automatic session renewal
🐛 fix(simyo): fix verification code retry logic
📝 docs(readme): update installation instructions
```

**Available Commands**:

- `pnpm run hooks:install` - Install Git hooks
- `pnpm test` - Run unit & security tests
- `pnpm run check:links` - Verify static asset links
- `pnpm run quality-check` - Code quality checks
- `pnpm run security-check` - Security scan

---

## 📞 Support & Feedback

If you encounter issues or have suggestions:

- 📋 [Submit an Issue](https://github.com/Silentely/eSIM-Tools/issues)
- 📖 View [Project Documentation](./docs/)
- 💬 Join community discussions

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

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md).

## 📄 License

- All code in this project, unless otherwise stated, is released under the [MIT License](LICENSE).
- README.md, wiki, and other resources in this project are licensed under [CC BY-NC-SA 4.0][CC-NC-SA-4.0]. This means you may copy and redistribute project content,<br/>
  but you must also **provide original author attribution and license notice**. At the same time, you **may not use this project for commercial purposes** under our narrow interpretation<br/>
  (additional clause): any **profit-generating activity is considered commercial use**.
- Please use this project in compliance with local laws and regulations.

## ⚖️ Disclaimer
<p align="center">
  <img src="https://github.com/docker/dockercraft/raw/master/docs/img/contribute.png?raw=true" alt="Contribution illustration">
</p>
This tool is for learning and personal use only. Please comply with the relevant terms of service. The developer is not responsible for any issues caused by using this tool. Please use it in accordance with local laws and regulations.

[CC-NC-SA-4.0]: https://creativecommons.org/licenses/by-nc-sa/4.0/

---

<div align="center">
  <sub>Made with ❤️ by <a href="https://github.com/Silentely">Silentely</a></sub>
</div>
