# 🌐 OpenClash 分流配置（OpenWrt 软路由 / 旁路由）

> ⬅️ [返回项目总览](../README.md)

## 🚀 快速上手

> ⚠️ **URL 导入提醒**：请右键（或手机长按）下方 **jsDelivr 加速** / **GitHub Raw** 超链接选择「复制链接地址」或另存为本地文件，不要直接复制浏览器地址栏的网页链接。国内直连建议优先使用 **jsDelivr 加速**。

OpenClash **不支持 `.js` 脚本**。本目录提供专属静态 YAML 与非侵入式本地覆写模块（默认沿用插件当前的运行模式、协议栈与 IPv6 设置，不会每日自动拉取上游覆盖本地修改）：

| 文件 | 用途 | 直链（下载或模块导入） |
| :--- | :--- | :--- |
| `config-rule.yaml` | **轻量版** · 专属静态 YAML（28 策略组 / 26 规则源，推荐首选） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule.yaml) |
| `Chunlion_7_Gemini.yaml` | **进阶版** · 专属模板 YAML（47 策略组 / 64 规则源，提供者留空供模块传参，支持直链订阅） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Chunlion_7_Gemini.yaml) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Chunlion_7_Gemini.yaml) |
| `config-rule.conf` | 本地模板传参模块（轻量版，填 `SUB_URL1`） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule.conf) |
| `Chunlion_7_Gemini.conf` | 进阶版配套主覆写（参数留空，支持直链订阅，需配合 `Multi_Sub` 模块） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Chunlion_7_Gemini.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Chunlion_7_Gemini.conf) |
| `config-rule-overwrite.conf` | **现有订阅纯覆写**（保留原节点，不替换配置） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/config-rule-overwrite.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/config-rule-overwrite.conf) |
| `Multi_Sub_Param.conf` | **参数化多机场** · 多机场 `param` 传参完整替换（支持直链订阅） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Multi_Sub_Param.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Multi_Sub_Param.conf) |
| `Private_DoH_3_1_1.conf` | **参数化私有 DoH** · 3 组节点域名（3+1+1）`param` 传参（支持直链订阅） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Private_DoH_3_1_1.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Private_DoH_3_1_1.conf) |
| `Multi_Sub.conf` | 本地编辑版 · 追加第 2/3 个机场订阅（`proxy-providers+`） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Multi_Sub.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Multi_Sub.conf) |
| `Private_DoH.conf` | 本地编辑版 · 按节点域名合并私有 DoH | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Private_DoH.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Private_DoH.conf) |
| `Emby_Custom.conf` | 本地编辑版 · 自定义 Emby 域名分流（仅进阶版 `Chunlion_7_Gemini.yaml`） | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby_Custom.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby_Custom.conf) |

#### 参数化 Emby 模块（`OpenClash/Emby/`，仅配合进阶版 `Chunlion_7_Gemini.yaml`，按去重域名数任选一份）

