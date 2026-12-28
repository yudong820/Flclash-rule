# 📱 FlClash / BettBox / OpenClash 分流与去广告配置

适用于 **FlClash（v0.9.6+ Concord Rust 内核）**、**BettBox**、**OpenClash（OpenWrt 软路由 / 旁路由）** 以及 **Mihomo（Clash.Meta v1.19+）** 的完整配置仓库。提供**轻量通用版**与**进阶多场景版**两套规则，内置 DNS 防泄露、广告拦截、多订阅聚合、私有 DoH 保护与可选链式家宽落地。

---

## 🎯 两套配置怎么选？

| 维度 | 轻量通用版（`config-rule`） | 进阶多场景版（`Chunlion_7_Gemini`） |
| :--- | :--- | :--- |
| **定位** | 日常轻量、上手快、低资源占用 | 精细化分流、多地区、防泄露更彻底 |
| **地区分组** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 狮城 / 🇺🇸 美国（手动 + 故转 + 自动） | 港 / 台 / 日 / 新 / 美 / 欧（6 地区自动测速 + 低/高倍率 + 家宽 + 负载均衡） |
| **广告拦截** | 三重合一（OISD Small + AdGuard + AWAvenue MRS）直拒 | anti-AD（`.mrs`），支持策略组切换 `REJECT / PASS` |
| **特色能力** | 覆盖主流 10 个常用海外服务，结构简洁 | 20+ 细分服务（AI / Emby / Steam / Crypto / VoWiFi 等）+ WebRTC 防泄露 + Tailscale 直连 |
| **适用人群** | 绝大多数日常使用、低配手机/路由器 | 多机场聚合、有倍率/家宽/Tailscale/VoWiFi 需求 |

---

## 📂 仓库目录结构

```text
Flclash-rule/
├── config-rule.yaml                 # FlClash / BettBox 静态配置（轻量版）
├── Chunlion_7_Gemini.yaml           # FlClash / BettBox 静态配置（进阶版）
├── my-ad.yaml                       # 可选：个人自定义广告规则（Classical YAML）
├── scripts/                         # FlClash / BettBox / Verge / Party 拓展覆写脚本（推荐）
│   ├── config-rule.js               #   轻量版拓展脚本（支持 BettBox 图形化开关 / 私有 DoH / 链式家宽）
│   └── Chunlion_7_Gemini.js         #   进阶版拓展脚本（支持 BettBox 图形化开关 / 私有 DoH / 链式家宽）
└── openclash/                       # OpenClash（OpenWrt）专属目录
    ├── config-rule.yaml             #   OpenClash 专属静态配置（轻量版）
    ├── Chunlion_7_Gemini.yaml       #   OpenClash 专属静态配置（进阶版）
    ├── config-rule.conf             #   覆写模块：轻量版模板一键拉取 + 参数注入订阅
    ├── Chunlion_7_Gemini.conf       #   覆写模块：进阶版模板一键拉取 + VoWiFi 适配
    ├── config-rule-overwrite.conf   #   覆写模块：直接套用于现有机场订阅（不替换配置文件）
    ├── Multi_Sub.conf               #   补充模块：追加第 2/3 个机场订阅（主模块更新不丢失）
    └── Private_DoH.conf             #   补充模块：为私有机场按节点域名单独配置私有 DoH
```

---

## 📱 常见兼容客户端

本项目兼容主流 **Concord / Mihomo（Clash.Meta）** 内核客户端，按设备下载即可：

