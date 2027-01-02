# 🌐 OpenClash 分流配置（OpenWrt 软路由 / 旁路由）

> ⬅️ [返回项目总览](../README.md) · 📖 [逐行参数填写与迁移指南（`PARAMS.md`）](PARAMS.md) · 🧩 [本地解析片段（`LOCAL_OVERWRITE.txt`）](LOCAL_OVERWRITE.txt) · 📝 [逐行示例（`EXAMPLES.txt`）](EXAMPLES.txt) · 🛠️ [离线参数生成器（`Parameters.html`）](Parameters.html)

## 🚀 选一套主配置

> ⚠️ **URL 导入提醒**：请右键（或手机长按）下方 **jsDelivr 加速** / **GitHub Raw** 超链接选择「复制链接地址」，不要复制网页地址栏链接；国内直连建议优先使用 **jsDelivr 加速**。ZIP、文档页、`LOCAL_OVERWRITE.txt`、`EXAMPLES.txt` 与 `Parameters.html` 不能直接作为远程模块订阅链接。

| 版本 | 主 YAML | 同名主覆写（参数留空） | 策略组 | 规则源 | 直链（支持 OpenClash 原文订阅） |
| :--- | :--- | :--- | ---: | ---: | :--- |
| **进阶版** | [Chunlion_7_Gemini.yaml](Chunlion_7_Gemini.yaml) | [Chunlion_7_Gemini.conf](Chunlion_7_Gemini.conf) | 47 | 64 | YAML：[jsDelivr](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Chunlion_7_Gemini.yaml) · [Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Chunlion_7_Gemini.yaml)<br>CONF：[jsDelivr](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Chunlion_7_Gemini.conf) · [Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Chunlion_7_Gemini.conf) |
| **轻量版** | [config-rule.yaml](config-rule.yaml) | [config-rule.conf](config-rule.conf) | 28 | 26 | YAML：[jsDelivr](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule.yaml) · [Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule.yaml)<br>CONF：[jsDelivr](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule.conf) · [Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule.conf) |

## 🧩 通用模块（逐行环境变量版）

**先读 [逐行参数指南（`PARAMS.md`）](PARAMS.md)**。必须先将 [本地解析片段（`LOCAL_OVERWRITE.txt`）](LOCAL_OVERWRITE.txt) 一次性接入 OpenClash 内置覆写脚本（最终 `exit 0` 之前）；**单独导入三个 `.conf` 不会生成提供者**。需要完全禁用自定义脚本时请保留上一版。

在对应模块齿轮的「环境变量」里左侧填 Key，右侧填 Value：每个机场（`SUB1`、`SUB2`…）、每个 DoH 地址（`DOH1`、`DOH2`…，可选 `HOST1`…）、每个 Emby 域名或独享 IP（`EMBY1`、`EMBY2`…）各占一行。编号独立、允许跳号、空值与示例占位符自动跳过；可直接参照 [EXAMPLES.txt](EXAMPLES.txt) 填写，或在本地打开 [Parameters.html](Parameters.html)（[jsDelivr](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Parameters.html) · [Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Parameters.html)）转换旧参数并逐行复制。无需填固定 IP 时省略 `HOST` 行。

| 模块 | 用途 | 使用条件 | 直链（支持模块订阅） |
| :--- | :--- | :--- | :--- |
| [Multi_Sub_.conf](Multi_Sub_.conf) | 统一管理所有机场名称、订阅及节点前缀（`SUB1`、`SUB2`…） | **两套模板均须启用**，完整替换提供者 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Multi_Sub_.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Multi_Sub_.conf) |
| [Private_DoH.conf](Private_DoH.conf) | 多个节点域名、每域多个解析地址与可选固定 IP（`DOH1`… / `HOST1`…） | 需要私有节点解析时按需启用 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Private_DoH.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Private_DoH.conf) |
| [Emby_Custom.conf](Emby_Custom.conf) | 多个媒体域名及可选独享 IP 前置分流（`EMBY1`、`EMBY2`…） | **仅适用于进阶版**（轻量版无 Emby 组） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby_Custom.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby_Custom.conf) |
| [config-rule-overwrite.conf](config-rule-overwrite.conf) | **现有外部订阅纯覆写**（保留原节点，无需参数） | 单独覆写外部机场配置时使用，**勿与主模板叠加** | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule-overwrite.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule-overwrite.conf) |

### 使用要点
- 主 YAML 与同名主 CONF **保持原文件名且参数留空**；上述模块**仅匹配你选择的主 YAML**（进阶版 `/etc/openclash/config/Chunlion_7_Gemini.yaml` 或轻量版 `/etc/openclash/config/config-rule.yaml`），切勿选「全部配置」。
- 停用同用途旧模块，避免重复叠加；无使用的功能关闭对应模块。
- 详细接入步骤、参数格式与旧版参数迁移请阅读 [PARAMS.md](PARAMS.md)。应用前请备份配置与参数，切换可能短暂断网；切勿公开含真实订阅、令牌或私有地址的参数文本。

---

## 策略组显示顺序

常用切换放在顶部，接着是 AI 与办公、影音与社交等应用组，然后是 DNS 和各地区线路。轻量版将同一地区的手选、自动、故转放在一起。各组使用原图标库的 SVG，面板需支持远程图标并能访问 `fastly.jsdelivr.net`。启用客户端自定义排序时，面板可能沿用保存的顺序。

默认代理首选「自动选择」，规则下载跟随默认代理。`美国故转` 和 `日本故转` 各自只在本地区内切换。升级后请检查之前保存的策略选择，特别是 AI 与 DNS。

## 出口和更新

- **默认与容灾**：默认代理首选「自动选择」。应用会记住上次选择；若组里只有 `REJECT`，先检查订阅、节点名称和倍率筛选。轻量版可在「🌐 全部节点」、进阶版可在「手动选择」找回其他可用节点。
- **AI 与倍率过滤**：进阶版 `AI` 首选「美国故转」，轻量版 `ChatGPT` 首选「🔯 美国故转」。如需切换地区，可在对应应用组中手动选择。节点可连通不代表业务可用。自动和故转组排除能识别为高于 2 倍的节点，按流量计费的用户仍应核对线路。
- **双 DNS 出口与引导**：「DNS主出口」和「DNS第二出口」均可能发送查询，默认可能选到相同节点；主出口跟随默认代理，第二出口首选自动选择。引导包含直连的 Cloudflare DoT，若当地网络无法访问，可删去 `default-nameserver` 列表里的 `tls://1.1.1.1:853`，保留其他有效上游。
- **低噪测速与错峰刷新**：节点按需每 `900` 秒测速。规则源周期约为 `24～61` 小时（错峰刷新），初次使用仍需下载。规则源与节点健康检查的 `interval` 均以秒计。
- **可选自定义广告**：`my-ad.yaml` 只是可选规则源，默认关闭。若客户端允许访问内核工作目录，请将其放到可访问的位置，核对 `path`，再同时取消主 YAML 中 `my_custom_ad` 的两行注释。客户端自动管理规则缓存时应先确认路径有效。轻量版直接拦截，进阶版由 `AdBlock` 组控制。

---

原项目 [Flclash-rule](https://github.com/yudong820/Flclash-rule) · 进阶模板 [Chunlion](https://github.com/Chunlion/Clash_Rule-Set) · [Seven1echo](https://github.com/Seven1echo/Yaml)
