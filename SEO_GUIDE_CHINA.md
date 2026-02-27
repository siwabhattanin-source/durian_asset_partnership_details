# China SEO Implementation Guide
## Thailand Durian Asset Partnership Website

---

## 1. Search Engine Optimization Overview

### Target Search Engines
- **Baidu (百度)** - 70%+ China market share
- **360 Search (360 搜索)** - 15%+ market share
- **Sogou (搜狗)** - 10%+ market share
- **Shenma (神马)** - Mobile search
- **Bing China** - International users in China

---

## 2. Meta Tags Implementation

### Chinese Meta Tags (zh/index.html)
```html
<title>泰国农业投资 | 50 年榴莲土地租赁合作 - 泰国长期土地租赁项目</title>
<meta name="description" content="专业泰国农业投资平台，提供 50 年榴莲土地租赁合作。泰国榴莲种植项目，长期土地租赁，实物资产支持。">
<meta name="keywords" content="泰国农业投资，泰国土地租赁，泰国榴莲种植，泰国长期土地租赁，泰国农业合作，榴莲资产合作">
```

### English Meta Tags (index.html)
```html
<title>Thailand Agricultural Land Lease | 50-Year Durian Partnership Investment</title>
<meta name="description" content="Professional Thailand agricultural investment platform offering 50-year durian land lease partnerships.">
<meta name="keywords" content="Thailand agricultural investment, Thailand land lease, Thailand durian plantation">
```

---

## 3. Search Engine Verification Codes

### Required Verifications
Replace placeholder codes in HTML with actual verification codes:

```html
<!-- Baidu Webmaster Tools -->
<meta name="baidu-site-verification" content="YOUR_ACTUAL_CODE">

<!-- 360 Webmaster Tools -->
<meta name="360-site-verification" content="YOUR_ACTUAL_CODE">

<!-- Sogou Webmaster Tools -->
<meta name="sogou_site_verification" content="YOUR_ACTUAL_CODE">

<!-- Shenma (Mobile) -->
<meta name="shenma-site-verification" content="YOUR_ACTUAL_CODE">
```

### How to Get Verification Codes
1. **Baidu**: https://ziyuan.baidu.com/
2. **360**: https://zhanzhang.so.com/
3. **Sogou**: https://zhanzhang.sogou.com/
4. **Shenma**: https://zhanzhang.sm.cn/

---

## 4. Chinese Keyword Strategy

### Primary Keywords (高优先级关键词)
| Chinese | English | Search Volume |
|---------|---------|---------------|
| 泰国农业投资 | Thailand agricultural investment | High |
| 泰国土地租赁 | Thailand land lease | High |
| 泰国榴莲种植 | Thailand durian plantation | Medium |
| 泰国长期土地租赁 | Thailand long-term land lease | Medium |
| 泰国农业合作 | Thailand agricultural partnership | Medium |

### Secondary Keywords (次级关键词)
| Chinese | English |
|---------|---------|
| 榴莲资产合作 | Durian asset partnership |
| 泰国农业出口 | Thailand agricultural export |
| 泰国农业项目 | Thailand agricultural project |
| 泰国金枕头榴莲 | Thailand Monthong durian |
| 泰国农业用地租赁 | Thailand agricultural land for lease |

### Long-tail Keywords (长尾关键词)
- 泰国 50 年土地租赁 (Thailand 50-year land lease)
- 泰国榴莲园投资 (Thailand durian orchard investment)
- 泰国农业投资合法吗 (Is Thailand agricultural investment legal)
- 外国人泰国土地租赁 (Foreigner Thailand land lease)

---

## 5. URL Structure (SEO-Friendly)

### Recommended URL Structure
```
/                              - Homepage (English)
/zh/                           - Homepage (Chinese)
/thailand-agricultural-investment  - Investment info
/durian-50-year-partnership    - Partnership details
/long-term-land-lease-thailand - Land lease info
/zh/泰国农业投资               - Chinese investment page
/zh/榴莲 50 年合作伙伴关系         - Chinese partnership page
```

