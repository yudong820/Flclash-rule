# OpenClash 通用模块 · 参数填写指南

两套主 YAML 都用同一份订阅模块。机场、DoH 地址、Emby 域名各自按需增减。数量变化时只更新对应模块的参数，不用换文件。Emby 仅适用于带 Emby 组的进阶版。

## 第一次使用

1. 解压后在本机浏览器打开 `Parameters.html`。页面离线运行，切换标签页可以保留当前页面里的输入，关闭前请另行妥善备份。示例链接不提供真实服务。
2. 上传主 YAML 或订阅它的原文链接，保留原文件名。将同名主 CONF 及需要的功能模块分别添加为覆写模块。主 YAML 和同名主 CONF 均不填写个人信息。
3. 仅匹配当前主配置。进阶版路径为 `/etc/openclash/config/Chunlion_7_Gemini.yaml`，轻量版为 `/etc/openclash/config/config-rule.yaml`。不要选择全部配置。
4. 在生成器对应页填写多行，复制生成的**整行参数**到该模块齿轮下的「参数（param）」栏。不能直接粘贴多行原始输入。不要删掉引号、空格、星号或方括号。没有使用的功能请关闭对应模块。
5. 更新前备份。应用可能短暂断网，应用后检查提供者数量、节点前缀、DNS 和 Emby 组。异常时恢复之前的整套配置和参数。

| 功能 | 唯一模块文件 | 参数 |
| --- | --- | --- |
| 机场，必选 | `Multi_Sub_.conf` | `OC_SUBS` 保存多个名称、订阅地址与前缀 |
| 节点解析，按需 | `Private_DoH.conf` | `OC_DOH` 保存域名与解析器列表，`OC_HOSTS` 保存可选固定地址 |
| Emby，按需 | `Emby_Custom.conf` | `OC_EMBY` 保存多条域名或独享 IP 规则 |

## 从旧版迁移

先备份旧模块的参数，再切换链接。依次把旧的 `SUB_NAME1=…;SUB_URL1=…`、`DOH_DOMAIN1=…;DOH_URL1=…`、`EMBY_DOMAIN1=…` 分别粘贴到生成器对应页，可识别连续或不连续的编号和 DoH 地址后缀 B、C 等。旧版每个用途有多份时，先整理到同一页，避免同名键。新文件不能直接使用旧编号参数。可按「还原为多行」将旧编号参数或本页生成的整行参数转换成便于增删的多行内容。完成转换后停用旧模块，每个用途只启用一份。

使用远程更新时，上传的是无个人信息的模板。订阅地址要返回文件原文。ZIP、文档页和 HTML 工具不能作为模块链接。不要把真实参数放入仓库。继续使用同一模块条目，更新后复查参数。若从他人处取得整行参数，请先检查内容，避免导入未知配置。

## 机场订阅

每行填写 `名称=订阅地址`。至少一行，名称不能重复，建议避免地区或倍率关键词。名称也用作节点前缀。保留 `proxy-providers!` 完整替换、独立锚点和原有健康检查设置。

```text
Alpha=https://one.example.invalid/sub?token=TOKEN_A
Beta=https://two.example.invalid/sub?token=TOKEN_B
```

生成的单行参数示例

```text
OC_SUBS={"Alpha": {<<: *PR, url: "https://one.example.invalid/sub?token=TOKEN_A", override: {additional-prefix: "Alpha "}}, "Beta": {<<: *PR, url: "https://two.example.invalid/sub?token=TOKEN_B", override: {additional-prefix: "Beta "}}}
```

## 私有 DoH

每行填写 `节点服务器域名后缀=解析地址`。同一个后缀有多个地址时重复写该后缀，生成器会合并列表。自动补齐 `+.` 和 `#DIRECT`。规则根据节点主机名匹配，未命中的节点继续使用主配置的节点 DNS。机场数量与解析器数量相互独立。

```text
node-a.example.invalid=https://dns1.example.invalid/dns-query/TOKEN_A
node-a.example.invalid=https://dns2.example.invalid/dns-query/TOKEN_B
node-b.example.invalid=https://dns3.example.invalid/dns-query/TOKEN_C
```

生成的单行参数示例。无固定 IP 时保留 `OC_HOSTS={}`。服务商明确指定固定地址时，在生成器的固定地址栏按行填写 `解析器主机名=IP`。

```text
OC_DOH={"+.node-a.example.invalid":["https://dns1.example.invalid/dns-query/TOKEN_A#DIRECT","https://dns2.example.invalid/dns-query/TOKEN_B#DIRECT"],"+.node-b.example.invalid":["https://dns3.example.invalid/dns-query/TOKEN_C#DIRECT"]};OC_HOSTS={}
```

## Emby 分流

每行一个域名，匹配该域及下级域名。共享主域时只填媒体专属子域。登录、播放及独享 CDN 域名均可添加。独享 IP 也可单独写成 `203.0.113.10/32` 或 `2001:db8::10/128`。规则前置并沿用原有 Emby 组。

```text
media-a.example.invalid
media-b.example.invalid
```

生成的单行参数示例

```text
OC_EMBY=["DOMAIN-SUFFIX,media-a.example.invalid,Emby","DOMAIN-SUFFIX,media-b.example.invalid,Emby"]
```

## 使用边界

- 模板没有按条数预留固定槽位，实际可填规模受插件、浏览器与系统参数长度限制。较长的参数请在保存后重新打开核对完整性。
- 填写真实地址时使用完整 URL。英文分号是模块参数分隔符，链接中的字面分号、单引号、空格等请使用服务商支持的 URL 编码。不要对整条链接二次编码。
- 离线页面不会向网络发送数据。生成的文本及剪贴板中可能含令牌，请避免公开。移交给他人的应是原始模板。
- 适配 OpenClash v0.48.002 的[参数读取](https://github.com/vernesong/OpenClash/blob/v0.48.002/luci-app-openclash/root/etc/init.d/openclash#L3192-L3208)与 [YAML 变量展开](https://github.com/vernesong/OpenClash/blob/v0.48.002/luci-app-openclash/root/etc/init.d/openclash#L3405-L3415)。
