const Compatible_With_Bettbox = {
  ruleOptionsEnable: true,
  policyGroupOptions: [
    'FCM',
    'YouTube',
    'Google',
    'AI',
    'GitHub',
    'Microsoft',
    'Apple',
    'Telegram',
    'Steam',
    'TikTok',
    'Twitter',
    'Meta',
    'Line',
    'Netflix',
    'Emby',
    'PikPak',
    'Spotify',
    'Crypto',
    'PayPal',
    'Patreon',
    'EHentai',
    'AdBlock',
    '香港',
    '日本',
    '美国',
    '新加坡',
    '台湾',
    '欧洲',
  ],
};

/**
 * FlClash & BettBox 深度适配进阶覆写脚本（Chunlion_7_Gemini 版）
 * 项目地址：https://github.com/yudong820/Flclash-rule
 * 上游模板：https://github.com/Chunlion/Clash_Rule-Set | https://github.com/Seven1echo/Yaml
 * ------------------------------------------------------------------
 * 基于去敏后的 Chunlion_7_Gemini.yaml，结合 FlClash（Concord）与 BettBox 源码深度适配：
 *   - 首行 2000 字符内声明 Compatible_With_Bettbox + policyGroupOptions，原生支持 BettBox 图形化开关分类
 *   - 顶层声明 serviceConfigs，BettBox 自动提取 SVG 图标渲染到脚本选项面板
 *   - 全文不使用动态时间/随机函数，满足 BettBox volatile=false 缓存加速条件
 *   - 自动保留 BettBox 的 x-node-dns 与 FlClash 订阅自带的私有节点 DNS / hosts
 *   - 6 地区自动测速 + 低倍率 / 高倍率 / 家宽 / 负载均衡 / 其他节点分类，自动排除 >2x 节点
 *   - 内置 WebRTC（STUN/TURN）防泄露、境外 QUIC 屏蔽与 Tailscale 直连放行
 *   - 不触碰客户端托管的端口/面板/TUN 栈键，移除 Concord 告警键，MATCH 置于末尾零告警
 *
 * 使用方法：
 *   - FlClash：配置 → 选中订阅 → 编辑 → 扩展模式选「脚本」→ 导入本脚本
 *   - BettBox：设置 → 高级设置 → 脚本 → 添加本脚本 → 配置 → 覆写选「脚本」
 *
 * 客户端 DNS 设置提醒：
 *   - FlClash v0.9+：网络 →「DNS 覆写项」保持留空
 *   - BettBox：设置 → 网络 → 关闭「覆写 DNS」与「追加系统 DNS」
 */

const ruleOptionsEnable = {
  // ── 应用分流策略组（BettBox 一级面板展示）──
  FCM: true,
  YouTube: true,
  Google: true,
  AI: true,
  GitHub: true,
  Microsoft: true,
  Apple: true,
  Telegram: true,
  Steam: true,
  TikTok: true,
  Twitter: true,
  Meta: true,
  Line: true,
  Netflix: true,
  Emby: true,
  PikPak: true,
  Spotify: true,
  Crypto: true,
  PayPal: true,
  Patreon: true,
  EHentai: true,
  AdBlock: true,

  // ── 地区自动测速组（BettBox 一级面板展示）──
  香港: true,
  日本: true,
  美国: true,
  新加坡: true,
  台湾: true,
  欧洲: true,

  // ── 进阶节点与网络功能（BettBox 自动归入「其他设置」二级菜单）──
  极简国内外分流模式: false,
  生成高低倍率组: true,
  生成家宽节点组: true,
  启用负载均衡组: true,
  过滤非地区节点: true,
  启用VoWiFi分流: true,
  启用Tailscale直连: true,
  启用WebRTC防泄露: true,
  屏蔽境外QUIC: true,
  启用链式家宽落地: false, // 开启后请在下方 HOME_CHAIN_CONFIG 填入家宽节点、家宽订阅或节点名关键词
  启用Concord智能选路: false, // 仅 FlClash v0.9.6+ Concord 内核可用（开启后测速组改用 type: smart）
  规则集使用GitHub直连: false, // false 使用 fastly.jsdelivr.net，true 切换为 raw.githubusercontent.com
  覆盖DNS配置: true,
  覆盖嗅探配置: true,
};

// ================================================================
// 可选：链式家宽落地配置（需将上方「启用链式家宽落地」设为 true）
// 流量路径：本机 → 🚀 前置中转（机场节点） → 🏠 链式家宽落地 → 目标网站
// 支持三种接入方式（可任选其一或混用）；切勿将真实账号密码或订阅链接提交到公开仓库！
// ================================================================
const HOME_CHAIN_CONFIG = {
  frontGroupName: '🚀 前置中转',
  landingGroupName: '🏠 链式家宽落地',
  // 方式 A：单条或多条静态家宽（支持 socks5 / http / ss / trojan / vless / vmess 等标准 Clash 节点）
  // 取消下方注释并替换为真实 IP、端口、账号密码即可：
  nodes: [
    // {
    //   name: '🏠 美国静态家宽',
    //   type: 'socks5',          // 或 'http' / 'ss' / 'trojan' / 'vless' / 'vmess'
    //   server: '1.2.3.4',
    //   port: 10808,
    //   username: '你的账号',     // 无密码时可删除 username 与 password 两行
    //   password: '你的密码',
    //   udp: false,              // 家宽商明确支持 UDP 再改为 true
    // },
  ],
  // 方式 B：整份家宽订阅链接（通过 proxy-providers 自动套上前置中转）
  providerUrl: '',
  providerName: 'HomeIP_Landing',
  providerPrefix: '🏠家宽落地 ',
  // 方式 C：若家宽节点已存在当前订阅或 BettBox 合并订阅中，填节点名正则关键词（如 '静态家宽|住宅IP'）自动抽离并套上前置中转
  matchExistingPattern: '',
};

const TEST_URL = 'https://www.gstatic.com/generate_204';
const ICON_BASE = 'https://fastly.jsdelivr.net/gh/AIsouler/MyClash@main/Icons/svg/';

const APP_GROUP_SPECS = [
  { key: 'FCM', direct: true, def: '直连', icon: `${ICON_BASE}Fcm.svg` },
  { key: 'YouTube', direct: false, def: null, icon: `${ICON_BASE}YouTube.svg` },
  { key: 'Google', direct: false, def: null, icon: `${ICON_BASE}Google.svg` },
  { key: 'AI', direct: false, def: '美国自动', icon: `${ICON_BASE}OpenAI.svg` },
  { key: 'GitHub', direct: false, def: null, icon: `${ICON_BASE}GitHub.svg` },
  { key: 'Microsoft', direct: true, def: null, icon: `${ICON_BASE}Microsoft.svg` },
  { key: 'Apple', direct: true, def: null, icon: `${ICON_BASE}Apple.svg` },
  { key: 'Telegram', direct: false, def: null, icon: `${ICON_BASE}Telegram.svg` },
  { key: 'Steam', direct: true, def: null, icon: `${ICON_BASE}Steam.svg` },
  { key: 'TikTok', direct: false, def: '日本自动', icon: `${ICON_BASE}TikTok.svg` },
  { key: 'Twitter', direct: false, def: null, icon: `${ICON_BASE}Twitter.svg` },
  { key: 'Meta', direct: false, def: null, icon: `${ICON_BASE}Meta.svg` },
  { key: 'Line', direct: false, def: null, icon: `${ICON_BASE}Line.svg` },
  { key: 'Netflix', direct: false, def: null, icon: `${ICON_BASE}Netflix.svg` },
  { key: 'Emby', direct: true, def: null, icon: `${ICON_BASE}Emby.svg` },
  { key: 'PikPak', direct: true, def: null, icon: `${ICON_BASE}PikPak.svg` },
  { key: 'Spotify', direct: true, def: null, icon: `${ICON_BASE}Spotify.svg` },
  { key: 'Crypto', direct: false, def: '日本自动', icon: `${ICON_BASE}Bitcoin.svg` },
  { key: 'PayPal', direct: false, def: '美国自动', icon: `${ICON_BASE}PayPal.svg` },
  { key: 'Patreon', direct: false, def: '香港自动', icon: `${ICON_BASE}Patreon.svg` },
  { key: 'EHentai', direct: true, def: '美国自动', icon: `${ICON_BASE}EHentai.svg` },
];

