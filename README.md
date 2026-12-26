# 📱 FlClash / BettBox / OpenClash 防泄露 + 广告拦截配置

适用于最新 **FlClash（v0.9.6+ Concord Rust 内核）**、**BettBox**、**OpenClash（OpenWrt 软路由 / 旁路由）**，同时兼容 **Mihomo（Clash.Meta v1.19+）** 的完整分流配置仓库。提供**轻量通用版**与**进阶多场景版**两套配置，支持多订阅聚合、地区自动分组、服务专属策略组、DNS 防泄露以及高效广告拦截。

---

## 📁 文件说明与选型对比

| 文件 | 类型 / 适用场景 | 核心特点 |
| :--- | :--- | :--- |
| **`config-rule.yaml`** | 静态配置 · **FlClash & BettBox** 轻量推荐 | 显式 `use` 绑定订阅、原生 Rust 正则、三重广告直拒（OISD + AdGuard + AWAvenue MRS）、零废弃键告警，兼容 Concord & Mihomo |
| **`Chunlion_7_Gemini.yaml`** | 静态配置 · **FlClash & BettBox** 进阶版 | 6 地区自动测速 + 低/高倍率/家宽节点自动分类、WebRTC 防泄露、Tailscale 直连、VoWiFi / Emby / Steam / Crypto 细分、全量 `.mrs` 规则集 + 图标（已去敏） |
| **`scripts/config-rule.js`** | **拓展脚本 · FlClash & BettBox** | 对应 `config-rule.yaml` 的覆写脚本，直接作用于机场订阅，原生支持 BettBox 图形化开关与图标、自动保留合并订阅私有 DoH、支持 Concord `smart` 开关 |
| **`scripts/Chunlion_7_Gemini.js`** | **拓展脚本 · FlClash & BettBox** | 对应 `Chunlion_7_Gemini.yaml` 的覆写脚本，保留倍率/家宽/WebRTC/Tailscale/全量 MRS 规则，自动保留合并订阅私有 DoH，支持 BettBox 可视化开关 |
| **`openclash/config-rule.yaml`** | **静态配置 · OpenClash 专属轻量版** | 专攻 OpenWrt 软路由 / 旁路由：对齐 `./proxy_provider/`、开启 `allow-lan` 与路由器 NTP 校时、规避 `yml_change.sh` 对 `#DIRECT` 的误判 |
| **`openclash/Chunlion_7_Gemini.yaml`** | **静态配置 · OpenClash 专属进阶版** | 对应 `Chunlion_7_Gemini.yaml` 的 OpenClash 专版，适配上传预检、路由器 NTP 校时与防误判 DNS |
| **`openclash/config-rule.conf`** | **覆写模块 · OpenClash（模板一键模式）** | OpenClash 官方三段式覆写模块，自动配置推荐插件参数 + 定时拉取 `openclash/config-rule.yaml` + 通过参数 `SUB_URL1` 注入订阅并显示流量 |
| **`openclash/Chunlion_7_Gemini.conf`** | **覆写模块 · OpenClash（模板一键模式）** | 对应 `openclash/Chunlion_7_Gemini.yaml` 的 OpenClash 覆写模块，自动放行 VoWiFi ePDG 大陆绕过例外 |
| **`openclash/config-rule-overwrite.conf`** | **覆写模块 · OpenClash（现有订阅纯覆写）** | 不替换现有配置文件，直接套用在已有的 OpenClash 机场订阅上，自动归类节点 + 三重去广告 + 防泄露 DNS（保留原订阅节点与私有 DoH） |
| **`openclash/Private_DoH.conf`** | **覆写模块 · OpenClash（私有 DoH 补充）** | 独立本地补充模块，按节点域名为私有机场单独配置 `proxy-server-nameserver-policy+`，避免多订阅或 `proxy-providers` 模式下节点 `timeout` |
| **`openclash/Multi_Sub.conf`** | **覆写模块 · OpenClash（多订阅追加）** | 独立本地补充模块，通过 `proxy-groups*:` 自动将第 2/3 个机场订阅追加到全部地区与自动策略组，主模块远程更新不丢失 |
| **`my-ad.yaml`** | 自定义广告规则（可选） | Classical YAML 格式个人补充广告规则，按需在 `config-rule.yaml` 中取消注释启用 |

