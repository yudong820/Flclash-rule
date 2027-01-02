# OpenClash 逐行参数填写指南

**首次使用先接入一次本地解析片段。** 三个 CONF 标记要启用的功能，片段负责读取编号参数并生成临时配置。只上传 CONF、只填示例或没有有效 SUB 时，这套空模板无法提供机场节点。如不允许设备执行自定义脚本，请继续使用上一版。

## 面板怎么填

在对应模块点齿轮 →「环境变量」→「添加参数」。下表每行对应面板的一行。左栏只填 Key，右栏只填 Value。示例的域名、地址和 Token 均为占位符，请在本地替换。

| 模块 | 左栏 Key | 右栏 Value |
| --- | --- | --- |
| Multi_Sub_.conf | `SUB1` | `Alpha\|https://one.example.invalid/sub?token=TOKEN_A` |
| Multi_Sub_.conf | `SUB2` | `Beta\|https://two.example.invalid/sub?token=TOKEN_B` |
| Private_DoH.conf | `DOH1` | `node-a.example.invalid\|https://dns1.example.invalid/dns-query/TOKEN_A` |
| Private_DoH.conf | `DOH2` | `node-a.example.invalid\|https://dns2.example.invalid/dns-query/TOKEN_B` |
| Private_DoH.conf | `DOH3` | `node-b.example.invalid\|https://dns3.example.invalid/dns-query/TOKEN_C` |
| Private_DoH.conf | `HOST1` | `dns1.example.invalid\|192.0.2.10` |
| Emby_Custom.conf | `EMBY1` | `media-a.example.invalid` |
| Emby_Custom.conf | `EMBY2` | `media-b.example.invalid` |

**[从纯文本示例复制](EXAMPLES.txt)**。分隔符是半角竖线 `|`，只写一个，不加反斜线。不要在右栏加 Key、引号或等号前缀。链接自带的 `=` 和 `&` 原样保留。英文分号会分隔环境变量，链接中的分号、竖线、引号和空格应按服务商要求进行 URL 编码。不要把真实链接或 Token 放到公开仓库。

- 各类 Key 独立使用大写前缀和正整数，不写前导零。允许只填 SUB1 和 SUB3。没有固定槽位上限，仍受设备环境变量和面板容量限制。不要在其他模块复用相同 Key。
- 空值、纯空白、未添加的行、残缺行和本包示例会跳过。面板若不允许保存空行，直接删掉该行。删除不再使用的旧 Key，避免旧值继续生效。没有固定 IP 无需填 `{}`。
- **机场**填写 `名称|完整订阅链接`。至少一条有效订阅。名称用中文、字母、数字、短横线或下划线，避开策略组名和保留名。用 HTTP 或 HTTPS 地址，优先 HTTPS。名称或链接重复时按编号保留第一条。有效列表完整替换提供者，沿用原节点前缀、过滤、每天更新与 900 秒按需健康检查。零条有效订阅时保留输入模板的提供者表，本包模板的该表为空。
- **私有 DoH** 填写 `节点服务器域名后缀|完整 HTTPS 地址`。左边是节点服务器的域名后缀。相同后缀的多个地址分行填，自动去重、合并、补齐 `+.` 和 `#DIRECT`。保留其余 DNS 策略。同一后缀的原列表由本模块替换。没有私有解析的机场无需占行。可选 HOST 行填写 `解析器主机名|固定 IP`，仅在服务商提供固定 IP 时使用。
- **Emby** 只用于进阶版，填主域名或专用子域名，不带协议、端口或路径。每行生成一条前置 DOMAIN-SUFFIX 规则，匹配本域及其子域，复用原 Emby 组。也可单独填独享 IPv4 加 /32 或 IPv6 加 /128，勿填共享 CDN。空白时不新增规则。

## 首次接入

1. 先备份当前可用配置、模块参数和内置覆写原文。应用配置可能导致短暂断线，请选择方便恢复的时间。此版按 OpenClash v0.48.002 的普通明文模板设计，未经设备运行验证。
2. 选择进阶版 `Chunlion_7_Gemini.yaml` 或轻量版 `config-rule.yaml`，保留大小写和文件名，搭配同名 CONF。主 YAML 和主 CONF 均无需个人参数。模板和 CONF 可以订阅原文链接。不要混用 `config-rule-overwrite.conf`。
3. 在「覆写模块」中打开内置 `openclash_custom_overwrite.sh`，确认已有 `CONFIG_FILE="$1"` 或等效接收配置路径的代码。审阅 [LOCAL_OVERWRITE.txt](LOCAL_OVERWRITE.txt)，把 BEGIN 到 END 全段原样粘贴到文件末尾的 `exit 0` **之前**，保留原有代码。若无末尾退出行，放到正常执行路径末尾。保留 LF 换行，结束标记 `OC_ROW_RUBY` 须独占一行且顶格。只加一次，切勿作为普通 CONF 订阅或在电脑终端运行。
4. 启用同名主 CONF、`Multi_Sub_.conf` 和需要的可选模块，全部只匹配选中的主 YAML，例如 `/etc/openclash/config/Chunlion_7_Gemini.yaml`。停用旧版同类模块。保存各模块参数，重新打开检查有无截断。内置片段只处理这两种文件名的临时副本，并检查模块标记。
5. 准备好至少一条有效订阅后再应用。若快速启动复用了上次结果，需要完整重载才会重新生成。检查 OpenClash 日志里的 `OC-ROWS`，例如 `SUB=2 DOH=3 HOST=0 EMBY=2`。计数是本次生成的提供者数、解析地址数、固定主机数、前置规则数，不能证明地址可用。再核对面板提供者数量、节点前缀和运行配置的 DNS、规则。不要公开运行配置或包含凭据的截图。
6. 无计数时检查文件名、模块匹配、片段位置、版本和是否完整重载。计数为零时检查编号、竖线、占位符及重复值。若订阅缺失或出现异常，恢复备份的内置覆写、旧模块和旧参数并切回原配置。更新插件后复查内置片段是否保留。

## 旧版迁移与离线生成器

直接按上表填即可，无需打开 HTML。可选的 [Parameters.html](Parameters.html) 在浏览器本地执行页面脚本，按模块选择标签页。在输入框中每行粘贴一个 Value，按需在固定地址栏填 HOST 内容。点「复制 Key」粘到左栏，再点「复制 Value」粘到同一行右栏。生成器从 1 重新编号，追加时检查已有编号。不要将生成器或本地片段作为远程模块链接。

旧版聚合参数可将原来的 Key 和 Value 用等号连接后粘贴到对应页。机场用 `OC_SUBS=…`，私有解析用 `OC_DOH=…;OC_HOSTS={}`（有固定地址时换成原映射），媒体用 `OC_EMBY=…`。支持原生成器格式，若手改过映射，请按表手动拆分。点「还原为多行」可编辑。迁移后移除旧 Key。模块原文更新时保留本地参数并复查，切勿把真实值直接写进远程 CONF。

实现依据见 OpenClash v0.48.002 的[环境变量导出](https://github.com/vernesong/OpenClash/blob/v0.48.002/luci-app-openclash/root/etc/init.d/openclash#L3192-L3208)和[内置覆写调用顺序](https://github.com/vernesong/OpenClash/blob/v0.48.002/luci-app-openclash/root/etc/init.d/openclash#L3599-L3609)。