| 文件 | 域名数量 | 直链（支持 OpenClash 模块直链订阅） |
| :--- | :---: | :--- |
| `Emby/Emby_Custom_1.conf` | 1 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby/Emby_Custom_1.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby/Emby_Custom_1.conf) |
| `Emby/Emby_Custom_2.conf` | 2 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby/Emby_Custom_2.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby/Emby_Custom_2.conf) |
| `Emby/Emby_Custom_3.conf` | 3 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby/Emby_Custom_3.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby/Emby_Custom_3.conf) |
| `Emby/Emby_Custom_4.conf` | 4 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby/Emby_Custom_4.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby/Emby_Custom_4.conf) |
| `Emby/Emby_Custom_5.conf` | 5 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby/Emby_Custom_5.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby/Emby_Custom_5.conf) |
| `Emby/Emby_Custom.conf` | 6 | [jsDelivr 加速](https://fastly.jsdelivr.net/gh/yudong820/Flclash-rule@main/OpenClash/Emby/Emby_Custom.conf) · [GitHub Raw](https://raw.githubusercontent.com/yudong820/Flclash-rule/main/OpenClash/Emby/Emby_Custom.conf) |

### 导入方式（以下四种任选其一，应用前请先备份配置）

1. **方式一：进阶版参数化直链订阅（多机场 + 私有 DoH + Emby，更新模板不丢本地隐私参数）**
   - 在 OpenClash「配置管理」上传或直链订阅 `Chunlion_7_Gemini.yaml`（保持原文件名，路径为 `/etc/openclash/config/Chunlion_7_Gemini.yaml`，YAML 内 `proxy-providers: {}` 无需手工编辑）。
   - 在运行状态页顶部 **「覆写模块」** 订阅或导入以下 `.conf`，且**全部仅匹配 `/etc/openclash/config/Chunlion_7_Gemini.yaml`**：
     - `Chunlion_7_Gemini.conf`：参数留空；
     - `Multi_Sub_Param.conf`（必选，停用其他 `Multi_Sub` 模块）：点击齿轮 → 参数（`param`）粘贴一整行 `SUB_NAME1=Airport1;SUB_URL1=https://...;SUB_NAME2=Airport2;SUB_URL2=https://...`（按模块内预设槽位填写全部名称与链接，英文分号分隔、不加引号、名称须唯一；本地副本可按需增删槽位）；
     - `Private_DoH_3_1_1.conf`（可选，无私有 DoH 则不启用，停用其他私有 DoH 模块）：参数填 `DOH_DOMAIN1=...;DOH_URL1=...;DOH_URL1B=...;DOH_URL1C=...;DOH_DOMAIN2=...;DOH_URL2=...;DOH_DOMAIN3=...;DOH_URL3=...`（域名不加 `+.` / `*.`，URL 不含 `#DIRECT`，模板自动补全）；
     - `Emby/Emby_Custom_1.conf` ～ `Emby_Custom.conf`（可选，按去重域名数只选 1 份）：参数填 `EMBY_DOMAIN1=...;EMBY_DOMAIN2=...`（主域名或专用子域，不含协议/端口/路径）。
   - 填参并开启模块开关后点击 **「重启」** 生效；后续远程更新 YAML / `.conf` 时，OpenClash 会保留各模块条目中的本地 `param`（更新后仍建议复查）。
2. **方式二：轻量版直接导入静态 YAML（最省心，单/双机场推荐首选）**
   - 下载 `config-rule.yaml`，填写 `proxy-providers` 下 `Airport1` 的 `url`（保留外侧引号，勿改动 `health-check.url`）。
   - 上传到 OpenClash **配置管理** 并切换启用即可，**无需再加载同名 `.conf` 模块**。
   - 多订阅可取消第二个订阅块的整段注释（保留不同名称与前缀）；若服务商要求私有 DNS，可在 `dns` 下取消 `proxy-server-nameserver-policy` 示例注释并替换，请勿公开填写后的配置。
3. **方式三：轻量版模板 + 同名模块传参**
   - 将 `config-rule.yaml` **按原文件名**上传到 OpenClash「配置管理」（保留 `Airport1` 键名）。
   - 在 **「覆写模块」** 导入 `config-rule.conf` → **仅匹配这份 YAML** → 在参数（`param`）中必填 `SUB_URL1=https://你的订阅链接` → 开启开关并点击 **「重启」** 生效。
4. **方式四：纯覆写现有机场订阅**
   - 单独加载 `config-rule-overwrite.conf` 并**仅匹配目标订阅**（无需参数）。将替换策略组和规则、合并防泄露 DNS 并保留原有节点与私有 DoH；应用前请核实最终生效配置有可用的 `proxy-server-nameserver`。

### 本地编辑版补充模块与安全提醒
仅匹配当前正在使用的主配置文件，先替换所需占位符再启用对应模块（与上方参数化模块同类项**切勿同时启用**）：

- **`Multi_Sub.conf`**：本地编辑版，适用于追加第 2/3 个机场（`proxy-providers+`）。替换 `Airport2` 的 `url`，追加第 3 个取消 `Airport3` 下方 4 行注释；名称与节点前缀须唯一，勿重复添加。
- **`Emby_Custom.conf`**：本地编辑版，**仅配合进阶版 `Chunlion_7_Gemini.yaml` 使用**（轻量版 `config-rule.yaml` 没有 `Emby` 组，请勿启用）。将 `.invalid` 占位符替换为登录与播放域名，通过 `+rules:` 前置到 `Emby` 组。
- **`Private_DoH.conf`**：本地编辑版，按节点域名合并私有解析映射；填入真实参数后再启用并限定匹配同一目标配置。
- **切勿公开真实参数**：填有真实订阅链接、私有 DoH 域名/令牌或个人 Emby 域名的文件及参数仅限本机/路由器本地保存。局域网监听、混合端口认证和防火墙规则请在 OpenClash 插件中核对；如遇异常，停用新增模块并切回备份配置即可回退。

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
