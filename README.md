# 📱 FlClash / BettBox / OpenClash 分流与去广告配置

适用于 **FlClash（v0.9.6+ Concord Rust 内核）**、**BettBox**、**OpenClash（OpenWrt 软路由 / 旁路由）** 以及 **Mihomo（Clash.Meta v1.19+）** 的完整配置仓库。提供**轻量通用版**与**进阶多场景版**两套规则，内置**跨区故障转移**、**全加密无循环防泄露 DNS**、**精准 AI / 游戏分流**、**广告拦截**、**多订阅聚合**、**私有 DoH 保护**与**可选链式家宽落地**。

> 💡 **使用前提示（美国节点 & AI 策略）**：轻量版 `🤖 ChatGPT` 首选 `🔯 美国故转`，进阶版 `AI` 首选 `美国稳定`（均会按故障转移保持出口稳定，自动排除明确标记高于 2 倍率的节点含 `3xVIP/5xIPLC` 等；进阶版另提供手动可切的 `AI应急故转`）。若订阅中无可用美国节点（组内仅显示 `REJECT`），在面板中手动切到其他可用地区或「默认代理」即可；对 IP 稳定性要求极高的账号建议直接手动指定节点。

---

## 🎯 两套配置怎么选？

| 维度 | 轻量通用版（`config-rule`） | 进阶多场景版（`Chunlion_7_Gemini`） |
| :--- | :--- | :--- |
| **定位** | 日常轻量、上手快、低资源占用（26 个规则源） | 精细化分流、多地区、按倍率筛选（64 个规则源） |
| **容灾与地区分组** | 跨区故障转移 + 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 狮城 / 🇺🇸 美国（手动 + 故转 + 自动，排除 >2x） | 跨区故转 + 美国/日本稳定 + AI应急故转 + 港/台/日/新/美/欧 6 地区 + 低/高倍率 + 家宽 + 负载均衡（排除 >2x） |
| **DNS 架构** | 全加密分层（引导纯 IP DoH+DoT · 节点独立直连 · 国内/游戏下载直连加密 · 境外走跨区故转） | 全加密分层 + 独立 `DNS主出口` / `DNS第二出口` / `规则更新` 出口组（双活防单点故障） |
| **广告拦截** | 三重合一（OISD Small + AdGuard + AWAvenue MRS）直拒 + 可选本地 `my-ad.yaml` | anti-AD（`.mrs`）+ 可选本地 `my-ad.yaml`，支持 `AdBlock` 策略组切换 `REJECT / PASS` |
| **特色能力** | 覆盖主流 10 个海外服务 + Gemini/AI 优先 + Steam/Epic 下载直连 | 20+ 细分服务 + Gemini/AI 优先 + 精准 WebRTC STUN/TURN 防泄露 + Tailscale 直连 + VoWiFi |
| **适用人群** | 绝大多数日常使用、入门/中小内存路由器推荐首选 | 多机场聚合、有倍率/家宽/Emby/Tailscale/VoWiFi 需求 |

---

## 📂 仓库目录结构

```text
Flclash-rule/
├── config-rule.yaml                 # FlClash / BettBox 静态配置（轻量版，仅监听本机）
├── Chunlion_7_Gemini.yaml           # FlClash / BettBox 静态配置（进阶版，仅监听本机）
├── my-ad.yaml                       # 可选：个人自定义本地广告规则（Classical YAML）
├── scripts/                         # FlClash / BettBox / Verge / Party 拓展覆写脚本（推荐）
│   ├── config-rule.js               #   轻量版拓展脚本（BettBox 图形化开关 / 私有 DoH / 链式家宽）
│   └── Chunlion_7_Gemini.js         #   进阶版拓展脚本（BettBox 图形化开关 / 私有 DoH / 链式家宽）
└── openclash/                       # OpenClash（OpenWrt）专属目录（allow-lan: true）
    ├── config-rule.yaml             #   OpenClash 专属静态配置（轻量版）
    ├── Chunlion_7_Gemini.yaml       #   OpenClash 专属静态配置（进阶版）
    ├── config-rule.conf             #   覆写模块：轻量版本地配套模板 + 参数注入订阅
    ├── Chunlion_7_Gemini.conf       #   覆写模块：进阶版本地配套模板 + VoWiFi 适配
    ├── config-rule-overwrite.conf   #   覆写模块：直接套用于现有机场订阅（兼容内联节点与订阅源）
    ├── Multi_Sub.conf               #   补充模块：追加第 2/3 个机场订阅（主模块更新不丢失）
    └── Private_DoH.conf             #   补充模块：为私有机场按节点域名单独配置私有 DoH
```

