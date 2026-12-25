# giffgaff 使用教程

> 🌐 [English Version](./User_Guide_EN.md) | **中文版** · [← 返回 README](../README_ZH.md)

## 1. 打开giffgaff的eSIM更换网页

访问eSIM Tools网站，选择Giffgaff eSIM工具。

## 2. 选择登录方式

选择 OAuth 或者 Cookies 方式登录（推荐 OAuth 方式）

![选择登录方式](image/101.jpg)

### OAuth方式登录

1. 在另一个标签页登录 [giffgaff 官网](https://www.giffgaff.com)，然后切回 eSIM-Tools。
2. 点击**开始 OAuth 登录**。在新开的**授权预备页**按 F12 或右键选择「检查」，切到**网络（Network）**面板。
3. 保持 Network 开着，在预备页点击**继续授权**。在 Network 中选择 `callback/?code=…` 请求，从 **Headers → General → Request URL** 复制完整的 `giffgaff://auth/callback/?code=…&state=…`。也可以从 `authorize` 的 `303` 响应中复制 **Response Headers → Location**。
4. 切回**原来的 eSIM-Tools 标签页**，将回调 URL 粘贴到输入框，点击**处理回调**。

如果新标签页没有打开，请点击原工具页上的**打开授权预备页**。如果跳转后找不到记录，请在 Network 工具栏勾选 **Keep log / Preserve log**，确认官网已登录，再从原工具页重新开始。

## 3. MFA认证

处理回调后会自动跳转到第二步，选择邮件/手机验证码方式获取MFA认证：

![MFA认证](image/105.jpg)

输入获取到的验证码，点击"验证"：

![输入验证码](image/106.jpg)

## 4. 获取会员信息

验证通过后会自动跳转到第三步，获取giffgaff会员信息页面：

![获取会员信息](image/107.jpg)

点击"获取会员信息"，跳转到第四步转换/激活eSIM：

![转换/激活eSIM](image/114.jpg)

## 5. 选择并激活eSIM

第四步提供三种激活方式，请根据自身情况选择：

### 方式一：短信验证码激活（推荐）

选择短信验证码激活并输入短信验证码，会自动完成更换eSIM并生成QR码和LPA信息：

![验证码页面](image/115.jpg)

### 方式二：已支付直取 eSIM（已付款用户专用）

> ⚠️ 作者因条件不符未能实测此功能。如遇到问题，请打开浏览器开发者工具（F12 → Console），复制完整日志后到 [GitHub Issues](https://github.com/Silentely/eSIM-Tools/issues) 提交反馈。

如果您已在 Giffgaff 官方 App 完成 10 英镑付款，但 App 未成功生成 eSIM，可以选择此方式：
1. 点击"已支付直取 eSIM"卡片
2. 点击"拉取我的 eSIM"按钮
3. 系统将直接拉取账户上已存在的 eSIM 并生成二维码
4. 如果账户存在多个可下载的 eSIM，系统会显示选择列表，请选择需要的 eSIM 后点击确认

此方式无需短信验证码，跳过 `reserveESim` / `swapSim` 流程，直接获取 QR 码。

### 方式三：手动激活（已暂停）

官方已暂停手动激活通道，请使用上述两种方式。

交换成功将跳转第五步显示QR码和LPA信息：

![eSIM信息](image/116.jpg)
![eSIM信息1](image/117.jpg)

## 6. 使用原生 eSIM 手机完成扫码

1. 打开手机的**设置** → **蜂窝网络** / **移动网络**
2. 选择**添加 eSIM** / **扫描二维码**
3. 扫描页面上显示的 QR 码
4. 确认安装，等待 eSIM 激活完成
5. 激活成功后可在蜂窝网络设置中看到新的号码

---

## 附录：视频教程

> ⚠️ 视频教程未更新，其中 OAuth 获取回调 URL 的方式请以上方文字教程为准。

<video controls preload="metadata" width="100%" style="max-width: 800px; height: auto; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
  <source src="https://github.com/user-attachments/assets/306dacb4-0a06-4930-bf35-3711d0f63720" type="video/mp4">
  您的浏览器不支持视频播放，请<a href="https://github.com/user-attachments/assets/306dacb4-0a06-4930-bf35-3711d0f63720">点击这里</a>下载视频。
</video>

[giffgaff.webm](https://github.com/user-attachments/assets/d4fbd0ff-b8bc-4477-a0c4-45698fe4802c)
