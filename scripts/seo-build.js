/* 一次性 SEO 构建脚本：注入 meta/OG/JSON-LD、生成 sitemap 与 robots */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://tools.guonl.cn';
const SITE = '工具大全';
const OG_IMAGE = BASE + '/assets/og-cover.png';
const TODAY = new Date().toISOString().slice(0, 10);

function read(p) { return fs.readFileSync(path.join(ROOT, p), 'utf8'); }
function write(p, s) { fs.writeFileSync(path.join(ROOT, p), s); }

/* ---------- 页面数据 ---------- */
const pages = {
  'tools/json-formatter.html': {
    name: 'JSON 格式化',
    title: 'JSON 格式化 - 在线 JSON 美化与校验工具 - 工具大全',
    desc: '在线 JSON 格式化工具，支持 JSON 美化与压缩、语法校验、树形浏览、搜索定位、键名排序和错误行列提示，纯前端本地运行，数据不上传。',
    keywords: 'JSON格式化,JSON美化,JSON校验,JSON在线工具,JSON压缩,JSON树形查看',
    cat: 'DeveloperApplication'
  },
  'tools/timestamp.html': {
    name: '时间戳转换',
    title: '时间戳转换 - 在线 Unix 时间戳与日期互转 - 工具大全',
    desc: '在线时间戳转换工具，支持 Unix 时间戳与日期时间双向转换、时区选择、秒/毫秒切换、当前时间戳与批量转换，纯前端本地运行。',
    keywords: '时间戳转换,Unix时间戳,时间戳在线转换,日期转时间戳,时间戳转日期',
    cat: 'DeveloperApplication'
  },
  'tools/codec.html': {
    name: '信息编解码',
    title: '信息编解码 - 在线 Base64/URL/Unicode 转换 - 工具大全',
    desc: '在线信息编解码工具，支持 Unicode、URL、Base64、UTF-16、Hex、HTML 实体、JWT、Cookie、Gzip 等 24 种编解码方式，免费且不上传数据。',
    keywords: '信息编解码,Base64解码,URL编码,Unicode转换,Hex转换,JWT解析,在线解码工具',
    cat: 'DeveloperApplication'
  },
  'tools/code-beautify.html': {
    name: '代码美化',
    title: '代码美化 - 在线 JS/CSS/HTML 格式化工具 - 工具大全',
    desc: '在线代码美化工具，支持 JavaScript、CSS、HTML、XML、SQL 五种代码的格式化与缩进美化，带语法高亮并可导入本地文件，免费无需安装。',
    keywords: '代码美化,代码格式化,JS格式化,CSS格式化,HTML格式化,SQL格式化,在线代码美化',
    cat: 'DeveloperApplication'
  },
  'tools/hex-convert.html': {
    name: '进制转换',
    title: '进制转换 - 在线 2-62 进制与 Base58 转换 - 工具大全',
    desc: '在线进制转换工具，支持 2 到 62 进制互转，包含二进制、八进制、十进制、十六进制、Base32、Base58、Base62，支持大整数、负数与字节序查看。',
    keywords: '进制转换,二进制转换,十六进制转换,在线进制转换,Base58,Base62',
    cat: 'DeveloperApplication'
  },
  'tools/crontab.html': {
    name: 'Crontab 解析',
    title: 'Crontab 解析 - 在线 cron 表达式解析与执行时间 - 工具大全',
    desc: '在线 Crontab 表达式解析工具，支持 Linux 5 位与 Spring 6 位 cron，实时校验、中文解释并列出未来 10 次执行时间，附常用表达式示例。',
    keywords: 'Crontab,cron表达式,cron解析,cron在线工具,定时任务表达式',
    cat: 'DeveloperApplication'
  },
  'tools/compare.html': {
    name: '对照默写本',
    title: '对照默写本 - 在线代码默写与差异对比 - 工具大全',
    desc: '在线代码对照默写本，左侧参考代码、右侧默写练习，支持 Python、Java 与纯文本模式，实时对比差异并提示漏写错写内容。',
    keywords: '代码默写,对照默写,代码对比,代码练习,差异对比',
    cat: 'DeveloperApplication'
  },
  'tools/base64.html': {
    name: 'Base64 加解密',
    title: 'Base64 加解密 - 在线 Base64 编码解码 - 工具大全',
    desc: '在线 Base64 编码解码工具，支持中文、Emoji 与特殊字符，粘贴即得结果并一键复制；纯前端本地运算，文本不经过服务器，适合接口调试与数据传输。',
    keywords: 'Base64,Base64编码,Base64解码,在线Base64,base64加密解密',
    cat: 'DeveloperApplication'
  },
  'tools/image-base64.html': {
    name: '图片转 Base64',
    title: '图片转 Base64 - 在线图片转 DataURI 工具 - 工具大全',
    desc: '在线图片转 Base64 工具，支持上传、拖拽、粘贴截图或输入图片地址，生成 DataURI/Base64 编码，也可将 Base64 还原为图片下载。',
    keywords: '图片转Base64,图片转DataURI,Base64转图片,在线图片编码',
    cat: 'DeveloperApplication'
  },
  'tools/image-compress.html': {
    name: '图片压缩',
    title: '图片压缩 - 在线批量压缩与格式转换 - 工具大全',
    desc: '在线图片压缩工具，支持 PNG、JPEG、WebP 批量压缩，可调质量、限制最长边、转换格式，PNG 支持调色板量化压缩，全部本地处理并可打包下载。',
    keywords: '图片压缩,在线压缩图片,PNG压缩,JPEG压缩,WebP转换,批量压缩图片',
    cat: 'DeveloperApplication'
  },
  'tools/uuid.html': {
    name: 'UUID 生成器',
    title: 'UUID 生成器 - 在线批量生成 UUID v4 - 工具大全',
    desc: '在线 UUID 生成器，批量生成符合 RFC 4122 的 UUID v4 唯一标识，支持大写、去连字符等输出格式，一键复制结果。',
    keywords: 'UUID生成,UUID v4,GUID生成器,唯一标识生成,在线UUID',
    cat: 'DeveloperApplication'
  },
  'tools/md5.html': {
    name: 'MD5 加密',
    title: 'MD5 加密 - 在线 MD5 计算与校验工具 - 工具大全',
    desc: '在线 MD5 计算工具，支持对文本或文件生成 32 位 MD5 摘要，可追加自定义盐值，结果一键复制，常用于接口签名与文件完整性校验。',
    keywords: 'MD5,MD5加密,MD5在线计算,文件MD5,MD5校验',
    cat: 'DeveloperApplication'
  },
  'tools/url-encode.html': {
    name: 'URL 编解码',
    title: 'URL 编解码 - 在线 URL 编码解码工具 - 工具大全',
    desc: '在线 URL 编码解码工具，支持 encodeURIComponent 编码与还原，中文、特殊字符与 Query 参数一键转换。',
    keywords: 'URL编码,URL解码,URLEncode,URLDecode,在线URL转换',
    cat: 'DeveloperApplication'
  },
  'tools/regex.html': {
    name: '正则表达式测试',
    title: '正则表达式测试 - 在线正则调试与匹配 - 工具大全',
    desc: '在线正则表达式测试工具，实时显示匹配结果、分组与替换预览，内置常用正则库，支持 JavaScript 正则语法与标志位切换。',
    keywords: '正则表达式,正则测试,在线正则,regex测试,正则表达式在线工具',
    cat: 'DeveloperApplication'
  },
  'tools/unicode.html': {
    name: '中文/Unicode 转换',
    title: '中文/Unicode 转换 - 在线 Unicode 编码转换 - 工具大全',
    desc: '在线中文与 Unicode 互转工具，支持 \\uXXXX 十六进制与十进制编码，可用于调试转义字符、处理接口返回的编码文本。',
    keywords: 'Unicode转换,中文转Unicode,Unicode转中文,Unicode编码',
    cat: 'UtilitiesApplication'
  },
  'tools/fullhalf.html': {
    name: '全角半角转换',
    title: '全角半角转换 - 在线全角半角互转工具 - 工具大全',
    desc: '在线全角半角转换工具，一键将全角字母、数字、标点转为半角或反向转换，支持批量粘贴处理，适用于表单数据清洗与文本规范化，结果可一键复制。',
    keywords: '全角半角转换,全角转半角,半角转全角,全角半角在线转换',
    cat: 'UtilitiesApplication'
  },
  'tools/text-diff.html': {
    name: '文本对比',
    title: '文本对比 - 在线文本差异对比工具 - 工具大全',
    desc: '在线文本对比工具，逐行比较两段文本差异，高亮显示新增与删除内容并统计变更行数，适合配置、日志、文案与接口返回结果比对，差异一目了然。',
    keywords: '文本对比,文本diff,在线对比工具,差异对比,文本比较',
    cat: 'UtilitiesApplication'
  },
  'tools/case-convert.html': {
    name: '大小写转换',
    title: '大小写转换 - 在线命名风格转换工具 - 工具大全',
    desc: '在线大小写转换工具，支持全部大写、小写、首字母大写，以及驼峰、下划线、中划线、常量等命名风格互转，适合代码变量命名与接口字段处理。',
    keywords: '大小写转换,驼峰命名,下划线命名,字母大小写转换,命名风格转换',
    cat: 'UtilitiesApplication'
  },
  'tools/daxie.html': {
    name: '数字转人民币大写',
    title: '数字转人民币大写 - 在线金额大写转换 - 工具大全',
    desc: '在线数字转人民币大写工具，金额自动转换为壹贰叁角分格式，同时提供中文大写、中文小写读法与千分位格式化，支持负数与大额数字。',
    keywords: '人民币大写,金额大写,数字转大写,人民币金额转换,大写金额',
    cat: 'UtilitiesApplication'
  },
  'tools/shorturl.html': {
    name: '短链接打开',
    title: '短链接打开 - 在线短链还原与跳转检测 - 工具大全',
    desc: '在线短链接还原工具，校验短链接是否有效并在新标签页打开，查看跳转后的真实网址，识别短链跳转目标，打开前先确认目标站点，避免误点不明链接。',
    keywords: '短链接,短链还原,短网址,短链展开,短链接打开',
    cat: 'UtilitiesApplication'
  },
  'tools/batch-request.html': {
    name: '批量请求',
    title: '批量请求 - 在线批量 HTTP 请求工具 - 工具大全',
    desc: '在线批量 HTTP 请求工具，可一次对多个 URL 发送 GET、POST 请求，支持并发数控制，查看状态码、耗时与响应内容，便于接口连通性排查与批量验证。',
    keywords: '批量请求,批量HTTP,HTTP请求工具,接口批量测试,并发请求',
    cat: 'DeveloperApplication'
  },
  'tools/ip-query.html': {
    name: 'IP 查询',
    title: 'IP 查询 - 在线 IP 归属地查询 - 工具大全',
    desc: '在线 IP 归属地查询工具，支持 IPv4 与 IPv6 地址查询，显示所属国家、地区、运营商等信息，也可查看当前设备的公网 IP 地址。',
    keywords: 'IP查询,IP归属地,IP地址查询,公网IP,IPv6查询',
    cat: 'UtilitiesApplication'
  },
  'tools/qr-code.html': {
    name: '二维码生成',
    title: '二维码生成 - 在线二维码制作与下载 - 工具大全',
    desc: '在线二维码生成器，输入文本、链接或联系方式即可生成二维码，支持自定义尺寸与容错率，可直接下载图片用于分享、海报与印刷，免费且无需注册。',
    keywords: '二维码生成,在线二维码,二维码制作,QR码生成,二维码下载',
    cat: 'UtilitiesApplication'
  },
  'tools/cidr.html': {
    name: 'CIDR 子网计算',
    title: 'CIDR 子网计算 - 在线 IP 掩码与网段计算 - 工具大全',
    desc: '在线 CIDR 子网计算器，输入 IP/掩码即可得到网络地址、广播地址、可用主机范围、掩码与反掩码、二进制位图，并支持子网拆分。',
    keywords: 'CIDR,子网计算,子网掩码,IP网段计算,网络地址计算,子网划分',
    cat: 'DeveloperApplication'
  },
  'tools/http-code.html': {
    name: 'HTTP 状态码',
    title: 'HTTP 状态码 - 在线状态码速查表 - 工具大全',
    desc: 'HTTP 状态码速查表，收录 1xx 到 5xx 常用状态码的中英文名称、含义与常见场景，支持搜索、分类筛选与一键复制。',
    keywords: 'HTTP状态码,状态码大全,404,500,HTTP响应码,状态码查询',
    cat: 'DeveloperApplication'
  },
  'tools/ai-nav.html': {
    name: 'AI 导航',
    title: 'AI 导航 - 在线 AI 工具导航入口 - 工具大全',
    desc: '内嵌 jyshare AI 导航，在线查看主流 AI 工具、大模型与智能体入口，分类清晰，支持页面刷新、全屏展示与新窗口打开，无需在多个站点之间来回切换。',
    keywords: 'AI导航,AI工具,大模型导航,ChatGPT,DeepSeek,AI工具集',
    cat: 'UtilitiesApplication'
  },
  'tools/sitemap.html': {
    name: 'Sitemap 链接提取',
    title: 'Sitemap 链接提取 - 在线 XML 链接解析 - 工具大全',
    desc: '在线 Sitemap 解析工具，输入 sitemap.xml 地址或源码，批量提取所有页面链接，支持去重与结果复制导出。',
    keywords: 'Sitemap,网站地图,链接提取,sitemap.xml解析,批量提取链接',
    cat: 'DeveloperApplication'
  },
  'tools/html-link.html': {
    name: 'HTML 链接提取',
    title: 'HTML 链接提取 - 在线 href 批量提取 - 工具大全',
    desc: '在线 HTML 链接提取工具，从网页源码中批量提取 href 链接，支持去重、按域名或关键字筛选，结果可一键复制导出，适合外链统计与爬虫目标整理。',
    keywords: 'HTML链接提取,href提取,提取网页链接,批量提取URL',
    cat: 'DeveloperApplication'
  },
  'tools/password.html': {
    name: '密码生成器',
    title: '密码生成器 - 在线随机强密码生成 - 工具大全',
    desc: '在线密码生成器，可自定义密码长度并勾选大小写字母、数字与特殊符号，随机生成高强度密码，一键复制用于账号注册与测试数据构造。',
    keywords: '密码生成器,随机密码,强密码生成,密码在线生成',
    cat: 'UtilitiesApplication'
  },
  'tools/color-picker.html': {
    name: '颜色选择器',
    title: '颜色选择器 - 在线 HEX/RGB/HSL 转换 - 工具大全',
    desc: '在线颜色选择器，支持取色预览与 HEX、RGB、HSL 颜色值互转，可一键复制色值，方便前端配色、设计稿取色与主题色调试。',
    keywords: '颜色选择器,HEX转RGB,RGB转HEX,HSL转换,在线取色',
    cat: 'UtilitiesApplication'
  },
  'tools/poster.html': {
    name: '海报快速生成',
    title: '海报快速生成 - 在线海报设计与导出 - 工具大全',
    desc: '在线海报快速生成工具，内置多套模板，可替换主图、修改文案与配色、调节画布比例和滤镜，实时预览并导出 PNG/JPG 海报。',
    keywords: '海报生成,在线海报制作,海报设计,图片海报导出',
    cat: 'UtilitiesApplication'
  }
};

