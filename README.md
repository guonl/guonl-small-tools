# 工具大全

一个纯静态的在线小工具集合，覆盖开发者日常的编码转换、格式化、网络计算与图片处理场景。31 个工具全部运行在浏览器本地，无后端、无构建、无第三方依赖，下载后双击 `index.html` 即可使用。

## 特性

- **零依赖零构建**：原生 HTML / CSS / JavaScript，不引入任何 CDN 资源与框架，可完全离线使用
- **数据不出本地**：除个别必须联网的工具外，所有转换、压缩、加解密都在浏览器内完成，不上传任何文件
- **单文件工具**：每个工具是一个自包含的 HTML 文件，样式与逻辑写在一起，方便复制、修改、单独分发
- **统一体验**：共用 `assets/common.css`（Toast、网络提示）与 `assets/common.js`（`showToast`、`copyText`）保持一致的主题配色与复制反馈
- **响应式**：桌面、平板与手机（≤ 390px）均可正常使用
- **可搜索**：首页支持按名称、分类、关键词实时过滤，`/` 聚焦搜索框，`Esc` 清空
- **利于收录**：每页独立 canonical、Open Graph、JSON-LD 结构化数据，配套 `sitemap.xml` 与 `robots.txt`

## 快速开始

直接双击打开 `index.html` 即可（file:// 协议下所有工具均可正常工作）。

如需通过本地服务器访问（推荐，便于部分浏览器正确处理剪贴板等能力）：

```bash
cd guonl-small-tools
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000/
```

## 工具清单

### 编程开发（14）

| 工具 | 文件 | 说明 |
| --- | --- | --- |
| JSON 格式化 | `tools/json-formatter.html` | 格式化、压缩与校验 JSON，支持树形浏览、搜索定位、键名排序与错误行列提示 |
| 时间戳转换 | `tools/timestamp.html` | 时间戳与日期时间双向转换，支持时区、秒/毫秒切换与批量处理 |
| 信息编解码 | `tools/codec.html` | 24 种编解码方式，覆盖 Base64、URL、Unicode、Hex、HTML、JWT、Gzip 等 |
| 代码美化 | `tools/code-beautify.html` | JS、CSS、HTML、XML、SQL 一键格式化，自动缩进与语法高亮，支持导入文件 |
| 进制转换 | `tools/hex-convert.html` | 2–62 进制实时互转，支持大整数、负数、二进制补零与字节序，含 Base58/Base62 |
| Crontab 解析 | `tools/crontab.html` | 解析 Linux / Spring cron 表达式，生成中文说明并列出未来 10 次执行时间 |
| 对照默写本 | `tools/compare.html` | 左侧参考代码、右侧默写练习，支持 Python / Java / 文本模式，实时对比差异 |
| Base64 加解密 | `tools/base64.html` | 文本 Base64 编码与解码，支持中文与特殊字符 |
| 图片转 Base64 | `tools/image-base64.html` | 上传、拖拽或粘贴图片生成 DataURI / Base64，支持在线地址与反向还原 |
| 图片压缩 | `tools/image-compress.html` | 批量压缩图片，支持格式转换、质量调节、最长边缩放、PNG 调色板量化与 ZIP 打包下载 |
| UUID 生成器 | `tools/uuid.html` | 批量生成 UUID v4，可选大小写、去连字符 |
| MD5 加密 | `tools/md5.html` | 文本或文件 MD5 摘要，支持追加盐值 |
| URL 编解码 | `tools/url-encode.html` | URL 编码与解码，支持中文与特殊字符 |
| 正则表达式测试 | `tools/regex.html` | 实时匹配结果、高亮与替换预览，内置常用正则库 |

### 文本处理（5）

| 工具 | 文件 | 说明 |
| --- | --- | --- |
| 中文/Unicode 转换 | `tools/unicode.html` | 中文与 Unicode 互转，支持十进制与十六进制 |
| 全角半角转换 | `tools/fullhalf.html` | 全角与半角字符互转，支持批量处理 |
| 文本对比 | `tools/text-diff.html` | 逐行对比两段文本，高亮差异并统计增删数量 |
| 大小写转换 | `tools/case-convert.html` | 大小写、驼峰、下划线、中划线等命名风格转换 |
| 数字转人民币大写 | `tools/daxie.html` | 金额转壹贰叁角分大写，附中文读法与千分位，支持负数与大额数字 |

### 网络工具（6）

| 工具 | 文件 | 说明 |
| --- | --- | --- |
| 短链接打开 | `tools/shorturl.html` | 校验短链接并在新标签页查看跳转后的真实网址 |
| 批量请求 | `tools/batch-request.html` | 批量对指定 URL 发送请求，支持并发控制 |
| IP 查询 | `tools/ip-query.html` | 查询 IP 归属地，支持 IPv4 与 IPv6（需联网） |
| 二维码生成 | `tools/qr-code.html` | 生成二维码，支持自定义尺寸与容错率、下载图片（需联网，走公共接口） |
| CIDR 子网计算 | `tools/cidr.html` | IP / 掩码换算网络地址、广播地址、可用范围与主机数，支持子网拆分 |
| HTTP 状态码 | `tools/http-code.html` | 1xx–5xx 状态码速查，含中英文名称与常见场景，支持搜索筛选与复制 |

### 网站工具（6）

