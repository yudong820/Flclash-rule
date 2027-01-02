# OpenClash 本地覆写填写指南

**只需要机场订阅时，只改 [Multi_Sub_.conf](Multi_Sub_.conf) 一份文件。** 所有模块的「环境变量」都留空。主 YAML 和同名主 CONF 不填私人链接。公共 DNS、规则下载、测速和 SVG 图标地址保持原样。

## 1. 机场订阅

修改 `proxy-providers!:` 下方的机场名称、完整订阅链接和节点前缀。上方 `health-check` 的 `url` 用于测速，保留原值。两个机场的写法如下，保留文件顶部的 `[YAML]` 和公共锚点。

```yaml
proxy-providers!:
  Alpha:
    <<: *Anchor_PR
    url: 'https://one.example.invalid/sub?token=TOKEN_A'
    override: {additional-prefix: 'Alpha '}
  Beta:
    <<: *Anchor_PR
    url: 'https://two.example.invalid/sub?token=TOKEN_B'
    override: {additional-prefix: 'Beta '}
```

名称不能重复，前缀末尾的空格用于分隔节点名。把实际的完整订阅链接放进单引号。预留一个启用示例和六个注释示例，需要几个就启用几个。去掉每行最左侧的 `#`，保留后面的空格。也可复制一个机场的四行，继续添加。所有未注释的示例值均要替换，未使用的条目整段删除或保留注释。

## 2. 私有 DoH（可选）

在 [Private_DoH.conf](Private_DoH.conf) 的 `proxy-server-nameserver-policy+:` 下方填写原有域名及 DoH 列表。域名保留 `+.`，地址保留末尾的 `#DIRECT`。同一个节点域名只写一次，多个地址在下面分行列出。

```yaml
dns:
  proxy-server-nameserver-policy+:
    '+.node-a.example.invalid':
      - 'https://dns1.example.invalid/dns-query/TOKEN_A#DIRECT'
      - 'https://dns2.example.invalid/dns-query/TOKEN_B#DIRECT'
    '+.node-b.example.invalid':
      - 'https://dns3.example.invalid/dns-query#DIRECT'
```

若三组地址数分别为 3、1、1，取消文件中第一组后两个地址、第二组和第三组的行首注释，再替换域名和完整地址。未使用私有解析的机场不用填写。仅在服务商要求固定 IP 时启用文件底部的 `hosts+` 并替换示例。

## 3. Emby（仅进阶版，可选）

在 [Emby_Custom.conf](Emby_Custom.conf) 中每个域名添加一行 `DOMAIN-SUFFIX`，保留末尾的 `Emby`。主域名会覆盖全部子域，只需要某个子域时直接填该子域，不加协议、端口或路径。没有独享 IP 时不要启用 IP 示例。

## 4. 导入与更新

1. 备份当前可用配置。选择进阶版 `Chunlion_7_Gemini.yaml` 或轻量版 `config-rule.yaml`，保留原文件名，搭配同名主 CONF。主模板可继续订阅原文链接。
2. 在「覆写模块」中添加「本地模块」，上传填好的个人 CONF。只匹配选中的主 YAML。停用旧版同类模块，避免重复覆写。无需安装解析片段。若曾自行加装旧逐行版片段，请先备份，再仅移除当时手动加入的片段。
3. 启用同名主 CONF 和 `Multi_Sub_.conf`，按需启用私有 DoH 和 Emby。应用可能短暂断线。之后核对提供者数量、节点前缀、私有解析列表和 Emby 规则。
4. 更新主模板时保留已填写的本地模块，不要用占位文件覆盖它们。不要公开填有订阅、Token 的 CONF、备份或合并后的运行配置。