const REGION_DEFS = [
  {
    optKey: '香港',
    name: '香港自动',
    icon: `${ICON_BASE}HongKong.svg`,
    filter: "(?i)香港|港区|港服|🇭🇰|(?:^|[^a-z0-9])HK(?:$|[^a-z])|Hong[ _-]?Kong|\\bHKG\\b|\\bHKT\\b|\\bHKBN\\b",
    regex: /香港|港区|港服|🇭🇰|(?:^|[^a-z0-9])HK(?:$|[^a-z])|Hong[ _-]?Kong|\bHKG\b|\bHKT\b|\bHKBN\b/i,
  },
  {
    optKey: '日本',
    name: '日本自动',
    icon: `${ICON_BASE}Japan.svg`,
    filter: "(?i)日本|东京|大阪|日区|日服|🇯🇵|(?:^|[^a-z0-9])JP(?:$|[^a-z])|Japan|Tokyo|Osaka|Fukuoka|\\bTYO\\b|\\bOSA\\b|\\bNRT\\b|\\bHND\\b|\\bKIX\\b|\\bCTS\\b|\\bFUK\\b",
    regex: /日本|东京|大阪|日区|日服|🇯🇵|(?:^|[^a-z0-9])JP(?:$|[^a-z])|Japan|Tokyo|Osaka|Fukuoka|\bTYO\b|\bOSA\b|\bNRT\b|\bHND\b|\bKIX\b|\bCTS\b|\bFUK\b/i,
  },
  {
    optKey: '美国',
    name: '美国自动',
    icon: `${ICON_BASE}America.svg`,
    filter: "(?i)美国|美区|美服|洛杉矶|洛杉磯|硅谷|西雅图|美國|🇺🇸|🇺🇲|(?:^|[^a-z0-9])US(?:$|[^a-z])|\\bUSA\\b|United[ _-]?States|\\bSJC\\b|\\bJFK\\b|\\bLAX\\b|\\bORD\\b|\\bATL\\b|\\bDFW\\b|\\bSFO\\b|\\bMIA\\b|\\bSEA\\b|\\bIAD\\b",
    regex: /美国|美区|美服|洛杉矶|洛杉磯|硅谷|西雅图|美國|🇺🇸|🇺🇲|(?:^|[^a-z0-9])US(?:$|[^a-z])|\bUSA\b|United[ _-]?States|\bSJC\b|\bJFK\b|\bLAX\b|\bORD\b|\bATL\b|\bDFW\b|\bSFO\b|\bMIA\b|\bSEA\b|\bIAD\b/i,
  },
  {
    optKey: '新加坡',
    name: '新加坡自动',
    icon: `${ICON_BASE}Singapore.svg`,
    filter: "(?i)新加坡|狮城|獅城|🇸🇬|(?:^|[^a-z0-9])SG(?:$|[^a-z])|Singapore|\\bSGP\\b|\\bSIN\\b|\\bXSP\\b",
    regex: /新加坡|狮城|獅城|🇸🇬|(?:^|[^a-z0-9])SG(?:$|[^a-z])|Singapore|\bSGP\b|\bSIN\b|\bXSP\b/i,
  },
  {
    optKey: '台湾',
    name: '台湾自动',
    icon: `${ICON_BASE}Taiwan.svg`,
    filter: "(?i)台湾|台区|台灣|🇹🇼|(?:^|[^a-z0-9])TW(?:$|[^a-z])|\\bTPE\\b|\\bTSA\\b|\\bKHH\\b|Taiwan|Taipei|Kaohsiung",
    regex: /台湾|台区|台灣|🇹🇼|(?:^|[^a-z0-9])TW(?:$|[^a-z])|\bTPE\b|\bTSA\b|\bKHH\b|Taiwan|Taipei|Kaohsiung/i,
  },
  {
    optKey: '欧洲',
    name: '欧洲自动',
    icon: `${ICON_BASE}Global.svg`,
    filter:
      '(?i)欧洲|歐洲|🇪🇺|\\bEurope\\b|\\bEU\\b|奥地利|比利时|保加利亚|克罗地亚|塞浦路斯|捷克|丹麦|爱沙尼亚|芬兰|法国|德国|希腊|匈牙利|爱尔兰|意大利|拉脱维亚|立陶宛|卢森堡|荷兰|波兰|葡萄牙|罗马尼亚|斯洛伐克|斯洛文尼亚|西班牙|瑞典|英国|London|United\\s?Kingdom|England|Germany|France|Netherlands|Amsterdam|Frankfurt|Paris|\\bLON\\b|\\bUK\\b|\\bGB\\b|\\bGBR\\b|🇧🇪|🇨🇿|🇩🇰|🇫🇮|🇫🇷|🇩🇪|🇮🇪|🇮🇹|🇱🇹|🇱🇺|🇳🇱|🇵🇱|🇸🇪|🇬🇧|\\bCDG\\b|\\bFRA\\b|\\bAMS\\b|\\bMAD\\b|\\bBCN\\b|\\bFCO\\b|\\bMUC\\b|\\bBRU\\b|\\bLHR\\b|\\bLGW\\b',
    regex:
      /欧洲|歐洲|🇪🇺|\bEurope\b|\bEU\b|奥地利|比利时|保加利亚|克罗地亚|塞浦路斯|捷克|丹麦|爱沙尼亚|芬兰|法国|德国|希腊|匈牙利|爱尔兰|意大利|拉脱维亚|立陶宛|卢森堡|荷兰|波兰|葡萄牙|罗马尼亚|斯洛伐克|斯洛文尼亚|西班牙|瑞典|英国|London|United\s?Kingdom|England|Germany|France|Netherlands|Amsterdam|Frankfurt|Paris|\bLON\b|\bUK\b|\bGB\b|\bGBR\b|🇧🇪|🇨🇿|🇩🇰|🇫🇮|🇫🇷|🇩🇪|🇮🇪|🇮🇹|🇱🇹|🇱🇺|🇳🇱|🇵🇱|🇸🇪|🇬🇧|\bCDG\b|\bFRA\b|\bAMS\b|\bMAD\b|\bBCN\b|\bFCO\b|\bMUC\b|\bBRU\b|\bLHR\b|\bLGW\b/i,
  },
];

// 供 BettBox script_options UI 自动提取每个开关对应的图标
const serviceConfigs = [].concat(
  APP_GROUP_SPECS.map((s) => ({ name: s.key, icon: s.icon })),
  [{ name: 'AdBlock', icon: `${ICON_BASE}AdBlock.svg` }],
  REGION_DEFS.map((r) => ({ name: r.optKey, icon: r.icon })),
  [
    { name: '生成家宽节点组', icon: `${ICON_BASE}Home.svg` },
    { name: '启用链式家宽落地', icon: `${ICON_BASE}Home.svg` },
    { name: '启用负载均衡组', icon: `${ICON_BASE}RoundRobin.svg` },
    { name: '启用VoWiFi分流', icon: `${ICON_BASE}Fcm.svg` },
    { name: '启用Concord智能选路', icon: `${ICON_BASE}Smart.svg` },
  ]
);

