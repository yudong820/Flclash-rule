# 🌐 OpenClash 分流配置（OpenWrt 软路由 / 旁路由）

> ⬅️ [返回项目总览](../README.md) · 📖 [本地覆写填写与迁移指南（`LOCAL.md`）](LOCAL.md)

## 🚀 选一套主配置

> ⚠️ **URL 导入提醒**：主 YAML 与同名主 CONF 不含任何私人信息，可直接右键（或手机长按）下方 **jsDelivr 加速** / **GitHub Raw** 超链接选择「复制链接地址」用于 OpenClash 订阅；国内直连建议优先使用 **jsDelivr 加速**。填好个人订阅/令牌的功能模块请使用 **「本地模块」** 导入，避免远程订阅更新覆盖本地编辑内容。

| 版本 | 主 YAML | 同名主覆写（环境变量留空） | 策略组 | 规则源 | 直链（支持 OpenClash 原文订阅） |
| :--- | :--- | :--- | ---: | ---: | :--- |
| **进阶版** | [Chunlion_7_Gemini.yaml](Chunlion_7_Gemini.yaml) | [Chunlion_7_Gemini.conf](Chunlion_7_Gemini.conf) | 47 | 64 | YAML：[jsDelivr](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Chunlion_7_Gemini.yaml) · [Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Chunlion_7_Gemini.yaml)<br>CONF：[jsDelivr](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Chunlion_7_Gemini.conf) · [Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Chunlion_7_Gemini.conf) |
| **轻量版** | [config-rule.yaml](config-rule.yaml) | [config-rule.conf](config-rule.conf) | 28 | 26 | YAML：[jsDelivr](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule.yaml) · [Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule.yaml)<br>CONF：[jsDelivr](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule.conf) · [Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule.conf) |

## 🧩 通用本地模块（零脚本 / 零环境变量）

**本地覆写版**直接在下方 `.conf` 文件里填写私人链接，无需环境变量、额外脚本或生成器，先看 [本地填写与迁移指南（`LOCAL.md`）](LOCAL.md)。

先替换 [Multi_Sub_.conf](Multi_Sub_.conf) 里第一个机场的名称、订阅地址和前缀；多个机场可取消后续注释或复制四行示例继续添加。两个可选模块只在有需求时填写并启用。请使用 **「本地模块」** 导入填写后的文件，避免订阅更新覆盖编辑内容。

| 模块 | 用途 | 使用条件 | 模板下载（填好后以「本地模块」导入） |
| :--- | :--- | :--- | :--- |
| [Multi_Sub_.conf](Multi_Sub_.conf) | 所有机场、订阅链接及节点名前缀（`proxy-providers!:`） | **两套模板均须启用**，完整替换提供者 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Multi_Sub_.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Multi_Sub_.conf) |
| [Private_DoH.conf](Private_DoH.conf) | 节点域名后缀和对应的多个 DoH 地址，可选固定 IP | 需要私有节点解析时按需启用 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Private_DoH.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Private_DoH.conf) |
| [Emby_Custom.conf](Emby_Custom.conf) | 多个媒体域名及可选独享 IP 前置分流 | **仅适用于进阶版**（轻量版无 Emby 组） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby_Custom.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby_Custom.conf) |
| [config-rule-overwrite.conf](config-rule-overwrite.conf) | **现有外部订阅纯覆写**（保留原节点，无需参数） | 单独覆写外部机场配置时使用，**勿与主模板叠加** | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule-overwrite.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule-overwrite.conf) |

### 使用要点
- 主 YAML 与同名主 CONF **保持原文件名且环境变量留空**；上述模块**仅匹配你选择的主 YAML**（进阶版 `/etc/openclash/config/Chunlion_7_Gemini.yaml` 或轻量版 `/etc/openclash/config/config-rule.yaml`），切勿选「全部配置」。
- 停用同用途旧模块，避免重复叠加；无使用的功能关闭对应模块。
- 详细填写示例、导入与旧版迁移步骤请阅读 [LOCAL.md](LOCAL.md)。应用前请备份配置，切换可能短暂断网；切勿公开已填入真实订阅、令牌或私有地址的本地文件。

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
