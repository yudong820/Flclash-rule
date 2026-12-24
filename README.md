# 📱 FlClash 防泄露 + 广告拦截配置

适用于最新 **FlClash（v0.9.6+ Concord Rust 内核）**，同时向下兼容 **Mihomo（Clash.Meta v1.19+）** 的完整分流配置文件。支持多订阅显式聚合、按地区自动分组、服务专属策略组、DNS 防泄露以及高效广告拦截。

---

## ✨ 特性

- **⚡ 全面适配最新 FlClash（Concord 内核）**：
  - 移除已废弃的 `global-client-fingerprint`、`tun.auto-redirect` 等会产生告警的参数。
  - 所有节点池策略组显式通过 `use` 绑定 `proxy-providers`，避免本地 `直连` 等节点污染自动测速与全部节点池。
  - 节点筛选改用原生 `filter` + `exclude-filter`，适配 Concord 的高性能 Rust 正则引擎，并自动过滤订阅中的剩余流量/过期提示节点。
  - 模板锚点直接挂载于顶层键，通过 `concord -t` 校验零告警。
- **🛡️ DNS 防泄露**：标准 Fake-IP（`198.18.0.1/16`）+ `respect-rules: true`，国内域名走阿里/腾讯 DoH，海外域名经代理走 Google/Cloudflare DoH，IP 规则补充 `no-resolve` 减少额外 DNS 查询。
- **🧹 三重广告拦截**：整合 **OISD Small** + **AdGuard DNS Filter** + **AWAvenue 秋风广告规则（MRS 二进制格式）**，直接 `REJECT`，低内存、高命中。
- **🌐 多订阅统一管理**：通过顶部 `proxy-use` 锚点统一控制，新增机场订阅只需修改一处。
- **🗂️ 地区自动分组**：自动按地区（🇭🇰香港、🇯🇵日本、🇸🇬狮城、🇺🇸美国）分组，提供手动选择、故障转移（Fallback）与自动测速（URL-Test）策略组。
- **🎯 服务专属分流**：为 YouTube、Google、ChatGPT/AI、GitHub、OneDrive、Microsoft、TikTok、Telegram、Netflix、PayPal 等常见服务提供独立策略组。

---

## 📁 文件说明

```text
.
├── config-rule.yaml         # 主配置文件，直接导入 FlClash 使用
├── Chunlion_7_Gemini.yaml   # 进阶多场景分流配置（含倍率/家宽分组、WebRTC 防泄露、Tailscale 直连等，已去敏）
└── my-ad.yaml               # 自定义广告拦截规则集（可选启用）
```

---

## 🚀 快速上手

### 1️⃣ 下载客户端
- 从 [FlClash Releases](https://github.com/concord-net/FlClash/releases) 下载适合您设备的最新版本（Android 推荐 `arm64`，Windows/macOS/Linux 亦支持）。

### 2️⃣ 导入配置文件
- 打开 FlClash → **配置** → **导入**，通过 URL 或本地文件导入 `config-rule.yaml`。
- 选中导入的配置并激活。

### 3️⃣ 填写机场订阅链接
- 点击该配置的 **编辑**，找到 `proxy-providers` 下的 `Airport1`：
  ```yaml
  proxy-providers:
    Airport1:
      type: http
      url: "https://你的订阅链接1"   # 替换为你的真实订阅链接
  ```
- **多订阅用法**：若需要添加第二个机场，取消 `Airport2` 的注释并填入链接，同时在文件顶部的 `proxy-use` 锚点中添加 `Airport2` 即可：
  ```yaml
  proxy-use: &proxy_use
    - Airport1
    - Airport2
  ```

### 4️⃣ 配套设置（FlClash v0.9+ 重要）
- **保留配置 DNS 控制权**：在 FlClash v0.9+ 中，进入 **网络 → DNS 覆写项**，保持覆写项留空，避免覆盖本配置的防泄露 DNS 方案。
- 切换到 **规则模式**，开启代理及 TUN 模式即可使用。

---

## ⚙️ 进阶自定义

### 🧠 启用 Concord 专属智能选路（`smart` 策略组）
FlClash v0.9.6+ 的 Concord 内核原生支持 `type: smart` 智能选路（结合延迟与真实连接失败率评分，同站点 1 小时粘性，比 `url-test` 更稳）。
若您仅在最新 FlClash 上使用，可将 `config-rule.yaml` 中 `url_test_nodes` 锚点里的 `type: url-test` 改为 `type: smart`：
```yaml
  url_test_nodes: &url_test_nodes
    type: smart
    use: *proxy_use
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 20
    lazy: true
    exclude-type: "direct|reject"
```
> 注：官方原版 Mihomo 不支持 `type: smart`，如需跨内核通用请保持默认的 `url-test`。

### 📌 添加应用直连规则
若某些国内应用需要强制直连，可在 `rules` 靠前位置添加 `PROCESS-NAME` 规则：
```yaml
- PROCESS-NAME,com.tencent.mm,直连              # 微信
- PROCESS-NAME,com.alibaba.android.rimet,直连   # 钉钉
```

### 🧹 启用自定义广告规则
编辑仓库中的 `my-ad.yaml` 添加自定义广告域名，然后在 `config-rule.yaml` 的 `rules` 与 `rule-providers` 中取消 `my_custom_ad` 对应两行的注释即可。

### 📶 性能优化（低配设备）
- 增大测速间隔：将 `fallback_nodes` 与 `url_test_nodes` 中的 `interval: 300` 改为 `600`。
- 按需删除不使用的服务专属策略组与对应规则。

---

## ⚠️ 注意事项

- **节点名称匹配**：地区分组依赖关键词正则匹配，请确保订阅节点名包含 `香港/HK`、`日本/JP`、`新加坡/狮城/SG`、`美国/US` 等常见标识。
- **订阅格式**：请填写 Clash 订阅链接；若机场仅提供通用订阅链接，请先使用订阅转换工具转换。
- **规则集更新**：首次启用时需能正常访问 GitHub 源以拉取规则集，之后内核会自动按 24 小时周期更新并缓存。

---

## 📜 致谢
- 参考模板作者 [qichiyuhub](https://github.com/qichiyuhub)
- 规则集来源：[MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat)、[TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule)、[blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script)、[wwqgtxx/clash-rules](https://github.com/wwqgtxx/clash-rules)