const INVISIBLE_CHARS_REGEX = /[\u200B\u200E\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;
const INFO_NODE_FILTER =
  '群|返利|邀请|客服|工单|官网|网站|网址|邮箱|订阅|套餐|流量|到期|过期|剩余|重置|通知|更新|作者|频道|获取|下次|版本|官址|已用|联系|贩卖|倒卖|地址|说明|教程|关注|加入|http|expire|traffic|reset|subscription|remaining|used|total|email|panel|channel|author';
const INFO_NODE_REGEX = new RegExp(INFO_NODE_FILTER, 'i');

const HOME_FILTER = '(?i)家宽|🏠|家庭宽带|宽带|住宅|民宅|\\bResidential\\b|\\bHome\\b|\\bISP\\b|Broadband';
const HOME_REGEX = /家宽|🏠|家庭宽带|宽带|住宅|民宅|\bResidential\b|\bHome\b|\bISP\b|Broadband/i;

// 仅在订阅使用未展开的 proxy-providers 时交给内核筛选
const RATE_ABOVE_2X_PATTERN =
  '(?i)(?:(?<![0-9.])0*(?:(?:[3-9][0-9]*|[12][0-9]+)(?:\\.[0-9]+)?|2\\.[0-9]*[1-9][0-9]*)\\s*(?:倍|[*×✕✖⨯⨉x](?:(?![A-Za-z0-9])|(?=VIP|IPLC|IEPL|BGP|专线)))|(?<![A-Za-z0-9.])[*×✕✖⨯⨉x]\\s*0*(?:(?:[3-9][0-9]*|[12][0-9]+)(?:\\.[0-9]+)?|2\\.[0-9]*[1-9][0-9]*)(?![A-Za-z0-9.])|(?:倍率|倍数)\\s*[:：]?\\s*0*(?:(?:[3-9][0-9]*|[12][0-9]+)(?:\\.[0-9]+)?|2\\.[0-9]*[1-9][0-9]*)(?![0-9.]))';
const LOW_RATE_PATTERN =
  '(?i)(^(?!.*(?:剩|期)).*(?:(?<![\\d.])0(\\.[0-5]|[*×✕✖⨯⨉x倍]))|(?:[*×✕✖⨯⨉x]0)|^(?!.*(?:客户端|软件)).*下载|低倍|免费|(?<![A-Za-z])free(?![A-Za-z]))';

const UDP_OPTIONAL_TYPES = new Set([
  'ss',
  'ssr',
  'socks5',
  'vmess',
  'vless',
  'trojan',
  'wireguard',
  'gost-relay',
  'mieru',
  'anytls',
  'masque',
  'trusttunnel',
]);

const DIRECT_PROXIES = [
  { name: '🇨🇳 直连 | 双栈', type: 'direct' },
  { name: '🇨🇳 直连 | IPv4优先', type: 'direct', 'ip-version': 'ipv4-prefer' },
  { name: '🇨🇳 直连 | IPv6优先', type: 'direct', 'ip-version': 'ipv6-prefer' },
  { name: '🇨🇳 直连 | 仅IPv4', type: 'direct', 'ip-version': 'ipv4' },
  { name: '🇨🇳 直连 | 仅IPv6', type: 'direct', 'ip-version': 'ipv6' },
];

function cleanName(name) {
  return typeof name === 'string' ? name.replace(INVISIBLE_CHARS_REGEX, '').trim() : '';
}

function uniqueList(list) {
  const seen = new Set();
  const out = [];
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (item && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

// 纯 ES2020 倍率解析（无后行断言，跨所有 QuickJS 版本零兼容风险）
function extractMultiplier(name) {
  const text = cleanName(name);
  const patterns = [
    /(?:倍率|倍数)\s*[:：]?\s*(\d+(?:\.\d+)?)/i,
    /(?:^|[^\d.])(\d+(?:\.\d+)?)\s*(?:倍|[×✕✖⨯⨉]|[*x](?:(?![A-Za-z0-9])|(?=VIP|IPLC|IEPL|BGP|专线)))/i,
    /(?:^|[^A-Za-z0-9.])[*×✕✖⨯⨉x]\s*(\d+(?:\.\d+)?)(?![A-Za-z0-9.])/i,
  ];
  for (let i = 0; i < patterns.length; i++) {
    const m = text.match(patterns[i]);
    if (m) {
      const val = parseFloat(m[1]);
      if (!isNaN(val)) return val;
    }
  }
  return null;
}

function isRate2xPlus(name) {
  const m = extractMultiplier(name);
  return m !== null && m >= 2;
}

function isRateAbove2x(name) {
  const m = extractMultiplier(name);
  return m !== null && m > 2;
}

function isLowRate(name) {
  const text = cleanName(name);
  const m = extractMultiplier(text);
  if (m !== null && m <= 0.5 && !/[剩期]/.test(text)) return true;
  if (!/(?:客户端|软件)/.test(text) && /下载/.test(text)) return true;
  if (/低倍|免费|(?:^|[^A-Za-z])free(?:[^A-Za-z]|$)/i.test(text)) return true;
  return false;
}

function ghUrl(repo, branch, path) {
  if (ruleOptionsEnable.规则集使用GitHub直连) {
    return `https://raw.githubusercontent.com/${repo}/${branch}/${path}`;
  }
  return `https://fastly.jsdelivr.net/gh/${repo}@${branch}/${path}`;
}

function resolveDialerTarget(target, renameMap, proxyNameSet, singleMembers) {
  const seen = new Set();
  let current = target;
  while (current && !seen.has(current)) {
    seen.add(current);
    if (renameMap.has(current)) return renameMap.get(current);
    if (proxyNameSet.has(current)) return current;
    current = singleMembers.get(current);
  }
  return null;
}

function sanitizeProxies(config, reservedNames) {
  const rawProxies = Array.isArray(config.proxies) ? config.proxies : [];
  const rawNames = new Set();
  const usedNames = new Set();
  const renameMap = new Map();
  const proxies = [];

  for (let i = 0; i < rawProxies.length; i++) {
    const proxy = rawProxies[i];
    if (!proxy || typeof proxy !== 'object' || proxy.name == null) continue;
    const type = String(proxy.type || '').toLowerCase();
    const rawName = String(proxy.name);
    if (type === 'direct' || type === 'reject' || type === 'rematch' || rawNames.has(rawName)) {
      continue;
    }

    const matchable = cleanName(rawName);
    if (ruleOptionsEnable.过滤非地区节点 && INFO_NODE_REGEX.test(matchable)) {
      continue;
    }

    rawNames.add(rawName);
    let finalName = matchable || '节点';
    let suffix = 2;
    while (usedNames.has(finalName) || reservedNames.has(finalName)) {
      finalName = `${matchable || '节点'} ${suffix}`;
      suffix++;
    }
    if (finalName !== rawName) {
      renameMap.set(rawName, finalName);
    }
    usedNames.add(finalName);

    const needsUdp =
      proxy.udp == null &&
      ((UDP_OPTIONAL_TYPES.has(type) &&
        !(type === 'masque' && String(proxy.network || '').toLowerCase() === 'h3-l4proxy')) ||
        (type === 'snell' && Number(proxy.version) >= 3));

    if (finalName !== proxy.name || needsUdp) {
      const cloned = Object.assign({}, proxy, { name: finalName });
      if (needsUdp) cloned.udp = true;
      proxies.push(cloned);
    } else {
      proxies.push(proxy);
    }
  }

  // 修复并验证 dialer-proxy 链
  if (proxies.some((p) => p['dialer-proxy'] != null && p['dialer-proxy'] !== '')) {
    const singleMembers = new Map();
    const origGroups = Array.isArray(config['proxy-groups']) ? config['proxy-groups'] : [];
    for (let i = 0; i < origGroups.length; i++) {
      const g = origGroups[i];
      if (g && g.name != null && Array.isArray(g.proxies) && g.proxies.length === 1) {
        singleMembers.set(String(g.name), String(g.proxies[0]));
      }
    }

    let kept = [];
    for (let i = 0; i < proxies.length; i++) {
      const p = proxies[i];
      if (p['dialer-proxy'] == null || p['dialer-proxy'] === '') {
        kept.push(p);
        continue;
      }
      const target = resolveDialerTarget(
        String(p['dialer-proxy']),
        renameMap,
        usedNames,
        singleMembers
      );
      if (!target) continue;
      kept.push(
        target === p['dialer-proxy'] ? p : Object.assign({}, p, { 'dialer-proxy': target })
      );
    }
    while (true) {
      const validSet = new Set(kept.map((p) => p.name));
      const next = kept.filter((p) => !p['dialer-proxy'] || validSet.has(p['dialer-proxy']));
      if (next.length === kept.length) break;
      kept = next;
    }
    return kept;
  }

  return proxies;
}

const PUBLIC_DNS_HOSTS = new Set([
  '223.5.5.5', '223.6.6.6', '2400:3200::1', '2400:3200:baba::1',
  '119.29.29.29', '119.28.28.28', '182.254.116.116', '182.254.118.118',
  '1.12.12.12', '120.53.53.53', '2402:4e00::', '2402:4e00:1::',
  '114.114.114.114', '114.114.115.115', '180.76.76.76', '1.2.4.8', '210.2.4.8',
  '180.184.1.1', '180.184.2.2', '101.6.6.6', '101.101.101.101',
  '1.1.1.1', '1.0.0.1', '8.8.8.8', '8.8.4.4', '9.9.9.9', '149.112.112.112',
  '208.67.222.222', '208.67.220.220', '127.0.0.1', '::1', 'localhost', '0.0.0.0',
]);
const PUBLIC_DNS_KEYWORDS = [
  'alidns', 'doh.pub', 'dot.pub', 'dns.pub', 'dnspod', 'dns.baidu',
  'doh.360', 'dot.360', 'dns.360', 'onedns.net', 'tuna.tsinghua',
  'cloudflare-dns.com', 'dns.google', 'dns.quad9.net', 'opendns.com', 'dns.sb',
];

function isIpLiteral(host) {
  if (!host) return false;
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return true;
  return host.indexOf(':') !== -1;
}

function extractDnsHost(server) {
  let s = String(server || '').trim().toLowerCase();
  const hashIdx = s.indexOf('#');
  if (hashIdx !== -1) s = s.slice(0, hashIdx);
  const schemeIdx = s.indexOf('://');
  if (schemeIdx !== -1) s = s.slice(schemeIdx + 3);
  const slashIdx = s.indexOf('/');
  if (slashIdx !== -1) s = s.slice(0, slashIdx);
  const atIdx = s.lastIndexOf('@');
  if (atIdx !== -1) s = s.slice(atIdx + 1);
  if (s.startsWith('[')) {
    const end = s.indexOf(']');
    return end > 0 ? s.slice(1, end) : s;
  }
  const colonIdx = s.indexOf(':');
  return colonIdx !== -1 && s.indexOf(':', colonIdx + 1) === -1 ? s.slice(0, colonIdx) : s;
}

function isPublicDnsServer(server) {
  const s = String(server || '').trim().toLowerCase();
  if (!s || s === 'system' || s.startsWith('system://') || s.startsWith('dhcp://') || s.startsWith('rcode://')) {
    return true;
  }
  const host = extractDnsHost(s);
  if (!host || PUBLIC_DNS_HOSTS.has(host)) return true;
  for (let i = 0; i < PUBLIC_DNS_KEYWORDS.length; i++) {
    if (host.indexOf(PUBLIC_DNS_KEYWORDS[i]) !== -1) return true;
  }
  return false;
}

function normalizeDirectDns(server) {
  const raw = String(server || '').trim();
  if (!raw) return '';
  const hashIdx = raw.indexOf('#');
  const base = hashIdx === -1 ? raw : raw.slice(0, hashIdx).trim();
  if (!base) return '';
  const lower = base.toLowerCase();
  if (lower === 'system' || lower.startsWith('system://') || lower.startsWith('dhcp://') || lower.startsWith('rcode://')) {
    return base;
  }
  const params = [];
  if (hashIdx !== -1) {
    const parts = raw.slice(hashIdx + 1).split('&');
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i].trim();
      if (part && part.indexOf('=') !== -1) {
        params.push(part);
      }
    }
  }
  return params.length > 0 ? `${base}#DIRECT&${params.join('&')}` : `${base}#DIRECT`;
}

function toStringArray(val) {
  if (Array.isArray(val)) return val.map((v) => String(v || '').trim()).filter(Boolean);
  if (typeof val === 'string' && val.trim()) return [val.trim()];
  return [];
}

function collectNodeDomains(proxies, origHosts) {
  const domains = new Set();
  if (!Array.isArray(proxies)) return [];
  for (let i = 0; i < proxies.length; i++) {
    const p = proxies[i];
    if (!p || typeof p !== 'object') continue;
    const candidates = [];
    if (typeof p.server === 'string') candidates.push(p.server);
    if (Array.isArray(p.peers)) {
      for (let j = 0; j < p.peers.length; j++) {
        if (p.peers[j] && typeof p.peers[j].server === 'string') {
          candidates.push(p.peers[j].server);
        }
      }
    }
    for (let k = 0; k < candidates.length; k++) {
      const d = candidates[k].trim().toLowerCase();
      if (d && !isIpLiteral(d)) domains.add(d);
    }
  }
  // 若 hosts 将节点域名映射到另一个域名（CNAME），一并纳入节点域名集合
  if (origHosts && typeof origHosts === 'object') {
    const hostKeys = Object.keys(origHosts);
    const current = Array.from(domains);
    for (let i = 0; i < hostKeys.length; i++) {
      const pat = hostKeys[i];
      if (!current.some((d) => domainMatchesPattern(d, pat))) continue;
      const targets = toStringArray(origHosts[pat]);
      for (let j = 0; j < targets.length; j++) {
        const t = targets[j].toLowerCase();
        if (t && !isIpLiteral(t) && t.indexOf('/') === -1) domains.add(t);
      }
    }
  }
  return Array.from(domains);
}

function domainMatchesPattern(domain, pattern) {
  const p = String(pattern || '').trim().toLowerCase();
  if (!p || p.indexOf(':') !== -1) return false;
  if (p.startsWith('+.')) {
    const suf = p.slice(2);
    return domain === suf || domain.endsWith(`.${suf}`);
  }
  if (p.startsWith('.')) {
    return domain.endsWith(p);
  }
  if (p.indexOf('*') !== -1) {
    const escaped = p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^.]+');
    return new RegExp(`^${escaped}$`, 'i').test(domain);
  }
  return domain === p;
}

function mergeNodeDnsAndHosts(config, activeProxies) {
  const nodeDns =
    config['x-node-dns'] && typeof config['x-node-dns'] === 'object' ? config['x-node-dns'] : {};
  const origDns = config.dns && typeof config.dns === 'object' ? config.dns : {};
  const origHosts = config.hosts && typeof config.hosts === 'object' ? config.hosts : {};
  const nodeDomains = collectNodeDomains(activeProxies, origHosts);
  const origProxyNs = toStringArray(origDns['proxy-server-nameserver']);
  const origNs = toStringArray(origDns.nameserver);

  const proxyServerPolicy = {};
  const addPolicy = (pattern, servers) => {
    const cleaned = uniqueList(toStringArray(servers).map(normalizeDirectDns).filter(Boolean));
    if (cleaned.length > 0 && !proxyServerPolicy[pattern]) {
      proxyServerPolicy[pattern] = cleaned;
    }
  };

  // 1. 保留 BettBox 托管导出 x-node-dns 与订阅原有 proxy-server-nameserver-policy
  const explicitSources = [
    nodeDns['proxy-server-nameserver-policy'],
    origDns['proxy-server-nameserver-policy'],
  ];
  for (let s = 0; s < explicitSources.length; s++) {
    const src = explicitSources[s];
    if (!src || typeof src !== 'object') continue;
    const keys = Object.keys(src);
    for (let i = 0; i < keys.length; i++) {
      const parts = keys[i].split(',');
      for (let j = 0; j < parts.length; j++) {
        const pat = parts[j].trim();
        if (pat && pat.indexOf(':') === -1) addPolicy(pat, src[keys[i]]);
      }
    }
  }

  // 2. 保留订阅原有 nameserver-policy 中命中节点域名的私有策略
  if (origDns['nameserver-policy'] && typeof origDns['nameserver-policy'] === 'object') {
    const np = origDns['nameserver-policy'];
    const keys = Object.keys(np);
    for (let i = 0; i < keys.length; i++) {
      const servers = toStringArray(np[keys[i]]);
      const hasPrivate = servers.some((sv) => !isPublicDnsServer(sv));
      if (!hasPrivate && origProxyNs.length > 0) continue;
      const parts = keys[i].split(',');
      for (let j = 0; j < parts.length; j++) {
        const pat = parts[j].trim();
        if (!pat || pat.indexOf(':') !== -1) continue;
        if (nodeDomains.some((d) => domainMatchesPattern(d, pat))) {
          addPolicy(pat, servers);
        }
      }
    }
  }

  // 3. 自动提取订阅原 dns.proxy-server-nameserver（若空则回退 dns.nameserver）中的私有 DoH/DNS，
  //    并按节点域名写入 proxy-server-nameserver-policy（修复 BettBox 合并订阅 + 覆写脚本时私有 DoH 丢失导致超时）
  const fallbackSource = origProxyNs.length > 0 ? origProxyNs : origNs;
  const privateServers = uniqueList(
    fallbackSource.filter((sv) => !isPublicDnsServer(sv)).map(normalizeDirectDns).filter(Boolean)
  );
  if (privateServers.length > 0 && nodeDomains.length > 0) {
    const existingPatterns = Object.keys(proxyServerPolicy);
    for (let i = 0; i < nodeDomains.length; i++) {
      const d = nodeDomains[i];
      const alreadyCovered = existingPatterns.some((pat) => domainMatchesPattern(d, pat));
      if (!alreadyCovered) {
        proxyServerPolicy[d] = privateServers.slice();
      }
    }
  }

  // 4. 保留命中节点域名的 fake-ip-filter 与 hosts
  const extraFakeIpFilter = [].concat(
    Array.isArray(nodeDns['fake-ip-filter']) ? nodeDns['fake-ip-filter'] : [],
    Array.isArray(origDns['fake-ip-filter'])
      ? origDns['fake-ip-filter'].filter(
          (pat) => typeof pat === 'string' && nodeDomains.some((d) => domainMatchesPattern(d, pat))
        )
      : []
  );
  const mergedHosts = Object.assign({}, origHosts, nodeDns.hosts || {}, {
    'dns.alidns.com': ['223.5.5.5', '223.6.6.6'],
    'services.googleapis.cn': ['services.googleapis.com'],
  });

  return { proxyServerPolicy, privateServers, extraFakeIpFilter, mergedHosts };
}

