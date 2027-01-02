# 📱 FlClash / BettBox / OpenClash 分流与去广告配置

按客户端拆分为三个独立目录（**FlClash**、**BettBox**、**OpenClash**），适用于 **FlClash（v0.9.6+ Concord Rust 内核）**、**BettBox**、**OpenClash（OpenWrt 软路由 / 旁路由）** 以及 **Mihomo（Clash.Meta v1.19+）**。每个目录均提供**轻量通用版（`config-rule`）**与**进阶多场景版（`Chunlion_7_Gemini`）**两套配置，开箱即用、零隐私残留。

> 💡 **快速导航**：每个客户端目录都可独立使用并附带专属说明文档，按设备进入对应目录即可：
> [🚀 FlClash 专属说明](FlClash/README.md) · [🧰 BettBox 专属说明](BettBox/README.md) · [🌐 OpenClash 专属说明](OpenClash/README.md)

---

## 🎯 两套配置怎么选？

| 维度 | 轻量通用版（`config-rule`） | 进阶多场景版（`Chunlion_7_Gemini`） |
| :--- | :--- | :--- |
| **定位与规模** | 日常轻量、低资源开销（**28 个策略组 · 26 个规则源**） | 精细分流、多地区、倍率与家宽筛选（**47 个策略组 · 64 个规则源**） |
| **容灾与地区分组** | 🇭🇰 香港 / 🇯🇵 日本 / 🇸🇬 狮城 / 🇺🇸 美国（手动 + 故转 + 自动，排除 >2x） | 美国/日本地区故转 + 港/台/日/新/美/欧 6 地区 + 低/高倍率 + 家宽 + 负载均衡（排除 >2x） |
| **DNS 与更新架构** | 全加密分层 + 独立 `DNS主出口` / `DNS第二出口`（规则下载跟随默认代理） | 全加密分层 + 独立 `DNS主出口` / `DNS第二出口`（规则下载跟随默认代理） |
| **广告拦截** | 三重合一（OISD Small + AdGuard + AWAvenue MRS）直拒 + 可选本地 `my-ad.yaml` | anti-AD（`.mrs`）+ 可选本地 `my-ad.yaml`，支持 `AdBlock` 策略组切换 `REJECT / PASS` |
| **特色能力** | 10 大常用海外服务 + Gemini/AI 优先 + Steam/Epic 下载直连 | 20+ 细分服务 + Gemini/AI 优先 + 精准 WebRTC STUN/TURN 防泄露 + Tailscale 直连 + VoWiFi |
| **首个订阅键名** | `Airport1.url` | `Provider1.url` |
| **适用人群** | 绝大多数日常使用、入门/中小内存路由器推荐首选 | 多机场聚合、有倍率/家宽/Emby/Tailscale/VoWiFi 需求 |

---

## 📂 仓库目录结构

三个客户端目录彼此独立，按你使用的软件选择对应目录（每次只启用一套主配置）：