| 工具 | 文件 | 说明 |
| --- | --- | --- |
| AI 导航 | `tools/ai-nav.html` | 内嵌 jyshare AI 导航页，支持刷新、全屏与新窗口打开（需联网） |
| Sitemap 链接提取 | `tools/sitemap.html` | 解析 Sitemap XML，批量提取链接 |
| HTML 链接提取 | `tools/html-link.html` | 从 HTML 源码提取 href，支持去重与筛选 |
| 密码生成器 | `tools/password.html` | 自定义长度与字符集生成随机密码 |
| 颜色选择器 | `tools/color-picker.html` | HEX / RGB / HSL 互转与取色 |
| 海报快速生成 | `tools/poster.html` | 多套模板、配色、比例与滤镜，实时预览并导出 PNG/JPG |

## 目录结构

```
guonl-small-tools/
├── index.html            # 首页：分类卡片、搜索、工具索引、常见问题
├── assets/
│   ├── common.css        # 全站共用样式（Toast、网络提示）
│   ├── common.js         # 全站共用脚本（showToast、copyText）
│   ├── favicon.svg       # 站点图标
│   ├── apple-touch-icon.png
│   └── og-cover.png      # 社交分享封面（1200×630）
├── tools/                # 每个工具一个自包含 HTML
│   ├── json-formatter.html
│   ├── image-compress.html
│   └── ...
├── scripts/
│   └── seo-build.js      # 批量生成/刷新全站 SEO 元数据与 sitemap
├── robots.txt
├── sitemap.xml
├── LICENSE               # Apache License 2.0
└── README.md
```

## 新增一个工具

1. 在 `tools/` 下新建自包含页面，例如 `tools/my-tool.html`：
   - `<head>` 中引入 `../assets/common.css`，页面样式放在内部 `<style>`
   - 复用统一的深紫渐变头部与 `.container` 白色面板布局，保持与其他工具一致的视觉
   - 脚本写在页面底部，如需 Toast 与复制，引入 `../assets/common.js` 后使用 `showToast(msg)`、`copyText(text, button)`
2. 在 `index.html` 对应分类的 `.cards-grid` 中追加卡片：

```html
<a href="tools/my-tool.html" class="card" data-keywords="关键词 空格分隔">
    <span class="card-tag tag-blue">分类</span>
    <div class="card-icon icon-blue">🔧</div>
    <div class="card-title">工具名称</div>
    <div class="card-desc">一句话说明工具能做什么</div>
</a>
```

3. 同步更新首页统计：`<meta name="description">` 与 `<p class="search-meta" id="searchMeta">共 N 个工具</p>` 中的数量。
4. 在 `scripts/seo-build.js` 的 `pages` 中补充该页面的标题、描述、关键词与分类，然后运行 `node scripts/seo-build.js`，自动写入 canonical、Open Graph、结构化数据、相关工具页脚，并刷新 `sitemap.xml`。

约定：

- 不引入外部 CDN / 框架，保持零依赖
- 页面 `title`、`meta description` 使用「工具名 - 工具大全」与简述中文描述
- 移动端需验证 390px 宽度下无横向滚动

## SEO 与搜索引擎收录

站点已按 `https://tools.guonl.cn` 做全站 SEO 配置，重新构建时运行 `node scripts/seo-build.js` 即可批量刷新。

- **基础元数据**：每页独立 `title`、`description`、`keywords`、`canonical`、`robots`（允许大图摘要）、`theme-color`、`lang="zh-CN"`
- **社交分享**：`og:type / og:title / og:description / og:url / og:image`（1200×630 封面）、`twitter:card = summary_large_image`
- **结构化数据（JSON-LD）**：首页为 `WebSite` + `Organization` + `CollectionPage`（含 31 个工具的 `ItemList`）+ `FAQPage`；每个工具页为 `WebApplication`（免费、`applicationCategory`、发布方）+ `BreadcrumbList`
- **站点地图**：`sitemap.xml` 收录首页与全部工具页，`lastmod` 随构建更新；`robots.txt` 放行全站、屏蔽开发目录并声明 Sitemap
- **内容与内链**：首页新增「关于工具大全」「全部工具索引」「常见问题」可见内容，每个工具页底部增加同分类「相关工具」链接；卡片与索引链接互为内链
- **图标**：`assets/favicon.svg` 与 `assets/apple-touch-icon.png`，便于搜索结果展示站点图标

发布后建议：

1. 在 [Google Search Console](https://search.google.com/search-console) 与 [Bing Webmaster Tools](https://www.bing.com/webmasters) 添加站点并提交 `https://tools.guonl.cn/sitemap.xml`
2. 国内可同时在[百度搜索资源平台](https://ziyuan.baidu.com/)提交站点与 sitemap
3. 用 [Rich Results Test](https://search.google.com/test/rich-results) 校验结构化数据，用 `site:tools.guonl.cn` 观察收录情况
4. 若更换域名，只需修改 `scripts/seo-build.js` 中的 `BASE` 常量后重新构建

## 技术说明

- **图片处理**：Canvas 缩放与重编码；PNG 压缩使用自研调色板量化（中位切分 + 15 位色直方图 + 调色板 PNG 编码，zlib deflate 由 `CompressionStream` 提供）；批量下载使用内置的 ZIP（store 方式）打包，无需第三方库
- **WebP 输出**：运行时探测浏览器编码能力，不可用或编码超时自动降级为 JPEG 并给出提示
- **浏览器要求**：Chrome / Edge 90+、Safari 16.4+、Firefox 113+ 等支持 `CompressionStream`、`Canvas.toBlob` 的现代浏览器。缺失 `CompressionStream` 时 PNG 调色板压缩会自动退回无损重编码
- **隐私**：所有文件仅停留在浏览器内存中，不会上传；联网工具（IP 查询、二维码生成、AI 导航）会请求其标注的公共接口

## 许可证

[Apache License 2.0](LICENSE)
