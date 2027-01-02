const Compatible_With_Bettbox = {
  ruleOptionsEnable: true,
  policyGroupOptions: [
    '📹 YouTube',
    '🍀 Google',
    '🤖 ChatGPT',
    '👨🏿‍💻 GitHub',
    '🐬 OneDrive',
    '🪟 Microsoft',
    '🎵 TikTok',
    '📲 Telegram',
    '🎥 NETFLIX',
    '💶 PayPal',
    '🇭🇰 香港',
    '🇯🇵 日本',
    '🇸🇬 狮城',
    '🇺🇲 美国',
  ],
};

/**
 * FlClash 客户端专用覆写脚本（轻量防泄露 + 三重广告拦截版）
 * 项目地址：https://github.com/yudong820/Flclash-rule
 * ------------------------------------------------------------------
 * 基于 config-rule.yaml 改写，结合 FlClash（Concord）与 BettBox 源码深度适配：
 *   - 首行 2000 字符内声明 Compatible_With_Bettbox + policyGroupOptions，原生支持 BettBox 图形化开关分类
 *   - 顶层声明 serviceConfigs，BettBox 自动提取 SVG 图标渲染到脚本选项面板
 *   - 全文不使用动态时间/随机函数，满足 BettBox volatile=false 缓存加速条件
 *   - 自动保留 BettBox 的 x-node-dns 与 FlClash 订阅自带的私有节点 DNS / hosts
 *   - 零宽字符净化、防重名冲突、dialer-proxy 链完整性保护、自动补全 UDP
 *   - 不触碰客户端托管的端口/面板/TUN 栈键，FlClash Concord 校验零告警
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
  // ── 服务分流策略组（BettBox 一级面板展示）──
  '📹 YouTube': true,
  '🍀 Google': true,
  '🤖 ChatGPT': true,
  '👨🏿‍💻 GitHub': true,
  '🐬 OneDrive': true,
  '🪟 Microsoft': true,
  '🎵 TikTok': true,
  '📲 Telegram': true,
  '🎥 NETFLIX': true,
  '💶 PayPal': true,

  // ── 地区节点分组（BettBox 一级面板展示）──
  '🇭🇰 香港': true,
  '🇯🇵 日本': true,
  '🇸🇬 狮城': true,
  '🇺🇲 美国': true,

  // ── 功能与内核选项（BettBox 自动归入「其他设置」二级菜单）──
  极简国内外分流模式: false,
  广告拦截: true,
  启用故障转移组: true,
  启用自动测速组: true,
  过滤非地区节点: true,
  屏蔽境外QUIC: false,
  启用链式家宽落地: false, // 开启后请在下方 HOME_CHAIN_CONFIG 填入家宽节点、家宽订阅或节点名关键词
  启用Concord智能选路: false, // 仅 FlClash v0.9.6+ Concord 内核可用（开启后自动测速组使用 type: smart）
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

const SERVICE_DEFS = [
  { optKey: '📹 YouTube', name: '📹 YouTube', icon: `${ICON_BASE}YouTube.svg`, domainRule: 'youtube_domain', ipRule: null },
  { optKey: '🍀 Google', name: '🍀 Google', icon: `${ICON_BASE}Google.svg`, domainRule: 'google_domain', ipRule: 'google_ip' },
  { optKey: '🤖 ChatGPT', name: '🤖 ChatGPT', icon: `${ICON_BASE}OpenAI.svg`, domainRule: 'ai', ipRule: null },
  { optKey: '👨🏿‍💻 GitHub', name: '👨🏿‍💻 GitHub', icon: `${ICON_BASE}GitHub.svg`, domainRule: 'github_domain', ipRule: null },
  { optKey: '🐬 OneDrive', name: '🐬 OneDrive', icon: `${ICON_BASE}Microsoft.svg`, domainRule: 'onedrive_domain', ipRule: null },
  { optKey: '🪟 Microsoft', name: '🪟 Microsoft', icon: `${ICON_BASE}Microsoft.svg`, domainRule: 'microsoft_domain', ipRule: null },
  { optKey: '🎵 TikTok', name: '🎵 TikTok', icon: `${ICON_BASE}TikTok.svg`, domainRule: 'tiktok_domain', ipRule: null },
  { optKey: '📲 Telegram', name: '📲 Telegram', icon: `${ICON_BASE}Telegram.svg`, domainRule: 'telegram_domain', ipRule: 'telegram_ip' },
  { optKey: '🎥 NETFLIX', name: '🎥 NETFLIX', icon: `${ICON_BASE}Netflix.svg`, domainRule: 'netflix_domain', ipRule: 'netflix_ip' },
  { optKey: '💶 PayPal', name: '💶 PayPal', icon: `${ICON_BASE}PayPal.svg`, domainRule: 'paypal_domain', ipRule: null },
];

const REGION_DEFS = [
  {
    optKey: '🇭🇰 香港',
    selectName: '🇭🇰 香港节点',
    fallbackName: '🔯 香港故转',
    autoName: '♻️ 香港自动',
    icon: `${ICON_BASE}HongKong.svg`,
    filter: "(?i)香港|港区|港服|🇭🇰|hong[ _-]?kong|(?:^|[^a-z0-9])(?:hk|hkg|hkbn)(?:$|[^a-z])",
    excludeFilter: '(?i)台|日|韩|新加坡|狮城|獅城|美|到期|流量|官网|重置|过期|剩余|套餐',
    includeRegex: /香港|港区|港服|🇭🇰|hong[ _-]?kong|(?:^|[^a-z0-9])(?:hk|hkg|hkbn)(?:$|[^a-z])/i,
    excludeRegex: /台|日|韩|新加坡|狮城|獅城|美/i,
  },
  {
    optKey: '🇯🇵 日本',
    selectName: '🇯🇵 日本节点',
    fallbackName: '🔯 日本故转',
    autoName: '♻️ 日本自动',
    icon: `${ICON_BASE}Japan.svg`,
    filter: "(?i)日本|日区|日服|东京|大阪|🇯🇵|japan|tokyo|osaka|(?:^|[^a-z0-9])(?:jp|jpn|tyo|osa|nrt|hnd|kix)(?:$|[^a-z])",
    excludeFilter: '(?i)港|台|韩|新加坡|狮城|獅城|美|到期|流量|官网|重置|过期|剩余|套餐',
    includeRegex: /日本|日区|日服|东京|大阪|🇯🇵|japan|tokyo|osaka|(?:^|[^a-z0-9])(?:jp|jpn|tyo|osa|nrt|hnd|kix)(?:$|[^a-z])/i,
    excludeRegex: /港|台|韩|新加坡|狮城|獅城|美/i,
  },
  {
    optKey: '🇸🇬 狮城',
    selectName: '🇸🇬 狮城节点',
    fallbackName: '🔯 狮城故转',
    autoName: '♻️ 狮城自动',
    icon: `${ICON_BASE}Singapore.svg`,
    filter: "(?i)新加坡|狮城|獅城|坡区|🇸🇬|singapore|(?:^|[^a-z0-9])(?:sg|sgp|sin|xsp)(?:$|[^a-z])",
    excludeFilter: '(?i)港|台|日|韩|美|到期|流量|官网|重置|过期|剩余|套餐',
    includeRegex: /新加坡|狮城|獅城|坡区|🇸🇬|singapore|(?:^|[^a-z0-9])(?:sg|sgp|sin|xsp)(?:$|[^a-z])/i,
    excludeRegex: /港|台|日|韩|美/i,
  },
  {
    optKey: '🇺🇲 美国',
    selectName: '🇺🇲 美国节点',
    fallbackName: '🔯 美国故转',
    autoName: '♻️ 美国自动',
    icon: `${ICON_BASE}America.svg`,
    filter: "(?i)美国|美國|美区|美服|洛杉矶|洛杉磯|硅谷|西雅图|🇺🇸|🇺🇲|united[ _-]?states|(?:^|[^a-z0-9])(?:us|usa|lax|sjc|sfo|jfk|ord|atl|dfw|mia|sea|iad)(?:$|[^a-z])",
    excludeFilter: '(?i)港|台|日|韩|新加坡|狮城|獅城|到期|流量|官网|重置|过期|剩余|套餐',
    includeRegex: /美国|美國|美区|美服|洛杉矶|洛杉磯|硅谷|西雅图|🇺🇸|🇺🇲|united[ _-]?states|(?:^|[^a-z0-9])(?:us|usa|lax|sjc|sfo|jfk|ord|atl|dfw|mia|sea|iad)(?:$|[^a-z])/i,
    excludeRegex: /港|台|日|韩|新加坡|狮城|獅城/i,
  },
];

// 供 BettBox script_options UI 自动提取每个开关对应的图标
const serviceConfigs = [].concat(
  SERVICE_DEFS.map((s) => ({ name: s.optKey, icon: s.icon })),
  REGION_DEFS.map((r) => ({ name: r.optKey, icon: r.icon })),
  [
    { name: '广告拦截', icon: `${ICON_BASE}AdBlock.svg` },
    { name: '启用链式家宽落地', icon: `${ICON_BASE}Home.svg` },
    { name: '启用自动测速组', icon: `${ICON_BASE}Auto.svg` },
    { name: '启用故障转移组', icon: `${ICON_BASE}Static.svg` },
    { name: '启用Concord智能选路', icon: `${ICON_BASE}Smart.svg` },
  ]
);

const INVISIBLE_CHARS_REGEX = /[\u200B\u200E\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;
const INFO_NODE_FILTER =
  '群|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|地址|频道|电报|说明|提示|教程|关注|更新|作者|加入|优惠|福利|邀请|剩余|重置|套餐|续费|expire|traffic|reset|remaining';
const INFO_NODE_REGEX = new RegExp(INFO_NODE_FILTER, 'i');
const RATE_ABOVE_2X_BODY =
  '(?:(?<![0-9.])0*(?:(?:[3-9][0-9]*|[12][0-9]+)(?:\\.[0-9]+)?|2\\.[0-9]*[1-9][0-9]*)\\s*(?:倍|[*×✕✖⨯⨉x](?:(?![A-Za-z0-9])|(?=VIP|IPLC|IEPL|BGP|专线)))|(?<![A-Za-z0-9.])[*×✕✖⨯⨉x]\\s*0*(?:(?:[3-9][0-9]*|[12][0-9]+)(?:\\.[0-9]+)?|2\\.[0-9]*[1-9][0-9]*)(?![A-Za-z0-9.])|(?:倍率|倍数)\\s*[:：]?\\s*0*(?:(?:[3-9][0-9]*|[12][0-9]+)(?:\\.[0-9]+)?|2\\.[0-9]*[1-9][0-9]*)(?![0-9.]))';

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

function isRateAbove2x(name) {
  const m = extractMultiplier(name);
  return m !== null && m > 2;
}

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

const RP_DOMAIN = { type: 'http', interval: 86400, behavior: 'domain', format: 'mrs' };
const RP_IP = { type: 'http', interval: 86400, behavior: 'ipcidr', format: 'mrs' };
const RP_CLASS_TEXT = { type: 'http', interval: 86400, behavior: 'classical', format: 'text' };
const RP_DOMAIN_TEXT = { type: 'http', interval: 86400, behavior: 'domain', format: 'text' };
const RP_CLASS_YAML = { type: 'http', interval: 86400, behavior: 'classical', format: 'yaml' };

function makeProvider(base, url) {
  return Object.assign({}, base, { url });
}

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

  // 修复并验证 dialer-proxy 链，防止中转节点被过滤或重命名后导致 Concord 拒绝配置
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

  // 1. 移除废弃与不兼容键（避免 FlClash Concord 产生告警）
  delete config['global-client-fingerprint'];
  delete config['external-ui'];
  delete config['external-ui-url'];

  // 2. 收集保留名称，清洗节点与检测 proxy-providers
  const minimalMode = !!ruleOptionsEnable.极简国内外分流模式;
  const crossEnabled = !minimalMode && ruleOptionsEnable.启用故障转移组;
  const routeGroup = crossEnabled ? '跨区故障转移' : '🚀 默认代理';
  const reservedNames = new Set([
    'DNS主出口', 'DNS第二出口', '规则更新', 'AI应急故转', '日本稳定',
    '跨区故障转移',
    'GLOBAL',
    'DIRECT',
    'REJECT',
    'REJECT-DROP',
    'PASS',
    'COMPATIBLE',
    'TAILSCALE',
    '直连',
    '🚀 默认代理',
    '🐟 漏网之鱼',
    '♻️ 自动选择',
    '🌐 全部节点',
    HOME_CHAIN_CONFIG.frontGroupName,
    HOME_CHAIN_CONFIG.landingGroupName,
  ]);
  for (let i = 0; i < SERVICE_DEFS.length; i++) reservedNames.add(SERVICE_DEFS[i].name);
  for (let i = 0; i < REGION_DEFS.length; i++) {
    reservedNames.add(REGION_DEFS[i].selectName);
    reservedNames.add(REGION_DEFS[i].fallbackName);
    reservedNames.add(REGION_DEFS[i].autoName);
  }

  const providerNames =
    config['proxy-providers'] && typeof config['proxy-providers'] === 'object'
      ? Object.keys(config['proxy-providers'])
      : [];
  const rawCleanProxies = sanitizeProxies(config, reservedNames);
  const homeChain = prepareHomeChain(config, rawCleanProxies, reservedNames);
  const cleanProxies = homeChain.remainingProxies;
  const allNodeNames = cleanProxies.map((p) => p.name);

  if (allNodeNames.length === 0 && providerNames.length === 0) {
    return config;
  }

  // 追加「直连」出站及链式家宽落地节点（家宽节点不放入前置池，杜绝循环死锁）
  config.proxies = cleanProxies.concat(homeChain.extraChainProxies, [{ name: '直连', type: 'direct' }]);

  // 3. 安全通用选项（不覆盖客户端托管的端口、allow-lan、external-controller 与 TUN 栈）
  config['unified-delay'] = true;
  config['tcp-concurrent'] = false;
  config.profile = Object.assign({}, config.profile, {
    'store-selected': false,
    'store-fake-ip': true,
  });

  // 清理原有 tun 中会在非 Linux Concord 平台告警的键
  if (config.tun && typeof config.tun === 'object') {
    delete config.tun['auto-redirect'];
    delete config.tun['endpoint-independent-nat'];
  }

  // 4. 嗅探配置
  if (ruleOptionsEnable.覆盖嗅探配置) {
    config.sniffer = {
      enable: true,
      'force-dns-mapping': true,
      'parse-pure-ip': true,
      'override-destination': true,
      sniff: {
        HTTP: { ports: ['80', '8080-8880'], 'override-destination': true },
        TLS: { ports: ['443', '8443'] },
        QUIC: { ports: ['443', '8443'] },
      },
      'skip-domain': ['Mijia Cloud', '+.push.apple.com'],
    };
  }

  // 5. DNS 防泄露配置（保留 BettBox x-node-dns 及订阅私有节点 DNS/hosts，不抢占 dns.listen 端口）
  const { proxyServerPolicy, privateServers, extraFakeIpFilter, mergedHosts } =
    mergeNodeDnsAndHosts(config, rawCleanProxies);
  if (Object.keys(mergedHosts).length > 0) {
    config.hosts = mergedHosts;
  }

  if (ruleOptionsEnable.覆盖DNS配置) {
    const localDns = ['tls://dns.alidns.com:853#DIRECT', 'https://doh.pub/dns-query#DIRECT'];
    const localPolicy = {};
    for (const pattern of [
      'rule-set:cn_domain',
      'rule-set:private_domain',
      'rule-set:steam_cn',
      '+.steamcontent.com',
      '+.epicgamescdn.com',
      'epicgames-download1.akamaized.net',
      '+.epicgames-download1-1251447533.file.myqcloud.com',
      'fastly-download.epicgames.com',
      'download.epicgames.com',
      'download2.epicgames.com',
      'download3.epicgames.com',
      'download4.epicgames.com',
    ]) {
      localPolicy[pattern] = localDns.slice();
    }
    const baseProxyServerNs = [
      'tls://dns.alidns.com:853',
      'https://doh.pub/dns-query',
    ];
    const proxyServerNs =
      providerNames.length > 0 && privateServers.length > 0
        ? uniqueList(privateServers.concat(baseProxyServerNs))
        : baseProxyServerNs;

    const dnsConfig = {
      enable: true,
      'cache-algorithm': 'arc',
      ipv6: false,
      'respect-rules': true,
      'enhanced-mode': 'fake-ip',
      'fake-ip-range': '198.18.0.1/16',
      'fake-ip-filter-mode': 'blacklist',
      'default-nameserver': ['https://223.5.5.5/dns-query', 'tls://223.6.6.6:853'],
      'proxy-server-nameserver': proxyServerNs,
      'direct-nameserver': localDns,
      'nameserver-policy': localPolicy,
      nameserver: [
        'https://cloudflare-dns.com/dns-query#' + routeGroup,
        'https://dns.google/dns-query#' + routeGroup,
      ],
      'fake-ip-filter': uniqueList(
        [
          '+.lan',
          '+.local',
          'rule-set:fakeipfilter_domain',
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
        ].concat(extraFakeIpFilter)
      ),
    };
    if (Object.keys(proxyServerPolicy).length > 0) {
      dnsConfig['proxy-server-nameserver-policy'] = proxyServerPolicy;
    }
    config.dns = dnsConfig;
  }

  // 6. 构建策略组（自动选择组排除严格大于 2 倍率的节点，保留 2 倍及以下）
  const autoGroupType = ruleOptionsEnable.启用Concord智能选路 ? 'smart' : 'url-test';
  const normalRateNodeNames = allNodeNames.filter((n) => !isRateAbove2x(n));

  const allBaseGroup = { 'exclude-type': 'direct|reject', 'empty-fallback': 'REJECT' };
  if (allNodeNames.length > 0) allBaseGroup.proxies = allNodeNames;
  if (providerNames.length > 0) {
    allBaseGroup.use = providerNames;
    allBaseGroup['exclude-filter'] = ruleOptionsEnable.过滤非地区节点
      ? `(?i)直连|拒绝|${INFO_NODE_FILTER}`
      : '(?i)直连|拒绝';
  }

  const autoBaseGroup = { 'exclude-type': 'direct|reject', 'empty-fallback': 'REJECT' };
  const globalAutoStatic = normalRateNodeNames.length || providerNames.length ? normalRateNodeNames : ['REJECT'];
  if (globalAutoStatic.length > 0) autoBaseGroup.proxies = globalAutoStatic;
  if (providerNames.length > 0) {
    autoBaseGroup.use = providerNames;
    autoBaseGroup['exclude-filter'] = ruleOptionsEnable.过滤非地区节点
      ? `(?i)直连|拒绝|${INFO_NODE_FILTER}|${RATE_ABOVE_2X_BODY}`
      : `(?i)直连|拒绝|${RATE_ABOVE_2X_BODY}`;
  }

  const globalAutoGroup = Object.assign(
    {
      name: '♻️ 自动选择',
      type: autoGroupType,
      url: TEST_URL,
      'expected-status': '204',
      interval: 900,
      timeout: 5000,
      'max-failed-times': 5,
      tolerance: 80,
      lazy: true,
      icon: `${ICON_BASE}Auto.svg`,
    },
    autoBaseGroup
  );
  const allNodesGroup = Object.assign(
    {
      name: '🌐 全部节点',
      type: 'select',
      icon: `${ICON_BASE}Static.svg`,
    },
    allBaseGroup
  );

  const regionSelectGroups = [];
  const regionFallbackGroups = [];
  const regionAutoGroups = [];

  if (!minimalMode) {
    for (let i = 0; i < REGION_DEFS.length; i++) {
      const region = REGION_DEFS[i];
      if (!ruleOptionsEnable[region.optKey]) continue;

      const matchedStatic = allNodeNames.filter((name) => {
        const cleaned = cleanName(name);
        return region.includeRegex.test(cleaned) && !region.excludeRegex.test(cleaned);
      });
      if (matchedStatic.length === 0 && providerNames.length === 0) continue;

      const baseRegion = { 'exclude-type': 'direct|reject', 'empty-fallback': 'REJECT' };
      if (matchedStatic.length > 0) baseRegion.proxies = matchedStatic;
      if (providerNames.length > 0) {
        baseRegion.use = providerNames;
        baseRegion.filter = region.filter;
        baseRegion['exclude-filter'] = region.excludeFilter;
      }

      regionSelectGroups.push(
        Object.assign(
          { name: region.selectName, type: 'select', icon: region.icon },
          baseRegion
        )
      );

      const eligible = matchedStatic.filter((n) => !isRateAbove2x(n));
      if (ruleOptionsEnable.启用故障转移组 && (eligible.length || providerNames.length)) {
        const failSource = Object.assign({}, baseRegion);
        if (eligible.length) failSource.proxies = eligible; else delete failSource.proxies;
        if (providerNames.length) failSource['exclude-filter'] = region.excludeFilter+'|'+RATE_ABOVE_2X_BODY;
        regionFallbackGroups.push(
          Object.assign(
            {
              name: region.fallbackName,
              type: 'fallback',
              url: TEST_URL,
              'expected-status': '204',
              interval: 900,
              timeout: 5000,
              'max-failed-times': 5,
              lazy: true,
              icon: region.icon,
            },
            failSource
          )
        );
      }

      if (ruleOptionsEnable.启用自动测速组) {
        const matchedAutoStatic = matchedStatic.filter((n) => !isRateAbove2x(n));
        if (matchedAutoStatic.length > 0 || providerNames.length > 0) {
          const autoRegion = { 'exclude-type': 'direct|reject', 'empty-fallback': 'REJECT' };
          if (matchedAutoStatic.length > 0) autoRegion.proxies = matchedAutoStatic;
          if (providerNames.length > 0) {
            autoRegion.use = providerNames;
            autoRegion.filter = region.filter;
            autoRegion['exclude-filter'] = `${region.excludeFilter}|${RATE_ABOVE_2X_BODY}`;
          }
          regionAutoGroups.push(
            Object.assign(
              {
                name: region.autoName,
                type: autoGroupType,
                url: TEST_URL,
                'expected-status': '204',
                interval: 900,
                timeout: 5000,
                'max-failed-times': 5,
                tolerance: 80,
                lazy: true,
                icon: region.icon,
              },
              autoRegion
            )
          );
        }
      }
    }
  }

  const fallbackNames = regionFallbackGroups.map((g) => g.name);
  const autoNames = regionAutoGroups.map((g) => g.name);
  const selectNames = regionSelectGroups.map((g) => g.name);

  const usFirst = (arr) => {
    const us = arr.filter((n) => n.indexOf('美国') !== -1);
    const rest = arr.filter((n) => n.indexOf('美国') === -1);
    return us.concat(rest);
  };

  const defaultProxyChoices = uniqueList(
    [].concat(fallbackNames, autoNames, ['♻️ 自动选择'], selectNames, ['🌐 全部节点', '直连'])
  );
  const crossGroups = [];
  if (crossEnabled) {
    const routeChoices = autoNames.length ? autoNames : fallbackNames;
    crossGroups.push(makeCrossFallback(routeChoices.concat('♻️ 自动选择')));
    defaultProxyChoices.unshift(routeGroup);
  }
  const serviceProxyChoices = uniqueList(
    [].concat(
      usFirst(fallbackNames),
      usFirst(autoNames),
      ['♻️ 自动选择'],
      selectNames,
      ['🌐 全部节点', '直连']
    )
  );
  if (homeChain.active) {
    defaultProxyChoices.splice(1, 0, homeChain.landingGroupName);
    serviceProxyChoices.splice(1, 0, homeChain.landingGroupName);
  }
  const finalChoices = uniqueList(['🚀 默认代理'].concat(serviceProxyChoices));

  const homeChainGroups = [];
  if (homeChain.active) {
    const landingGroup = {
      name: homeChain.landingGroupName,
      type: 'select',
      icon: `${ICON_BASE}Home.svg`,
    };
    if (homeChain.landingNodeNames.length > 0) landingGroup.proxies = homeChain.landingNodeNames;
    if (homeChain.hasChainProvider) landingGroup.use = [homeChain.providerName];

    const frontCandidates = uniqueList(
      [].concat(autoNames, fallbackNames, ['♻️ 自动选择'], selectNames, ['🌐 全部节点'])
    );
    const frontGroup = {
      name: homeChain.frontGroupName,
      type: 'select',
      proxies: frontCandidates,
      icon: `${ICON_BASE}Proxy.svg`,
    };
    homeChainGroups.push(landingGroup, frontGroup);
  }

  const serviceGroups = [];
  if (!minimalMode) {
    for (let i = 0; i < SERVICE_DEFS.length; i++) {
      const svc = SERVICE_DEFS[i];
      if (!ruleOptionsEnable[svc.optKey]) continue;
      serviceGroups.push({
        name: svc.name,
        type: 'select',
        proxies: svc.domainRule === 'ai' && fallbackNames.includes('🔯 美国故转')
          ? uniqueList(['🔯 美国故转'].concat(finalChoices))
          : finalChoices.slice(),
        icon: svc.icon,
      });
    }
  }

  config['proxy-groups'] = [].concat(
    [
      {
        name: '🚀 默认代理',
        type: 'select',
        proxies: defaultProxyChoices,
        icon: `${ICON_BASE}Proxy.svg`,
      },
    ],
    crossGroups,
    homeChainGroups,
    serviceGroups,
    [
      {
        name: '🐟 漏网之鱼',
        type: 'select',
        proxies: finalChoices,
        icon: `${ICON_BASE}Stack.svg`,
      },
    ],
    regionSelectGroups,
    regionFallbackGroups,
    regionAutoGroups,
    [globalAutoGroup, allNodesGroup]
  );

  // 7. 规则集（按启用项按需挂载）
  const ruleProviders = {
    fakeipfilter_domain: makeProvider(
      RP_DOMAIN,
      'https://raw.githubusercontent.com/wwqgtxx/clash-rules/release/fakeip-filter.mrs'
    ),
    steam_cn: makeProvider(
      RP_DOMAIN,
      'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/steam@cn.mrs'
    ),
    private_domain: makeProvider(
      RP_DOMAIN,
      'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/private.mrs'
    ),
    private_ip: makeProvider(
      RP_IP,
      'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/private.mrs'
    ),
    proxylite: makeProvider(
      RP_CLASS_TEXT,
      'https://raw.githubusercontent.com/qichiyuhub/rule/refs/heads/main/rules/proxy.list'
    ),
    apple_domain: makeProvider(
      RP_DOMAIN,
      'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/apple.mrs'
    ),
    apple_ip: makeProvider(
      RP_IP,
      'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo-lite/geoip/apple.mrs'
    ),
    'geolocation-!cn': makeProvider(
      RP_DOMAIN,
      'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/geolocation-!cn.mrs'
    ),
    cn_domain: makeProvider(
      RP_DOMAIN,
      'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/cn.mrs'
    ),
    cn_ip: makeProvider(
      RP_IP,
      'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/cn.mrs'
    ),
  };

  if (ruleOptionsEnable.广告拦截) {
    ruleProviders.adblock = makeProvider(
      RP_DOMAIN_TEXT,
      'https://raw.githubusercontent.com/zzzt27/clash-AdsBlock/main/oisd_small.txt'
    );
    ruleProviders.AdGuard = makeProvider(
      RP_CLASS_YAML,
      'https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/AdGuardSDNSFilter/AdGuardSDNSFilter_Classical.yaml'
    );
    ruleProviders.AWAvenue = makeProvider(
      RP_DOMAIN,
      'https://raw.githubusercontent.com/TG-Twilight/AWAvenue-Ads-Rule/main/Filters/AWAvenue-Ads-Rule-Clash.mrs'
    );
  }

  const serviceProviderUrls = {
    ai: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/category-ai-!cn.mrs'],
    youtube_domain: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/youtube.mrs'],
    google_domain: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/google.mrs'],
    google_ip: [RP_IP, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/google.mrs'],
    github_domain: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/github.mrs'],
    telegram_domain: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/telegram.mrs'],
    telegram_ip: [RP_IP, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/telegram.mrs'],
    netflix_domain: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/netflix.mrs'],
    netflix_ip: [RP_IP, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geoip/netflix.mrs'],
    paypal_domain: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/paypal.mrs'],
    onedrive_domain: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/onedrive.mrs'],
    microsoft_domain: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/microsoft.mrs'],
    tiktok_domain: [RP_DOMAIN, 'https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/meta/geo/geosite/tiktok.mrs'],
  };

  if (!minimalMode) {
    for (let i = 0; i < SERVICE_DEFS.length; i++) {
      const svc = SERVICE_DEFS[i];
      if (!ruleOptionsEnable[svc.optKey]) continue;
      const dEntry = serviceProviderUrls[svc.domainRule];
      if (dEntry) ruleProviders[svc.domainRule] = makeProvider(dEntry[0], dEntry[1]);
      if (svc.ipRule && serviceProviderUrls[svc.ipRule]) {
        const iEntry = serviceProviderUrls[svc.ipRule];
        ruleProviders[svc.ipRule] = makeProvider(iEntry[0], iEntry[1]);
      }
    }
  }

  for (const provider of Object.values(ruleProviders)) provider.proxy = routeGroup;
  config['rule-providers'] = ruleProviders;

  // 8. 分流规则（MATCH 始终位于最后，杜绝 Concord rule_unreachable 告警）
  const rules = [];
  if (!minimalMode && ruleOptionsEnable['🤖 ChatGPT']) rules.push('DOMAIN-SUFFIX,capy.ai,🤖 ChatGPT');

  if (ruleOptionsEnable.广告拦截) {
    rules.push(
      'RULE-SET,adblock,REJECT',
      'RULE-SET,AdGuard,REJECT',
      'RULE-SET,AWAvenue,REJECT'
    );
  }

  if (ruleOptionsEnable.屏蔽境外QUIC) {
    rules.push(
      'AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((OR,((RULE-SET,cn_domain),(RULE-SET,private_domain),(RULE-SET,private_ip,no-resolve),(RULE-SET,cn_ip,no-resolve)))))),REJECT'
    );
  }

  rules.push(
    'RULE-SET,private_ip,直连,no-resolve',
    'RULE-SET,private_domain,直连',
    'DOMAIN,cmp1-tyo3.steamserver.net,🚀 默认代理',
    'DOMAIN,cmp2-tyo3.steamserver.net,🚀 默认代理',
    'OR,((RULE-SET,steam_cn),(DOMAIN-SUFFIX,steamcontent.com),(DOMAIN-SUFFIX,steamchina.com),(DOMAIN-SUFFIX,wmsjsteam.com),(DOMAIN,steampipe.akamaized.net),(DOMAIN,client-download.steampowered.com),(DOMAIN,cs.steampowered.com),(DOMAIN-KEYWORD,epicgames-download),(DOMAIN,download.epicgames.com),(DOMAIN,download2.epicgames.com),(DOMAIN,download3.epicgames.com),(DOMAIN,download4.epicgames.com),(DOMAIN,fastly-download.epicgames.com),(DOMAIN-SUFFIX,epicgamescdn.com),(DOMAIN,egdownload.fastly-edge.com)),直连',
    'OR,((DOMAIN,store.steampowered.com),(DOMAIN-SUFFIX,steamcommunity.com),(DOMAIN,checkout.steampowered.com),(DOMAIN,login.steampowered.com),(DOMAIN,help.steampowered.com),(DOMAIN,api.steampowered.com),(DOMAIN-SUFFIX,steamstatic.com)),🚀 默认代理',
    'OR,((DOMAIN,store.epicgames.com),(DOMAIN,www.epicgames.com),(DOMAIN,launcher-public-service-prod06.ol.epicgames.com),(DOMAIN,catalog-public-service-prod06.ol.epicgames.com),(DOMAIN,account-public-service-prod03.ol.epicgames.com),(DOMAIN,entitlement-public-service-prod08.ol.epicgames.com),(DOMAIN,ecommerceintegration-public-service-ecomprod02.ol.epicgames.com),(DOMAIN,payment-website-pci.ol.epicgames.com),(DOMAIN-SUFFIX,store-site-backend-static.ak.epicgames.com),(DOMAIN-SUFFIX,store-site-backend-static-ipv4.ak.epicgames.com),(DOMAIN-SUFFIX,cdn1.epicgames.com),(DOMAIN-SUFFIX,cdn2.epicgames.com)),🚀 默认代理',
    'OR,((DOMAIN-SUFFIX,steampowered.com),(DOMAIN-SUFFIX,steamserver.net),(DOMAIN-SUFFIX,steamgames.com),(DOMAIN-SUFFIX,epicgames.com)),直连'
  );

  if (!minimalMode && ruleOptionsEnable['🤖 ChatGPT']) {
    rules.push(
      'DOMAIN-SUFFIX,gemini.google.com,🤖 ChatGPT',
      'DOMAIN-SUFFIX,gemini.google,🤖 ChatGPT',
      'DOMAIN-SUFFIX,gemini.gstatic.com,🤖 ChatGPT',
      'DOMAIN-SUFFIX,aistudio.google.com,🤖 ChatGPT',
      'DOMAIN,geminiweb-pa.googleapis.com,🤖 ChatGPT',
      'DOMAIN,geminiweb-pa.clients6.google.com,🤖 ChatGPT',
      'DOMAIN,generativelanguage.googleapis.com,🤖 ChatGPT',
      'DOMAIN,alkalimakersuite-pa.googleapis.com,🤖 ChatGPT',
      'DOMAIN,cloudcode-pa.googleapis.com,🤖 ChatGPT',
      'RULE-SET,ai,🤖 ChatGPT'
    );
  }
  rules.push('RULE-SET,proxylite,🚀 默认代理');
  if (!minimalMode) {
    for (let i = 0; i < SERVICE_DEFS.length; i++) {
      const svc = SERVICE_DEFS[i];
      if (!ruleOptionsEnable[svc.optKey] || svc.domainRule === 'ai') continue;
      rules.push(`RULE-SET,${svc.domainRule},${svc.name}`);
    }
  }

  rules.push('RULE-SET,apple_domain,直连', 'RULE-SET,apple_ip,直连,no-resolve');

  if (!minimalMode) {
    for (let i = 0; i < SERVICE_DEFS.length; i++) {
      const svc = SERVICE_DEFS[i];
      if (!ruleOptionsEnable[svc.optKey] || !svc.ipRule) continue;
      rules.push(`RULE-SET,${svc.ipRule},${svc.name},no-resolve`);
    }
  }

  rules.push(
    'RULE-SET,geolocation-!cn,🚀 默认代理',
    'RULE-SET,cn_domain,直连',
    'RULE-SET,cn_ip,直连,no-resolve',
    'MATCH,🐟 漏网之鱼'
  );

  config.rules = rules;
  return clientTune(config,{adv:false,fl:true,manageDNS:!!ruleOptionsEnable.覆盖DNS配置,minimal:minimalMode,doTime:true});
}

// 按客户端设置独立出口、规则周期及可用的应急组。

function clientTune(config,opts) {
  const {fl,adv,manageDNS,minimal,doTime}=opts;
  const groups=config['proxy-groups'];
  const get=name=>groups.find(g=>g.name===name);
  const rules=config['rule-providers'];
  const cross=get('跨区故障转移');
  const auto=adv?'自动选择':'♻️ 自动选择';
  const backup=adv?'手动选择':'🌐 全部节点';
  const add=(group)=>{if(!get(group.name))groups.push(group)};
  const candidates=arr=>Array.from(new Set(arr.filter(n=>!!get(n))));
  const selector=(name,choices)=>{
    const list=candidates(choices);
    if(list.length)add({name,type:'select',proxies:list,'default-selected':list[0],'empty-fallback':'REJECT'});
  };
  const route=cross?cross.name:adv?'默认代理':'🚀 默认代理';
  const areas=adv?['香港自动','日本自动','新加坡自动','台湾自动','美国稳定','欧洲自动']:['♻️ 香港自动','♻️ 日本自动','♻️ 狮城自动','♻️ 美国自动'];
  const choices=[route,auto].concat(areas,backup);
  if(adv&&!minimal){
    const jp=get('日本自动');
    if(jp&&!get('日本稳定')){
      const stable=Object.assign({},jp,{name:'日本稳定',type:'fallback'});
      delete stable.tolerance;add(stable);
    }
    for(const pair of [['Crypto','日本稳定'],['PayPal','美国稳定']]){
      const g=get(pair[0]);
      if(g&&get(pair[1])&&!g.proxies.includes(pair[1]))g.proxies=g.proxies.concat(pair[1]);
    }
  }
  if(!minimal){
    if(manageDNS){
      selector('DNS主出口',choices);
      selector('DNS第二出口',[auto,route].concat(areas,backup));
    }
    selector('规则更新',choices);
    const ai=get(adv?'AI':'🤖 ChatGPT');
    const emergency=candidates(adv?['美国稳定','日本稳定','新加坡自动']:['🔯 美国故转','🔯 日本故转','🔯 狮城故转']);
    if(ai&&emergency.length>=2&&!get('AI应急故转')){
      add({name:'AI应急故转',type:'fallback',proxies:emergency,url:'https://www.gstatic.com/generate_204','expected-status':204,interval:300,timeout:5000,lazy:true,'max-failed-times':3,'empty-fallback':'REJECT'});
      ai.proxies=ai.proxies.slice();ai.proxies.splice(1,0,'AI应急故转');
    }
  }
  if(manageDNS&&config.dns){
    const dns=config.dns;
    dns['direct-nameserver-follow-policy']=true;
    dns['prefer-h3']=false;
    dns['default-nameserver']=Array.from(new Set((dns['default-nameserver']||[]).concat('tls://1.1.1.1:853')));
    if(!minimal)dns.nameserver=['https://cloudflare-dns.com/dns-query#DNS主出口','https://dns.google/dns-query#DNS第二出口'];
  }
  const day=new Set(['ads_domain','adblock','AdGuard','AWAvenue','ai','steam_cn','vowifi','vowifi_ip','fakeip_filter','fakeipfilter_domain','cn_domain','cn_ip','private_ip','private_domain','add_direct_domain','geolocation-cn','geolocation-!cn','netflix_domain','youtube_domain','disney_domain','spotify_domain','twitch_domain','tiktok_domain','appletv_domain','games_cn_domain','games_domain','google_domain','steam','proxylite']);
  const slow=new Set(['synology','nvidia_cn','speedtest_domain','ehentai','patreon','pikpak','emby','add_emby','emby_domain','emby_ip']);
  const counts={};
  for(const key of Object.keys(rules)){
    const p=rules[key];if(p.type!=='http')continue;
    const h=day.has(key)?24:slow.has(key)?60:p.behavior==='ipcidr'?46:36;
    const i=counts[h]||0;counts[h]=i+1;
    rules[key]=Object.assign({},p,{proxy:minimal?route:'规则更新',interval:h*3600+i*277});
  }
  for(const g of groups){
    if(g.interval===900)g['max-failed-times']=8;
    if(fl&&g['default-selected']&&g.proxies&&g.proxies.includes(g['default-selected'])){
      const first=g['default-selected'];g.proxies=[first].concat(g.proxies.filter(n=>n!==first));
    }
  }
  if(doTime){config['keep-alive-idle']=300;config['keep-alive-interval']=30;}
  // 仅调整面板展示，保留组内候选、默认出口和规则优先级。
  const panelOrder = [
    "🚀 默认代理", "🌐 全部节点", "跨区故障转移", "♻️ 自动选择",
    "🤖 ChatGPT", "🍀 Google", "👨🏿‍💻 GitHub", "🪟 Microsoft", "🐬 OneDrive",
    "📹 YouTube", "🎥 NETFLIX", "🎵 TikTok", "📲 Telegram", "💶 PayPal", "🐟 漏网之鱼",
    "DNS主出口", "DNS第二出口", "规则更新", "AI应急故转",
    "🇭🇰 香港节点", "♻️ 香港自动", "🔯 香港故转",
    "🇯🇵 日本节点", "♻️ 日本自动", "🔯 日本故转",
    "🇸🇬 狮城节点", "♻️ 狮城自动", "🔯 狮城故转",
    "🇺🇲 美国节点", "♻️ 美国自动", "🔯 美国故转",
    "🏠 链式家宽落地", "🚀 前置中转",
  ];
  const panelIcons = {"跨区故障转移":"Bypass","DNS主出口":"Server","DNS第二出口":"Global","规则更新":"Auto","AI应急故转":"Smart"};
  for (const group of groups) {
    if (!group.icon && panelIcons[group.name]) group.icon = ICON_BASE + panelIcons[group.name] + ".svg";
  }
  const panelRank = name => {
    const i = panelOrder.indexOf(name);
    return i < 0 ? panelOrder.length : i;
  };
  groups.sort((a, b) => panelRank(a.name) - panelRank(b.name));
  return config;
}