/* ---------- 工具函数 ---------- */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function canonicalFor(file) {
  return BASE + '/' + (file === 'index.html' ? '' : file);
}

/* 首页卡片 -> 分类与推荐 */
function parseCards(html) {
  const out = [];
  html.split(/<h2 class="category-title">/).slice(1).forEach(sec => {
    const cat = sec.slice(0, sec.indexOf('</h2>'));
    const re = /<a href="([^"]+)" class="card" data-keywords="[^"]*">\s*<span[^>]*>[^<]*<\/span>\s*<div class="card-icon[^>]*>[\s\S]*?<\/div>\s*<div class="card-title">([^<]+)<\/div>\s*<div class="card-desc">([^<]+)<\/div>/g;
    let m;
    while ((m = re.exec(sec))) out.push({ href: m[1], title: m[2].trim(), desc: m[3].trim(), category: cat });
  });
  return out;
}

/* ---------- 构建 head 片段 ---------- */
function headTags(file, p) {
  const url = canonicalFor(file);
  const isIndex = file === 'index.html';
  const type = isIndex ? 'website' : 'article';
  const body = `
    <!-- seo:start -->
    <link rel="canonical" href="${url}">
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
    <meta name="keywords" content="${esc(p.keywords)}">
    <meta name="author" content="${SITE}">
    <meta name="theme-color" content="#667eea">
    <meta property="og:type" content="${type}">
    <meta property="og:site_name" content="${SITE}">
    <meta property="og:locale" content="zh_CN">
    <meta property="og:title" content="${esc(p.title)}">
    <meta property="og:description" content="${esc(p.desc)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${OG_IMAGE}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${esc(p.name === SITE ? '工具大全 - 31 个免费在线开发者工具' : p.name + ' - ' + SITE)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(p.title)}">
    <meta name="twitter:description" content="${esc(p.desc)}">
    <meta name="twitter:image" content="${OG_IMAGE}">
    <!-- seo:end -->`;
  return body;
}

