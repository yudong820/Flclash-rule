# 按客户端选择分流配置

三个目录都可以独立使用。解压后先进入对应的目录，再读其中的 README。每次只选一个主配置。

| 目录 | 适用环境 | 已有订阅时的可选方案 |
| --- | --- | --- |
| [BettBox](BettBox/README.md) | Mihomo 客户端 | 在原订阅上加载一份 `scripts/` 脚本 |
| [FlClash](FlClash/README.md) | Concord 客户端 | 在原订阅上加载一份 `scripts/` 脚本 |
| [OpenClash](OpenClash/README.md) | OpenWrt 路由器 | 使用本地覆写模块，只匹配目标配置 |

| 静态模板 | 适用场景 | 首个订阅 | 策略组 | 规则源 |
| --- | --- | --- | ---: | ---: |
| `config-rule.yaml` | 日常使用、较低资源开销 | `Airport1.url` | 31 | 26 |
| `Chunlion_7_Gemini.yaml` | 六地区分流、稳定出口、倍率和家宽筛选 | `Provider1.url` | 50 | 64 |

本包是通用模板，未嵌入个人订阅或私人解析器。需要专用解析时请按各目录说明填写。已经填好地址的个人配置请保留原件。切换前备份当前配置和策略选择，客户端与路由器同时接管流量时，应先确认设备是否已在路由器侧绕过。

## 验证范围

- 6 份主配置经过 Mihomo v1.19.36 配置检查。计入脚本输出、多个订阅、本地广告和模拟覆写等样例共 69 项。
- FlClash 两份主配置及样例经过 Concord v0.1.1.3 桌面、Android 配置检查，各 36 项。
- 四份 JS 另对静态节点、动态订阅源做了 264 项单开关测试。脚本使用本地 JavaScript 环境模拟执行。
- 检查不涉及真实机场、私人 DNS、客户端图形界面或路由器端模块命令，未实测网速、延迟和故障恢复。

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