function prepareHomeChain(config, cleanProxies, reservedNames) {
  const cfg = HOME_CHAIN_CONFIG || {};
  const frontGroupName = cfg.frontGroupName || '🚀 前置中转';
  const landingGroupName = cfg.landingGroupName || '🏠 链式家宽落地';
  const result = {
    active: false,
    frontGroupName,
    landingGroupName,
    extraChainProxies: [],
    landingNodeNames: [],
    hasChainProvider: false,
    providerName: cfg.providerName || 'HomeIP_Landing',
    remainingProxies: cleanProxies,
  };

  if (!ruleOptionsEnable.启用链式家宽落地) {
    return result;
  }

  const usedNames = new Set(reservedNames);
  for (let i = 0; i < cleanProxies.length; i++) usedNames.add(cleanProxies[i].name);

  // 方式 C：从现有订阅节点中按关键词抽离家宽落地节点（同时从前置池剔除，杜绝闭环死锁）
  const patternStr = typeof cfg.matchExistingPattern === 'string' ? cfg.matchExistingPattern.trim() : '';
  if (patternStr) {
    let matchRe = null;
    try {
      matchRe = new RegExp(patternStr, 'i');
    } catch (_err) {
      matchRe = null;
    }
    if (matchRe) {
      const rest = [];
      for (let i = 0; i < cleanProxies.length; i++) {
        const p = cleanProxies[i];
        if (matchRe.test(p.name)) {
          const cloned = Object.assign({}, p, { 'dialer-proxy': frontGroupName });
          result.extraChainProxies.push(cloned);
          result.landingNodeNames.push(cloned.name);
        } else {
          rest.push(p);
        }
      }
      result.remainingProxies = rest;
    }
  }

  // 方式 A：静态家宽节点（SOCKS5 / HTTP / SS / Trojan / VLESS / VMess 等）
  if (Array.isArray(cfg.nodes)) {
    for (let i = 0; i < cfg.nodes.length; i++) {
      const raw = cfg.nodes[i];
      if (!raw || typeof raw !== 'object' || !raw.type || !raw.server || !raw.port) continue;
      let nodeName = cleanName(raw.name || `🏠 家宽落地 ${i + 1}`);
      if (!nodeName) nodeName = `🏠 家宽落地 ${i + 1}`;
      if (usedNames.has(nodeName)) {
        let seq = 2;
        while (usedNames.has(`${nodeName} #${seq}`)) seq += 1;
        nodeName = `${nodeName} #${seq}`;
      }
      usedNames.add(nodeName);
      const node = Object.assign({}, raw, {
        name: nodeName,
        'dialer-proxy': raw['dialer-proxy'] || frontGroupName,
      });
      result.extraChainProxies.push(node);
      result.landingNodeNames.push(nodeName);
    }
  }

  // 方式 B：整份家宽订阅链接（proxy-providers）
  const pUrl = typeof cfg.providerUrl === 'string' ? cfg.providerUrl.trim() : '';
  if (/^https?:\/\//i.test(pUrl)) {
    if (!config['proxy-providers'] || typeof config['proxy-providers'] !== 'object') {
      config['proxy-providers'] = {};
    }
    config['proxy-providers'][result.providerName] = {
      type: 'http',
      url: pUrl,
      interval: 86400,
      proxy: 'DIRECT',
      'exclude-filter': `(?i)${INFO_NODE_FILTER}`,
      override: {
        'additional-prefix': cfg.providerPrefix || '🏠家宽落地 ',
        'dialer-proxy': frontGroupName,
      },
      'health-check': {
        enable: true,
        url: TEST_URL,
        interval: 900,
        timeout: 5000,
        lazy: true,
        'expected-status': '204',
      },
    };
    result.hasChainProvider = true;
  }

  result.active = result.landingNodeNames.length > 0 || result.hasChainProvider;
  return result;
}

// 使用分组出口探测跨区可用性。全量节点检测由地区组与订阅负责。
function makeCrossFallback(proxies) {
  return {
    name: '跨区故障转移',
    type: 'fallback',
    proxies,
    url: TEST_URL,
    'expected-status': '204',
    interval: 180,
    timeout: 5000,
    'max-failed-times': 3,
    'empty-fallback': 'REJECT',
    lazy: true,
  };
}