### URL Implementation
Create these HTML files:
- `thailand-agricultural-investment.html`
- `durian-50-year-partnership.html`
- `long-term-land-lease-thailand.html`
- `zh/泰国农业投资.html`
- `zh/榴莲 50 年合作伙伴关系.html`

---

## 6. Structured Data (JSON-LD)

### Implemented Schema Types
1. **InvestmentOrDeposit** - Investment product
2. **Organization** - Company information
3. **Product** - Investment offering
4. **FAQPage** - Common questions
5. **BreadcrumbList** - Navigation structure

### Benefits for China SEO
- Baidu Rich Snippets
- Enhanced search results
- Better click-through rates
- Improved credibility

---

## 7. Hosting & Technical Requirements

### China Hosting Options

#### Option 1: Mainland China (Requires ICP License)
- **Alibaba Cloud** (阿里云) - hangzhou/shanghai/shenzhen
- **Tencent Cloud** (腾讯云)
- **Huawei Cloud** (华为云)

**Pros**: Fastest loading in China
**Cons**: Requires ICP license

#### Option 2: Hong Kong (No ICP Required)
- **Alibaba Cloud HK**
- **AWS Hong Kong**
- **DigitalOcean Singapore** (good for China)

**Pros**: No ICP required, good speed
**Cons**: Slightly slower than mainland

#### Option 3: CDN for China
- **Cloudflare** (has China partners)
- **Akamai China**
- **Fastly**

### ICP License Information

#### What is ICP License?
- Required for hosting in mainland China
- Issued by Ministry of Industry and Information Technology
- Processing time: 20-30 business days

#### ICP License Requirements
1. Chinese business license OR
2. Partner with Chinese company
3. Valid contact information in China
4. Server location in mainland China

#### ICP License Application
- Website: https://beian.miit.gov.cn/
- Cost: Free (but may need agent service)
- Validity: Annual renewal required

#### ICP License Placeholder
```html
<p class="icp-license">
    <a href="https://beian.miit.gov.cn/" rel="nofollow" target="_blank">
        京 ICP 备 XXXXXXXX 号 (待申请)
    </a>
</p>
```

---

## 8. Baidu-Specific Optimizations

### Baidu Push API
Implemented in HTML for automatic indexing:
```html
<script>
    (function(){
        var bp = document.createElement('script');
        var curProtocol = window.location.protocol.split(':')[0];
        if (curProtocol === 'https') {
            bp.src = 'https://zz.bdstatic.com/linksubmit/push.js';
        }
        else {
            bp.src = 'http://push.zhanzhang.baidu.com/push.js';
        }
        var s = document.getElementsByTagName("script")[0];
        s.parentNode.insertBefore(bp, s);
    })();
</script>
```

### Baidu Analytics (Tongji)
```html
<script>
    var _hmt = _hmt || [];
    (function() {
        var hm = document.createElement("script");
        hm.src = "https://hm.baidu.com/hm.js?YOUR_BAIDU_TONGJI_CODE";
        var s = document.getElementsByTagName("script")[0]; 
        s.parentNode.insertBefore(hm, s);
    })();
</script>
```

### Baidu Mobile Optimization
```html
<meta name="applicable-device" content="pc,mobile">
<meta name="mobile-agent" content="format=html5; url=https://yourdomain.com/">
```

### Baidu Transcoding Prevention
```html
<meta http-equiv="Cache-Control" content="no-transform">
<meta http-equiv="Cache-Control" content="no-siteapp">
```

---

## 9. Content Optimization for China

### Chinese Content Guidelines
1. **Simplified Chinese** only (zh-CN)
2. Use **Noto Sans SC** font for clarity
3. Avoid political sensitive topics
4. Include local contact information
5. Show trust signals (licenses, certifications)

### Cultural Considerations
- Use red/gold for prosperity (optional)
- Include WeChat contact option
- Show Chinese testimonials
- Display Chinese business hours (GMT+8)