| 客户端 | 支持平台 | 推荐导入本项目文件 | 官方下载 |
| :--- | :--- | :--- | :--- |
| **FlClash**（推荐） | Windows / macOS / Linux / Android（推荐 `arm64`） | `scripts/*.js`、`*.yaml`（原生 Concord 内核，支持 `smart`） | [FlClash Releases](https://github.com/concord-net/FlClash/releases) |
| **BettBox**（推荐） | Windows / macOS / Linux / Android | `scripts/*.js`、`*.yaml`（原生可视化开关、图标与合并订阅私有 DoH） | [BettBox Releases](https://github.com/appshubcc/Bettbox/releases) |
| **OpenClash**（软路由） | OpenWrt 路由 / 旁路由 | `openclash/*.conf`、`openclash/*.yaml` | [OpenClash Releases](https://github.com/vernesong/OpenClash/releases) |
| **Clash Verge Rev** | Windows / macOS / Linux | `scripts/*.js`、`*.yaml`（`main(config)` 通用） | [Clash Verge Rev Releases](https://github.com/clash-verge-rev/clash-verge-rev/releases) |
| **Clash Party**（原 Mihomo Party） | Windows / macOS / Linux | `scripts/*.js`、`*.yaml`（`main(config)` 通用） | [Clash Party Releases](https://github.com/mihomo-party-org/clash-party/releases) |
| **Clash Meta for Android** | Android | `*.yaml` | [CMFA Releases](https://github.com/MetaCubeX/ClashMetaForAndroid/releases) |

> 💡 **iOS / macOS 补充**：App Store 上的 **Stash** 等支持 Clash/Mihomo 规则集的客户端也可导入本项目的静态 `*.yaml` 配置（部分专属字段会自动忽略）。

---

## ✈️ 常用机场推荐

> ⚠️ 任何机场都有跑路风险，为避免您的财产损失，建议月付。

以下机场均覆盖 🇭🇰 香港、🇯🇵 日本、🇸🇬 新加坡、🇺🇸 美国等多地区常用节点，可直接配合本项目地区分组与自动测速使用：

| 名称 | 覆盖地区 | 参考套餐 | 注册 / 入口链接 |
| :--- | :--- | :--- | :--- |
| **Kitty Network** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | Air：128 GB/月，年付 ¥24（≈ ¥2/月）<br>Standard：512 GB/月，季付 ¥15（≈ ¥5/月） | [点击访问](https://kitty.fo/register?invite=roj4n1Hk) |
| **瑶瑶领先** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | 大流量套餐：¥9.9/30天，384 GB，300 Mbps，3 设备<br>超大流量套餐：¥19.8/30天，768 GB，600 Mbps，6 设备 | [点击访问](https://f0tqpk.yyssr.net/auth/register?code=4683c30358) |
| **百变小樱** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | Basic-初级套餐（特惠）：¥188.00/365天（≈ ¥15/月），100 GB，500 Mbps，5 设备<br>Pro-初级版1月：¥25.00/30天，200 GB，300 Mbps，3 设备<br>Pro-中级版1月：¥48.00/30天，400 GB，700 Mbps，5 设备 | [点击访问](https://www.bbxy01.pro/v2/register?code=rtjQ) |
| **AshCloud** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | Mini：¥98.00/年付（≈ ¥8.17/月），60 GB/月，IEPL 线路，3 设备<br>Small：¥15.00/月付，100 GB/月，IEPL 线路 + 专属 Emby，3 设备<br>Medium（推荐）：¥29.00/月付，200 GB/月，IEPL 线路 + 专属 Emby，3 设备 | [点击访问](https://my.linenpass.com/#/register?code=TnScKBcy) |
| **吹雪云** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | 雪花128G：¥2.00/月付，128 GB/月，8 设备<br>雪堆512G：¥4.00/月付，512 GB/月，10 设备<br>雪山1024G：¥6.00/月付，1024 GB/月，20 设备 | [点击访问](https://xn--9kqs1lo79d.com/#/register?code=TXKF5xrh) |
| **良心云** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | 100G流量：¥2.00/月付，100 GB/月，1 Gbps，8 设备<br>500G流量：¥4.00/月付，500 GB/月，2 Gbps，10 设备<br>1000G流量（王牌套餐）：¥6.00/月付，1000 GB/月，3 Gbps，20 设备 | [点击访问](https://xn--9kqz23b19z.com/#/register?code=ZSYnIJ0X) |
| **厚道云** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | 100G：¥23.00/年付（月均 ¥1.9），100 GB/月，8 设备<br>500G：¥24.00/半年付（月均 ¥4.0），500 GB/月，10 设备<br>1000G（王牌）：¥6.00/月付，1000 GB/月，20 设备 | [点击访问](https://www.xn--9kqp6jp46d.com/r?c=6UJTVDM) |
| **Onepixel** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | Lite（热销）：¥99.00/年付，100 GB/月，3 设备<br>Standard：¥15.00/月付，300 GB/月，3 设备<br>Plus：¥25.00/月付，600 GB/月，3 设备 | [点击访问](https://user.onepixel.top/#/register?code=M3wXgtbW) |
| **Crush Cloud**<br>![本机场仅支持 IPv6](https://img.shields.io/badge/%E6%9C%AC%E6%9C%BA%E5%9C%BA%E4%BB%85%E6%94%AF%E6%8C%81-IPv6-e53935?style=flat-square) | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | 🔴 **本机场仅支持 IPv6**<br>150G-月付：¥4/月付，150 GB/月，不限速，不限设备（含 Emby 版 ¥6/月付）<br>300G-月付：¥7.6/月付，300 GB/月，不限速，不限设备（含 Emby 版 ¥9.6/月付）<br>600G-月付：¥14.3/月付，600 GB/月，不限速，不限设备（含 Emby 版 ¥16.3/月付） | [点击访问](https://crush91.cc/#/register?code=r3E21Mgx) |
| **莫妮卡（MNKCloud）** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | 入门·套餐 New：¥2.99/月付，100 GB，100 Mbps，5 设备<br>VIP·1 New：¥5.99/月付，200 GB，300 Mbps，5 设备<br>VIP·2 New：¥11.99/月付，500 GB，500 Mbps，8 设备 | [点击访问](https://xn--hlr99lly3b.com/#/register?code=Nwe524WW) |
| **喵港** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | 小鱼干·入门：¥10.00/月，100 GB/月，200 Mbps，3 设备（部分套餐支持导出 Clash）<br>罐罐·入门：60 GB/期，100 Mbps，3 设备（仅限官方 App / Zetta） | [点击访问](https://miaoport.com/register?code=U19SPgvi) |
| **iKuuu** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 新加坡 / 🇺🇸 美国 等 | — | [点击访问](https://ikuuu.top/auth/register?code=Du0Y) |

---

## 🚀 快速上手

> ⚠️ **URL 导入提醒**：请右键（或手机长按）下方 **jsDelivr 加速** / **GitHub Raw** 超链接选择「复制链接地址」导入客户端，**不要**复制浏览器地址栏的 `github.com/.../blob/...` 网页链接（否则会报 `unexpected token in expression: '<'`）。国内直连建议优先使用 **jsDelivr 加速**。

### 一、FlClash / BettBox（推荐：拓展脚本覆写）

无需手动把订阅链接写进 YAML，机场订阅更新后规则自动生效，且自动保留机场自带的私有 DoH（含 BettBox 合并订阅场景）。

| 文件 | 说明 | 导入直链（右键 / 长按复制链接） |
| :--- | :--- | :--- |
| **轻量版脚本** (`scripts/config-rule.js`) | 三重去广告 + 防泄露 + 链式家宽 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/scripts/config-rule.js) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/scripts/config-rule.js) |
| **进阶版脚本** (`scripts/Chunlion_7_Gemini.js`) | 全场景细分 + 倍率/家宽 + WebRTC/Tailscale | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/scripts/Chunlion_7_Gemini.js) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/scripts/Chunlion_7_Gemini.js) |

**导入步骤**：
- **FlClash**：先添加并选中机场订阅 → 进入该订阅的 **编辑 / 扩展** → 模式选 **脚本** → 导入并绑定上述 `.js` → 保持 **网络 → DNS 覆写项** 留空，应用即可。
- **BettBox**：打开 **设置 → 高级设置 → 脚本 → 添加** 导入 `.js` → 在对应订阅（或合并订阅）的 **覆写** 中选 **脚本** 并勾选即可在 UI 面板直接开关各策略组与功能。

<details>
<summary>📌 如需在 FlClash / BettBox 直接导入静态 YAML 配置（点此展开直链）</summary>

| 文件 | 导入直链（右键 / 长按复制链接） |
| :--- | :--- |
| `config-rule.yaml` | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/config-rule.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/config-rule.yaml) |
| `Chunlion_7_Gemini.yaml` | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/Chunlion_7_Gemini.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/Chunlion_7_Gemini.yaml) |

导入后按下方「三、静态 YAML 填写多订阅」替换订阅链接，并保持 FlClash 的「DNS 覆写项」留空（BettBox 关闭「覆写 DNS」）。

</details>

---

### 二、OpenClash（OpenWrt 软路由 / 旁路由）

OpenClash **不支持 `.js` 脚本**，请使用 `openclash/` 目录下的专属配置或原生三段式覆写模块（`[General]` / `[Overwrite]` / `[YAML]`）。

| 文件 | 用途 | 导入直链（右键 / 长按复制链接） |
| :--- | :--- | :--- |
| `openclash/config-rule.conf` | **轻量版** · 一键模板覆写模块 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/config-rule.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/config-rule.conf) |
| `openclash/Chunlion_7_Gemini.conf` | **进阶版** · 一键模板覆写模块 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Chunlion_7_Gemini.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Chunlion_7_Gemini.conf) |
| `openclash/config-rule-overwrite.conf` | **现有订阅纯覆写**（不替换配置） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/config-rule-overwrite.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/config-rule-overwrite.conf) |
| `openclash/Multi_Sub.conf` | 补充模块 · 追加多订阅 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Multi_Sub.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Multi_Sub.conf) |
| `openclash/Private_DoH.conf` | 补充模块 · 私有 DoH 解析 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Private_DoH.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Private_DoH.conf) |

**覆写模块导入步骤**：
1. 打开 OpenClash **运行状态页**，点击顶部的 **「覆写模块」按钮**（与启动/重启并列，非菜单里的「覆写设置」）；
2. 在左侧底部点击 **「+ 添加新模块」→「订阅链接」**（或下载 `.conf` 后用「本地模块」上传），**匹配配置文件**填 `all`；
3. 若使用**模板一键模式**（`config-rule.conf` / `Chunlion_7_Gemini.conf`），在模块 **参数（`param`）** 中填写 `SUB_URL1=https://你的机场订阅链接`；若使用**纯覆写模式**，参数留空即可；
4. 保存后在左侧列表**打开该模块开关**，最后回到运行状态页点击 **「重启」按钮** 生效（仅重载防火墙不会重跑覆写模块）。

<details>
<summary>📌 如需在 OpenClash 直接上传专属静态 YAML（点此展开直链）</summary>

已通过 OpenClash 5000 字节上传预检、开启 `allow-lan` 与路由器 NTP 校时、使用 `include-all-providers: true` 并规避 `yml_change.sh` 对 `#DIRECT` 的误判：

| 文件 | 导入直链（右键 / 长按复制链接） |
| :--- | :--- |
| `openclash/config-rule.yaml` | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/config-rule.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/config-rule.yaml) |
| `openclash/Chunlion_7_Gemini.yaml` | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Chunlion_7_Gemini.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Chunlion_7_Gemini.yaml) |

</details>

---

### 三、静态 YAML 填写多个机场订阅

所有静态 YAML 均已启用 **`include-all-providers: true`** 并省略 `path:`（由内核自动按名称 / URL 哈希隔离缓存）：
- 可直接将 `Airport1` / `Provider1` 改为任意自定义机场名，**复制整块即可添加多个订阅**，不会出现 `'Provider1' not found` 或缓存文件互相覆盖的问题：

```yaml
proxy-providers:
  机场A:
    <<: *Anchor_PR        # config-rule.yaml 中改为 *provider_common
    url: "https://你的订阅链接1"
    override: {additional-prefix: "机场A "}
  机场B:
    <<: *Anchor_PR
    url: "https://你的订阅链接2"
    override: {additional-prefix: "机场B "}
```

> 若手动填写了 `path:` 字段，请确保每个机场使用不同的文件名，切勿共用同一个路径。

---

## ⚙️ 进阶功能与自定义

### 🏠 链式家宽落地（`dialer-proxy`）
两份 JS 扩展脚本（`scripts/*.js`）均内置可选的 **「链式家宽落地」**（默认关闭），流量路径为 `本机 → 🚀 前置中转 → 🏠 链式家宽落地 → 目标网站`，并自动隔离前置池与落地池杜绝死循环：
1. 在脚本本地副本中将 `ruleOptionsEnable.启用链式家宽落地` 设为 `true`（BettBox 也可在图形化界面开启）；
2. 在脚本顶部的 `HOME_CHAIN_CONFIG` 中任选一种方式填写：
   - **方式 A（`nodes`）**：填入单条/多条静态家宽（支持 `socks5` / `http` / `ss` / `trojan` / `vless` / `vmess`）；
   - **方式 B（`providerUrl`）**：填入整份家宽订阅链接；
   - **方式 C（`matchExistingPattern`）**：若家宽节点已在当前订阅或合并订阅中，填节点名关键词自动抽离并套前置中转；
3. 保存生效后，在 `🚀 前置中转` 选一条稳定机场线路，在目标业务组（如 `AI` / `TikTok` / `PayPal`）切到 `🏠 链式家宽落地` 即可。

### 🔐 私有 DoH 节点防 `timeout`
- **FlClash / BettBox（拓展脚本）**：脚本会自动从机场原订阅（含 BettBox 合并订阅每个成员）提取私有 DoH 并按节点域名写入 `proxy-server-nameserver-policy`，无需手动配置。
- **OpenClash / 静态 YAML（`proxy-providers` 模式）**：内核拉取 `proxy-providers` 只读节点、不读原订阅 `dns:`。若某机场强依赖私有 DoH，请在 OpenClash 挂载本地模块 [openclash/Private_DoH.conf](openclash/Private_DoH.conf)（或在静态 YAML 的 `dns.proxy-server-nameserver-policy` 注释处）按节点域名单独指定，不影响其他普通机场。

### 🧠 启用智能选路（`smart` 策略组）
- **FlClash v0.9.6+（Concord 内核）**：在 JS 脚本中开启 `启用Concord智能选路: true`，或将静态 YAML 测速锚点的 `type: url-test` 改为 `type: smart`。
- **OpenClash（Smart 内核）**：在覆写模块的 `[General]` 段取消 `CORE_TYPE = Smart` 与 `AUTO_SMART_SWITCH = 1` 的注释即可。

### 🧹 自定义广告规则 & 应用直连
- **自定义广告**：编辑 `my-ad.yaml`，并在 `config-rule.yaml` 的 `rules` 与 `rule-providers` 中取消 `my_custom_ad` 两行注释。
- **应用强制直连**：在 `rules` 靠前位置添加 `PROCESS-NAME` 规则（如 `- PROCESS-NAME,com.tencent.mm,直连`）。

### ⚠️ 常见注意事项
- **请勿上传隐私**：修改配置填入的真实订阅链接、私有 DoH Token、家宽账号密码仅保留在本机，切勿提交到公开仓库。
- **节点名称识别**：地区自动分组依赖关键词匹配（`香港/HK`、`日本/JP`、`新加坡/狮城/SG`、`美国/US`、`台湾/TW`、`欧洲/EU`）。
- **规则集首次加载**：首次启动需确保能访问 GitHub 或 jsDelivr 以拉取规则集，之后内核会自动缓存并按 24 小时周期更新。

---

## 📚 参考的 GitHub 项目与致谢

### 客户端、内核与面板
- [concord-net/FlClash](https://github.com/concord-net/FlClash) — 多平台代理客户端（原 `chen08209/FlClash`）
- [appshubcc/Bettbox](https://github.com/appshubcc/Bettbox) — 跨平台 Mihomo 网络工具箱（脚本 UI 可视化开关与合并订阅参考）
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
- [appshubcc/bett-rules](https://github.com/appshubcc/bett-rules) — 补充应用域名与 IP `.mrs` 规则集
- [666OS/rules](https://github.com/666OS/rules) — Emby 域名与 IP `.mrs` 规则集