```text
Flclash-rule/
├── README.md                              # 总览与快速入口
├── FlClash/                               # FlClash（Concord Rust 内核）专属目录
│   ├── README.md                          #   FlClash 导入与排障说明
│   ├── config-rule.yaml                   #   静态配置（轻量版）
│   ├── Chunlion_7_Gemini.yaml             #   静态配置（进阶版）
│   ├── my-ad.yaml                         #   可选：个人自定义本地广告规则
│   └── scripts/                           #   拓展覆写脚本（已有订阅推荐）
│       ├── config-rule.js                 #     轻量版脚本（私有 DoH 保留 / 链式家宽）
│       └── Chunlion_7_Gemini.js           #     进阶版脚本（私有 DoH 保留 / 链式家宽）
├── BettBox/                               # BettBox（Mihomo 内核）专属目录
│   ├── README.md                          #   BettBox 导入与排障说明
│   ├── config-rule.yaml                   #   静态配置（轻量版）
│   ├── Chunlion_7_Gemini.yaml             #   静态配置（进阶版）
│   ├── my-ad.yaml                         #   可选：个人自定义本地广告规则
│   └── scripts/                           #   拓展覆写脚本（原生图形化开关与图标）
│       ├── config-rule.js                 #     轻量版脚本（兼容合并订阅私有 DoH）
│       └── Chunlion_7_Gemini.js           #     进阶版脚本（兼容合并订阅私有 DoH）
└── OpenClash/                             # OpenClash（OpenWrt 软路由 / 旁路由）专属目录
    ├── README.md                          #   OpenClash 导入、模块直链与排障说明
    ├── PARAMS.md                          #   逐行环境变量参数填写与旧版迁移指南
    ├── LOCAL_OVERWRITE.txt                #   一次性接入内置覆写的本地解析片段（Ruby）
    ├── EXAMPLES.txt                       #   逐行环境变量填写示例（SUB / DOH / HOST / EMBY）
    ├── Parameters.html                    #   离线参数生成器（浏览器本地转换并逐行复制 Key / Value）
    ├── config-rule.yaml                   #   OpenClash 专属模板（轻量版，提供者留空由模块注入）
    ├── Chunlion_7_Gemini.yaml             #   OpenClash 专属模板（进阶版，提供者留空由模块注入）
    ├── my-ad.yaml                         #   可选：个人自定义本地广告规则
    ├── config-rule.conf                   #   轻量版配套主覆写（参数留空，支持直链订阅）
    ├── Chunlion_7_Gemini.conf             #   进阶版配套主覆写（参数留空，支持直链订阅）
    ├── config-rule-overwrite.conf         #   现有外部订阅纯覆写模块（保留原有节点）
    ├── Multi_Sub_.conf                    #   多机场逐行订阅模块（SUB1、SUB2…，完整替换提供者）
    ├── Private_DoH.conf                   #   私有 DoH 逐行模块（DOH1… / HOST1…，按需启用）
    └── Emby_Custom.conf                   #   自定义 Emby 逐行分流模块（EMBY1…，仅进阶版）
```

---

## 📱 常见兼容客户端