---

## ✨ 核心特性

### 1. `config-rule.yaml`（轻量通用版）
- **⚡ 全面适配最新 FlClash（Concord 内核）**：
  - 移除已废弃的 `global-client-fingerprint`、`tun.auto-redirect` 等会产生告警的参数。
  - 所有节点池策略组显式通过顶层 `proxy-use` 锚点 `use` 绑定 `proxy-providers`，避免本地 `直连` 等节点污染自动测速与全部节点池。
  - 节点筛选采用原生 `filter` + `exclude-filter`，适配 Concord 的高性能 Rust 正则引擎，并自动过滤订阅中的剩余流量/过期提示节点。
- **🛡️ DNS 防泄露**：标准 Fake-IP（`198.18.0.1/16`）+ `respect-rules: true`，国内域名走阿里/腾讯 DoH，海外域名经代理走 Google/Cloudflare DoH，服务 IP 规则均附带 `no-resolve` 减少额外 DNS 查询。
- **🧹 三重广告拦截**：整合 **OISD Small** + **AdGuard DNS Filter** + **AWAvenue 秋风广告规则（MRS 二进制格式）**，直接 `REJECT`。
- **🗂️ 地区与服务分流**：覆盖 🇭🇰香港、🇯🇵日本、🇸🇬狮城、🇺🇸美国（手动选择 / 故障转移 / 自动测速），并为 YouTube、Google、ChatGPT/AI、GitHub、OneDrive、Microsoft、TikTok、Telegram、Netflix、PayPal 提供独立策略组。

### 2. `Chunlion_7_Gemini.yaml`（进阶多场景版）
- **📊 精细化节点分类**：支持香港、台湾、日本、新加坡、美国、欧洲自动测速，自动识别低倍率（`0~0.5x` / 免费）、高倍率（`>=2x`）与家宽节点，自动测速默认排除高于 2 倍率节点。
- **🔒 WebRTC 防泄露 & Tailscale 友好**：STUN/TURN 走代理避免暴露真实宽带 IP，同时放行 Tailscale 进程、网段与打洞端口直连。
- **🌐 丰富服务与流媒体分流**：支持 AI（含 Gemini/Chrome 服务联动）、YouTube、Netflix、Disney+、Apple TV+、Twitch、Emby（通用规则集）、Spotify、Steam、Games、VoWiFi、Crypto、PayPal、Patreon、PikPak、EHentai 等。
- **🎨 完整面板与图标**：内置策略组 SVG 图标与 `zashboard` 控制面板配置，已清理所有私有 DoH、个人 Emby 及私有服务器信息。

---

## 🚀 快速上手

### 1️⃣ 下载客户端

本项目支持所有基于 **Concord / Mihomo（Clash.Meta）** 内核的主流客户端，按设备选择合适的客户端下载即可：