function jsonld(file, p) {
  const url = canonicalFor(file);
  const app = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': url + '#app',
        name: p.name,
        url: url,
        description: p.desc,
        applicationCategory: p.cat,
        operatingSystem: 'Web',
        browserRequirements: '需要支持 HTML5 Canvas 的现代浏览器',
        inLanguage: 'zh-CN',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'CNY' },
        publisher: { '@type': 'Organization', '@id': BASE + '/#organization', name: SITE, url: BASE + '/' }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: BASE + '/' },
          { '@type': 'ListItem', position: 2, name: p.name, item: url }
        ]
      }
    ]
  };
  const cleaner = JSON.stringify(app, null, 2).replace(/</g, '\\u003c');
  return `    <script type="application/ld+json">\n${cleaner.replace(/^/gm, '    ')}\n    </script>`;
}

/* ---------- 相关工具页脚 ---------- */
function relatedFooter(file, cards) {
  const self = cards.find(c => c.href === file);
  const same = cards.filter(c => c.href !== file && self && c.category === self.category).slice(0, 4);
  const links = same.map(c => `<a href="../${c.href}" style="color:#4f5bd5;text-decoration:none;">${c.title}</a>`).join('');
  const sep = '<span style="color:#c7cdd8;"> · </span>';
  return `
    <!-- seo:related-start -->
    <nav aria-label="相关工具" style="max-width:1100px;margin:0 auto 40px;padding:18px 24px;border-top:1px solid #e8ecf1;color:#8b95a5;font-size:.9rem;line-height:1.9;text-align:center;">
        <div>相关工具：${same.map(c => `<a href="../${c.href}" style="color:#4f5bd5;text-decoration:none;">${c.title}</a>`).join(sep) || '<a href="../index.html" style="color:#4f5bd5;text-decoration:none;">返回首页</a>'}</div>
        <div style="margin-top:6px;"><a href="../index.html" style="color:#4f5bd5;text-decoration:none;">返回工具大全首页</a></div>
    </nav>
    <!-- seo:related-end -->`;
}

