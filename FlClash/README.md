# FlClash 分流配置

## 选择一套配置

- **轻量版** 打开 `config-rule.yaml`，填写 `proxy-providers` 下 `Airport1` 的 `url`。使用 26 个规则源、31 个策略组。
- **进阶版** 打开 `Chunlion_7_Gemini.yaml`，填写 `Provider1` 的 `url`。使用 64 个规则源、50 个策略组。适合需要稳定出口、倍率分组、家宽节点或 VoWiFi 的场景。

保留订阅地址外侧的引号，勿改动 `health-check.url`。多订阅可取消第二个订阅块的整段注释，保留不同的名称与前缀。若服务商要求私有 DNS，在 `dns` 下搜索 `proxy-server-nameserver-policy`，去掉示例三行的注释，换成服务商提供的节点域名和解析地址。`example.invalid` 仅为示例。请勿公开填写后的配置。

## 客户端导入方式

1. **使用 YAML** 填好链接，以本地文件方式添加一份配置，再切到规则模式。TUN 和端口交给客户端，保持局域网共享关闭。默认项已排到策略组列表开头，策略记录由 FlClash 管理。检查 DNS 覆写和追加系统 DNS，避免改变配置中的专用解析。
2. **使用脚本** 已有机场订阅时，可直接给原订阅绑定 `scripts/config-rule.js` 或 `scripts/Chunlion_7_Gemini.js`，两者任选其一。不要再叠加到成品 YAML。可在 `ruleOptionsEnable` 修改开关。链式家宽默认关闭，使用前需配置 `HOME_CHAIN_CONFIG`。脚本根据节点和开关生成分组，组数可能少于静态模板。仅在当前内核支持时启用 Smart。

如切换后异常，先取消新增脚本，再切回之前的配置。使用手机 VPN 或系统代理时请避免与其他应用同时接管网络。

## 出口和更新

- 默认使用「跨区故障转移」。应用会记住上次选择。若组里只有 REJECT，先检查订阅、节点名称和倍率筛选。轻量版可在「🌐 全部节点」、进阶版可在「手动选择」找回其他可用节点。
- AI 默认优先美国。只在愿意切换地区时选「AI应急故转」，候选顺序为美国、日本、新加坡。节点可连通不代表业务可用。自动和故转组排除能识别为高于 2 倍的节点，按流量计费的用户仍应核对线路。
- 「DNS主出口」和「DNS第二出口」都可能发送查询，默认可能选到相同节点。「规则更新」单独选路。引导包含直连的 Cloudflare DoT，无法访问时可删去 `default-nameserver` 列表里的 `tls://1.1.1.1:853`，保留其他有效上游。
- 节点按需每 900 秒测速，跨区组每 180 秒检查候选出口。规则源周期约为 24～61 小时，初次使用仍需下载。规则源与节点健康检查的 `interval` 以秒计。
- `my-ad.yaml` 只是可选规则源，默认关闭。若客户端允许访问内核工作目录，请将其放到可访问的位置，核对 `path`，再同时取消主 YAML 中 `my_custom_ad` 的两行注释。客户端自动管理规则缓存时应先确认路径有效。轻量版直接拦截，进阶版由 AdBlock 组控制。

原项目 [Flclash-rule](https://github.com/yudong820/Flclash-rule) · 进阶模板 [Chunlion](https://github.com/Chunlion/Clash_Rule-Set) · [Seven1echo](https://github.com/Seven1echo/Yaml)