### Trust Signals for Chinese Users
```html
<div class="trust-badges">
    <div class="trust-badge">✓ 合法注册</div>
    <div class="trust-badge">✓ 实地考察</div>
    <div class="trust-badge">✓ 法律文件</div>
    <div class="trust-badge">✓ 无预付款</div>
</div>
```

---

## 10. Sitemap for China Search Engines

### XML Sitemap (sitemap.xml)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
    <url>
        <loc>https://yourdomain.com/</loc>
        <xhtml:link rel="alternate" hreflang="zh-CN" href="https://yourdomain.com/zh/"/>
        <xhtml:link rel="alternate" hreflang="en" href="https://yourdomain.com/"/>
    </url>
    <url>
        <loc>https://yourdomain.com/zh/</loc>
        <xhtml:link rel="alternate" hreflang="en" href="https://yourdomain.com/"/>
        <xhtml:link rel="alternate" hreflang="zh-CN" href="https://yourdomain.com/zh/"/>
    </url>
</urlset>
```

### Submit to Search Engines
- **Baidu**: https://ziyuan.baidu.com/linksubmit/url
- **360**: https://zhanzhang.so.com/sitemap
- **Sogou**: https://zhanzhang.sogou.com/sitemap
- **Bing**: https://www.bing.com/webmasters/tools/submit-site-url

---

## 11. Performance Optimization for China

### CDN Recommendations
1. Use China-friendly CDN
2. Host static assets on China CDN
3. Enable Gzip compression
4. Minimize external resources

### Font Optimization
```html
<!-- Use Noto Sans SC for Chinese -->
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet">
```

### Image Optimization
- Use WebP format with fallback
- Compress images (TinyPNG, Squoosh)
- Lazy load below-fold images
- Use China CDN for images

---

## 12. Social Media Integration (China)

### WeChat Integration
```html
<!-- WeChat Share Button -->
<div class="wechat-share" onclick="showWechatQR()">
    💬
</div>
```

### Chinese Social Platforms
- **WeChat** (微信) - Primary communication
- **Weibo** (微博) - Social sharing
- **Douyin** (抖音) - Video content
- **Xiaohongshu** (小红书) - Reviews

---

## 13. Monitoring & Analytics

### Tools to Use
1. **Baidu Tongji** (百度统计) - Primary analytics
2. **Baidu Webmaster Tools** - SEO monitoring
3. **Google Analytics** - International users
4. **Hotjar** - User behavior (if accessible)

### Key Metrics to Track
- Organic traffic from Baidu
- Keyword rankings (Baidu)
- Bounce rate (Chinese users)
- Conversion rate (contact forms)
- Page load time (China)

---

## 14. Compliance Checklist

### Before Launch in China
- [ ] ICP License (if mainland hosting)
- [ ] Baidu Webmaster verification
- [ ] 360 Webmaster verification
- [ ] Sogou Webmaster verification
- [ ] Baidu Tongji installed
- [ ] Chinese content reviewed by native speaker
- [ ] All links working in China
- [ ] Images optimized for China CDN
- [ ] Mobile responsiveness tested
- [ ] SSL certificate installed
- [ ] Privacy policy (China compliant)
- [ ] Terms of service (China compliant)

---

## 15. Quick Start Checklist

### Immediate Actions
1. Replace all `YOUR_*_CODE` placeholders
2. Update `yourdomain.com` to actual domain
3. Create URL structure pages
4. Generate and submit sitemap
5. Set up Baidu Tongji analytics
6. Apply for ICP license (if needed)
7. Test website accessibility in China

### Week 1-2
- Submit to all search engines
- Set up analytics tracking
- Create Chinese social media accounts
- Begin content marketing

### Month 1-3
- Monitor keyword rankings
- Optimize based on analytics
- Build backlinks from Chinese sites
- Expand content library

---

## Contact & Support

For China SEO questions:
- Baidu Webmaster: https://ziyuan.baidu.com/
- 360 Webmaster: https://zhanzhang.so.com/
- ICP License: https://beian.miit.gov.cn/

---

**Last Updated**: 2024
**Version**: 1.0