| 客户端 | 支持平台 | 支持导入本项目文件 | 官方下载 |
| :--- | :--- | :--- | :--- |
| **FlClash**（推荐） | Windows / macOS / Linux / Android（推荐 `arm64`） | `*.yaml`、`scripts/*.js`（原生 Concord 内核，支持 `smart`） | [FlClash Releases](https://github.com/concord-net/FlClash/releases) |
| **BettBox**（推荐） | Windows / macOS / Linux / Android | `*.yaml`、`scripts/*.js`（原生可视化开关、图标与合并订阅私有 DoH） | [BettBox Releases](https://github.com/appshubcc/Bettbox/releases) |
| **OpenClash**（软路由） | OpenWrt 路由 / 旁路由 | `openclash/*.yaml` 专属配置、`openclash/*.conf` 覆写模块 | [OpenClash Releases](https://github.com/vernesong/OpenClash/releases) |
| **Clash Verge Rev** | Windows / macOS / Linux | `*.yaml`、`scripts/*.js`（扩展脚本 `main(config)` 通用） | [Clash Verge Rev Releases](https://github.com/clash-verge-rev/clash-verge-rev/releases) |
| **Clash Party**（原 Mihomo Party） | Windows / macOS / Linux | `*.yaml`、`scripts/*.js`（覆写脚本 `main(config)` 通用） | [Clash Party Releases](https://github.com/mihomo-party-org/clash-party/releases) |
| **Clash Meta for Android** | Android | `*.yaml` | [CMFA Releases](https://github.com/MetaCubeX/ClashMetaForAndroid/releases) |

> 💡 **iOS / macOS 补充**：App Store 上的 **Stash** 等支持 Clash/Mihomo 规则集格式的客户端也可直接导入本项目的静态 `*.yaml` 配置文件（部分 Mihomo/Concord 专属字段会被客户端自动忽略）。

### ✈️ 常用机场推荐

> 以下链接包含作者邀请码，按需自行选择：

| 名称 | 注册 / 入口链接 |
| :--- | :--- |
| **AshCloud** | [点击访问](https://my.linenpass.com/#/register?code=TnScKBcy) |
| **莫妮卡** | [点击访问](https://xn--hlr99lly3b.com/#/register?code=Nwe524WW) |
| **吹雪云** | [点击访问](https://xn--9kqs1lo79d.com/#/register?code=TXKF5xrh) |
| **良心云** | [点击访问](https://xn--9kqz23b19z.com/#/register?code=ZSYnIJ0X) |
| **kitty NetWork** | [点击访问](https://kitty.fo/register?invite=roj4n1Hk) |
| **Onepixel** | [点击访问](https://user.onepixel.top/#/register?code=M3wXgtbW) |

### 2️⃣ 导入配置文件或拓展脚本

#### 方式 A：使用拓展脚本（推荐，直接覆写机场订阅）
无需手动把订阅链接填进 YAML，订阅更新后规则自动保留。

> ⚠️ **注意**：在客户端「通过 URL 导入」时，**务必使用下方 Raw 原始直链**，切勿直接复制浏览器地址栏的 `github.com/.../blob/...` 网页链接（否则下载的是 HTML 网页，会报错 `unexpected token in expression: '<'`）。

- **轻量版脚本（`scripts/config-rule.js`）**：
  - GitHub Raw 直链：
    ```text
    https://raw.githubusercontent.com/yudong820/Flclash-rule/main/scripts/config-rule.js
    ```
  - jsDelivr 加速链接（若 GitHub Raw 访问慢）：
    ```text
    https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/scripts/config-rule.js
    ```
- **进阶版脚本（`scripts/Chunlion_7_Gemini.js`）**：
  - GitHub Raw 直链：
    ```text
    https://raw.githubusercontent.com/yudong820/Flclash-rule/main/scripts/Chunlion_7_Gemini.js
    ```
  - jsDelivr 加速链接（若 GitHub Raw 访问慢）：
    ```text
    https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/scripts/Chunlion_7_Gemini.js
    ```

**FlClash 导入步骤**：
1. 先正常添加并选中你的机场订阅；
2. 进入该订阅的 **编辑 / 扩展** → 模式选择 **脚本** → 进入脚本管理导入上述 `.js` 文件并绑定；
3. 在 **网络 → DNS 覆写项** 中保持留空，重新应用即可。

**BettBox 导入步骤**：
1. 打开 **设置 → 高级设置 → 脚本 → 添加**，通过上方 Raw / jsDelivr 链接导入 `.js` 文件（保存后 BettBox 会自动识别 `Compatible_With_Bettbox` 与图标）；
2. 进入 **配置 → 选中订阅 → 覆写**，模式选 **脚本** 并勾选该脚本，即可在客户端 UI 中直接可视化开关各策略组与进阶功能；
3. 若机场订阅自带私有节点 DNS，可在 **DNS 设置** 中开启 **节点私有 DNS**（启用脚本后「覆写 DNS」会自动失效，无需改动）。

#### 方式 B：直接导入静态 YAML 配置
- **轻量版配置（`config-rule.yaml`）**：
  - GitHub Raw 直链：
    ```text
    https://raw.githubusercontent.com/yudong820/Flclash-rule/main/config-rule.yaml
    ```
  - jsDelivr 加速链接：
    ```text
    https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/config-rule.yaml
    ```
- **进阶版配置（`Chunlion_7_Gemini.yaml`）**：
  - GitHub Raw 直链：
    ```text
    https://raw.githubusercontent.com/yudong820/Flclash-rule/main/Chunlion_7_Gemini.yaml
    ```
  - jsDelivr 加速链接：
    ```text
    https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/Chunlion_7_Gemini.yaml
    ```

打开 FlClash / BettBox → **配置** → **导入（URL）**，粘贴上方直链导入并激活，再按步骤 3 替换机场订阅链接。

#### 方式 C：OpenClash（OpenWrt 软路由 / 旁路由）覆写模块
> OpenClash 使用原生三段式覆写模块（`[General]` / `[Overwrite]` / `[YAML]`），**不支持 `.js` 脚本**。请通过以下入口导入 `.conf` 模块：

**操作路径**：
1. 打开 OpenClash **运行状态页**，点击顶部的 **「覆写模块」按钮**（与启动/重启并列，非菜单中的「覆写设置」）；
2. 在弹出的编辑器左侧底部点击 **「+ 添加新模块」→「订阅链接」**（也可下载 `.conf` 文件通过「本地模块」上传）；
3. 粘贴下方对应模块的 Raw 或 jsDelivr 链接，**匹配配置文件**填写 `all`；
4. 若使用**模板一键模式**，在模块 **参数（`param`）** 中填写 `SUB_URL1=https://你的机场订阅链接`；若使用**纯覆写模式**，参数留空即可；
5. 保存后在左侧列表**打开该模块的启用开关**，最后点击运行状态页的 **「重启」按钮** 生效（仅重载防火墙不会重跑覆写模块）。

- **轻量版 · 模板一键模式（`openclash/config-rule.conf`）**：
  - GitHub Raw 直链：
    ```text
    https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/config-rule.conf
    ```
  - jsDelivr 加速链接：
    ```text
    https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/config-rule.conf
    ```
- **进阶版 · 模板一键模式（`openclash/Chunlion_7_Gemini.conf`）**：
  - GitHub Raw 直链：
    ```text
    https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Chunlion_7_Gemini.conf
    ```
  - jsDelivr 加速链接：
    ```text
    https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Chunlion_7_Gemini.conf
    ```
- **轻量版 · 现有订阅纯覆写模式（`openclash/config-rule-overwrite.conf`，不替换原订阅文件）**：
  - GitHub Raw 直链：
    ```text
    https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/config-rule-overwrite.conf
    ```
  - jsDelivr 加速链接：
    ```text
    https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/config-rule-overwrite.conf
    ```

> 也可以直接在 OpenClash **配置管理** 中上传 `openclash/` 目录下的专属静态配置（已通过 OpenClash 上传预检、对齐 `./proxy_provider/` 路径，并规避了 `yml_change.sh` 对 `#DIRECT` 的误判）：
> - `openclash/config-rule.yaml`：
>   - Raw：`https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/config-rule.yaml`
>   - jsDelivr：`https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/config-rule.yaml`
> - `openclash/Chunlion_7_Gemini.yaml`：
>   - Raw：`https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Chunlion_7_Gemini.yaml`
>   - jsDelivr：`https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Chunlion_7_Gemini.yaml`

### 3️⃣ 填写机场订阅链接（支持任意自定义机场名、自由增删多订阅）
所有静态 YAML 的节点策略组均已改用 `include-all-providers: true`（FlClash Concord、BettBox、OpenClash、Mihomo 全端原生支持），**且省略了 `path:` 由内核自动按名称/链接隔离缓存**：
- 可以直接把 `Airport1` / `Provider1` 改成你自己的机场名，**复制整块即可无限追加多订阅**，不会出现 `'Provider1' not found` 或多个订阅写入同一缓存文件互相覆盖的问题：
  ```yaml
  proxy-providers:
    你的机场A:
      <<: *Anchor_PR     # config-rule.yaml 中为 *provider_common
      url: "https://你的订阅链接1"
      override: {additional-prefix: "你的机场A "}
    你的机场B:
      <<: *Anchor_PR
      url: "https://你的订阅链接2"
      override: {additional-prefix: "你的机场B "}
  ```
- 如果你手工保留了 `path:` 字段，**切记每个机场必须填写不同的文件名**（例如 `./proxy_provider/a.yaml`、`./proxy_provider/b.yaml`），不要共用同一个 `provider1.yaml`。

### 4️⃣ 配套设置（FlClash v0.9+ 重要）
- **保留配置 DNS 控制权**：在 FlClash v0.9+ 中，进入 **网络 → DNS 覆写项**，保持覆写项留空，避免覆盖配置文件自带的防泄露 DNS 方案。
- 切换到 **规则模式**，开启代理及 TUN 模式即可使用。

---

## ⚙️ 进阶自定义

### 🧠 启用 Concord 专属智能选路（`smart` 策略组）
FlClash v0.9.6+ 的 Concord 内核原生支持 `type: smart` 智能选路（结合延迟与真实连接失败率评分，同站点 1 小时粘性，比 `url-test` 更稳）。
若仅在最新 FlClash 上使用，可将 `config-rule.yaml` 中 `url_test_nodes` 锚点里的 `type: url-test` 改为 `type: smart`：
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
- 增大测速间隔：将 `interval: 300` 改为 `600`。
- 按需删除不使用的服务专属策略组与对应规则。

---

## ⚠️ 注意事项

- **节点名称匹配**：地区分组依赖关键词正则匹配，请确保订阅节点名包含 `香港/HK`、`日本/JP`、`新加坡/狮城/SG`、`美国/US` 等常见标识。
- **订阅格式**：请填写 Clash 订阅链接；若机场仅提供通用订阅链接，请先使用订阅转换工具转换。
- **规则集更新**：首次启用时需能正常访问 GitHub / jsDelivr 源以拉取规则集，之后内核会自动按 24 小时周期更新并缓存。

---

## 📚 参考的 GitHub 项目与致谢

### 客户端、内核与面板
- [concord-net/FlClash](https://github.com/concord-net/FlClash) — 多平台代理客户端（原 `chen08209/FlClash`）
- [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) — 跨平台 Mihomo 网络工具箱（脚本 UI 可视化开关规范参考）
- [vernesong/OpenClash](https://github.com/vernesong/OpenClash) — OpenWrt 平台 Clash/Mihomo 代理插件（覆写模块与运行脚本适配参考）
- [concord-net/concord](https://github.com/concord-net/concord) — FlClash v0.9.6+ 内置的高性能 Rust 代理内核
- [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) — Clash.Meta / Mihomo 代理内核
- [Zephyruso/zashboard](https://github.com/Zephyruso/zashboard) — 现代 Web 控制面板

### 配置模板与图标参考
- [qichiyuhub/rule](https://github.com/qichiyuhub/rule) — `config-rule.yaml` 基础配置模板与补充代理规则
- [Chunlion/Clash_Rule-Set](https://github.com/Chunlion/Clash_Rule-Set) — `Chunlion_7_Gemini.yaml` 主体分流模板与自定义 `.mrs` 规则集
- [Seven1echo/Yaml](https://github.com/Seven1echo/Yaml) — 原始防 DNS 泄露配置模板与直连规则来源
- [AIsouler/MyClash](https://github.com/AIsouler/MyClash) — 策略组 SVG 图标与 Concord 内核适配参考
- [Chunlion/Clash-Icons](https://github.com/Chunlion/Clash-Icons) — Emby 补充规则集

### 分流与广告拦截规则集
- [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat) — 官方 GeoSite / GeoIP 二进制 `.mrs` 规则集
- [TG-Twilight/AWAvenue-Ads-Rule](https://github.com/TG-Twilight/AWAvenue-Ads-Rule) — 秋风广告规则（`.mrs` 格式）
- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script) — AdGuard DNS Filter 广告规则集
- [zzzt27/clash-AdsBlock](https://github.com/zzzt27/clash-AdsBlock) — OISD Small 广告拦截列表
- [privacy-protection-tools/anti-AD](https://github.com/privacy-protection-tools/anti-AD) — anti-AD 广告规则（`anti-ad.net/mihomo.mrs`）
- [wwqgtxx/clash-rules](https://github.com/wwqgtxx/clash-rules) — Fake-IP 过滤规则集（`config-rule.yaml`）
- [DustinWin/ruleset_geodata](https://github.com/DustinWin/ruleset_geodata) — Fake-IP 过滤规则集（`Chunlion_7_Gemini.yaml`）
- [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) — 补充应用域名与 IP `.mrs` 规则集（Synology、NVIDIA CN、FCM、Steam、Meta、PikPak、Patreon、EHentai 等）
- [666OS/rules](https://github.com/666OS/rules) — Emby 域名与 IP `.mrs` 规则集
