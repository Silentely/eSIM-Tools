# giffgaff 使用教程

> 🌐 [English Version](./User_Guide_EN.md) | **中文版** · [← 返回 README](../README_ZH.md)

## 1. 打开giffgaff的eSIM更换网页

访问eSIM Tools网站，选择Giffgaff eSIM工具。

## 2. 选择登录方式

选择 OAuth 或者 Cookies 方式登录（推荐 OAuth 方式）

![选择登录方式](image/101.jpg)

### OAuth方式登录

1. **登录官网。** 在另一个标签页登录 [giffgaff 官网](https://www.giffgaff.com)，再切回 eSIM-Tools。
2. **打开授权预备页。** 点击「开始 OAuth 登录」。在新标签页按 F12 或右键选择「检查」，进入开发者工具的**网络（Network）**面板，选中「全部（All）」。
3. **继续授权并复制回调。** 保持 Network 开着，再点「继续授权」。选中 `callback/?code=…`，从 **标头 → 常规 → 请求 URL**（**Headers → General → Request URL**）复制完整地址。这一行即使标红，也可以复制 URL。

   ![授权预备页的 Edge 网络面板中，选中 callback 请求后在标头的常规部分查看请求 URL](image/giffgaff-oauth-network.png)

   图中只截取了预备页右侧的 Network 面板，回调参数已替换为示例。工具栏里的「保留日志」仅在跳转后找不到记录时使用。

4. **回到原工具页处理。** 切回启动 OAuth 的 eSIM-Tools 标签页，粘贴完整的 `giffgaff://auth/callback/?code=…&state=…`，再点「处理回调」。

**遇到问题时**

- **新标签页没打开**：点击原工具页上的「打开授权预备页」。
- **跳转时提示「当前请求 Cookie 过多」**：打开浏览器设置里的「Cookie 与网络数据」（也可能叫「Cookie 和站点数据」），搜索 `giffgaff.com`，只删除该站点及相关子域名（例如 `id.giffgaff.com`）的 Cookie。清除后重新登录 giffgaff 官网，再回到原 eSIM-Tools 标签页点击「开始 OAuth 登录」，按预备页步骤重试。
- **只有 `authorize` 请求**：选中状态为 `303` 的那一行，从 **响应标头（Response Headers）→ Location** 复制完整回调。
- **跳转后没有记录**：确认官网已登录，再在 Network 工具栏打开**保留日志（Keep log / Preserve log）**，从原工具页重新发起授权。请使用这一次新生成的回调。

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
