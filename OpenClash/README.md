# 🌐 OpenClash 分流配置（OpenWrt 软路由 / 旁路由）

> ⬅️ [返回项目总览](../README.md)

## 🚀 快速上手

> ⚠️ **URL 导入提醒**：请右键（或手机长按）下方 **jsDelivr 加速** / **GitHub Raw** 超链接选择「复制链接地址」或另存为本地文件，不要直接复制浏览器地址栏的网页链接。国内直连建议优先使用 **jsDelivr 加速**。

OpenClash **不支持 `.js` 脚本**。本目录提供专属静态 YAML 与非侵入式本地覆写模块（默认沿用插件当前的运行模式、协议栈与 IPv6 设置，不会每日自动拉取上游覆盖本地修改）：

| 文件 | 用途 | 直链（下载或模块导入） |
| :--- | :--- | :--- |
| `config-rule.yaml` | **轻量版** · 专属静态 YAML（28 策略组 / 26 规则源，推荐首选） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule.yaml) |
| `Chunlion_7_Gemini.yaml` | **进阶版** · 专属静态 YAML（47 策略组 / 64 规则源） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Chunlion_7_Gemini.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Chunlion_7_Gemini.yaml) |
| `config-rule.conf` | 本地模板传参模块（轻量版） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule.conf) |
| `Chunlion_7_Gemini.conf` | 本地模板传参模块（进阶版） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Chunlion_7_Gemini.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Chunlion_7_Gemini.conf) |
| `config-rule-overwrite.conf` | **现有订阅纯覆写**（保留原节点，不替换配置） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule-overwrite.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule-overwrite.conf) |
| `Multi_Sub.conf` | 补充模块 · 追加第 2/3 个机场订阅 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Multi_Sub.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Multi_Sub.conf) |
| `Private_DoH.conf` | 补充模块 · 按节点域名合并私有 DoH | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Private_DoH.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Private_DoH.conf) |
| `Emby_Custom.conf` | 补充模块 · 前置自定义 Emby 域名分流（仅进阶版 `Chunlion_7_Gemini.yaml`） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby_Custom.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby_Custom.conf) |

### 导入方式（以下三种任选其一，应用前请先备份配置）

1. **方式一：直接导入静态 YAML（最省心，推荐首选）**
   - **轻量版**：下载 `config-rule.yaml`，填写 `proxy-providers` 下 `Airport1` 的 `url`（保留外侧引号，勿改动 `health-check.url`）。
   - **进阶版**：下载 `Chunlion_7_Gemini.yaml`，填写 `proxy-providers` 下 `Provider1` 的 `url`（适合需要地区故转、倍率分组、家宽节点或 VoWiFi 的场景）。
   - 上传到 OpenClash **配置管理** 并切换启用即可，**无需再加载同名 `.conf` 模块**。
   - 多订阅可取消第二个订阅块的整段注释，保留不同的名称与前缀。若服务商要求私有 DNS，在 `dns` 下搜索 `proxy-server-nameserver-policy`，去掉示例三行的注释，换成服务商提供的节点域名和解析地址（`example.invalid` 仅为示例）。请勿公开填写后的配置。
2. **方式二：本地模板 + 同名模块传参**
   - 先将 `config-rule.yaml` 或 `Chunlion_7_Gemini.yaml` **按原文件名**上传到 OpenClash「配置管理」（保留 `Airport1` 或 `Provider1` 键名）。
   - 在运行状态页顶部点击 **「覆写模块」** → 导入同名 `.conf` 作为本地模块 → **仅匹配这份 YAML** → 在参数（`param`）中必填 `SUB_URL1=https://你的订阅链接` → 开启开关并点击 **「重启」** 生效。
   - 启用前请检查模块 `[General]` 中的 DNS、嗅探和规则选项（运行模式和协议栈默认沿用插件设置）。
3. **方式三：纯覆写现有机场订阅**
   - 单独加载 `config-rule-overwrite.conf` 并**仅匹配目标订阅**（无需参数）。将替换策略组和规则、合并防泄露 DNS 并保留原有节点与私有 DoH；应用前请核实最终生效配置有可用的 `proxy-server-nameserver`。