---

## 📱 常见兼容客户端

本项目兼容主流 **Concord / Mihomo（Clash.Meta v1.19+）** 内核客户端，按设备下载即可：

| 客户端 | 支持平台 | 推荐导入本项目文件 | 官方下载 |
| :--- | :--- | :--- | :--- |
| **FlClash**（推荐） | Windows / macOS / Linux / Android（推荐 `arm64`） | `scripts/*.js`、`*.yaml`（原生 Concord 内核，支持 `smart`） | [FlClash Releases](https://github.com/concord-net/FlClash/releases) |
| **BettBox**（推荐） | Windows / macOS / Linux / Android | `scripts/*.js`、`*.yaml`（原生可视化开关、图标与合并订阅私有 DoH） | [BettBox Releases](https://github.com/appshubcc/Bettbox/releases) |
| **OpenClash**（软路由） | OpenWrt 路由 / 旁路由 | `openclash/*.yaml`、`openclash/*.conf` | [OpenClash Releases](https://github.com/vernesong/OpenClash/releases) |
| **Clash Verge Rev** | Windows / macOS / Linux | `scripts/*.js`、`*.yaml`（`main(config)` 通用） | [Clash Verge Rev Releases](https://github.com/clash-verge-rev/clash-verge-rev/releases) |
| **Clash Party**（原 Mihomo Party） | Windows / macOS / Linux | `scripts/*.js`、`*.yaml`（`main(config)` 通用） | [Clash Party Releases](https://github.com/mihomo-party-org/clash-party/releases) |
| **Clash Meta for Android** | Android | `*.yaml` | [CMFA Releases](https://github.com/MetaCubeX/ClashMetaForAndroid/releases) |

> 💡 其他客户端（如 iOS / macOS 上的 **Stash**）使用前请确认支持 MRS 规则集、策略组正则过滤与本配置所用 DNS 字段。

---

## ✈️ 常用机场推荐

> ⚠️ 任何机场都有跑路风险，为避免您的财产损失，建议月付。

以下机场均覆盖 🇭🇰 香港、🇯🇵 日本、🇸🇬 新加坡、🇺🇸 美国等多地区常用节点，可直接配合本项目地区分组与跨区容灾使用：

| 名称 | 参考套餐（主力档位） | 入口 |
| :--- | :--- | :--- |
| **Kitty Network** | `¥24/年`（128G/月） · `¥15/季`（512G/月） | [点击访问](https://kitty.fo/register?invite=roj4n1Hk) |
| **瑶瑶领先** | `¥9.9/月`（384G · 300M） · `¥19.8/月`（768G · 600M） | [点击访问](https://f0tqpk.yyssr.net/auth/register?code=4683c30358) |
| **百变小樱** | `¥188/年`（100G/月） · `¥25/月`（200G） · `¥48/月`（400G） | [点击访问](https://www.bbxy01.pro/v2/register?code=rtjQ) |
| **AshCloud** | `¥98/年`（60G/月） · `¥15/月`（100G） · `¥29/月`（200G） · IEPL/Emby | [点击访问](https://my.linenpass.com/#/register?code=TnScKBcy) |
| **吹雪云** | `¥2/月`（128G） · `¥4/月`（512G） · `¥6/月`（1024G） | [点击访问](https://xn--9kqs1lo79d.com/#/register?code=TXKF5xrh) |
| **良心云** | `¥2/月`（100G） · `¥4/月`（500G） · `¥6/月`（1000G） | [点击访问](https://xn--9kqz23b19z.com/#/register?code=ZSYnIJ0X) |
| **厚道云** | `¥23/年`（100G/月） · `¥24/半年`（500G/月） · `¥6/月`（1000G） | [点击访问](https://www.xn--9kqp6jp46d.com/r?c=6UJTVDM) |
| **Onepixel** | `¥99/年`（100G/月） · `¥15/月`（300G） · `¥25/月`（600G） | [点击访问](https://user.onepixel.top/#/register?code=M3wXgtbW) |
| **Crush Cloud**<br>![本机场仅支持 IPv6](https://img.shields.io/badge/%E6%9C%AC%E6%9C%BA%E5%9C%BA%E4%BB%85%E6%94%AF%E6%8C%81-IPv6-e53935?style=flat-square) | 🔴 **仅支持 IPv6** · `¥4/月`（150G） · `¥7.6/月`（300G） · `¥14.3/月`（600G） · 不限速/设备，+¥2含Emby | [点击访问](https://crush91.cc/#/register?code=r3E21Mgx) |
| **莫妮卡** | `¥2.99/月`（100G） · `¥5.99/月`（200G） · `¥11.99/月`（500G） | [点击访问](https://xn--hlr99lly3b.com/#/register?code=Nwe524WW) |
| **喵港** | `¥10/月`（小鱼干 100G，部分支持 Clash） · 罐罐线（仅官方 App） | [点击访问](https://miaoport.com/register?code=U19SPgvi) |
| **iKuuu** | — | [点击访问](https://ikuuu.top/auth/register?code=Du0Y) |

---

## 🚀 快速上手

> ⚠️ **URL 导入提醒**：请右键（或手机长按）下方 **jsDelivr 加速** / **GitHub Raw** 超链接选择「复制链接地址」导入客户端，**不要**复制浏览器地址栏的 `github.com/.../blob/...` 网页链接（否则会报 `unexpected token in expression: '<'`）。国内直连建议优先使用 **jsDelivr 加速**。

### 一、FlClash / BettBox（推荐：拓展脚本覆写）

无需手动把订阅链接写进 YAML，机场订阅更新后规则自动生效，且自动保留机场自带的私有 DoH（含 BettBox 合并订阅场景）。脚本需绑定到已有订阅使用，不可直接作为订阅链接。

| 文件 | 说明 | 导入直链（右键 / 长按复制链接） |
| :--- | :--- | :--- |
| **轻量版脚本** (`scripts/config-rule.js`) | 跨区故转 + 三重去广告 + 全加密防泄露 + 链式家宽 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/scripts/config-rule.js) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/scripts/config-rule.js) |
| **进阶版脚本** (`scripts/Chunlion_7_Gemini.js`) | 跨区故转 + 美国稳定 + 倍率/家宽 + WebRTC/Tailscale | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/scripts/Chunlion_7_Gemini.js) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/scripts/Chunlion_7_Gemini.js) |

**导入步骤**：
- **FlClash**：先添加并选中机场订阅 → 进入该订阅的 **编辑 / 扩展** → 模式选 **脚本** → 导入并绑定上述 `.js` → 保持 **网络 → DNS 覆写项** 留空，应用即可。
- **BettBox**：打开 **设置 → 高级设置 → 脚本 → 添加** 导入 `.js` → 在对应订阅（或合并订阅）的 **覆写** 中选 **脚本** 并勾选，即可在 UI 面板直接开关各策略组与功能。

<details>
<summary>📌 如需在 FlClash / BettBox 直接导入静态 YAML 配置（点此展开直链）</summary>

根目录 YAML 默认仅允许本机连接（`allow-lan: false`、`dns.listen: 127.0.0.1`），更适合电脑与手机单机使用：

| 文件 | 导入直链（右键 / 长按复制链接） |
| :--- | :--- |
| `config-rule.yaml` | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/config-rule.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/config-rule.yaml) |
| `Chunlion_7_Gemini.yaml` | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/Chunlion_7_Gemini.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/Chunlion_7_Gemini.yaml) |

导入后在本地副本中按下方「三、静态 YAML 填写多个机场订阅」替换 `Airport1.url` / `Provider1.url`，并保持 FlClash 的「DNS 覆写项」留空（BettBox 关闭「覆写 DNS」）。

</details>

---

### 二、OpenClash（OpenWrt 软路由 / 旁路由）

OpenClash **不支持 `.js` 脚本**，请使用 `openclash/` 目录下的专属配置与非侵入式覆写模块（默认不覆盖你在 OpenClash 界面已配置的运行模式、协议栈、大陆绕过和 IPv6 开关，也不再每日拉取上游覆盖你的本地修改）。

#### 方式 1：直接上传专属静态 YAML（最简单，推荐首选）

已通过 OpenClash 5000 字节上传预检、开启 `allow-lan: true`、关闭 `ntp.write-to-system` 避免与 `sysntpd` 冲突、使用 `include-all-providers: true` 并规避 OpenClash DNS 覆写冲突：

| 文件 | 说明 | 直链（下载后填写订阅上传） |
| :--- | :--- | :--- |
| `openclash/config-rule.yaml` | **轻量版** · 软路由推荐首选 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/config-rule.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/config-rule.yaml) |
| `openclash/Chunlion_7_Gemini.yaml` | **进阶版** · 多地区/倍率/家宽/VoWiFi | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Chunlion_7_Gemini.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Chunlion_7_Gemini.yaml) |

下载后将 `Airport1.url`（轻量）或 `Provider1.url`（进阶）替换为你的真实订阅链接，上传到 OpenClash **配置管理** 并切换启用即可。

#### 方式 2 / 3：搭配 OpenClash 覆写模块（传参注入 / 现有订阅纯覆写 / 补充模块）

| 文件 | 用途 | 直链（下载或订阅导入） |
| :--- | :--- | :--- |
| `openclash/config-rule.conf` | **轻量版** · 本地配套模板 + 参数注入订阅 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/config-rule.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/config-rule.conf) |
| `openclash/Chunlion_7_Gemini.conf` | **进阶版** · 本地配套模板 + 参数注入订阅 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Chunlion_7_Gemini.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Chunlion_7_Gemini.conf) |
| `openclash/config-rule-overwrite.conf` | **现有订阅纯覆写**（兼容内联节点与订阅源，不替换配置） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/config-rule-overwrite.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/config-rule-overwrite.conf) |
| `openclash/Multi_Sub.conf` | 补充模块 · 追加多订阅（注意避免与主模块重复） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Multi_Sub.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Multi_Sub.conf) |
| `openclash/Private_DoH.conf` | 补充模块 · 按节点域名合并私有 DoH | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/openclash/Private_DoH.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/openclash/Private_DoH.conf) |

**覆写模块导入步骤**：
1. **本地配套模板传参**（`config-rule.conf` / `Chunlion_7_Gemini.conf`）：先将对应 `openclash/*.yaml` **按原文件名**上传到 OpenClash「配置管理」→ 打开运行状态页顶部 **「覆写模块」** → 导入同名 `.conf` → **仅匹配该目标配置文件** → 在模块参数（`param`）中填写 `SUB_URL1=https://你的机场订阅链接` → 开启模块并手动点击 **「重启」** 生效（需保留 `Airport1` / `Provider1` 键名）。
2. **沿用已有机场配置**（`config-rule-overwrite.conf`）：直接导入并仅匹配目标配置文件（无需参数），自动替换策略组与规则、合并防泄露 DNS 并保留原有私有 DoH；应用前确认最终运行配置中已有可用 `dns.proxy-server-nameserver`。
3. **补充模块**（`Multi_Sub.conf` / `Private_DoH.conf`）：按文件头说明填写真实值后本地导入，限定匹配同一目标配置，并在模块列表中拖至主模块上方。
4. **切换与回退**：建议先备份原配置与策略选择，再在可短暂断网时段重启应用；若出现异常，停用新增覆写模块、切回原配置并重启即可回退。

---

### 三、静态 YAML 填写多个机场订阅

所有静态 YAML 均已启用 **`include-all-providers: true`** 并省略 `path:`（由内核自动按名称 / URL 哈希隔离缓存）：
- 复制已有订阅块并设置不同名称与 `additional-prefix` 即可添加多订阅（若搭配同名 `.conf` 传参模块，请保留第一个订阅键名 `Airport1` / `Provider1`）：

```yaml
proxy-providers:
  Provider1:
    <<: *Anchor_PR        # config-rule.yaml 中改为 *provider_common
    url: "https://你的订阅链接1"
    override: {additional-prefix: "Provider1 "}
  Provider2:
    <<: *Anchor_PR
    url: "https://你的订阅链接2"
    override: {additional-prefix: "Provider2 "}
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
- **OpenClash / 静态 YAML（`proxy-providers` 模式）**：内核拉取 `proxy-providers` 只读节点、不读原订阅 `dns:`。若某机场强依赖私有 DoH，请在 OpenClash 挂载本地模块 [openclash/Private_DoH.conf](openclash/Private_DoH.conf)（或在静态 YAML 的 `dns` 下添加 `proxy-server-nameserver-policy`）按节点域名单独指定，不影响其他普通机场。

### 🧠 启用智能选路（`smart` 策略组）
- **FlClash v0.9.6+（Concord 内核）**：在 JS 脚本中开启 `启用Concord智能选路: true`，或将静态 YAML 测速锚点的 `type: url-test` 改为 `type: smart`。
- **OpenClash（Smart 内核）**：在覆写模块的 `[General]` 段取消 `CORE_TYPE = Smart` 与 `AUTO_SMART_SWITCH = 1` 的注释即可。

### 🧹 自定义本地广告规则 & 应用直连
- **自定义本地广告规则**：编辑 `my-ad.yaml` 并放到内核工作目录（或在允许的目录内修改 `my_custom_ad.path`），随后在所选静态 YAML（轻量版或进阶版均支持）中取消 `# - RULE-SET,my_custom_ad` 与 `# my_custom_ad:` 两行注释即可。轻量版直接 `REJECT`，进阶版跟随 `AdBlock` 策略组。
- **应用强制直连**：在支持进程识别的桌面/手机客户端，可在 `rules` 靠前位置添加 `PROCESS-NAME` 规则（如 `- PROCESS-NAME,com.tencent.mm,DIRECT`）；软路由通常无法读取下游设备进程名。

### ⚠️ 常见注意事项
- **请勿上传隐私**：修改配置填入的真实订阅链接、私有 DoH Token、家宽账号密码仅保留在本机，切勿提交到公开仓库。
- **节点名称识别**：地区分组已兼容 `HK01IPLC`、`US_04`、`东京`、`狮城`、`港区/美服` 等常见命名，并规避“新线路”等字样误排除；命名较特殊的冷门中转线路建议导入后核对分组结果。
- **低噪测速、错峰刷新与保活**：底层节点组采用 `interval: 900s`、`tolerance: 80ms`、`timeout: 5000ms`、`max-failed-times: 8`（上层跨区故障转移 `180s / 3 次` 快速切换），TCP 保活收紧至 `300s / 30s` 减少半死连接超时；全部规则源按重要度分档错峰刷新（间隔约 24～61 小时、步长 277 秒），削平路由器内存与 CPU 尖峰。若节点突然失效，可手动点击测速立即刷新。
- **首次加载**：请确认机场订阅可直连拉取、跨区策略组有可用节点，再确认规则集正常加载，之后内核会自动缓存并按 24 小时周期更新。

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
