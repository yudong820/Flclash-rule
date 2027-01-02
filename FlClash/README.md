# 🚀 FlClash 分流配置（Concord 内核）

> ⬅️ [返回项目总览](../README.md)

## 🚀 快速上手

> ⚠️ **URL 导入提醒**：请右键（或手机长按）下方 **jsDelivr 加速** / **GitHub Raw** 超链接选择「复制链接地址」导入客户端，不要直接复制浏览器地址栏的网页链接。国内直连建议优先使用 **jsDelivr 加速**。

已有订阅优先推荐使用**拓展脚本**（无需改 YAML，自动保留原订阅私有 DoH）：

| 文件 | 用途 | 导入直链（右键 / 长按复制链接） |
| :--- | :--- | :--- |
| `scripts/config-rule.js` | **轻量版脚本**（推荐 · 26 规则源） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/FlClash/scripts/config-rule.js) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/FlClash/scripts/config-rule.js) |
| `scripts/Chunlion_7_Gemini.js` | **进阶版脚本**（推荐 · 64 规则源） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/FlClash/scripts/Chunlion_7_Gemini.js) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/FlClash/scripts/Chunlion_7_Gemini.js) |
| `config-rule.yaml` | 静态配置（轻量版 · 28 策略组 / 26 规则源） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/FlClash/config-rule.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/FlClash/config-rule.yaml) |
| `Chunlion_7_Gemini.yaml` | 静态配置（进阶版 · 47 策略组 / 64 规则源） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/FlClash/Chunlion_7_Gemini.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/FlClash/Chunlion_7_Gemini.yaml) |

### 导入方式（二选一，勿叠加）

1. **方式一：使用拓展脚本（已有订阅推荐）**
   - 先在 FlClash 导入并选中你的机场订阅 → 进入该订阅的 **编辑 / 扩展** → 扩展模式选 **脚本** → 导入并绑定 `scripts/config-rule.js` 或 `scripts/Chunlion_7_Gemini.js`（二者任选其一，不要再叠加到成品 YAML 上）。
   - 保持 **网络 → DNS 覆写项** 留空，检查是否开启了追加系统 DNS，避免覆盖脚本内的专用解析。
   - 可在脚本顶部 `ruleOptionsEnable` 修改开关；链式家宽默认关闭，开启前需配置 `HOME_CHAIN_CONFIG`。脚本根据节点和开关动态生成分组，组数可能少于静态模板；仅在当前内核支持时启用 Smart。
2. **方式二：直接导入静态 YAML**
   - **轻量版**：下载 `config-rule.yaml`，填写 `proxy-providers` 下 `Airport1` 的 `url`。
   - **进阶版**：下载 `Chunlion_7_Gemini.yaml`，填写 `proxy-providers` 下 `Provider1` 的 `url`（适合需要地区故转、倍率分组、家宽节点或 VoWiFi 的场景）。
   - 填好链接后以本地文件方式导入并切到**规则模式**。TUN 和端口交给客户端托管，保持局域网共享关闭；默认项已排到策略组列表开头，策略记录由 FlClash 自身管理（`store-selected: false`）。
   - 保留订阅地址外侧的引号，勿改动 `health-check.url`。多订阅可取消第二个订阅块的整段注释，保留不同的名称与前缀。若服务商要求私有 DNS，在 `dns` 下搜索 `proxy-server-nameserver-policy`，去掉示例三行的注释，换成服务商提供的节点域名和解析地址（`example.invalid` 仅为示例）。请勿公开填写后的配置。

> 🔄 **异常回退**：如切换后异常，先取消新增脚本，再切回之前的配置。使用手机 VPN 或系统代理时请避免与其他应用同时接管网络。

---

## 策略组显示顺序

常用切换放在顶部，接着是 AI 与办公、影音与社交等应用组，然后是 DNS 和各地区线路。轻量版将同一地区的手选、自动、故转放在一起。各组使用原图标库的 SVG，面板需支持远程图标并能访问 `fastly.jsdelivr.net`。启用客户端自定义排序时，面板可能沿用保存的顺序。

默认代理首选「自动选择」，规则下载跟随默认代理。`美国故转` 和 `日本故转` 各自只在本地区内切换。升级后请检查之前保存的策略选择，特别是 AI 与 DNS。

## 出口与更新说明

- **默认与容灾**：默认代理首选「自动选择」。应用会记住上次选择；若组里只有 `REJECT`，先检查订阅、节点名称和倍率筛选。轻量版可在「🌐 全部节点」、进阶版可在「手动选择」找回其他可用节点。
- **AI 与倍率过滤**：进阶版 `AI` 首选「美国故转」，轻量版 `ChatGPT` 首选「🔯 美国故转」。如需切换地区，可在对应应用组中手动选择。节点可连通不代表业务可用。自动和故转组排除能识别为高于 2 倍的节点，按流量计费的用户仍应核对线路。
- **双 DNS 出口与引导**：「DNS主出口」和「DNS第二出口」均可能发送查询，默认可能选到相同节点；主出口跟随默认代理，第二出口首选自动选择。引导包含直连的 Cloudflare DoT，若当地网络无法访问，可删去 `default-nameserver` 列表里的 `tls://1.1.1.1:853`，保留其他有效上游。
- **低噪测速与错峰刷新**：节点按需每 `900` 秒测速。规则源周期约为 `24～61` 小时（错峰刷新），初次使用仍需下载。规则源与节点健康检查的 `interval` 均以秒计。
- **可选自定义广告**：`my-ad.yaml` 默认关闭。若客户端允许访问内核工作目录，请将其放到可访问的位置，核对 `path`，再同时取消主 YAML 中 `my_custom_ad` 的两行注释。客户端自动管理规则缓存时应先确认路径有效。轻量版直接拦截，进阶版由 `AdBlock` 组控制。

---

原项目 [Flclash-rule](https://github.com/yudong820/Flclash-rule) · 进阶模板 [Chunlion](https://github.com/Chunlion/Clash_Rule-Set) · [Seven1echo](https://github.com/Seven1echo/Yaml)