function main(config) {
  if (!config || typeof config !== 'object') {
    return config;
  }

  // 1. 移除废弃与会在 FlClash Concord 触发告警的键
  delete config['global-client-fingerprint'];
  delete config['external-ui'];
  delete config['external-ui-url'];

  // 2. 收集保留名称，清洗节点并检测 proxy-providers
  const minimalMode = !!ruleOptionsEnable.极简国内外分流模式;
  const crossEnabled = !minimalMode;
  const routeGroup = crossEnabled ? '跨区故障转移' : '默认代理';
  const dnsPrimaryGroup = crossEnabled ? 'DNS主出口' : '默认代理';
  const dnsSecondaryGroup = crossEnabled ? 'DNS第二出口' : '默认代理';
  const ruleUpdateGroup = crossEnabled ? '规则更新' : '默认代理';
  const reservedNames = new Set([
    '跨区故障转移',
    'DNS主出口',
    'DNS第二出口',
    '规则更新',
    '美国稳定',
    '日本稳定',
    'AI应急故转',
    'GLOBAL',
    'DIRECT',
    'REJECT',
    'REJECT-DROP',
    'PASS',
    'COMPATIBLE',
    'TAILSCALE',
    '默认代理',
    '手动选择',
    '自动选择',
    '负载均衡',
    '漏网之鱼',
    '直连',
    '低倍率节点',
    '低倍率节点-自动选择',
    '高倍率节点',
    '家宽节点',
    '家宽节点-自动选择',
    '其他节点',
    'Streaming',
    'Games',
    'VoWiFi',
    'AdBlock',
    HOME_CHAIN_CONFIG.frontGroupName,
    HOME_CHAIN_CONFIG.landingGroupName,
  ]);
  for (let i = 0; i < APP_GROUP_SPECS.length; i++) reservedNames.add(APP_GROUP_SPECS[i].key);
  for (let i = 0; i < REGION_DEFS.length; i++) reservedNames.add(REGION_DEFS[i].name);
  for (let i = 0; i < DIRECT_PROXIES.length; i++) reservedNames.add(DIRECT_PROXIES[i].name);

  const providerNames =
    config['proxy-providers'] && typeof config['proxy-providers'] === 'object'
      ? Object.keys(config['proxy-providers'])
      : [];
  const rawCleanProxies = sanitizeProxies(config, reservedNames);
  const homeChain = prepareHomeChain(config, rawCleanProxies, reservedNames);
  const cleanProxies = homeChain.remainingProxies;
  const allNodeNames = cleanProxies.map((p) => p.name);
  const normalRateNodeNames = allNodeNames.filter((n) => !isRateAbove2x(n));

  if (allNodeNames.length === 0 && providerNames.length === 0) {
    return config;
  }

  config.proxies = cleanProxies.concat(homeChain.extraChainProxies, DIRECT_PROXIES);

  // 3. 安全通用选项（不覆盖客户端托管的端口、allow-lan、external-controller 与 TUN 栈）
  config['tcp-concurrent'] = false;
  config['unified-delay'] = true;
  config['keep-alive-idle'] = 300;
  config['keep-alive-interval'] = 30;
  config.profile = Object.assign({}, config.profile, {
    'store-selected': true,
    'store-fake-ip': true,
  });

  // NTP 校时（write-to-system 恒为 false，避免 Android seccomp 与 Concord 告警）
  config.ntp = {
    enable: true,
    'write-to-system': false,
    server: 'time.apple.com',
    port: 123,
    interval: 30,
    'dialer-proxy': 'DIRECT',
  };

  // 4. TUN 兼容清理与 Tailscale 网段排除（保留客户端托管的 TUN 开关与栈）
  if (config.tun && typeof config.tun === 'object') {
    delete config.tun['auto-redirect'];
    delete config.tun['endpoint-independent-nat'];
    delete config.tun['route-exclude-address-set'];
  }
  if (ruleOptionsEnable.启用Tailscale直连) {
    const tunObj =
      config.tun && typeof config.tun === 'object' ? Object.assign({}, config.tun) : {};
    const existingExcludes = Array.isArray(tunObj['route-exclude-address'])
      ? tunObj['route-exclude-address']
      : [];
    tunObj['route-exclude-address'] = uniqueList(
      existingExcludes.concat(['100.64.0.0/10', 'fd7a:115c:a1e0::/48'])
    );
    config.tun = tunObj;
  }

  // 5. 嗅探配置
  if (ruleOptionsEnable.覆盖嗅探配置) {
    config.sniffer = {
      enable: true,
      'override-destination': false,
      'parse-pure-ip': true,
      'force-dns-mapping': true,
      sniff: {
        HTTP: { ports: ['80', '8080-8880'], 'override-destination': true },
        TLS: { ports: ['443', '8443'] },
        QUIC: { ports: ['443', '8443'] },
      },
      'force-domain': ['+.netflix.com', '+.nflxvideo.net', '+.media.dssott.com'],
      'skip-domain': [
        '+.apple.com',
        'Mijia Cloud',
        'dlg.io.mi.com',
        '+.oray.com',
        '+.sunlogin.net',
      ],
      'skip-dst-address': [
        '127.0.0.0/8',
        '10.0.0.0/8',
        '172.16.0.0/12',
        '192.168.0.0/16',
        '169.254.0.0/16',
        '100.64.0.0/10',
        '::1/128',
        'fc00::/7',
        'fe80::/10',
      ],
    };
  }

  // 6. Hosts 与 DNS 防泄露配置（保留 BettBox x-node-dns 与订阅私有节点 DNS，不抢占 dns.listen）
  const { proxyServerPolicy, privateServers, extraFakeIpFilter, mergedHosts } =
    mergeNodeDnsAndHosts(config, rawCleanProxies);
  config.hosts = mergedHosts;


  if (ruleOptionsEnable.覆盖DNS配置) {
    const fakeIpFilter = [
      'rule-set:fakeip_filter',
      '+.3gppnetwork.org',
      '+.lan',
      '+.local',
      'rule-set:cn_domain',
      'rule-set:private_domain',
      'rule-set:add_direct_domain',
      'rule-set:steam_cn',
      '+.steamcontent.com',
      'epicgames-download1.akamaized.net',
      '+.epicgames-download1-1251447533.file.myqcloud.com',
      'fastly-download.epicgames.com',
      'download.epicgames.com',
      'download2.epicgames.com',
      'download3.epicgames.com',
      'download4.epicgames.com',
      '+.epicgamescdn.com',
      '+.msftconnecttest.com',
      '+.msftncsi.com',
      'localhost.ptlogin2.qq.com',
      'localhost.sec.qq.com',
      '+.in-addr.arpa',
      '+.ip6.arpa',
      'stun.*',
      '+.stun.*.*',
      '+.turn.*.*',
      '+.ntp.org',
      'time.windows.com',
      'time.apple.com',
      'time-ios.apple.com',
      'time.google.com',
    ];
    if (!minimalMode && ruleOptionsEnable.启用VoWiFi分流) {
      fakeIpFilter.splice(1, 0, 'rule-set:vowifi');
    }
    if (ruleOptionsEnable.启用Tailscale直连) {
      fakeIpFilter.splice(1, 0, '+.ts.net');
    }

    const localDns = ['tls://dns.alidns.com:853#DIRECT', 'https://doh.pub/dns-query#DIRECT'];
    const nameserverPolicy = {
      'rule-set:add_direct_domain': localDns.slice(),
      'rule-set:cn_domain': localDns.slice(),
      'rule-set:private_domain': localDns.slice(),
      'rule-set:steam_cn': localDns.slice(),
      '+.steamcontent.com': localDns.slice(),
      'epicgames-download1.akamaized.net': localDns.slice(),
      '+.epicgames-download1-1251447533.file.myqcloud.com': localDns.slice(),
      'fastly-download.epicgames.com': localDns.slice(),
      'download.epicgames.com': localDns.slice(),
      'download2.epicgames.com': localDns.slice(),
      'download3.epicgames.com': localDns.slice(),
      'download4.epicgames.com': localDns.slice(),
      '+.epicgamescdn.com': localDns.slice(),
    };
    if (ruleOptionsEnable.启用Tailscale直连) {
      nameserverPolicy['+.ts.net'] = localDns.slice();
    }

    const baseProxyServerNs = [
      'tls://dns.alidns.com:853#DIRECT',
      'https://doh.pub/dns-query#DIRECT',
    ];
    const proxyServerNs =
      providerNames.length > 0 && privateServers.length > 0
        ? uniqueList(privateServers.concat(baseProxyServerNs))
        : baseProxyServerNs;

    const dnsConfig = {
      enable: true,
      'use-hosts': true,
      'use-system-hosts': true,
      'cache-algorithm': 'arc',
      ipv6: false,
      'enhanced-mode': 'fake-ip',
      'fake-ip-range': '198.18.0.1/16',
      'fake-ip-filter-mode': 'blacklist',
      'respect-rules': true,
      'prefer-h3': false,
      'fake-ip-filter': uniqueList(fakeIpFilter.concat(extraFakeIpFilter)),
      'default-nameserver': ['https://223.5.5.5/dns-query', 'tls://223.6.6.6:853'],
      'proxy-server-nameserver': proxyServerNs,
      'direct-nameserver': localDns.slice(),
      'direct-nameserver-follow-policy': true,
      'nameserver-policy': nameserverPolicy,
      nameserver: [
        'https://cloudflare-dns.com/dns-query#' + dnsPrimaryGroup,
        'https://dns.google/dns-query#' + dnsSecondaryGroup,
      ],
    };
    if (Object.keys(proxyServerPolicy).length > 0) {
      dnsConfig['proxy-server-nameserver-policy'] = proxyServerPolicy;
    }
    config.dns = dnsConfig;
  }

  // 7. 构建策略组
  const autoGroupType = ruleOptionsEnable.启用Concord智能选路 ? 'smart' : 'url-test';
  const selectCommon = { type: 'select', 'empty-fallback': 'REJECT' };
  const autoCommon = {
    type: autoGroupType,
    interval: 900,
    timeout: 5000,
    'max-failed-times': 8,
    'empty-fallback': 'REJECT',
    url: TEST_URL,
    'expected-status': '204',
    lazy: true,
    tolerance: 80,
    'exclude-type': 'direct|reject',
  };

  function buildNodeSource(staticNodes, filterPattern, excludePattern) {
    const out = {};
    if (staticNodes.length > 0) out.proxies = staticNodes;
    if (providerNames.length > 0) {
      out.use = providerNames;
      if (filterPattern) out.filter = filterPattern;
      if (excludePattern) out['exclude-filter'] = excludePattern;
    }
    return out;
  }

  function safeDefault(preferred, candidates) {
    return preferred && candidates.indexOf(preferred) !== -1 ? preferred : undefined;
  }

  const regionGroups = [];
  const enabledRegionNames = [];
  const extraNodeGroups = [];
  const extraChoices = [];

  if (!minimalMode) {
    for (let i = 0; i < REGION_DEFS.length; i++) {
      const r = REGION_DEFS[i];
      if (!ruleOptionsEnable[r.optKey]) continue;
      const matched = normalRateNodeNames.filter((n) => r.regex.test(n));
      if (matched.length === 0 && providerNames.length === 0) continue;

      enabledRegionNames.push(r.name);
      regionGroups.push(
        Object.assign(
          { name: r.name, icon: r.icon },
          autoCommon,
          buildNodeSource(matched, r.filter, RATE_ABOVE_2X_PATTERN)
        )
      );
    }

    if (ruleOptionsEnable.生成高低倍率组) {
      const lowNodes = allNodeNames.filter(isLowRate);
      if (lowNodes.length > 0 || providerNames.length > 0) {
        extraChoices.push('低倍率节点');
        extraNodeGroups.push(
          Object.assign(
            {
              name: '低倍率节点',
              icon: `${ICON_BASE}Available.svg`,
              'exclude-type': 'direct|reject',
            },
            selectCommon,
            buildNodeSource(['低倍率节点-自动选择'].concat(lowNodes), LOW_RATE_PATTERN, null)
          ),
          Object.assign(
            {
              name: '低倍率节点-自动选择',
              icon: `${ICON_BASE}Auto.svg`,
              hidden: true,
            },
            autoCommon,
            buildNodeSource(lowNodes, LOW_RATE_PATTERN, RATE_ABOVE_2X_PATTERN)
          )
        );
      }

      const highNodes = allNodeNames.filter(isRateAbove2x);
      if (highNodes.length > 0 || providerNames.length > 0) {
        extraChoices.push('高倍率节点');
        extraNodeGroups.push(
          Object.assign(
            {
              name: '高倍率节点',
              icon: `${ICON_BASE}Airport.svg`,
              'exclude-type': 'direct|reject',
            },
            selectCommon,
            buildNodeSource(highNodes, RATE_ABOVE_2X_PATTERN, null)
          )
        );
      }
    }

    if (ruleOptionsEnable.生成家宽节点组) {
      const homeNodes = allNodeNames.filter((n) => HOME_REGEX.test(n));
      if (homeNodes.length > 0 || providerNames.length > 0) {
        extraChoices.push('家宽节点');
        extraNodeGroups.push(
          Object.assign(
            {
              name: '家宽节点',
              icon: `${ICON_BASE}Home.svg`,
              'exclude-type': 'direct|reject',
            },
            selectCommon,
            buildNodeSource(['家宽节点-自动选择'].concat(homeNodes), HOME_FILTER, null)
          ),
          Object.assign(
            {
              name: '家宽节点-自动选择',
              icon: `${ICON_BASE}Auto.svg`,
              hidden: true,
            },
            autoCommon,
            buildNodeSource(homeNodes, HOME_FILTER, RATE_ABOVE_2X_PATTERN)
          )
        );
      }
    }

    const otherNodes = allNodeNames.filter((n) => !REGION_DEFS.some((r) => r.regex.test(n)));
    const allRegionExcludePattern = `(?i)${REGION_DEFS.map((r) =>
      r.filter.replace(/^\(\?i\)/, '')
    ).join('|')}`;
    if (otherNodes.length > 0 || providerNames.length > 0) {
      extraChoices.push('其他节点');
      extraNodeGroups.push(
        Object.assign(
          {
            name: '其他节点',
            icon: `${ICON_BASE}WorldMap.svg`,
            'exclude-type': 'direct|reject',
          },
          selectCommon,
          buildNodeSource(otherNodes, null, allRegionExcludePattern)
        )
      );
    }
  }

  // 美国/日本节点按订阅顺序故障转移，避免随延迟波动来回切换。
  const usGroup = regionGroups.find((g) => g.name === '美国自动');
  const jpGroup = regionGroups.find((g) => g.name === '日本自动');
  const hasStableUS = !minimalMode && !!usGroup;
  const hasStableJP = !minimalMode && !!jpGroup;
  if (hasStableUS) {
    const stableUS = Object.assign({}, usGroup, { name: '美国稳定', type: 'fallback' });
    delete stableUS.tolerance;
    regionGroups.push(stableUS);
  }
  if (hasStableJP) {
    const stableJP = Object.assign({}, jpGroup, { name: '日本稳定', type: 'fallback' });
    delete stableJP.tolerance;
    regionGroups.push(stableJP);
  }
  const aiEmergencyCandidates = [];
  if (hasStableUS) aiEmergencyCandidates.push('美国稳定');
  if (hasStableJP) aiEmergencyCandidates.push('日本稳定');
  if (enabledRegionNames.includes('新加坡自动')) aiEmergencyCandidates.push('新加坡自动');
  const hasAIEmergency = !minimalMode && ruleOptionsEnable.AI && aiEmergencyCandidates.length > 0;
  const stableAI = hasStableUS && ruleOptionsEnable.AI;

  const lbNameList = !minimalMode && ruleOptionsEnable.启用负载均衡组 ? ['负载均衡'] : [];
  const defaultProxyList = uniqueList(
    [].concat(enabledRegionNames, extraChoices, ['手动选择', '自动选择'], lbNameList)
  );
  if (crossEnabled) defaultProxyList.unshift(routeGroup);
  const choicesProxy = uniqueList(
    [].concat(['默认代理', '手动选择', '自动选择'], lbNameList, enabledRegionNames, extraChoices)
  );
  const choicesDirect = uniqueList(
    [].concat(
      ['默认代理', '手动选择', '自动选择'],
      lbNameList,
      ['直连'],
      enabledRegionNames,
      extraChoices
    )
  );
  if (homeChain.active) {
    defaultProxyList.splice(1, 0, homeChain.landingGroupName);
    choicesProxy.splice(1, 0, homeChain.landingGroupName);
    choicesDirect.splice(1, 0, homeChain.landingGroupName);
  }

  const baseGroups = [
    Object.assign(
      {
        name: '默认代理',
        proxies: defaultProxyList,
        icon: `${ICON_BASE}Proxy.svg`,
      },
      selectCommon
    ),
  ];

  if (crossEnabled) {
    const infraChoices = uniqueList(
      [].concat(
        [routeGroup, '自动选择'],
        enabledRegionNames.filter((n) => n !== '美国自动'),
        hasStableUS ? ['美国稳定'] : [],
        ['手动选择']
      )
    );
    const dnsSecondaryChoices = uniqueList(
      [].concat(
        ['自动选择', routeGroup],
        enabledRegionNames.filter((n) => n === '新加坡自动' || n === '日本自动' || n === '台湾自动'),
        hasStableUS ? ['美国稳定'] : [],
        enabledRegionNames.filter((n) => n === '香港自动' || n === '欧洲自动'),
        ['手动选择']
      )
    );
    const candidates = ['香港自动', '日本自动', '新加坡自动', '台湾自动']
      .filter((name) => enabledRegionNames.includes(name));
    baseGroups.push(
      Object.assign(
        { name: dnsPrimaryGroup, 'default-selected': routeGroup, proxies: infraChoices },
        selectCommon
      ),
      Object.assign(
        { name: dnsSecondaryGroup, 'default-selected': '自动选择', proxies: dnsSecondaryChoices },
        selectCommon
      ),
      Object.assign(
        { name: ruleUpdateGroup, 'default-selected': routeGroup, proxies: infraChoices.slice() },
        selectCommon
      ),
      makeCrossFallback(candidates.concat('自动选择'))
    );
  }

  if (hasAIEmergency) {
    baseGroups.push({
      name: 'AI应急故转',
      type: 'fallback',
      proxies: aiEmergencyCandidates,
      url: TEST_URL,
      'expected-status': '204',
      interval: 300,
      timeout: 5000,
      'max-failed-times': 3,
      'empty-fallback': 'REJECT',
      lazy: true,
    });
  }

  if (homeChain.active) {
    const landingGroup = Object.assign(
      {
        name: homeChain.landingGroupName,
        icon: `${ICON_BASE}Home.svg`,
      },
      selectCommon
    );
    if (homeChain.landingNodeNames.length > 0) landingGroup.proxies = homeChain.landingNodeNames;
    if (homeChain.hasChainProvider) landingGroup.use = [homeChain.providerName];

    const frontCandidates = uniqueList(
      [].concat(enabledRegionNames, ['手动选择', '自动选择'], lbNameList)
    );
    const frontGroup = Object.assign(
      {
        name: homeChain.frontGroupName,
        proxies: frontCandidates,
        icon: `${ICON_BASE}Proxy.svg`,
      },
      selectCommon
    );
    baseGroups.push(landingGroup, frontGroup);
  }

  baseGroups.push(
    Object.assign(
      {
        name: '手动选择',
        'exclude-type': 'direct|reject',
        icon: `${ICON_BASE}Static.svg`,
      },
      selectCommon,
      buildNodeSource(allNodeNames, null, `(?i)${INFO_NODE_FILTER}`)
    ),
    Object.assign(
      {
        name: '自动选择',
        icon: `${ICON_BASE}Auto.svg`,
        hidden: true,
      },
      autoCommon,
      buildNodeSource(
        normalRateNodeNames.length > 0 ? normalRateNodeNames : allNodeNames,
        null,
        RATE_ABOVE_2X_PATTERN
      )
    )
  );

  if (!minimalMode && ruleOptionsEnable.启用负载均衡组) {
    baseGroups.push(
      Object.assign(
        {
          name: '负载均衡',
          type: 'load-balance',
          interval: 900,
          timeout: 5000,
          'max-failed-times': 8,
          'empty-fallback': 'REJECT',
          url: TEST_URL,
          'expected-status': '204',
          lazy: true,
          strategy: 'sticky-sessions',
          'exclude-type': 'direct|reject',
          icon: `${ICON_BASE}RoundRobin.svg`,
          hidden: true,
        },
        buildNodeSource(
          normalRateNodeNames.length > 0 ? normalRateNodeNames : allNodeNames,
          null,
          `(?i)${INFO_NODE_FILTER}|${RATE_ABOVE_2X_PATTERN.replace(/^\(\?i\)/, '')}`
        )
      )
    );
  }

  const appGroups = [];
  if (!minimalMode) {
    for (let i = 0; i < APP_GROUP_SPECS.length; i++) {
      const spec = APP_GROUP_SPECS[i];
      if (!ruleOptionsEnable[spec.key]) continue;
      const list = (spec.direct ? choicesDirect : choicesProxy).slice();
      const g = Object.assign(
        { name: spec.key, proxies: list, icon: spec.icon },
        selectCommon
      );
      let preferredDef = spec.def;
      if (spec.key === 'AI' && (stableAI || hasAIEmergency)) {
        const autoUS = list.indexOf('美国自动');
        if (autoUS >= 0) list.splice(autoUS, 1);
        const aiTop = [];
        if (stableAI) aiTop.push('美国稳定');
        if (hasAIEmergency) aiTop.push('AI应急故转');
        if (enabledRegionNames.includes('美国自动')) aiTop.push('美国自动');
        for (let k = aiTop.length - 1; k >= 0; k--) list.unshift(aiTop[k]);
        preferredDef = stableAI ? '美国稳定' : 'AI应急故转';
      } else if (spec.key === 'Crypto' && hasStableJP) {
        list.unshift('日本稳定');
        preferredDef = '日本稳定';
      } else if (spec.key === 'PayPal' && hasStableUS) {
        list.unshift('美国稳定');
        preferredDef = '美国稳定';
      }
      const defSel = safeDefault(preferredDef, list);
      if (defSel) g['default-selected'] = defSel;
      appGroups.push(g);
    }
  }

  if (ruleOptionsEnable.AdBlock) {
    appGroups.push(
      Object.assign(
        {
          name: 'AdBlock',
          proxies: ['REJECT', 'REJECT-DROP', 'PASS'],
          icon: `${ICON_BASE}AdBlock.svg`,
        },
        selectCommon
      )
    );
  }

  const tailGroups = [
    Object.assign(
      {
        name: '漏网之鱼',
        proxies: choicesDirect.slice(),
        icon: `${ICON_BASE}Stack.svg`,
      },
      selectCommon
    ),
    Object.assign(
      {
        name: '直连',
        proxies: DIRECT_PROXIES.map((d) => d.name),
        'default-selected': '🇨🇳 直连 | IPv4优先',
        icon: `${ICON_BASE}China.svg`,
      },
      selectCommon
    ),
  ];

  const helperGroups = [];
  if (!minimalMode) {
    const helperChoices = uniqueList(
      [].concat(
        ['默认代理'],
        lbNameList,
        extraChoices.indexOf('家宽节点') !== -1 ? ['家宽节点'] : [],
        ['手动选择'],
        enabledRegionNames,
        extraChoices.indexOf('其他节点') !== -1 ? ['其他节点'] : []
      )
    );
    helperGroups.push(
      {
        name: 'Streaming',
        type: 'select',
        'default-selected': '默认代理',
        proxies: helperChoices.slice(),
        icon: `${ICON_BASE}YouTube.svg`,
        hidden: true,
      },
      {
        name: 'Games',
        type: 'select',
        'default-selected': '默认代理',
        proxies: helperChoices.concat(['DIRECT']),
        icon: `${ICON_BASE}Steam.svg`,
        hidden: true,
      }
    );

    if (ruleOptionsEnable.启用VoWiFi分流) {
      const vowifiChoices = uniqueList(
        [].concat(
          enabledRegionNames.filter((n) => n === '欧洲自动' || n === '美国自动'),
          ['默认代理', 'DIRECT']
        )
      );
      helperGroups.push({
        name: 'VoWiFi',
        type: 'select',
        'default-selected': safeDefault('欧洲自动', vowifiChoices) || vowifiChoices[0],
        proxies: vowifiChoices,
        icon: `${ICON_BASE}Fcm.svg`,
        hidden: true,
      });
    }
  }

  config['proxy-groups'] = [].concat(
    baseGroups,
    appGroups,
    tailGroups,
    regionGroups,
    extraNodeGroups,
    helperGroups
  );

  // 8. 规则集（按开启项按需加载 + 四档错峰刷新，规避并发刷新尖峰与 cdn.jsdelivr.net 不稳定问题）
  const RULE_INTERVALS = {
    'geolocation-cn': 86400, steam_cn: 86677, fakeip_filter: 86954, ads_domain: 87231,
    private_domain: 87508, ai: 87785, youtube_domain: 88062, twitch_domain: 88339,
    google_domain: 88616, appletv_domain: 88893, vowifi: 89170, vowifi_ip: 89447,
    tiktok_domain: 89724, netflix_domain: 90001, disney_domain: 90278, spotify_domain: 90555,
    games_cn_domain: 90832, games_domain: 91109, 'geolocation-!cn': 91386, cn_domain: 91663,
    add_direct_domain: 91940, private_ip: 92217, cn_ip: 92494, steam: 92771,
    microsoft_cn: 129600, apple_cn: 129877, github_domain: 130154, instagram_domain: 130431,
    onedrive_domain: 130708, microsoft_domain: 130985, apple_domain: 131262, telegram_domain: 131539,
    line_domain: 131816, whatsapp_domain: 132093, douyin_domain: 132370, twitter_domain: 132647,
    crypto_domain: 132924, paypal_domain: 133201, finance_domain: 133478, googlefcm: 133755,
    meta: 134032,
    microsoft_ip: 165600, apple_ip: 165877, tiktok_ip: 166154, twitch_ip: 166431,
    line_ip: 166708, whatsapp_ip: 166985, google_ip: 167262, telegram_ip: 167539,
    twitter_ip: 167816, netflix_ip: 168093, steam_ip: 168370, facebook_ip: 168647, spotify_ip: 168924,
    synology: 216000, nvidia_cn: 216277, speedtest_domain: 216554, emby: 216831,
    emby_domain: 217108, add_emby: 217385, emby_ip: 217662, pikpak: 217939,
    patreon: 218216, ehentai: 218493,
  };
  const dn = (url) => ({
    type: 'http',
    interval: 86400,
    'size-limit': 8388608,
    proxy: ruleUpdateGroup,
    behavior: 'domain',
    format: 'mrs',
    url,
  });
  const ip = (url) => ({
    type: 'http',
    interval: 86400,
    'size-limit': 8388608,
    proxy: ruleUpdateGroup,
    behavior: 'ipcidr',
    format: 'mrs',
    url,
  });

  const ruleProviders = {
    synology: dn(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/synology.mrs')),
    nvidia_cn: dn(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/nvidia@cn.mrs')),
    'geolocation-cn': dn(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/geolocation-cn.mrs')),
    microsoft_cn: dn(ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/microsoft@cn.mrs')),
    apple_cn: dn(ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/apple@cn.mrs')),
    steam_cn: dn(ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/steam@cn.mrs')),
    fakeip_filter: dn(
      'https://github.com/DustinWin/ruleset_geodata/releases/download/mihomo-ruleset/fakeip-filter.mrs'
    ),
    private_domain: dn(ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/private.mrs')),
    private_ip: ip(ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geoip/private.mrs')),
    speedtest_domain: dn(
      ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/ookla-speedtest.mrs')
    ),
    douyin_domain: dn(ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/douyin.mrs')),
    games_cn_domain: dn(
      ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/category-games@cn.mrs')
    ),
    'geolocation-!cn': dn(
      ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/geolocation-!cn.mrs')
    ),
    cn_domain: dn(ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/cn.mrs')),
    cn_ip: ip(ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geoip/cn.mrs')),
    add_direct_domain: dn(ghUrl('Seven1echo/Yaml', 'main', 'rules/Seven1_Direct_Domain.mrs')),
  };

  if (ruleOptionsEnable.AdBlock) {
    ruleProviders.ads_domain = dn('https://anti-ad.net/mihomo.mrs');
  }

  if (!minimalMode) {
    ruleProviders.instagram_domain = dn(
      'https://raw.githubusercontent.com/Chunlion/Clash_Rule-Set/main/rules/instagram_domain.mrs'
    );
    ruleProviders.twitch_domain = dn(
      'https://raw.githubusercontent.com/Chunlion/Clash_Rule-Set/main/rules/twitch_domain.mrs'
    );
    ruleProviders.twitch_ip = ip(
      'https://raw.githubusercontent.com/Chunlion/Clash_Rule-Set/main/rules/twitch_ip.mrs'
    );
    ruleProviders.appletv_domain = dn(
      ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/apple-tvplus.mrs')
    );
    ruleProviders.disney_domain = dn(
      ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/disney.mrs')
    );
    ruleProviders.games_domain = dn(
      ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/category-games.mrs')
    );

    if (ruleOptionsEnable.启用VoWiFi分流) {
      ruleProviders.vowifi = dn(
        'https://raw.githubusercontent.com/Chunlion/Clash_Rule-Set/main/rules/UK-wifi-call.mrs'
      );
      ruleProviders.vowifi_ip = ip(
        'https://raw.githubusercontent.com/Chunlion/Clash_Rule-Set/main/rules/UK-wifi-call-ip.mrs'
      );
    }
    if (ruleOptionsEnable.AI) {
      ruleProviders.ai = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/category-ai-!cn.mrs')
      );
    }
    if (ruleOptionsEnable.GitHub) {
      ruleProviders.github_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/github.mrs')
      );
    }
    if (ruleOptionsEnable.YouTube) {
      ruleProviders.youtube_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/youtube.mrs')
      );
    }
    if (ruleOptionsEnable.FCM) {
      ruleProviders.googlefcm = dn(
        ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/googlefcm.mrs')
      );
    }
    if (ruleOptionsEnable.Google) {
      ruleProviders.google_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/google.mrs')
      );
      ruleProviders.google_ip = ip(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geoip/google.mrs')
      );
    }
    if (ruleOptionsEnable.Steam) {
      ruleProviders.steam = dn(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/steam.mrs'));
      ruleProviders.steam_ip = ip(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geoip/steam.mrs'));
    }
    if (ruleOptionsEnable.Microsoft) {
      ruleProviders.onedrive_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/onedrive.mrs')
      );
      ruleProviders.microsoft_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/microsoft.mrs')
      );
      ruleProviders.microsoft_ip = ip(
        ghUrl('appshubcc/bett-rules', 'meta', 'geo/geoip/microsoft.mrs')
      );
    }
    if (ruleOptionsEnable.Emby) {
      ruleProviders.emby = dn(
        ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/category-emby.mrs')
      );
      ruleProviders.emby_domain = dn(ghUrl('666OS/rules', 'release', 'mihomo/domain/Emby.mrs'));
      ruleProviders.add_emby = dn(ghUrl('Chunlion/Clash-Icons', 'main', 'Emby.mrs'));
      ruleProviders.emby_ip = ip(ghUrl('666OS/rules', 'release', 'mihomo/ip/Emby.mrs'));
    }
    if (ruleOptionsEnable.Apple) {
      ruleProviders.apple_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/apple.mrs')
      );
      ruleProviders.apple_ip = ip(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geoip/apple.mrs'));
    }
    if (ruleOptionsEnable.Telegram) {
      ruleProviders.telegram_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/telegram.mrs')
      );
      ruleProviders.telegram_ip = ip(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geoip/telegram.mrs')
      );
      ruleProviders.whatsapp_domain = dn(
        'https://raw.githubusercontent.com/Chunlion/Clash_Rule-Set/main/rules/whatsapp_domain.mrs'
      );
      ruleProviders.whatsapp_ip = ip(
        'https://raw.githubusercontent.com/Chunlion/Clash_Rule-Set/main/rules/whatsapp_ip.mrs'
      );
    }
    if (ruleOptionsEnable.Line) {
      ruleProviders.line_domain = dn(
        'https://raw.githubusercontent.com/Chunlion/Clash_Rule-Set/main/rules/line_domain.mrs'
      );
      ruleProviders.line_ip = ip(
        'https://raw.githubusercontent.com/Chunlion/Clash_Rule-Set/main/rules/line_ip.mrs'
      );
    }
    if (ruleOptionsEnable.Meta) {
      ruleProviders.meta = dn(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/meta.mrs'));
      ruleProviders.facebook_ip = ip(
        ghUrl('appshubcc/bett-rules', 'meta', 'geo/geoip/facebook.mrs')
      );
    }
    if (ruleOptionsEnable.PikPak) {
      ruleProviders.pikpak = dn(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/pikpak.mrs'));
    }
    if (ruleOptionsEnable.Patreon) {
      ruleProviders.patreon = dn(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/patreon.mrs'));
    }
    if (ruleOptionsEnable.EHentai) {
      ruleProviders.ehentai = dn(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geosite/ehentai.mrs'));
    }
    if (ruleOptionsEnable.TikTok) {
      ruleProviders.tiktok_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/tiktok.mrs')
      );
      ruleProviders.tiktok_ip = ip(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geoip/tiktok.mrs'));
    }
    if (ruleOptionsEnable.Twitter) {
      ruleProviders.twitter_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/twitter.mrs')
      );
      ruleProviders.twitter_ip = ip(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geoip/twitter.mrs')
      );
    }
    if (ruleOptionsEnable.Netflix) {
      ruleProviders.netflix_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/netflix.mrs')
      );
      ruleProviders.netflix_ip = ip(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geoip/netflix.mrs')
      );
    }
    if (ruleOptionsEnable.Spotify) {
      ruleProviders.spotify_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/spotify.mrs')
      );
      ruleProviders.spotify_ip = ip(ghUrl('appshubcc/bett-rules', 'meta', 'geo/geoip/spotify.mrs'));
    }
    if (ruleOptionsEnable.Crypto) {
      ruleProviders.crypto_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/category-cryptocurrency.mrs')
      );
    }
    if (ruleOptionsEnable.PayPal) {
      ruleProviders.paypal_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/paypal.mrs')
      );
      ruleProviders.finance_domain = dn(
        ghUrl('MetaCubeX/meta-rules-dat', 'meta', 'geo/geosite/category-finance.mrs')
      );
    }
  }

  for (const rpKey of Object.keys(ruleProviders)) {
    if (RULE_INTERVALS[rpKey]) ruleProviders[rpKey].interval = RULE_INTERVALS[rpKey];
  }
  config['rule-providers'] = ruleProviders;

  // 9. 构建分流规则（MATCH 严格位于末尾）
  const rules = [];

  if (ruleOptionsEnable.启用Tailscale直连) {
    rules.push(
      'OR,((PROCESS-NAME,tailscaled),(PROCESS-NAME,tailscaled.exe),(PROCESS-NAME,tailscale),(PROCESS-NAME,tailscale.exe),(PROCESS-NAME,tailscale-ipn.exe),(PROCESS-NAME,com.tailscale.ipn)),DIRECT',
      'DOMAIN-SUFFIX,ts.net,DIRECT',
      'IP-CIDR,100.64.0.0/10,DIRECT,no-resolve',
      'IP-CIDR6,fd7a:115c:a1e0::/48,DIRECT,no-resolve',
      'AND,((NETWORK,UDP),(SRC-PORT,41641)),DIRECT',
      'AND,((NETWORK,UDP),(DST-PORT,41641)),DIRECT'
    );
  }

  if (ruleOptionsEnable.启用WebRTC防泄露) {
    rules.push(
      'DOMAIN-REGEX,(?i)(^|[.-])(?:stun|turn)s?[0-9]*([.-]|$),默认代理',
      'OR,((DST-PORT,3478),(DST-PORT,3479),(DST-PORT,5349),(DST-PORT,19302-19309)),默认代理'
    );
  }

  if (ruleOptionsEnable.屏蔽境外QUIC) {
    rules.push(
      'AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((OR,((RULE-SET,cn_domain),(RULE-SET,private_domain),(RULE-SET,private_ip,no-resolve),(RULE-SET,cn_ip,no-resolve)))))),REJECT'
    );
  }

  const aiTarget = !minimalMode && ruleOptionsEnable.AI ? 'AI' : '默认代理';
  rules.push(
    `DOMAIN,clientservices.googleapis.com,${aiTarget}`,
    `DOMAIN-SUFFIX,gemini.google.com,${aiTarget}`,
    `DOMAIN-SUFFIX,gemini.google,${aiTarget}`,
    `DOMAIN-SUFFIX,gemini.gstatic.com,${aiTarget}`,
    `DOMAIN-SUFFIX,aistudio.google.com,${aiTarget}`,
    `DOMAIN,geminiweb-pa.googleapis.com,${aiTarget}`,
    `DOMAIN,geminiweb-pa.clients6.google.com,${aiTarget}`,
    `DOMAIN,generativelanguage.googleapis.com,${aiTarget}`,
    `DOMAIN,alkalimakersuite-pa.googleapis.com,${aiTarget}`,
    `DOMAIN,cloudcode-pa.googleapis.com,${aiTarget}`,
    `DOMAIN-SUFFIX,capy.ai,${aiTarget}`
  );

  if (ruleOptionsEnable.AdBlock) {
    rules.push('RULE-SET,ads_domain,AdBlock');
  }

  rules.push('OR,((RULE-SET,private_domain),(RULE-SET,private_ip,no-resolve)),DIRECT');

  if (!minimalMode && ruleOptionsEnable.启用VoWiFi分流) {
    rules.push(
      'OR,((DOMAIN-SUFFIX,3gppnetwork.org),(AND,((NETWORK,UDP),(DST-PORT,500))),(AND,((NETWORK,UDP),(DST-PORT,4500))),(RULE-SET,vowifi),(RULE-SET,vowifi_ip,no-resolve)),VoWiFi'
    );
  }

  rules.push(
    'OR,((RULE-SET,microsoft_cn),(RULE-SET,apple_cn),(RULE-SET,synology),(RULE-SET,nvidia_cn),(DOMAIN,fsend.cn),(DOMAIN,international-gfe.download.nvidia.com),(DOMAIN-SUFFIX,ctaiot.com),(RULE-SET,speedtest_domain)),DIRECT'
  );

  if (!minimalMode) {
    if (ruleOptionsEnable.AI) {
      rules.push(
        'OR,((RULE-SET,ai),(DOMAIN,cdn.usefathom.com),(DOMAIN-SUFFIX,intercom.io),(DOMAIN-SUFFIX,intercomcdn.com)),AI'
      );
    }
    if (ruleOptionsEnable.GitHub) rules.push('RULE-SET,github_domain,GitHub');
    if (ruleOptionsEnable.YouTube) rules.push('RULE-SET,youtube_domain,YouTube');

    rules.push(
      'OR,((RULE-SET,instagram_domain),(RULE-SET,twitch_domain),(RULE-SET,twitch_ip,no-resolve)),Streaming'
    );

    if (ruleOptionsEnable.FCM) rules.push('RULE-SET,googlefcm,FCM');
    if (ruleOptionsEnable.Google) rules.push('RULE-SET,google_domain,Google');

    const steamMarketTarget = ruleOptionsEnable.Steam ? 'Steam' : '默认代理';
    const steamRestRule = ruleOptionsEnable.Steam
      ? 'OR,((RULE-SET,games_cn_domain),(RULE-SET,steam),(DOMAIN-SUFFIX,steampowered.com),(DOMAIN-SUFFIX,steamserver.net),(DOMAIN-SUFFIX,steamgames.com),(DOMAIN-SUFFIX,epicgames.com)),DIRECT'
      : 'OR,((RULE-SET,games_cn_domain),(DOMAIN-SUFFIX,steampowered.com),(DOMAIN-SUFFIX,steamserver.net),(DOMAIN-SUFFIX,steamgames.com),(DOMAIN-SUFFIX,epicgames.com)),DIRECT';
    rules.push(
      `DOMAIN,cmp1-tyo3.steamserver.net,${steamMarketTarget}`,
      `DOMAIN,cmp2-tyo3.steamserver.net,${steamMarketTarget}`,
      'OR,((RULE-SET,steam_cn),(DOMAIN-SUFFIX,steamcontent.com),(DOMAIN-SUFFIX,steamchina.com),(DOMAIN-SUFFIX,wmsjsteam.com),(DOMAIN,steampipe.akamaized.net),(DOMAIN,client-download.steampowered.com),(DOMAIN,cs.steampowered.com),(DOMAIN-KEYWORD,epicgames-download),(DOMAIN,download.epicgames.com),(DOMAIN,download2.epicgames.com),(DOMAIN,download3.epicgames.com),(DOMAIN,download4.epicgames.com),(DOMAIN,fastly-download.epicgames.com),(DOMAIN-SUFFIX,epicgamescdn.com),(DOMAIN,egdownload.fastly-edge.com)),DIRECT',
      `OR,((DOMAIN,store.steampowered.com),(DOMAIN-SUFFIX,steamcommunity.com),(DOMAIN,checkout.steampowered.com),(DOMAIN,login.steampowered.com),(DOMAIN,help.steampowered.com),(DOMAIN,api.steampowered.com),(DOMAIN-SUFFIX,steamstatic.com)),${steamMarketTarget}`,
      'OR,((DOMAIN,store.epicgames.com),(DOMAIN,www.epicgames.com),(DOMAIN,launcher-public-service-prod06.ol.epicgames.com),(DOMAIN,catalog-public-service-prod06.ol.epicgames.com),(DOMAIN,account-public-service-prod03.ol.epicgames.com),(DOMAIN,entitlement-public-service-prod08.ol.epicgames.com),(DOMAIN,ecommerceintegration-public-service-ecomprod02.ol.epicgames.com),(DOMAIN,payment-website-pci.ol.epicgames.com),(DOMAIN-SUFFIX,store-site-backend-static.ak.epicgames.com),(DOMAIN-SUFFIX,store-site-backend-static-ipv4.ak.epicgames.com),(DOMAIN-SUFFIX,cdn1.epicgames.com),(DOMAIN-SUFFIX,cdn2.epicgames.com)),Games',
      steamRestRule
    );
    rules.push('RULE-SET,games_domain,Games');

    if (ruleOptionsEnable.Microsoft) {
      rules.push('OR,((RULE-SET,onedrive_domain),(RULE-SET,microsoft_domain)),Microsoft');
    }
    rules.push('RULE-SET,appletv_domain,Streaming');

    if (ruleOptionsEnable.Emby) {
      rules.push(
        'OR,((RULE-SET,emby),(RULE-SET,emby_domain),(RULE-SET,add_emby),(DOMAIN-KEYWORD,emby)),Emby',
        'RULE-SET,emby_ip,Emby,no-resolve'
      );
    }

    if (ruleOptionsEnable.Apple) rules.push('RULE-SET,apple_domain,Apple');
    if (ruleOptionsEnable.Telegram) {
      rules.push(
        'RULE-SET,telegram_domain,Telegram',
        'OR,((RULE-SET,whatsapp_domain),(RULE-SET,whatsapp_ip,no-resolve)),Telegram'
      );
    }
    if (ruleOptionsEnable.Line) {
      rules.push('OR,((RULE-SET,line_domain),(RULE-SET,line_ip,no-resolve)),Line');
    }

    rules.push('RULE-SET,douyin_domain,DIRECT');
    if (ruleOptionsEnable.Meta) rules.push('RULE-SET,meta,Meta');
    if (ruleOptionsEnable.PikPak) rules.push('RULE-SET,pikpak,PikPak');
    if (ruleOptionsEnable.Patreon) rules.push('RULE-SET,patreon,Patreon');
    if (ruleOptionsEnable.EHentai) rules.push('RULE-SET,ehentai,EHentai');
    if (ruleOptionsEnable.TikTok) rules.push('RULE-SET,tiktok_domain,TikTok');
    if (ruleOptionsEnable.Twitter) rules.push('RULE-SET,twitter_domain,Twitter');
    if (ruleOptionsEnable.Netflix) rules.push('RULE-SET,netflix_domain,Netflix');
    rules.push('RULE-SET,disney_domain,Streaming');
    if (ruleOptionsEnable.Spotify) rules.push('RULE-SET,spotify_domain,Spotify');
    if (ruleOptionsEnable.Crypto) rules.push('RULE-SET,crypto_domain,Crypto');
    if (ruleOptionsEnable.PayPal) {
      rules.push('OR,((RULE-SET,paypal_domain),(RULE-SET,finance_domain)),PayPal');
    }
  } else {
    rules.push(
      'DOMAIN,cmp1-tyo3.steamserver.net,默认代理',
      'DOMAIN,cmp2-tyo3.steamserver.net,默认代理',
      'OR,((RULE-SET,steam_cn),(DOMAIN-SUFFIX,steamcontent.com),(DOMAIN-SUFFIX,steamchina.com),(DOMAIN-SUFFIX,wmsjsteam.com),(DOMAIN,steampipe.akamaized.net),(DOMAIN,client-download.steampowered.com),(DOMAIN,cs.steampowered.com),(DOMAIN-KEYWORD,epicgames-download),(DOMAIN,download.epicgames.com),(DOMAIN,download2.epicgames.com),(DOMAIN,download3.epicgames.com),(DOMAIN,download4.epicgames.com),(DOMAIN,fastly-download.epicgames.com),(DOMAIN-SUFFIX,epicgamescdn.com),(DOMAIN,egdownload.fastly-edge.com)),DIRECT',
      'OR,((DOMAIN,store.steampowered.com),(DOMAIN-SUFFIX,steamcommunity.com),(DOMAIN,checkout.steampowered.com),(DOMAIN,login.steampowered.com),(DOMAIN,help.steampowered.com),(DOMAIN,api.steampowered.com),(DOMAIN-SUFFIX,steamstatic.com)),默认代理',
      'OR,((DOMAIN,store.epicgames.com),(DOMAIN,www.epicgames.com),(DOMAIN,launcher-public-service-prod06.ol.epicgames.com),(DOMAIN,catalog-public-service-prod06.ol.epicgames.com),(DOMAIN,account-public-service-prod03.ol.epicgames.com),(DOMAIN,entitlement-public-service-prod08.ol.epicgames.com),(DOMAIN,ecommerceintegration-public-service-ecomprod02.ol.epicgames.com),(DOMAIN,payment-website-pci.ol.epicgames.com),(DOMAIN-SUFFIX,store-site-backend-static.ak.epicgames.com),(DOMAIN-SUFFIX,store-site-backend-static-ipv4.ak.epicgames.com),(DOMAIN-SUFFIX,cdn1.epicgames.com),(DOMAIN-SUFFIX,cdn2.epicgames.com)),默认代理',
      'OR,((RULE-SET,games_cn_domain),(DOMAIN-SUFFIX,steampowered.com),(DOMAIN-SUFFIX,steamserver.net),(DOMAIN-SUFFIX,steamgames.com),(DOMAIN-SUFFIX,epicgames.com)),DIRECT',
      'RULE-SET,douyin_domain,DIRECT'
    );
  }

  rules.push('RULE-SET,add_direct_domain,DIRECT');

  if (!minimalMode) {
    if (ruleOptionsEnable.Google) rules.push('RULE-SET,google_ip,Google,no-resolve');
    if (ruleOptionsEnable.Telegram) rules.push('RULE-SET,telegram_ip,Telegram,no-resolve');
    if (ruleOptionsEnable.Twitter) rules.push('RULE-SET,twitter_ip,Twitter,no-resolve');
    if (ruleOptionsEnable.Netflix) rules.push('RULE-SET,netflix_ip,Netflix,no-resolve');
  }

  rules.push('OR,((RULE-SET,cn_domain),(RULE-SET,geolocation-cn),(RULE-SET,cn_ip,no-resolve)),DIRECT');

  if (!minimalMode) {
    if (ruleOptionsEnable.Steam) rules.push('RULE-SET,steam_ip,DIRECT,no-resolve');
    if (ruleOptionsEnable.Meta) rules.push('RULE-SET,facebook_ip,Meta,no-resolve');
    if (ruleOptionsEnable.Spotify) rules.push('RULE-SET,spotify_ip,Spotify,no-resolve');
    if (ruleOptionsEnable.Microsoft) rules.push('RULE-SET,microsoft_ip,Microsoft,no-resolve');
    if (ruleOptionsEnable.Apple) rules.push('RULE-SET,apple_ip,Apple,no-resolve');
    if (ruleOptionsEnable.TikTok) rules.push('RULE-SET,tiktok_ip,TikTok,no-resolve');
  }

  rules.push('RULE-SET,geolocation-!cn,默认代理', 'MATCH,漏网之鱼');

  config.rules = rules;
  return config;
}