| 客户端 | 支持平台 | 对应仓库目录 / 文件 | 官方下载 |
| :--- | :--- | :--- | :--- |
| **FlClash**（推荐） | Windows / macOS / Linux / Android（推荐 `arm64`） | [FlClash/](FlClash/README.md)（`scripts/*.js`、`*.yaml`） | [FlClash Releases](https://github.com/concord-net/FlClash/releases) |
| **BettBox**（推荐） | Windows / macOS / Linux / Android | [BettBox/](BettBox/README.md)（`scripts/*.js`、`*.yaml`） | [BettBox Releases](https://github.com/appshubcc/Bettbox/releases) |
| **OpenClash**（软路由） | OpenWrt 路由 / 旁路由 | [OpenClash/](OpenClash/README.md)（`*.yaml`、`*.conf`） | [OpenClash Releases](https://github.com/vernesong/OpenClash/releases) |
| **Clash Verge Rev** | Windows / macOS / Linux | `BettBox/scripts/*.js`、`BettBox/*.yaml`（`main(config)` 通用） | [Clash Verge Rev Releases](https://github.com/clash-verge-rev/clash-verge-rev/releases) |
| **Clash Party**（原 Mihomo Party） | Windows / macOS / Linux | `BettBox/scripts/*.js`、`BettBox/*.yaml`（`main(config)` 通用） | [Clash Party Releases](https://github.com/mihomo-party-org/clash-party/releases) |
| **Clash Meta for Android** | Android | `BettBox/*.yaml` | [CMFA Releases](https://github.com/MetaCubeX/ClashMetaForAndroid/releases) |

> 💡 其他客户端（如 iOS / macOS 上的 **Stash**）使用前请确认支持 MRS 规则集、策略组正则过滤与本配置所用 DNS 字段。

---

## ✈️ 常用机场推荐

> ⚠️ 任何机场都有跑路风险，为避免您的财产损失，建议月付。

以下机场均覆盖 🇭🇰 香港、🇯🇵 日本、🇸🇬 新加坡、🇺🇸 美国等多地区常用节点，可直接配合本项目地区分组与故障转移使用：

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
| **Crush Cloud** | 🔴 **仅支持 IPv6** · `¥4/月`（150G） · `¥7.6/月`（300G） · `¥14.3/月`（600G） · 不限速/设备，+¥2含Emby | [点击访问](https://crush91.cc/#/register?code=r3E21Mgx) |
| **莫妮卡** | `¥2.99/月`（100G） · `¥5.99/月`（200G） · `¥11.99/月`（500G） | [点击访问](https://xn--hlr99lly3b.com/#/register?code=Nwe524WW) |
| **喵港** | `¥10/月`（小鱼干 100G，部分支持 Clash） · 罐罐线（仅官方 App） | [点击访问](https://miaoport.com/register?code=U19SPgvi) |
| **iKuuu** | — | [点击访问](https://ikuuu.top/auth/register?code=Du0Y) |

---

## 🚀 快速上手

请根据你使用的客户端，直接进入对应目录查看 **jsDelivr / GitHub Raw 导入直链** 与详细导入步骤：

| 客户端 | 推荐导入方式 | 专属说明与导入直链 |
| :--- | :--- | :--- |
| **FlClash**（Concord 内核） | 已有订阅优先绑定 `scripts/*.js`；或直接导入静态 `*.yaml` | [🚀 查看 FlClash 快速上手](FlClash/README.md) |
| **BettBox**（Mihomo 内核） | 已有订阅优先绑定 `scripts/*.js`（原生图形化开关与私有 DoH）；或导入 `*.yaml` | [🧰 查看 BettBox 快速上手](BettBox/README.md) |
| **OpenClash**（OpenWrt 软路由） | 主模板 YAML + 同名主 CONF + `Multi_Sub_.conf` 等通用参数化模块（配合离线 `Parameters.html`）或现有订阅纯覆写 | [🌐 查看 OpenClash 快速上手](OpenClash/README.md) |

> 💡 **Clash Verge Rev / Clash Party / Clash Meta for Android** 用户可直接参考 [BettBox/README.md](BettBox/README.md) 获取通用 Mihomo 静态配置与脚本直链。

---

## ⚙️ 进阶配置与常见问题

### 🔄 静态 YAML 添加多订阅
- **FlClash / BettBox**：静态 YAML 均启用 `include-all-providers: true` 并省略 `path:`（由内核自动隔离缓存）；在 `proxy-providers` 下取消第二个订阅块的注释，确保名称与 `additional-prefix` 唯一即可。
- **OpenClash**：两套主模板的 `proxy-providers` 均留空，接入一次 [OpenClash/LOCAL_OVERWRITE.txt](OpenClash/LOCAL_OVERWRITE.txt) 后，由 [OpenClash/Multi_Sub_.conf](OpenClash/Multi_Sub_.conf) 通过逐行环境变量（`SUB1`、`SUB2`…）动态注入任意数量机场（也可使用离线工具 [OpenClash/Parameters.html](OpenClash/Parameters.html) 转换旧参数并逐行复制，详见 [OpenClash/PARAMS.md](OpenClash/PARAMS.md)）。

### 🏠 链式家宽落地（`dialer-proxy`）
`FlClash/scripts/*.js` 与 `BettBox/scripts/*.js` 均内置可选的 **「链式家宽落地」**（默认关闭，流量路径 `本机 → 🚀 前置中转 → 🏠 链式家宽落地 → 目标网站`，自动隔离防死循环）：
- 在本地副本中将 `ruleOptionsEnable.启用链式家宽落地` 设为 `true`，并在 `HOME_CHAIN_CONFIG` 中任选 **方式 A（静态节点）** / **方式 B（家宽订阅）** / **方式 C（按关键词从现有机场抽离）** 填写即可。

### 🔐 私有 DoH 与 DNS 排障
- **脚本模式（FlClash / BettBox）**：自动提取原订阅（含 BettBox 合并订阅各成员）的私有 DoH 并按节点域名写入 `proxy-server-nameserver-policy`。
- **静态 YAML / OpenClash**：可在 `dns` 下取消 `proxy-server-nameserver-policy` 示例注释（或挂载本地模块 [OpenClash/Private_DoH.conf](OpenClash/Private_DoH.conf)）按节点域名单独配置，勿将含真实 Token 的副本上传到公开仓库。
- **双境外 DNS 出口与引导**：`DNS主出口`（默认跟随默认代理）与 `DNS第二出口`（默认首选自动选择）均可能发送查询，互为冗余；`default-nameserver` 包含直连 Cloudflare DoT（`tls://1.1.1.1:853`），若当地宽带无法直连导致日志超时，删除该行仅保留阿里 IP DoH / DoT 即可。

### 🤖 AI 出口、倍率过滤与错峰刷新
- **AI 稳定策略**：默认锁定美国地区故转（轻量版 `🔯 美国故转`、进阶版 `美国故转`，仅在本地区内切换）避免频繁跨区换 IP 触发风控；如需切换其他地区，直接在对应应用组中手动选择即可。
- **高倍率过滤**：自动测速、故转与负载均衡默认保留 `<= 2x` 节点、排除明确标记 `> 2x` 的节点（含 `3xVIP / 5xIPLC / 3x专线` 等），按流量计费的用户导入后仍建议核对线路。
- **低噪测速与错峰更新**：节点按需每 `900s` 测速（容差 `80ms`、`timeout: 5000ms`）；规则源按重要度分档错峰刷新（约 `24～61` 小时）并跟随默认代理下载，削平路由器内存与 CPU 峰值。

### 🧹 自定义本地广告规则（`my-ad.yaml`）
各目录均附带可选 `my-ad.yaml`（默认关闭）。将其放入内核可访问的工作目录并核对 `path`，在所选静态 YAML 中同时取消 `rules` 与 `rule-providers` 里 `my_custom_ad` 两行注释即可生效（轻量版直拒，进阶版归入 `AdBlock` 策略组）。

### 📋 策略组显示顺序与图标
常用出口切换排在面板顶部，接着是 AI 与办公、影音与社交等应用组，然后是 DNS 和各地区线路（轻量版将同一地区的手选、自动、故转归拢在一起）。各组使用原图标库 SVG，需面板支持远程图标并可访问 `fastly.jsdelivr.net`；若客户端开启了自定义排序，面板可能沿用历史保存顺序。默认代理首选「自动选择」，规则下载跟随默认代理，`美国故转` 与 `日本故转` 各自只在本地区内切换；从旧版升级后请检查此前保存的策略选择（特别是 AI 与 DNS）。

### ⚠️ 切换与安全提醒
- 切换前请备份当前配置与策略选择；客户端与 OpenClash 路由器同时运行时，先确认设备已在路由器侧绕过，避免双重代理。
- **切勿提交隐私**：填好真实订阅链接、私有 DoH Token、家宽账号密码的本地副本请仅留本机使用。

---

## ✅ 验证范围

- 全部 6 份主配置及衍生样例（含脚本输出、多订阅、本地广告与模拟覆写）共 **69 项**通过 **Mihomo v1.19.36** 配置校验；
- `FlClash/` 两份主配置及衍生样例通过 **Concord v0.1.1.3** 桌面端与 Android 端配置校验（各 **36 项**）；
- 4 份拓展脚本完成 **264 项**单开关组合与静态/动态节点模拟测试（校验不涉及真实机场节点测速、私有 DNS 实机连通或路由器端模块命令）；
- 本次更新已完成全部静态 YAML / 覆写模块的策略组引用一致性校验、4 份拓展脚本 Node.js 实跑输出校验，以及 OpenClash 通用参数化模块（`Multi_Sub_.conf` / `Private_DoH.conf` / `Emby_Custom.conf`）离线变量展开与合并模拟校验（以上 Mihomo / Concord 内核批量校验为早期基线记录）。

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