### 可选补充模块与安全提醒
仅匹配当前正在使用的主配置文件，先替换所需占位符再启用对应模块：

- **`Multi_Sub.conf`**：适用于两份主模板。第 1 个订阅保留在主配置中，模块通过独立锚点（`Anchor_Multi_PR`）与 `proxy-providers+` 追加第 2/3 个订阅。用完整订阅链接替换 `Airport2` 的 `url`；追加第 3 个订阅时取消 `Airport3` 下方 4 行注释并填入链接。提供者名称与节点前缀须各自唯一，已在主配置填写的订阅勿重复添加。
- **`Emby_Custom.conf`**：**仅配合进阶版 `Chunlion_7_Gemini.yaml` 使用**（轻量版 `config-rule.yaml` 没有 `Emby` 组，请勿启用）。模块通过 `+rules:` 将自定义 Emby 域名规则前置到 `Emby` 组，不新增策略组或测速任务；将 `.invalid` 占位符替换为登录与播放域名（未用占位符可保留），每条 `DOMAIN-SUFFIX` 规则覆盖主域及所有子域，共享主域时建议只填专用子域。`Emby` 初始跟随「默认代理」，也可在组内单独指定线路。
- **`Private_DoH.conf`**：可选按节点域名合并私有解析映射。填入真实参数后再启用并限定匹配同一目标配置，勿重复添加同一映射。
- 局域网监听、混合端口认证和防火墙规则请在 OpenClash 插件中核对。重启可能短暂断开连接；如遇异常，停用新增模块、切回原配置并恢复之前的插件设置即可回退。

---

## 策略组显示顺序

常用切换放在顶部，接着是 AI 与办公、影音与社交等应用组，然后是 DNS 和各地区线路。轻量版将同一地区的手选、自动、故转放在一起。各组使用原图标库的 SVG，面板需支持远程图标并能访问 `fastly.jsdelivr.net`。启用客户端自定义排序时，面板可能沿用保存的顺序。

默认代理首选「自动选择」，规则下载跟随默认代理。`美国故转` 和 `日本故转` 各自只在本地区内切换。升级后请检查之前保存的策略选择，特别是 AI 与 DNS。

## 出口与更新说明

- **默认与容灾**：默认代理首选「自动选择」。应用会记住上次选择；若组里只有 `REJECT`，先检查订阅、节点名称和倍率筛选。轻量版可在「🌐 全部节点」、进阶版可在「手动选择」找回其他可用节点。
- **AI 与倍率过滤**：进阶版 `AI` 首选「美国故转」，轻量版 `ChatGPT` 首选「🔯 美国故转」。如需切换地区，可在对应应用组中手动选择。节点可连通不代表业务可用。自动和故转组排除能识别为高于 2 倍的节点，按流量计费的用户仍应核对线路。
- **双 DNS 出口与引导**：「DNS主出口」和「DNS第二出口」均可能发送查询，默认可能选到相同节点；主出口跟随默认代理，第二出口首选自动选择。引导包含直连的 Cloudflare DoT，若当地网络无法访问，可删去 `default-nameserver` 列表里的 `tls://1.1.1.1:853`，保留其他有效上游。
- **低噪测速与错峰刷新**：节点按需每 `900` 秒测速。规则源周期约为 `24～61` 小时（错峰刷新），初次使用仍需下载。规则源与节点健康检查的 `interval` 均以秒计。
- **可选自定义广告**：`my-ad.yaml` 默认关闭。将其放到内核可访问的工作目录并核对 `path`，再同时取消主 YAML 中 `my_custom_ad` 的两行注释。轻量版直接拦截，进阶版由 `AdBlock` 组控制。

---

原项目 [Flclash-rule](https://github.com/yudong820/Flclash-rule) · 进阶模板 [Chunlion](https://github.com/Chunlion/Clash_Rule-Set) · [Seven1echo](https://github.com/Seven1echo/Yaml)