function insertBeforeLast(html, tag, content) {
  const i = html.lastIndexOf(tag);
  if (i === -1) throw new Error('找不到 ' + tag);
  return html.slice(0, i) + content + '\n' + html.slice(i);
}

function insertBeforeFirst(html, tag, content) {
  const i = html.indexOf(tag);
  if (i === -1) throw new Error('找不到 ' + tag);
  return html.slice(0, i) + content + '\n' + html.slice(i);
}

/* ---------- 替换/注入 ---------- */
function replaceBetween(html, startMark, endMark, block) {
  const i = html.indexOf(startMark);
  if (i === -1) return null;
  const j = html.indexOf(endMark, i);
  if (j === -1) return null;
  return html.slice(0, i) + block.trim() + '\n' + html.slice(j + endMark.length).replace(/^\s*\n/, '');
}

function applyPage(file, p, cards) {
  let html = read(file);

  // 1) title
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`);

  // 2) description（替换已有）
  if (/<meta name="description"/.test(html)) {
    html = html.replace(/<meta name="description" content="[\s\S]*?">/, `<meta name="description" content="${esc(p.desc)}">`);
  } else {
    html = html.replace('</title>', `</title>\n    <meta name="description" content="${esc(p.desc)}">`);
  }

  // 3) favicon（保留原有行不动，仅统一补充 svg 图标）
  if (!/rel="alternate icon"/.test(html)) {
    const iconHref = file === 'index.html' ? 'assets/favicon.svg' : '../assets/favicon.svg';
    const touchHref = file === 'index.html' ? 'assets/apple-touch-icon.png' : '../assets/apple-touch-icon.png';
    html = insertBeforeFirst(html, '</head>', `    <link rel="alternate icon" href="${iconHref}" type="image/svg+xml">\n    <link rel="apple-touch-icon" href="${touchHref}">`);
  }

  // 4) head SEO 片段
  const block = headTags(file, p);
  const replaced = replaceBetween(html, '<!-- seo:start -->', '<!-- seo:end -->', block);
  if (replaced !== null) {
    html = replaced;
  } else {
    html = insertBeforeFirst(html, '</head>', block);
  }

  // 5) JSON-LD（插到 </head> 前，先移除旧的）
  html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
  html = insertBeforeFirst(html, '</head>', jsonld(file, p));

  // 6) 相关工具页脚
  if (file !== 'index.html') {
    const foot = relatedFooter(file, cards);
    const r2 = replaceBetween(html, '<!-- seo:related-start -->', '<!-- seo:related-end -->', foot);
    if (r2 !== null) html = r2;
    else html = insertBeforeLast(html, '</body>', foot);
  }

  write(file, html);
}

/* ---------- 首页 ---------- */
function applyIndex(cards) {
  const p = {
    name: SITE,
    title: '在线开发者工具大全 - 31 个免费小工具（JSON/时间戳/图片压缩）',
    desc: '工具大全收录 31 个免费在线开发者工具：JSON 格式化、时间戳转换、进制转换、Crontab 解析、正则测试、图片压缩、Base64 编解码等，纯前端运行、打开即用、数据不上传。',
    keywords: '在线工具,开发者工具,程序员工具箱,JSON格式化,时间戳转换,进制转换,正则测试,图片压缩,Base64,Crontab,CIDR',
    cat: 'UtilitiesApplication'
  };
  const faq = [
    ['这些在线工具需要付费吗？', '全部免费，无需注册登录。所有工具打开页面即可使用，不限制使用次数。'],
    ['上传的文件或文本会被保存吗？', '不会。除 IP 查询、二维码生成、AI 导航等需要联网的工具外，格式化、编解码、图片压缩等均在浏览器本地完成，文件不会上传到服务器。'],
    ['可以离线使用吗？', '可以。把整个项目下载到本地后，直接打开 index.html 即可使用全部本地工具，无需安装任何依赖。'],
    ['手机上能用吗？', '可以。页面做了响应式适配，手机与平板浏览器均可正常使用，图片压缩等工具也支持移动端选择相册图片。']
  ];

  let html = read('index.html');

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)}</title>`);
  html = html.replace(/<meta name="description" content="[\s\S]*?">/, `<meta name="description" content="${esc(p.desc)}">`);

  if (!/rel="alternate icon"/.test(html)) {
    html = insertBeforeFirst(html, '</head>', `    <link rel="alternate icon" href="assets/favicon.svg" type="image/svg+xml">\n    <link rel="apple-touch-icon" href="assets/apple-touch-icon.png">`);
  }

  const block = headTags('index.html', p);
  const replaced = replaceBetween(html, '<!-- seo:start -->', '<!-- seo:end -->', block);
  html = replaced !== null ? replaced : insertBeforeFirst(html, '</head>', block);

  html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');

  const itemList = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': BASE + '/#website',
        name: SITE,
        alternateName: '在线开发者工具集',
        url: BASE + '/',
        description: p.desc,
        inLanguage: 'zh-CN',
        publisher: { '@id': BASE + '/#organization' }
      },
      {
        '@type': 'Organization',
        '@id': BASE + '/#organization',
        name: SITE,
        url: BASE + '/',
        logo: { '@type': 'ImageObject', url: BASE + '/assets/og-cover.png', width: 1200, height: 630 }
      },
      {
        '@type': 'CollectionPage',
        '@id': BASE + '/#collection',
        name: '在线开发者工具大全',
        url: BASE + '/',
        isPartOf: { '@id': BASE + '/#website' },
        inLanguage: 'zh-CN',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: cards.length,
          itemListElement: cards.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.title,
            url: BASE + '/' + c.href
          }))
        }
      },
      {
        '@type': 'FAQPage',
        '@id': BASE + '/#faq',
        isPartOf: { '@id': BASE + '/#website' },
        inLanguage: 'zh-CN',
        mainEntity: faq.map(f => ({
          '@type': 'Question',
          name: f[0],
          acceptedAnswer: { '@type': 'Answer', text: f[1] }
        }))
      }
    ]
  };
  const ld = JSON.stringify(itemList, null, 2).replace(/</g, '\\u003c').replace(/^/gm, '    ');
  html = insertBeforeFirst(html, '</head>', `    <script type="application/ld+json">\n${ld}\n    </script>`);

  // 补充可见 SEO 内容：关于工具 + 全部工具索引
  const groups = {};
  cards.forEach(c => { (groups[c.category] = groups[c.category] || []).push(c); });
  const stats = [
    [String(cards.length), '个在线工具'],
    ['0', '次注册 / 上传'],
    ['100%', '浏览器本地运算']
  ];

  const indexGrid = Object.keys(groups).map(cat => {
    const list = groups[cat].map(c => `<a href="${c.href}">${c.title}</a>`).join('');
    return `<div class="seo-cat">
                    <div class="seo-cat-head"><span>${cat}</span><em>${groups[cat].length}</em></div>
                    <div class="seo-cat-links">${list}</div>
                </div>`;
  }).join('\n                ');

  const intro = `
        <!-- seo:intro-start -->
        <section class="seo-intro" aria-label="关于工具大全">
            <div class="seo-panel">
                <header class="seo-head">
                    <p class="seo-eyebrow">About the toolbox</p>
                    <h2>关于工具大全</h2>
                    <p class="seo-lead">免费的在线开发者工具箱，收录 <strong>${cards.length}</strong> 个常用小工具，覆盖 JSON 格式化、时间戳转换、进制转换、Crontab 解析、正则表达式测试、CIDR 子网计算、图片压缩、Base64 编解码、文本对比、二维码生成等日常开发场景。</p>
                    <ul class="seo-stats">
                        ${stats.map(s => `<li><strong>${s[0]}</strong><span>${s[1]}</span></li>`).join('\n                        ')}
                    </ul>
                </header>
                <p class="seo-note">所有工具均为纯前端实现，在浏览器本地完成计算，文件与文本不会上传到服务器；无需注册登录，打开页面即可使用，也可以下载后离线运行。</p>
                <h3 class="seo-title">全部工具索引</h3>
                <div class="seo-index">
                ${indexGrid}
                </div>
                <h3 class="seo-title">常见问题</h3>
                <dl class="faq">
                    ${faq.map(f => `<div class="faq-item"><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('\n                    ')}
                </dl>
            </div>
        </section>
        <!-- seo:intro-end -->`;

  const introCss = `
        /* seo:intro-css-start */
        .seo-intro {
            max-width: 1400px;
            margin: 8px auto 0;
            padding: 0 20px;
        }
        .seo-panel {
            background: #fff;
            border: 1px solid #e8ecf1;
            border-radius: 16px;
            padding: 40px 44px 36px;
        }
        .seo-head {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        .seo-eyebrow {
            margin: 0;
            font-size: 0.72rem;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: #9aa3b2;
        }
        .seo-intro h2 {
            margin: 0;
            font-size: 1.45rem;
            font-weight: 600;
            color: #2b3240;
            letter-spacing: 0.01em;
        }
        .seo-lead {
            margin: 0;
            max-width: 92ch;
            font-size: 1rem;
            line-height: 1.95;
            color: #4c5563;
        }
        .seo-lead strong {
            color: #4f5bd5;
            font-weight: 600;
        }
        .seo-stats {
            display: flex;
            flex-wrap: wrap;
            list-style: none;
            margin: 10px 0 0;
            padding: 0;
        }
        .seo-stats li {
            display: flex;
            align-items: baseline;
            gap: 8px;
            padding: 0 26px;
            border-left: 1px solid #edf0f5;
        }
        .seo-stats li:first-child {
            padding-left: 0;
            border-left: 0;
        }
        .seo-stats strong {
            font-size: 1.35rem;
            font-weight: 600;
            color: #3d4655;
            font-variant-numeric: tabular-nums;
        }
        .seo-stats span {
            font-size: 0.85rem;
            color: #8b95a5;
        }
        .seo-note {
            margin: 22px 0 0;
            padding-top: 20px;
            border-top: 1px solid #f0f2f6;
            font-size: 0.94rem;
            line-height: 1.95;
            color: #6b7381;
        }
        .seo-title {
            display: flex;
            align-items: center;
            gap: 10px;
            margin: 34px 0 14px;
            font-size: 1.05rem;
            font-weight: 600;
            color: #2b3240;
        }
        .seo-title::before {
            content: '';
            width: 3px;
            height: 15px;
            border-radius: 2px;
            background: linear-gradient(180deg, #667eea, #764ba2);
        }
        .seo-index {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
        }
        .seo-cat {
            padding: 16px 18px;
            background: #f8fafc;
            border: 1px solid #eef1f6;
            border-radius: 12px;
        }
        .seo-cat-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 10px;
        }
        .seo-cat-head span {
            font-size: 0.9rem;
            font-weight: 600;
            color: #3d4655;
        }
        .seo-cat-head em {
            padding: 1px 8px;
            font-size: 0.72rem;
            font-style: normal;
            color: #8b95a5;
            background: #fff;
            border: 1px solid #e6eaf1;
            border-radius: 999px;
        }
        .seo-cat-links {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }
        .seo-cat-links a {
            padding: 4px 11px;
            font-size: 0.82rem;
            line-height: 1.4;
            color: #5a6371;
            text-decoration: none;
            background: #fff;
            border: 1px solid #e6eaf1;
            border-radius: 999px;
            transition: all 0.18s ease;
        }
        .seo-cat-links a:hover {
            color: #4f5bd5;
            background: #f4f5fe;
            border-color: #c7cdf5;
        }
        .seo-intro .faq { margin: 0; }
        .seo-intro .faq-item {
            padding: 14px 0;
            border-bottom: 1px dashed #e9edf3;
        }
        .seo-intro .faq-item:first-child { padding-top: 2px; }
        .seo-intro .faq-item:last-child {
            padding-bottom: 0;
            border-bottom: 0;
        }
        .seo-intro .faq dt {
            display: flex;
            align-items: center;
            gap: 8px;
            margin: 0;
            font-size: 0.94rem;
            font-weight: 600;
            color: #394252;
        }
        .seo-intro .faq dt::before {
            content: '问';
            display: inline-grid;
            place-items: center;
            width: 20px;
            height: 20px;
            flex: none;
            font-size: 0.68rem;
            font-weight: 500;
            color: #4f5bd5;
            background: #eef0fd;
            border-radius: 6px;
        }
        .seo-intro .faq dd {
            margin: 6px 0 0 28px;
            font-size: 0.9rem;
            line-height: 1.9;
            color: #6b7381;
        }
        @media (max-width: 768px) {
            .seo-intro { padding: 0 14px; }
            .seo-panel { padding: 26px 20px 24px; border-radius: 14px; }
            .seo-intro h2 { font-size: 1.28rem; }
            .seo-lead { font-size: 0.95rem; }
            .seo-stats {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 10px;
                margin-top: 12px;
            }
            .seo-stats li {
                flex-direction: column;
                align-items: flex-start;
                gap: 2px;
                padding: 0;
                border-left: 0;
            }
            .seo-stats strong { font-size: 1.08rem; }
            .seo-stats span { font-size: 0.78rem; }
            .seo-index { grid-template-columns: 1fr; gap: 12px; }
            .seo-title { margin: 26px 0 12px; }
            .seo-intro .faq dd { margin-left: 28px; }
        }
        /* seo:intro-css-end */`;

  const ri = replaceBetween(html, '<!-- seo:intro-start -->', '<!-- seo:intro-end -->', intro);
  if (ri !== null) {
    html = ri;
  } else {
    html = html.replace('    <div class="footer">', intro + '\n\n    <div class="footer">');
  }

  // CSS：优先替换带标记的样式块，同时兼容清理旧版无标记样式
  const rc = replaceBetween(html, '/* seo:intro-css-start */', '/* seo:intro-css-end */', introCss);
  if (rc !== null) {
    html = rc;
  } else {
    const oldStart = html.indexOf('        .seo-intro {');
    const oldTail = '            .seo-intro { margin: 10px 14px 0; padding: 22px 20px; }\n        }';
    const tailIdx = html.indexOf(oldTail);
    if (oldStart !== -1 && tailIdx !== -1) {
      html = html.slice(0, oldStart) + introCss.trim() + '\n' + html.slice(tailIdx + oldTail.length);
    } else {
      html = html.replace('    </style>', introCss + '\n    </style>');
    }
  }

  // 页脚补充版权与更新时间（便于搜索引擎判断站点活跃度），重复执行时先清理旧行
  html = html.replace(/<div class="footer">([\s\S]*?)<\/div>/, (m, inner) => {
    const clean = inner.replace(/\s*<p[^>]*>[^<]*共 31 个工具[^<]*<\/p>/g, '');
    return `<div class="footer">${clean}\n        <p style="font-size: 0.85rem; margin-top: 8px; opacity: 0.85;">共 31 个工具 · 持续更新中 · 最后更新 ${TODAY}</p>\n    </div>`;
  });

  write('index.html', html);
  return p;
}

/* ---------- robots / sitemap ---------- */
function writeRobots() {
  const txt = `User-agent: *
Allow: /
Disallow: /.tmp/
Disallow: /.claude/
Disallow: /.agent-browser/

Sitemap: ${BASE}/sitemap.xml
`;
  write('robots.txt', txt);
}

function writeSitemap(files) {
  const urls = files.map(f => {
    const loc = canonicalFor(f);
    const priority = f === 'index.html' ? '1.0' : '0.8';
    const freq = f === 'index.html' ? 'daily' : 'weekly';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  write('sitemap.xml', xml);
}

/* ---------- 执行 ---------- */
const indexHtml = read('index.html');
const cards = parseCards(indexHtml);
if (!cards.length) throw new Error('未解析到首页卡片');
console.log('cards parsed:', cards.length);

const indexPage = applyIndex(cards);
Object.keys(pages).forEach(f => applyPage(f, pages[f], cards));
const allFiles = ['index.html', ...Object.keys(pages)];
writeSitemap(allFiles);
writeRobots();

// 校验：files 与 tools 目录一致
const toolFiles = fs.readdirSync(path.join(ROOT, 'tools')).filter(f => f.endsWith('.html')).map(f => 'tools/' + f);
const missing = toolFiles.filter(f => !pages[f]);
const extra = Object.keys(pages).filter(f => !toolFiles.includes(f));
console.log('pages written:', allFiles.length, 'missing meta:', missing, 'extra:', extra);
