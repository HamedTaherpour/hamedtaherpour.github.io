---
title: "Shopify چیه و چطور کار می‌کنه؟ مفاهیم پایه برای توسعه‌دهنده‌های اپلیکیشن"
description: "راهنمای مفاهیم پایه Shopify برای توسعه‌دهندگان اپلیکیشن؛ از Product و Variant تا Cart، Checkout، تخفیف‌ها، Metafields و Shopify Functions."
date: 2026-12-19
tags:
  - Shopify
  - Shopify Apps
  - توسعه اپلیکیشن
  - تجارت الکترونیک
  - تخفیف Shopify
  - Shopify Functions
  - GraphQL
  - Metafields
  - Checkout
  - Admin API
  - Inventory
  - Shopify Markets
categories: [Shopify]
lang: fa
cover: /covers/shopify-fundamentals-for-app-developers.jpeg
coverAlt: کاور Shopify Fundamentals با نموداری از اجزای اصلی یک اپلیکیشن Shopify
---

برای شروع توسعهٔ اپ Shopify، فقط یاد گرفتن یه فریم‌ورک یا چندتا API کافی نیست. قبل از کدنویسی باید بفهمیم فروشگاه Shopify چطور کار می‌کنه، چه موجودیت‌هایی داره و این بخش‌ها موقع خرید چطور به هم وصل می‌شن.

این موضوع برای ساخت اپ تخفیف (Discount App) مهم‌تر هم می‌شه. شاید ساخت فرم کمپین با React کار سختی نباشه، اما اگه فرق Product و Variant، قیمت حراج و تخفیف واقعی، Market و Sales Channel یا Cart Line و Order Line Item رو ندونیم، ممکنه همون فرم ساده آخرش به قوانین تجاری اشتباه برسه.

توی این مقاله Shopify رو از نگاه یه توسعه‌دهنده بررسی می‌کنم، نه از نگاه کسی که فقط می‌خواد فروشگاه آنلاین راه بندازه. می‌خوام قبل از رفتن سراغ GraphQL، Shopify Functions و App Extensions، یه تصویر درست از Business Domain شاپیفای داشته باشیم.

مثال‌ها بیشتر حول یه فروشگاه لباس و یه اپ فرضی تخفیف می‌چرخن. قیمت‌ها، شناسه‌ها و داده‌های نمونه صرفاً آموزشی‌ان و از فروشگاه واقعی نیومدن. لینک مستندات رو هم در طول مقاله گذاشتم. امکانات واقعی ممکنه با توجه به پلن، نسخهٔ API، کشور و تنظیمات فروشگاه فرق داشته باشن.

## فهرست مطالب

1. اکوسیستم Shopify و معماری کلی آن
2. Dev Store و محیط توسعه
3. Product، Option، Variant و Compare-at Price
4. Collection و روش‌های گروه‌بندی محصولات
5. Inventory و Locations
6. Customers، Tags و Segments
7. Cart، Checkout و Orders
8. Shipping و Delivery
9. سیستم تخفیف Shopify
10. Metafields، Metaobjects و انتخاب محل ذخیره‌سازی داده
11. Markets، Sales Channels و چندارزی
12. طراحی یک کمپین تخفیف از ابتدا تا انتها
13. اشتباهات رایج و جمع‌بندی

---

## ۱. اکوسیستم Shopify؛ دقیقاً داریم چه چیزی توسعه می‌دهیم؟

Shopify یک پلتفرم تجارت الکترونیک است که زیرساخت لازم برای فروش محصولات، مدیریت سفارش‌ها، مشتریان، موجودی، پرداخت، ارسال و تخفیف را فراهم می‌کنه.

فرض کنیم فروشنده‌ای می‌خواهد لباس بفروشد. اگر بخواهد فروشگاهش را کاملاً از صفر توسعه دهد، باید برای بسیاری از این نیازها خودش نرم‌افزار بسازد. Shopify بخش بزرگی از این زیرساخت را آماده ارائه می‌کنه.

### Merchant و Customer

- **Merchant:** شخص یا کسب‌وکاری که فروشگاه را مدیریت می‌کنه.
- **Customer:** خریدار کالا یا خدمات فروشگاه.
- **Shop:** فروشگاه مشخصی که روی Shopify ایجاد شده است. این اصطلاح را نباید با اپلیکیشن خرید Shop که در بخش Sales Channels معرفی می‌شه اشتباه گرفت.

### Shopify Admin

پنل مدیریتی فروشگاه است. فروشنده از طریق آن محصولات، سفارش‌ها، مشتریان، تخفیف‌ها، تنظیمات ارسال و اپلیکیشن‌ها را مدیریت می‌کنه.

توسعه‌دهنده اغلب رابط کاربری اپلیکیشن خود را در همین محیط در اختیار فروشنده قرار می‌ده. به اپلیکیشنی که داخل رابط مدیریت Shopify اجرا می‌شه، معمولاً Embedded App می‌گوییم.

### Storefront، Cart و Checkout

Storefront محیطی است که مشتری برای مشاهده محصولات و خرید با آن تعامل دارد. در یک فروشگاه اینترنتی مبتنی بر Theme، ساختار صفحات محصول، Collection و سبد خرید توسط قالب و قابلیت‌های فروشگاه تعیین می‌شه. در کنار آن، Shopify از Storefrontهای سفارشی (Headless) نیز پشتیبانی می‌کنه.

- **Cart:** کالاهایی که مشتری قصد خریدشان را دارد.
- **Checkout:** مرحله جمع‌آوری اطلاعات لازم برای تکمیل خرید، تعیین روش تحویل و پرداخت.
- **Order:** سفارش ثبت‌شده در سیستم.

### Shopify App چیست؟

اپلیکیشن Shopify قابلیت‌های پلتفرم را گسترش می‌ده. برای مثال، فروشنده می‌تواند اپلیکیشن تخفیفی نصب کند که کمپین‌های پلکانی ایجاد کند یا پیشنهادهای تخفیف را در صفحات محصول نمایش دهد.

نکته مهم این است که اپلیکیشن ما قرار نیست جایگزین کل فروشگاه شود. بسیاری از وظایف همچنان بر عهده Shopify هستند.

```text
Merchant                         Customer
   |                                |
Shopify Admin                    Storefront
   |                                |
   +---------- Shopify -------------+
                  |
   Products / Inventory / Customers
   Cart / Checkout / Orders / Discounts
                  |
      APIs, Functions, Extensions
                  |
            Shopify App
```

این تصویر یک مدل مفهومی از اکوسیستم است، نه توپولوژی واقعی سرویس‌های داخلی Shopify.

برای یک Discount App معمولاً سه مسئولیت متفاوت وجود دارد:

- مدیریت کمپین‌ها توسط فروشنده؛
- نمایش پیشنهادهای تخفیف به مشتری؛
- محاسبه و اعمال تخفیف معتبر در فرایند خرید.

ممکن است برای هر مسئولیت از ابزار متفاوتی استفاده کنیم. به‌عنوان مثال، UI داخل Admin، یک Theme App Extension در Storefront و یک Shopify Function برای محاسبه تخفیف.

**منابع:** [Shopify app development](https://shopify.dev/docs/apps) و [Shopify discounts for developers](https://shopify.dev/docs/apps/build/discounts).

---

## ۲. Dev Store؛ محیطی برای یادگیری بدون تأثیر بر فروشگاه واقعی

قبل از توسعه اپلیکیشن، بهتر است تجربه کار با یک فروشگاه Shopify را داشته باشیم. Dev Store یک فروشگاه آزمایشی است که برای ساخت و تست اپلیکیشن‌ها در اختیار توسعه‌دهنده قرار می‌گیره.

در چنین محیطی می‌تونیم محصولات، مشتریان، تخفیف‌ها و سفارش‌های آزمایشی ایجاد کنیم و رفتار Checkout را بررسی کنیم؛ بدون اینکه مستقیماً روی فروشگاه واقعی یک Merchant کار کنیم.

برای شروع:

1. وارد [Shopify Dev Dashboard](https://dev.shopify.com/) شوید.
2. از بخش Stores یک Dev Store بسازید.
3. وارد Shopify Admin فروشگاه شوید.
4. بخش‌های Products، Customers، Orders، Discounts و Settings را بررسی کنید.
5. Storefront را باز کنید و یک سناریوی خرید آزمایشی انجام دهید.

بسته به رابط فعلی Dev Dashboard ممکن است گزینه‌های انتخاب پلن و داده آزمایشی را مشاهده کنید. برای یادگیری باید میان قابلیت‌های عمومی Shopify و ویژگی‌های محدود به پلن‌های خاص تفاوت قائل شویم.

### محیط‌های مختلف کار

| محیط | کاربر اصلی | مسئولیت |
|---|---|---|
| Dev Dashboard | Developer | مدیریت اپلیکیشن‌ها و فروشگاه‌های توسعه |
| Shopify Admin | Merchant | اداره فروشگاه و کمپین‌ها |
| Storefront | Customer | مشاهده و انتخاب کالا |
| Checkout | Customer | نهایی کردن خرید و پرداخت |
| App Backend | Developer / App | یکپارچه‌سازی، مدیریت داده و منطق اپلیکیشن |

در مرحله یادگیری، ساخت سفارش با روش پرداخت آزمایشی اهمیت زیادی دارد. مثلاً وقتی یک کد تخفیف ایجاد می‌کنیم، تنها دیدن وضعیت Active در Admin کافی نیست؛ باید نتیجه اعمال آن را در سبد خرید، Checkout و Order نیز بررسی کنیم.

Dev Store برای تست است، نه دریافت پرداخت واقعی. از روش‌های پرداخت آزمایشی پشتیبانی‌شده مانند Bogus Gateway یا Test Mode استفاده کنید و محدودیت‌های فروشگاه توسعه را در نظر بگیرید.

**منابع:** [Dev stores](https://shopify.dev/docs/apps/build/stores/development-stores) و [Test orders](https://help.shopify.com/en/manual/checkout-settings/test-orders).

---

## ۳. Product، Option و Variant

یکی از اولین موضوعاتی که توسعه‌دهنده Shopify باید یاد بگیرد، مدل داده محصولات است.

### Product

محصول به‌طور کلی چیزی است که Merchant برای فروش تعریف می‌کنه. Product دارای اطلاعاتی مانند عنوان، توضیحات، تصاویر، Vendor، Category، Product Type، Tags و وضعیت است.

اما Product به‌تنهایی همیشه مشخص نمی‌کنه مشتری دقیقاً چه کالایی می‌خرد.

فرض کنیم فروشگاه محصولی با نام Classic T-Shirt دارد. این تیشرت در دو رنگ مشکی و سفید و سه سایز S، M و L عرضه می‌شه.

### Option و Option Value

رنگ و سایز دو Option هستند و Black، White، S، M و L مقادیر قابل انتخاب آن‌ها (Option Values) هستند.

### Variant

Variant نسخه مشخصی از یک Product است که مشتری می‌تواند انتخاب کند؛ برای مثال تیشرت مشکی سایز L.

اگر تمام ترکیب‌های مثال را ایجاد کنیم، شش Variant داریم:

| Variant | Price | SKU | موجودی فرضی |
|---|---:|---|---:|
| Black / S | $20 | TS-B-S | 15 |
| Black / M | $20 | TS-B-M | 30 |
| Black / L | $25 | TS-B-L | 10 |
| White / S | $18 | TS-W-S | 20 |
| White / M | $18 | TS-W-M | 0 |
| White / L | $22 | TS-W-L | 12 |

هر Variant شناسه مستقل دارد و می‌تواند قیمت، SKU و وضعیت موجودی متفاوتی داشته باشد. وجود چند Option لزوماً به این معنی نیست که تمام ترکیب‌های ممکن باید ساخته شوند.

حتی محصولی که هیچ Option سفارشی ندارد، در مدل داده Shopify یک Variant پیش‌فرض دارد.

```text
Product: Classic T-Shirt
├── Options
│   ├── Color: Black, White
│   └── Size: S, M, L
└── Variants
    ├── Black / S
    ├── Black / M
    ├── Black / L
    ├── White / S
    ├── White / M
    └── White / L
```

### چرا شناخت Variant برای اپلیکیشن تخفیف مهم است؟

این دو درخواست Merchant یکسان نیستند:

- روی تمام تیشرت‌ها ۲۰٪ تخفیف اعمال کن.
- فقط روی تیشرت مشکی سایز L تخفیف اعمال کن.

در اولی محصول و Variantهای واجد شرایط آن هدف قرار می‌گیرند، اما در دومی یک Variant مشخص مدنظر است.

از دید برنامه‌نویس بهتر است این تفاوت را در مدل Campaign Target به‌صورت صریح نشان دهیم و صرفاً لیستی از IDهای بدون نوع ذخیره نکنیم.

```typescript
type ProductTarget =
  | { type: "all" }
  | { type: "products"; ids: string[] }
  | { type: "variants"; ids: string[] }
  | { type: "collections"; ids: string[] };
```

این مدل پیشنهادی برای اپلیکیشن خودمان است؛ نه Type رسمی Shopify.

### دریافت داده محصول از GraphQL

یک نمونه ساده از Query در Admin API:

```graphql
query Products {
  products(first: 10) {
    nodes {
      id
      title
      options {
        name
        values
      }
      variants(first: 10) {
        nodes {
          id
          title
          price
          compareAtPrice
          sku
        }
      }
    }
  }
}
```

شناسه‌های Shopify در GraphQL معمولاً به شکل GID هستند؛ مانند `gid://shopify/Product/100` یا `gid://shopify/ProductVariant/101`. این دو شناسه از دو نوع Resource متفاوت هستند. بهتر است به‌جای استخراج بخش عددی شناسه، در یکپارچه‌سازی‌ها همان GID معتبر را حفظ کنیم.

Query بالا نمونه آموزشی است و برای دریافت همه داده‌ها در فروشگاه بزرگ کافی نیست، چون Pagination نیز باید در نظر گرفته شود.

### Price و Compare-at Price؛ تفاوت مهمی که نباید نادیده بگیریم

این موضوع در نگاه اول کمی گیج‌کننده است: اگر Shopify سیستم Discount دارد، چرا فیلد Compare-at Price هم دارد؟

پاسخ این است که این دو قابلیت مسئولیت یکسانی ندارند.

- **Price:** قیمت فعلی فروش Variant در زمینه قیمت‌گذاری موردنظر.
- **Compare-at Price:** قیمت مرجع برای مقایسه با قیمت فروش؛ معمولاً قیمت واقعی قبل از کاهش قیمت.

فرض کنیم کفشی ۱۰۰ دلار قیمت دارد و فروشنده می‌خواهد آن را ۸۰ دلار بفروشد.

| وضعیت | Price | Compare-at Price |
|---|---:|---:|
| فروش عادی | $100 | خالی |
| حراج | $80 | $100 |

در حالت حراج، فروشنده قیمت فروش را واقعاً به ۸۰ دلار تغییر داده است. Compare-at Price به Theme امکان می‌ده قیمت قبلی را خط‌خورده نمایش دهد. صرف تغییر Compare-at Price بدون تغییر Price مبلغ قابل پرداخت را کاهش نمی‌ده.

برای نمایش حراج، قیمت مرجع باید بیشتر از قیمت فروش باشد. نحوه نمایش دقیق آن نیز به Theme، Context و شرایط نمایش قیمت بستگی دارد.

اگر بخوایم درصد اختلاف را محاسبه کنیم:

```text
(Compare-at Price - Price) / Compare-at Price × 100
(100 - 80) / 100 × 100 = 20%
```

کد آموزشی:

```typescript
const price = 80;
const compareAtPrice: number | null = 100;

const isOnSale =
  compareAtPrice !== null && compareAtPrice > price;

const salePercentage = isOnSale
  ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
  : 0;
```

این کد فقط وضعیت حراج را تشخیص می‌ده؛ از شرایط Discountهای فعال در Cart بی‌اطلاع است.

### Compare-at Price در برابر Shopify Discount

فرض کنیم مشتری در هر سه سناریوی زیر یک کالا می‌خرد. مالیات و ارسال را کنار می‌گذاریم.

| روش | Price | Compare-at Price | Discount اعمال‌شده | پرداخت |
|---|---:|---:|---:|---:|
| حراج با تغییر قیمت | $80 | $100 | $0 | $80 |
| تخفیف خودکار ۲۰٪ | $100 | خالی | $20 | $80 |
| کد تخفیف SAVE20 | $100 | خالی | $20 | $80 |

مبلغ نهایی در هر سه حالت یکی است، اما ساختار تجاری و داده‌های ثبت‌شده متفاوت‌اند. در حالت اول Discount Object ایجاد نشده و همان ۸۰ دلار قیمت فروش است. در دو حالت دیگر یک قانون تخفیف روی قیمت کالا اعمال شده است.

تخفیف‌های Shopify می‌توانند شروطی مانند حداقل مبلغ خرید، تعداد کالا، زمان اجرا یا صلاحیت مشتری داشته باشند. Compare-at Price به‌تنهایی چنین قواعدی را اجرا نمی‌کنه.

### آیا محصولی که در حراج است می‌تواند دوباره تخفیف بگیرد؟

بله، اگر کمپین آن کالا را واجد شرایط بداند.

- Compare-at Price: 100 دلار
- Price: 80 دلار
- Automatic Discount: 20 درصد

مبلغ تخفیف جدید ۱۶ دلار است، نه ۲۰ دلار؛ چون مبنا قیمت فروش ۸۰ دلاری است. در نتیجه مشتری ۶۴ دلار پرداخت می‌کنه و کاهش کل نسبت به قیمت مرجع ۳۶٪ خواهد بود.

این تفاوت برای قابلیتی مانند Exclude products already on sale مهم است. قبل از ساخت چنین قابلیتی باید مشخص کنیم حراج به معنای اختلاف Price و Compare-at Price است، یا منظور هر تخفیف دیگری در Cart است. این دو تعریف یکسان نیستند.

همچنین برای ساخت یک Sale Scheduler که قیمت Variantها را تغییر می‌ده، باید به حفظ قیمت قبلی، ویرایش قیمت توسط فروشنده و تداخل کمپین‌ها توجه کنیم. افزایش مصنوعی Compare-at Price صرفاً برای نمایش تخفیف بیشتر رویکرد درستی نیست؛ قیمت مقایسه‌ای باید واقعی و مطابق قواعد قابل اعمال در بازار باشد.

**منابع:** [Product variants](https://help.shopify.com/en/manual/products/variants)، [Setting sale prices](https://help.shopify.com/en/manual/products/details/product-pricing/sale-pricing) و [ProductVariant API](https://shopify.dev/docs/api/admin-graphql/latest/objects/ProductVariant).

---

## ۴. Collection؛ گروه‌بندی محصولات

Collection مجموعه‌ای از Productهاست که می‌تونیم آن‌ها را بر اساس هدف مشخصی کنار یکدیگر قرار دهیم.

مثلاً:

- Summer Collection
- Best Sellers
- Men's Clothing
- Clearance Sale

هر Product می‌تواند در چند Collection قرار داشته باشد و هر Collection شامل چند Product باشد. در اصطلاح طراحی دیتابیس، رابطه آن‌ها Many-to-Many است.

| Product | Collections |
|---|---|
| T-Shirt | Summer، Best Sellers |
| Running Shoes | Sportswear، Best Sellers |
| Jacket | Winter، Clearance |

عضویت Collection در سطح Product است؛ معمولاً یک Variant خاص را به‌صورت مستقل به Collection اضافه نمی‌کنیم. با این حال Variantها می‌توانند شرایط عرضه و قیمت مستقل خود را داشته باشند.

### Manual و Smart Collection

در Manual Collection، فروشنده خودش محصولات را انتخاب می‌کنه. اگر فردا محصول جدیدی اضافه کند، آن محصول صرفاً به دلیل ایجاد شدن عضو Collection نیست.

در Smart Collection، شرایط عضویت تعیین می‌شوند و Shopify گروه‌بندی را بر اساس آن‌ها مدیریت می‌کنه. برای مثال:

- Product Type = Clothing
- Product Tag = summer

در حالت All conditions، هر دو شرط باید برقرار باشند (AND). در حالت Any condition، برقرار بودن حداقل یکی از شروط کافی است (OR).

اگر از شروط مربوط به قیمت، موجودی یا Variantها استفاده کنیم، باید قواعد ارزیابی Collection را از مستندات بررسی کنیم؛ نباید یک فیلد فرضی `product.price` را معادل دقیق رفتار Shopify در محصول چندVariant بدانیم.

### Collection، Tag، Category و Product Type

| مفهوم | مسئولیت |
|---|---|
| Category | دسته‌بندی استاندارد محصولات Shopify |
| Product Type | نوع محصول تعیین‌شده توسط Merchant |
| Tag | برچسب برای سازمان‌دهی یا هدف‌گیری |
| Collection | گروه محصولات برای نمایش یا استفاده در قوانین تجاری |

برای مثال یک کفش می‌تواند Category استاندارد Shoes، Product Type برابر Footwear، Tagهای running و summer و چند Collection مختلف داشته باشد.

### کاربرد Collection در کمپین تخفیف

اگر Merchant تصمیم بگیرد روی Summer Collection بیست درصد تخفیف بگذارد، بهتر است بررسی کنیم آیا هدف کمپین «اعضای فعلی Collection» است یا «محصولاتی که در زمان ساخت کمپین انتخاب شده‌اند».

در حالت اول، شناسه Collection را نگه می‌داریم و عضویت فعلی را هنگام ارزیابی یا از طریق قابلیت بومی بررسی می‌کنیم. در حالت دوم، یک Snapshot از محصولات منتخب می‌خوایم.

این تصمیم مهم است؛ چون اگر فروشنده فردا محصول جدیدی به Collection اضافه کند، در مدل پویا ممکن است محصول جدید هم مشمول تخفیف شود، اما در مدل Snapshot لزوماً چنین اتفاقی نمی‌افتد.

**منابع:** [Collections](https://help.shopify.com/en/manual/products/collections) و [Collection API](https://shopify.dev/docs/api/admin-graphql/latest/objects/Collection).

---

## ۵. Inventory و Locations؛ موجودی فقط یک عدد روی Product نیست

Location مکانی برای عملیات فروش، نگهداری کالا یا تأمین سفارش است. یک Location ممکن است انبار، شعبه فروش حضوری، مرکز آماده‌سازی سفارش یا مکان متعلق به سرویس Fulfillment باشد.

فرض کنیم یک Variant از تیشرت در سه Location موجود است.

| Location | Available |
|---|---:|
| Main Warehouse | 50 |
| Retail Branch A | 30 |
| Retail Branch B | 20 |
| مجموع حسابی | 100 |

مقدار مجموع لزوماً موجودی قابل خرید آنلاین برای هر مشتری نیست؛ تنظیمات Fulfillment، قابلیت ارسال، کانال فروش و وضعیت مکان‌ها نیز اهمیت دارند.

### تفاوت ProductVariant، InventoryItem و InventoryLevel

```text
Product
  └── ProductVariant
        └── InventoryItem
              ├── InventoryLevel ── Location A
              ├── InventoryLevel ── Location B
              └── InventoryLevel ── Location C
```

- ProductVariant نسخه قابل خرید محصول است.
- InventoryItem اطلاعات ردیابی موجودی و مشخصات مرتبط با کالا، مانند SKU و هزینه واحد را نگهداری می‌کنه.
- InventoryLevel ارتباط InventoryItem با یک Location و وضعیت موجودی در آن مکان را نشان می‌ده.

هر Variant یک InventoryItem مرتبط دارد. اگر همان Variant در سه Location باشد، برای هر مکان مرتبط یک InventoryLevel خواهیم داشت؛ نه سه Variant جدید.

### Inventory States

وقتی می‌گوییم یک انبار ۱۰۰ تیشرت دارد، همه آن‌ها الزاماً قابل فروش نیستند.

| وضعیت | مفهوم | مثال |
|---|---|---:|
| Available | قابل فروش | 70 |
| Committed | کنار گذاشته‌شده برای تعهدات فروش یا عملیات مرتبط | 20 |
| Unavailable | موجود در مکان اما غیرقابل فروش | 10 |
| On hand | مجموع موجودی حاضر در مکان | 100 |
| Incoming | در مسیر ورود، هنوز دریافت نشده | 15 |

Unavailable می‌تواند شامل موجودی آسیب‌دیده، موجودی احتیاطی، کنترل کیفیت و سایر دسته‌های غیرقابل فروش باشد. رزروها و انتقال موجودی نیز بسته به نوع عملیات و چرخه آن ممکن است در وضعیت‌های مختلف منعکس شوند.

در این مثال:

```text
On hand = Available + Committed + Unavailable
100 = 70 + 20 + 10
```

Incoming را جزو موجودی فیزیکی فعلی حساب نمی‌کنیم.

با ثبت یک سفارش پنج‌عددی که از همین مکان تأمین می‌شه، در مدل ساده‌شده Available پنج عدد کاهش می‌یابد و Committed پنج عدد افزایش پیدا می‌کنه؛ تا زمانی که کالا آماده و از انبار خارج نشده است، On hand همچنان ثابت می‌ماند. لغو، انتقال، Fulfillment جزئی و مرجوعی چرخه‌های جداگانه دارند.

### Track Quantity و Continue Selling

Track Quantity مشخص می‌کنه Shopify موجودی Variant را ردیابی کند یا خیر. Continue selling when out of stock به Merchant اجازه می‌ده در شرایط پشتیبانی‌شده پس از اتمام موجودی نیز سفارش بگیرد؛ مثلاً برای پیش‌فروش یا ساخت سفارشی.

در نتیجه موجودی صفر همیشه معادل غیرقابل خرید بودن نیست. و برعکس، موجودی مثبت نیز الزاماً دسترسی در تمام کانال‌ها و مقصدها را تضمین نمی‌کنه.

### Inventory-based Discount

فروشنده ممکن است بخواهد کالاهای دارای موجودی زیاد را سریع‌تر بفروشد:

| موجودی قابل فروش | تخفیف |
|---|---:|
| کمتر از ۵۰ | ۰٪ |
| ۵۰ تا ۹۹ | ۱۰٪ |
| ۱۰۰ تا ۱۹۹ | ۲۰٪ |
| ۲۰۰ به بالا | ۳۰٪ |

قبل از نوشتن کد باید بپرسیم: موجودی کدام Variant؟ در کدام مکان‌ها؟ آیا منظور Available است یا On hand؟ و اگر موجودی بعد از شروع Checkout تغییر کرد چه اتفاقی می‌افتد؟

از دید فنی نباید فرض کنیم Shopify Function به تمام موجودی‌های Admin API دسترسی مستقیم دارد. اگر داده موردنیاز در Input Schema نباشد، یک راه‌حل احتمالی دریافت رویداد تغییر موجودی، همگام‌سازی یک مقدار لازم در Metafield و خواندن آن در Function است. این روش ممکن است با تأخیر همگام‌سازی همراه باشد و برای قوانین نیازمند قطعیت لحظه‌ای باید محدودیت آن را جدی بگیریم.

**منابع:** [Inventory states](https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states)، [InventoryItem API](https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem) و [InventoryLevel API](https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryLevel).

---

## ۶. Customers؛ مشخص کردن اینکه چه کسی واجد شرایط تخفیف است

Customer موجودیتی است که اطلاعات مشتری فروشگاه را مدیریت می‌کنه؛ مانند نام، اطلاعات تماس، آدرس‌ها، سابقه سفارش‌ها، Tags و Metafields.

برای توسعه اپلیکیشن تخفیف، گاهی تعداد سفارش‌های قبلی، شناسه مشتری، عضویت در یک Segment یا وجود Tag مشخص مهم‌تر از اطلاعات تماس است.

### Guest Customer و Logged-in Customer

داشتن Customer Record با وارد شدن مشتری به حساب کاربری یکسان نیست. ممکن است فرد قبلاً خرید کرده باشد و سابقه‌ای در Shopify داشته باشد، اما در خرید فعلی وارد حساب نشده باشد.

همچنین در مراحل مختلف خرید، Shopify ممکن است اطلاعات متفاوتی برای تشخیص هویت خریدار داشته باشد. بنابراین مقدار `customer` در ورودی یک Function می‌تواند موجود نباشد.

فرض کنیم می‌خوایم فقط به مشتریان اولین خرید ۱۵٪ تخفیف بدهیم. آیا ناشناس بودن مشتری به معنای اولین خرید اوست؟ خیر.

```typescript
type Customer = { numberOfOrders: number };

function isEligibleForFirstOrder(customer: Customer | null) {
  return customer !== null && customer.numberOfOrders === 0;
}
```

در این مدل آموزشی، برای مشتری ناشناس تخفیف تولید نمی‌کنیم. در پیاده‌سازی واقعی باید راه شناسایی معتبر خریدار، تعریف دقیق سابقه خرید، محدودیت استفاده مجدد، دسترسی به داده و رفتار خریدهای هم‌زمان را بررسی کنیم. ممکن است به‌جای Function از Customer Segment و قابلیت بومی تخفیف Shopify استفاده کنیم.

### Customer Tags

Tag یک برچسب برای سازمان‌دهی مشتریان است. Merchant یا اپلیکیشن می‌تواند برچسب‌هایی مانند `vip`، `employee`، `loyal` و `wholesale` تعریف کند.

صرف اضافه کردن Tag هیچ تخفیفی به مشتری نمی‌ده؛ قانون تخفیف باید این برچسب را بررسی ‌کند.

مثال:

| Customer Tags | تخفیف پیشنهادی |
|---|---:|
| بدون Tag مرتبط | 0% |
| vip | 20% |
| wholesale | 30% |
| employee | 40% |

اگر مشتری هم VIP و هم Employee باشد، باید مشخص کنیم آیا تخفیف‌ها ترکیب می‌شوند یا بیشترین تخفیف انتخاب می‌شه. این رفتار یک تصمیم تجاری است، نه خاصیت Tag.

### Customer Segments

Customer Segment گروهی پویا از مشتریان است که براساس شرایط تعیین‌شده شکل می‌گیره؛ مشابه ایده Smart Collection، اما برای مشتریان.

مثلاً:

| Segment | شرط پیشنهادی |
|---|---|
| New Customers | بدون سفارش پیشین |
| Returning Customers | دارای سابقه سفارش |
| Loyal Customers | حداقل پنج سفارش |
| High Value Customers | حداقل ۵۰۰ دلار خرید |
| VIP Customers | دارای Tag برابر vip |

در Shopify امکان تعریف فیلترهای Segment با نگارش ShopifyQL وجود دارد؛ برای مثال عبارت‌های زیر بیان ساده‌ای از قواعد موردنظر هستند:

```sql
number_of_orders >= 5
AND amount_spent >= 500
```

مزیت Segment این است که عضو بودن یک مشتری می‌تواند با تغییر شرایط تغییر کند و Merchant مجبور نیست تمام اعضا را دستی مدیریت کند.

| Tag | Segment |
|---|---|
| برچسبی روی مشتری | گروه مشتریان بر اساس شروط |
| ذاتاً عضویت پویا بر اساس سابقه خرید ندارد | بر اساس قواعد تعریف‌شده به‌روزرسانی می‌شود |
| قابل استفاده در قواعد Segment | می‌تواند چند شرط را با هم ترکیب کند |

### Customer Eligibility

صلاحیت مشتری مشخص می‌کنه چه کسی اجازه استفاده از کمپین را دارد. بسته به نوع تخفیف و امکانات Shopify، می‌تونیم از انتخاب همه مشتریان، مشتریان مشخص یا Segmentهای مشخص استفاده کنیم. در Function نیز برای بعضی قوانین می‌تونیم داده‌های مجاز هویت خریدار، بررسی Tagها یا Metafieldهای پشتیبانی‌شده را به کار ببریم.

مثال: کمپین Welcome Offer، تخفیف مشتریان VIP، تخفیف وفاداری یا Win-back Offer برای مشتریانی که مدت زیادی خرید نکرده‌اند.

### B2C و B2B

B2C یعنی فروش کسب‌وکار به مصرف‌کننده و B2B یعنی تجارت میان کسب‌وکارها. برای نمونه مشتری عادی دو تیشرت برای مصرف شخصی می‌خرد، اما مشتری تجاری ۵۰۰ تیشرت برای عرضه در فروشگاه خودش سفارش می‌ده.

سیستم بومی B2B شاپیفای مفاهیمی مانند Company، Company Location، Company Contact و Catalog دارد. امکانات آن بر اساس پلن متفاوت است؛ برخی امکانات B2B در Basic، Grow و Advanced هم ارائه می‌شوند و امکانات پیشرفته‌ای مانند اختصاص مستقیم Catalog به شرکت یا شعبه آن در Shopify Plus وجود دارد. پس نباید B2B را به‌طور مطلق مفهومی مختص Plus بدانیم.

مشتری با Tag برابر wholesale نیز لزوماً مشتری بومی B2B نیست. Tag صرفاً برچسب است؛ Company و ارتباط آن با مشتری مدل داده دیگری دارد.

### دسترسی به اطلاعات مشتریان

اطلاعات مشتریان در شاپیفای تحت شرایط دسترسی و حریم خصوصی قرار دارند. یک اپلیکیشن باید فقط داده‌هایی را دریافت و نگهداری کند که برای قابلیت‌هایش لازم است.

اگر هدف بررسی VIP بودن مشتری است، ذخیره دائمی ایمیل و آدرس ارسال او در دیتابیس اپلیکیشن لزوماً توجیهی ندارد.

همچنین داشتن Scope مناسب در Admin API به معنی وجود تمام همان فیلدها در Input Schema یک Shopify Function نیست. این دو API مسئولیت و محیط اجرایی متفاوتی دارند.

**منابع:** [Customer segmentation](https://help.shopify.com/en/manual/customers/customer-segmentation)، [Customer API](https://shopify.dev/docs/api/admin-graphql/latest/objects/Customer)، [B2B features by plan](https://help.shopify.com/en/manual/b2b/getting-started/plan-features) و [Protected customer data](https://shopify.dev/docs/apps/launch/protected-customer-data).

---

## ۷. Cart، Checkout و Order؛ چرخه خرید و محاسبه قیمت

اگر Discount App توسعه می‌دهیم، باید دقیق بدانیم قانون تجاری کمپین در چه مرحله‌ای ارزیابی می‌شه و نتیجه کجا ثبت خواهد شد.

```text
Product Page → Cart → Checkout → Order → Fulfillment
```

این مسیر ساده‌شده است؛ خرید سریع، پرداخت‌های غیرهم‌زمان، سفارش‌های دستی و سایر جریان‌ها ممکن است مراحل متفاوتی داشته باشند.

### Cart و Cart Line

Cart قصد خرید مشتری را نمایش می‌ده. هر Cart Line یک ردیف مشخص شامل Merchandise (مثلاً ProductVariant)، تعداد و اطلاعات مرتبط با همان ردیف است.

مثلاً مشتری سه تیشرت مشکی سایز L و دو تیشرت سفید سایز M انتخاب کرده است.

| Cart Line | Product | Variant | Quantity | Unit Price | Line Amount |
|---|---|---|---:|---:|---:|
| A | T-Shirt | Black / L | 3 | $25 | $75 |
| B | T-Shirt | White / M | 2 | $20 | $40 |

در این سبد خرید چند مفهوم متفاوت داریم:

- Product Count: یک محصول متمایز
- Distinct Variant Count: دو Variant
- Cart Line Count: دو ردیف
- Total Quantity: پنج واحد کالا
- Subtotal پیش از تخفیف: ۱۱۵ دلار

این تفاوت در کمپین‌های مبتنی بر تعداد حیاتی است. عبارت «سه کالا بخر» ممکن است از نظر Product Team یعنی سه واحد کالا، یا سه محصول متفاوت.

### تفاوت Cart Line ID و Variant ID

ممکن است یک Variant در چند Cart Line حضور داشته باشد. علت می‌تواند تفاوت در ویژگی‌های سفارشی ردیف، اطلاعات شخصی‌سازی کالا، Selling Plan یا Context خرید باشد.

```text
Product ID: 100 (Custom Mug)
└── Variant ID: 101 (White)
    ├── Cart Line A: quantity=2, engraving=Alex
    └── Cart Line B: quantity=1, engraving=Sarah
```

Variant ID مشخص می‌کنه چه نسخه‌ای از محصول انتخاب شده و Cart Line ID مشخص می‌کنه کدام ردیف فعلی سبد خرید مدنظر است.

اگر تخفیف باید فقط روی Line B اعمال شود، در خروجی Discount Function باید Target مناسب همان ردیف را مشخص کنیم. همچنین Cart Line ID یا Line Key را نباید شناسه دائمی یک کالا یا یک Order Line Item فرض کنیم.

### Checkout

Checkout مرحله تکمیل خرید است. در این مرحله اطلاعاتی مانند روش پرداخت، آدرس یا روش تحویل و Context مشتری می‌تواند کامل‌تر شود. برخی تخفیف‌ها از زمان Cart قابل محاسبه‌اند و برخی به اطلاعاتی نیاز دارند که هنوز مشخص نشده است.

مثلاً تخفیف ارسال مخصوص یک مقصد جغرافیایی تا زمانی که اطلاعات مقصد و گزینه‌های ارسال مشخص نباشند، ممکن است نتیجه قطعی نداشته باشد.

### Subtotal، Discount، Tax و Total

در یک مثال ساده، سه کالا با قیمت واحد ۵۰ دلار داریم. Product Discount برابر ۲۰٪، هزینه ارسال ۱۰ دلار و مالیات را صفر فرض می‌کنیم.

| عنوان | مقدار |
|---|---:|
| Unit Price | $50 |
| Quantity | 3 |
| Original Subtotal | $150 |
| Product Discount | -$30 |
| Discounted Subtotal | $120 |
| Shipping | $10 |
| Tax | $0 |
| Total | $130 |

اگر تخفیف ارسال رایگان مجاز و قابل ترکیب باشد، مشتری ۱۲۰ دلار پرداخت خواهد کرد.

Tax در فروشگاه واقعی قواعد پیچیده‌تری دارد؛ ممکن است در قیمت کالا لحاظ شده باشد یا جداگانه محاسبه شود. همچنین فیلدهای مختلفی که در API واژه Subtotal دارند لزوماً مبنای محاسبه یکسانی ندارند. هنگام ساخت کمپین حداقل خرید باید معلوم باشد آیا مبنای شرط مبلغ قبل از تخفیف، بعد از تخفیف محصول یا مبلغ دیگری است.

### Order و Order Line Item

پس از ثبت خرید، Shopify یک Order ایجاد می‌کنه. این موجودیت اطلاعات تجاری سفارش، ردیف‌های خرید، قیمت‌ها، تخفیف‌ها، پرداخت‌ها و موارد مرتبط را نگهداری می‌کنه.

Cart Line مربوط به قصد خرید است، در مقابل Order Line Item مربوط به خرید ثبت‌شده است.

اگر مشتری دیروز کالایی را ۲۰ دلار خریده و Merchant امروز قیمت آن Variant را به ۳۰ دلار تغییر داده باشد، صرف این تغییر قیمت نباید قیمت ثبت‌شده سفارش قبلی را بازنویسی کند. برای گزارش تاریخی، قیمت و تخصیص تخفیف ثبت‌شده در Order اهمیت دارد، نه فقط اطلاعات فعلی ProductVariant.

### Discount Application و Discount Allocation

فرض کنیم سه کالا داریم: تیشرت ۵۰ دلاری، کفش ۱۰۰ دلاری و ژاکت ۱۵۰ دلاری. یک تخفیف سفارش ۳۰ دلاری روی آن‌ها اعمال می‌کنیم.

یک روش تخصیص متناسب با مبلغ ردیف‌ها چنین نتیجه‌ای دارد:

| Line Item | مبلغ پیش از تخفیف | سهم تخفیف | مبلغ پس از تخفیف |
|---|---:|---:|---:|
| T-Shirt | $50 | $5 | $45 |
| Shoes | $100 | $10 | $90 |
| Jacket | $150 | $15 | $135 |
| Total | $300 | $30 | $270 |

Discount Application اطلاعات مربوط به منبع و ویژگی‌های تخفیف اعمال‌شده را توصیف می‌کنه. Discount Allocation مبلغ واقعی اختصاص‌یافته به یک ردیف سفارش یا گزینه مرتبط را نشان می‌ده.

این مثال تقسیم متناسب را ساده‌سازی کرده است؛ برای محاسبه مالی واقعی، گرد کردن مقادیر، نوع تخفیف و روش تخصیص اهمیت دارند. در Refund باید اطلاعات ثبت‌شده سفارش و قواعد بازپرداخت بررسی شوند، نه اینکه مبلغ تخفیف را همیشه از روی درصد کمپین فعلی دوباره محاسبه کنیم.

### وضعیت مالی و وضعیت Fulfillment

سفارش دارای ابعاد مستقل وضعیت است. برای مثال می‌تواند Paid و Unfulfilled باشد؛ به این معنا که پول دریافت شده اما هنوز کالا ارسال نشده است.

- Financial Status: وضعیت مالی، مانند Pending، Authorized، Paid یا Refunded.
- Fulfillment Status: وضعیت تأمین سفارش، مانند Unfulfilled، Partially Fulfilled یا Fulfilled.
- وضعیت کلی سفارش نیز می‌تواند اطلاعاتی مانند لغو یا بایگانی داشته باشد.

ثبت Order لزوماً به معنی دریافت موفق پول نیست و Paid بودن نیز به معنی ارسال موفق کالا نیست.

### Quantity Scope؛ یک تصمیم کوچک با تأثیر بزرگ

فرض کنیم کمپین خرید سه کالا و دریافت ده درصد تخفیف داریم. مشتری این کالاها را انتخاب کرده است:

| Cart Line | Quantity | Unit Price |
|---|---:|---:|
| T-Shirt Black / L | 2 | $20 |
| T-Shirt White / M | 2 | $20 |
| Shoes | 1 | $100 |

مجموع خرید ۱۸۰ دلار است.

| Scope | نحوه شمارش | نتیجه با فرض تخفیف تمام واحدهای واجد شرایط |
|---|---|---:|
| Per Cart Line | هر ردیف جداگانه | بدون تخفیف |
| Per Variant | مجموع تعداد هر Variant | بدون تخفیف |
| Per Product | مجموع Variantهای هر Product | $8 تخفیف روی تیشرت‌ها |
| Entire Cart | مجموع پنج واحد کالا | $18 تخفیف، در صورت هدف بودن همه کالاها |

Scope شمارش شرط خرید (Qualification Scope) می‌تواند با Scope اعمال تخفیف (Reward Target) متفاوت باشد. مثلاً تعداد همه کالاها را بشماریم، اما فقط روی تیشرت‌ها تخفیف بدهیم.

### مسئول اعمال تخفیف چه کسی است؟

Frontend می‌تواند پیشنهاد تخفیف را نمایش دهد، اختلاف قیمت را حساب کند یا پیام «برای دریافت تخفیف یک عدد دیگر اضافه کنید» نشان دهد. اما تغییر JavaScript مرورگر نباید مبلغ معتبر Checkout را تغییر دهد.

قانون نهایی باید توسط سازوکار معتبر Shopify، مانند Native Discount یا Shopify Discount Function، اجرا شود.

**منابع:** [Cart API](https://shopify.dev/docs/api/storefront/latest/objects/Cart)، [CartLine API](https://shopify.dev/docs/api/storefront/latest/objects/CartLine)، [Order API](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)، [DiscountAllocation](https://shopify.dev/docs/api/admin-graphql/latest/objects/DiscountAllocation).

---

## ۸. Shipping & Delivery؛ هزینه ارسال چگونه تعیین می‌شود؟

در تجارت الکترونیک، Fulfillment، Shipping و Delivery اصطلاحات نزدیک اما متفاوتی هستند.

- Fulfillment: آماده‌سازی و تأمین سفارش.
- Shipping: ارسال و جابه‌جایی کالا.
- Delivery: نحوه تحویل کالا به خریدار، که می‌تواند شامل ارسال، تحویل محلی یا دریافت حضوری باشد.

### Shipping Profile، Shipping Zone و Shipping Rate

در مدل رایج Shipping Profiles، یک Profile قوانین ارسال کالاهای مشخص را مدیریت می‌کنه. برای مثال هزینه حمل مبل با تیشرت متفاوت است.

| Profile | محصولات | هزینه ارسال استاندارد فرضی |
|---|---|---:|
| General | پوشاک | $5 |
| Furniture | مبلمان | $50 |
| Fragile | کالاهای شکستنی | $15 |

Shipping Zone مقصدهای دارای قوانین مشترک را گروه‌بندی می‌کنه؛ مثلاً Domestic، Europe یا North America.

Shipping Rate گزینه و هزینه ارسال در Checkout را تعیین می‌کنه. یک Zone می‌تواند گزینه‌های Standard و Express با هزینه‌های مستقل داشته باشد.

```text
Shipping Profile
  └── Fulfillment Location Group
       ├── Domestic Zone
       │    ├── Standard Rate: $5
       │    └── Express Rate: $15
       └── International Zone
            ├── Standard Rate: $25
            └── Express Rate: $45
```

نرخ می‌تواند ثابت باشد، به مبلغ یا وزن سفارش وابسته باشد یا با استفاده از سرویس حمل‌ونقل محاسبه شود. در هر مورد، پلن و تنظیمات فروشگاه اثرگذار هستند.

**تغییر مدل Shipping در Shopify:** طبق مستندات فعلی، Shopify به‌تدریج مدل Shipping Options by Market را جایگزین تنظیمات مبتنی بر Shipping Profiles و Shipping Rates می‌کنه. ممکن است یک فروشگاه همچنان Profile و Zone داشته باشد و فروشگاه دیگری تنظیمات جدید را در Markets مشاهده کند. توسعه‌دهنده باید مدل و API قابل استفاده همان فروشگاه را بررسی کند و یک ساختار قدیمی را برای همه فروشگاه‌ها قطعی فرض نکند.

### Delivery Methods و Delivery Group

روش تحویل می‌تواند ارسال به آدرس مشتری، Local Delivery یا Local Pickup باشد.

همچنین نباید فرض کنیم همه کالاهای Cart با یک گزینه ارسال تأمین می‌شوند. ممکن است تیشرت و مبل از مکان‌های متفاوت یا تحت قواعد متفاوت تأمین شوند. در Function API این تفاوت می‌تواند به شکل Delivery Groups و Delivery Options قابل بررسی باشد.

برای تخفیف حمل باید معلوم باشد آیا کمپین به یک گزینه خاص، چند گروه تحویل یا همه ارسال‌های واجد شرایط اعمال می‌شه. Shopify ممکن است نرخ‌ها یا گزینه‌ها را بر اساس قواعد خود ترکیب کند؛ بنابراین هر Shipping Profile الزاماً معادل دقیق یک Delivery Group نیست.

### Free Shipping Rate با Free Shipping Discount چه فرقی دارد؟

فرض کنیم مجموع قیمت کالاها ۱۲۰ دلار و هزینه ارسال عادی ۱۰ دلار است.

| روش | نرخ اولیه ارسال | تخفیف مستقل | مبلغ نهایی |
|---|---:|---:|---:|
| تنظیم نرخ ارسال رایگان | $0 | $0 | $120 |
| تخفیف هزینه ارسال | $10 | $10 | $120 |

در روش اول تنظیمات ارسال، یک گزینه رایگان ایجاد می‌کنن. در روش دوم، یک Discount روی هزینه ارسال اعمال می‌شه. همانند تفاوت Compare-at Price با Discount، مبلغ مشتری ممکن است یکسان باشد، اما معنا و داده تجاری متفاوت است.

برای کمپین‌هایی که باید کد تخفیف، زمان‌بندی، هدف‌گیری مشتری یا قواعد ترکیب داشته باشند، Shipping Discount در صورت پشتیبانی گزینه مناسب‌تری است.

### Shipping Discount و Delivery Customization

Discount Function و Delivery Customization دو قابلیت با مسئولیت متفاوت هستند:

| نیاز | سازوکار مناسب |
|---|---|
| کاهش هزینه ارسال | Discount Function یا تخفیف بومی در صورت پشتیبانی |
| مخفی کردن روش ارسال مشخص | Delivery Customization |
| تغییر ترتیب گزینه‌های ارسال | Delivery Customization |
| تغییر نام گزینه ارسال | Delivery Customization |
| تعیین نرخ پایه ارسال | تنظیمات ارسال یا سرویس نرخ‌دهی مناسب |

Delivery Customization مستقیماً نقش محاسبه تخفیف قیمت ارسال را ندارد.

### Free Shipping Progress Bar

فرض کنیم ارسال استاندارد برای خرید حداقل ۱۰۰ دلار رایگان می‌شه و مبلغ واجد شرایط Cart فعلی ۶۵ دلار است.

```typescript
const threshold = 100;
const qualifyingSubtotal = 65;

const remaining = Math.max(0, threshold - qualifyingSubtotal);
const progress = Math.min(100, qualifyingSubtotal / threshold * 100);
// remaining = 35; progress = 65
```

Widget می‌تواند پیام «۳۵ دلار دیگر خرید کنید تا به حد ارسال رایگان برسید» نشان دهد. اما صرف نمایش این پیام، ارسال را رایگان نمی‌کنه.

برای نسخه واقعی باید ارز، کشور، گزینه ارسال، محصولات واجد شرایط و مبنای حداقل خرید Widget را با قانون اجرایی هماهنگ کنیم. اگر هنوز مقصد ارسال مشخص نشده است، بهتر است پیام را مشروط نمایش دهیم.

**منابع:** [Shipping profiles](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles)، [Shipping options by market](https://help.shopify.com/en/manual/fulfillment/setup/shipping-options)، [Delivery customization API](https://shopify.dev/docs/api/functions/latest/delivery-customization) و [Free shipping discounts](https://help.shopify.com/en/manual/discounts/discount-types/free-shipping).

---

## ۹. Discounts؛ شناخت قواعد تجاری تخفیف قبل از توسعه موتور تخفیف

برای طراحی Discount App باید چند محور مستقل را تفکیک کنیم.

| محور | سؤال اصلی | مثال |
|---|---|---|
| Method | چگونه تخفیف فعال می‌شود؟ | Automatic یا Code |
| Class | روی چه بخشی از خرید اثر می‌گذارد؟ | Product، Order، Shipping |
| Value | مقدار و نوع کاهش قیمت چیست؟ | Percentage یا Fixed Amount |
| Eligibility | چه کسانی و چه کالاهایی واجد شرایط‌اند؟ | VIP، Collection، حداقل تعداد |
| Implementation | قانون چگونه اجرا می‌شود؟ | Native یا App Discount |

مثلاً کمپین «برای مشتریان VIP، روی Collection تابستانی بیست درصد تخفیف خودکار» یک تخفیف Product با Method خودکار و ارزش درصدی است. هیچ‌کدام از این ویژگی‌ها به‌تنهایی نوع پیاده‌سازی را تعیین نمی‌کنه.

### Discount Code و Automatic Discount

در Discount Code مشتری باید کدی مانند SAVE20 را وارد کند، یا کد به شکل دیگری به Context خرید منتقل شود. در Automatic Discount مشتری نیازی به وارد کردن کد ندارد و در صورت برقرار بودن شرایط، Shopify قانون تخفیف را در نظر می‌گیره.

Automatic به معنای «همه مشتریان و همه محصولات» نیست. همچنان می‌تواند مشروط باشد.

### Native Discounts

Shopify تخفیف‌های آماده‌ای برای نیازهای رایج ارائه می‌کنه:

- Amount off products: تخفیف کالاهای واجد شرایط.
- Amount off order: کاهش مبلغ سفارش.
- Buy X get Y: دریافت تخفیف روی کالاهای Y با تحقق شرط X.
- Free shipping: رایگان شدن ارسال واجد شرایط.

Native Discount را می‌توان در Shopify Admin یا با Mutationهای پشتیبانی‌شده Admin API مدیریت کرد. استفاده از API برای ساخت یک تخفیف بومی آن را الزاماً به تخفیف سفارشی مبتنی بر Function تبدیل نمی‌کنه.

### Product، Order و Shipping Discounts

Product Discount روی کالاهای واجد شرایط اثر دارد. Order Discount در سطح مبلغ سفارش محاسبه می‌شه. Shipping Discount هزینه ارسال را کاهش می‌ده.

فرض کنیم یک تیشرت ۵۰ دلاری، یک کفش ۱۰۰ دلاری و یک ژاکت ۸۰ دلاری داریم.

| نوع کمپین | مقدار تخفیف | Subtotal پس از تخفیف |
|---|---:|---:|
| ۲۰٪ روی تیشرت | $10 | $220 |
| ۲۰٪ روی کل سفارش | $46 | $184 |
| ارسال رایگان | هزینه ارسال واجد شرایط | $230 قبل از ارسال و مالیات |

تخفیف‌ها ممکن است در یک Discount سفارشی شامل بیش از یک کلاس باشند؛ برای مثال هم تخفیف کالا و هم ارسال رایگان. قابلیت ترکیب و نوع Function و API باید بررسی شوند.

### Percentage و Fixed Amount

برای سه کالای ۴۰ دلاری:

| نوع تخفیف | تخفیف | مبلغ نهایی |
|---|---:|---:|
| بیست درصد | $24 | $96 |
| ده دلار برای هر واحد | $30 | $90 |
| ده دلار یک بار روی مجموع | $10 | $110 |

تفاوت سطرهای دوم و سوم نشان می‌ده ذخیره عدد `10` بدون ذخیره نوع تخفیف و مبنای اعمال آن کافی نیست.

### Minimum Purchase Requirements

تخفیف می‌تواند بدون حداقل خرید، با حداقل مبلغ یا حداقل تعداد تعریف شود. در تخفیف بومی محصول باید به نحوه محاسبه شروط روی کالاهای مربوط به تخفیف توجه کنیم؛ در تخفیف سفارشی باید آن را صریح مدل کنیم.

مثلاً در Cart دو تیشرت، یک کفش و دو جفت جوراب وجود دارد. آیا کمپین «با خرید حداقل سه کالا، تیشرت‌ها ۲۰٪ ارزان‌تر» فعال است؟ اگر شرط تعداد فقط بر تیشرت‌ها اعمال شود، خیر؛ اگر تعداد تمام کالاها ملاک باشد، بله.

همین ابهام کوچک می‌تواند باعث شود توسعه‌دهنده و Product Manager دو نتیجه متفاوت را انتظار داشته باشند.

### Buy X Get Y (BXGY)

در این مدل دو نقش اصلی داریم:

- Customer Buys (X): کالاها یا مبلغ واجد شرایطی که شرط خرید را تشکیل می‌ده.
- Customer Gets (Y): کالاهایی که به‌عنوان Reward تخفیف دریافت می‌کنن.

مثال: با خرید دو تیشرت ۲۵ دلاری، یک جفت جوراب ۱۰ دلاری رایگان بگیرید.

| Cart | تعداد | مبلغ پیش از تخفیف |
|---|---:|---:|
| T-Shirt (X) | 4 | $100 |
| Socks (Y) | 3 | $30 |

اگر تکرار کمپین مجاز باشد، خرید چهار تیشرت امکان دریافت دو جوراب رایگان را فراهم می‌کنه؛ مبلغ کل ۱۳۰ دلار و تخفیف ۲۰ دلار خواهد بود. مشتری ۱۱۰ دلار پرداخت می‌کنه و جوراب سوم پولی باقی می‌ماند.

در مدل ساده با X و Y مستقل:

```typescript
const applications = Math.min(
  Math.floor(buyQuantity / buyX),
  Math.floor(rewardQuantity / getY),
  maxApplicationsPerOrder
);
const rewardedQuantity = applications * getY;
```

اما اگر محصولات X و Y یکسان باشند، نباید واحدهای یکسان را بدون توجه به قواعد کمپین هم‌زمان برای شرط خرید و پاداش بشماریم. مثلاً برای Buy 2 Get 1 Free روی همان محصول، سه واحد لازم است تا یک واحد به‌عنوان Reward تخفیف بخورد.

سؤال‌های مهم دیگر عبارت‌اند از: ارزان‌ترین کالا رایگان شود یا گران‌ترین؟ اگر تعداد Reward کافی نباشد چه می‌شه؟ کمپین چند بار در سفارش قابل تکرار است؟ آیا درصد تخفیف روی Y همیشه ۱۰۰٪ است؟

### آیا BXGY بومی هدیه را خودکار به Cart اضافه می‌کند؟

خیر. مشتری باید کالاهای موردنیاز پیشنهاد را در سبد خرید داشته باشد. قابلیت Auto Add Gift یک مسئولیت مجزا است که می‌تواند به کمک امکانات Storefront و Cart در کانال‌های پشتیبانی‌شده ساخته شود.

نمایش یا اضافه کردن هدیه با رایگان کردن معتبر آن متفاوت است. اگر مشتری هدیه را به Cart اضافه کند ولی شرط X برقرار نباشد، Function یا قانون تخفیف نباید آن را رایگان کند.

### Volume Discount و Quantity Break

فرض کنیم Merchant می‌خواهد با افزایش تعداد خرید، درصد تخفیف افزایش پیدا کند:

| تعداد واجد شرایط | درصد تخفیف روی همه واحدهای واجد شرایط |
|---|---:|
| ۱ تا ۲ | ۰٪ |
| ۳ تا ۴ | ۱۰٪ |
| ۵ تا ۹ | ۲۰٪ |
| ۱۰ به بالا | ۳۰٪ |

این یک مدل Tiered Discount است. در این مثال با رسیدن به سطح جدید، درصد جدید را روی همه واحدهای واجد شرایط اعمال می‌کنیم (All-units Pricing). این تصمیم با مدل پلکانی حاشیه‌ای که صرفاً واحدهای هر پله را با نرخ همان پله تخفیف می‌ده، متفاوت است.

```typescript
function getDiscountPercentage(quantity: number): number {
  if (quantity >= 10) return 30;
  if (quantity >= 5) return 20;
  if (quantity >= 3) return 10;
  return 0;
}
```

این تابع فقط نرخ تخفیف را تعیین می‌کنه. برای Discount Function واقعی باید Cart Lines، شرط محصول، مشتری، واحد پول، تنظیمات معتبر کمپین و Targets خروجی را نیز در نظر بگیریم.

### Usage Limits، Customer Eligibility و زمان‌بندی

برخی تخفیف‌ها محدودیت استفاده در کل فروشگاه، استفاده یک بار برای هر مشتری یا حداکثر دفعات پاداش در یک سفارش دارند. تمام این گزینه‌ها برای همه انواع تخفیف مشترک نیستند.

برای مثال می‌خوایم فقط ۱۰۰ بار از SAVE20 استفاده شود. اگر دو مشتری هم‌زمان تلاش کنند از ظرفیت باقی‌مانده استفاده کنند، نباید صرفاً با یک شمارنده UI این محدودیت را مدیریت کنیم. تا جای ممکن باید از محدودیت‌های معتبر خود Shopify یا سازوکار مناسب و سازگار با شرایط واقعی Checkout استفاده کنیم.

زمان شروع و پایان نیز بخشی از چرخه تخفیف است. در Admin API فیلدهای استانداردی مانند `startsAt` و `endsAt` وجود دارند. اپلیکیشن ممکن است چرخه مدیریتی مستقل مانند Draft، Pending Publish، Active، Paused و Archived داشته باشد؛ این وضعیت‌ها مدل پیشنهادی اپلیکیشن هستند، نه لزوماً مقادیر Enum رسمی Shopify.

### Discount Combinations

یکی از پیچیده‌ترین اجزای Discount App این است که چند تخفیف بتوانند هم‌زمان روی یک Cart معتبر باشند.

هر تخفیف می‌تواند تنظیم کند با کدام کلاس‌های دیگر قابل ترکیب است. در Admin API این تنظیمات معمولاً با `combinesWith` مدل می‌شوند:

```graphql
# بخشی از input مربوط به تخفیف
combinesWith: {
  productDiscounts: false
  orderDiscounts: true
  shippingDiscounts: true
}
```

اجازه ترکیب باید از طرف تخفیف‌های مرتبط سازگار باشد. فعال کردن این تنظیمات تضمین نمی‌کنه تمام تخفیف‌های موجود از نظر شرایط، هدف و محدودیت‌های پلن هم قابل ترکیب باشند.

طبق مستندات فعلی Shopify، برای ترکیب چند Product Discount روی همان Line Item به قابلیت‌های Shopify Plus نیاز است؛ Product Discount و Order Discount قابل ترکیب می‌توانند روی همان کالا اثر بگذارند. همچنین قواعد ویژه‌ای برای تخفیف‌های چندکلاسه و BXGY وجود دارد.

### ترتیب محاسبه و Discount Stacking

اگر Product Discount و Order Discount قابل ترکیب باشند، Product Discount قبل از محاسبه Subtotal اصلاح‌شده اعمال می‌شه و Order Discount سپس روی مبنای اصلاح‌شده محاسبه می‌شه. Shipping Discount در مرحله بعد مربوط به هزینه ارسال است.

فرض کنیم مبلغ اولیه کالاها ۲۰۰ دلار است؛ همه کالاها مشمول ۲۰٪ Product Discount هستند، سپس ۱۰٪ Order Discount اعمال می‌شه و هزینه ارسال ۱۰ دلاری نیز با تخفیف رایگان می‌شه.

| مرحله | مبلغ |
|---|---:|
| Original Subtotal | $200 |
| Product Discount | -$40 |
| Revised Subtotal | $160 |
| Order Discount | -$16 |
| Shipping | +$10 |
| Shipping Discount | -$10 |
| Total بدون مالیات | $144 |

تخفیف مؤثر کالاها ۲۸٪ است، نه ۳۰٪، چون:

```text
1 - (1 - 0.20) × (1 - 0.10) = 0.28
```

این فرمول مربوط به دو تخفیف متوالی در این مثال است. نباید نتیجه بگیریم همه ترکیب‌ها الزاماً متوالی هستند. چند Order Discount درصدی قابل ترکیب ممکن است روی Subtotal یکسان محاسبه شوند.

اگر چند تخفیف قابل ترکیب نباشند، Shopify بهترین تخفیف یا ترکیب مجاز را برای Cart انتخاب می‌کنه. در نتیجه اولویت داخلی کمپین ما به معنی توانایی بازنویسی کل سیاست انتخاب تخفیف Shopify نیست.

### Native Discount در برابر App Discount

برای یک تخفیف ساده روی یک Collection، احتمالاً Native Discount کافی است. اما اگر بخوایم چند پله تعداد، شرط‌های پیچیده مشتری و چند Reward را در یک قانون سفارشی جمع کنیم، Shopify Functions می‌تواند ابزار مناسبی باشد.

توسعه‌دهنده Function را به‌عنوان بخشی از اپلیکیشن منتشر می‌کنه. Merchant از نوع تخفیف ارائه‌شده یک Discount ایجاد می‌کنه و تنظیمات آن را تعیین می‌کنه. هنگام خرید، Shopify Function در زیرساخت Shopify اجرا می‌شه و عملیات یا پیشنهادهای تخفیف مربوط به خودش را تولید می‌کنه.

نکته مهم این است که Discount Function مسئول تغییر تمامی تخفیف‌های فروشگاه نیست. نمی‌تواند به‌صورت دلخواه Native Discountها یا تخفیف‌های اپلیکیشن‌های دیگر را بازنویسی کند. Shopify نتیجه را مطابق قواعد پلتفرم ارزیابی می‌کنه.

در Admin API برای انواع مختلف تخفیف، Mutationهای مناسب وجود دارند، از جمله:

| Mutation | کاربرد |
|---|---|
| `discountCodeBasicCreate` | تخفیف بومی کددار مبلغی یا درصدی |
| `discountAutomaticBasicCreate` | تخفیف بومی خودکار |
| `discountCodeBxgyCreate` | BXGY کددار |
| `discountAutomaticBxgyCreate` | BXGY خودکار |
| `discountCodeFreeShippingCreate` | کد ارسال رایگان |
| `discountAutomaticFreeShippingCreate` | ارسال رایگان خودکار |
| `discountCodeAppCreate` | تخفیف سفارشی کددار |
| `discountAutomaticAppCreate` | تخفیف سفارشی خودکار |

برای کار با آن‌ها باید نسخه API، Access Scope و ساختار Input را از مستندات انتخاب کنیم. این جدول معرفی مفهومی است، نه راهنمای کامل ساخت کمپین برای Production.

**منابع:** [Discount types](https://help.shopify.com/en/manual/discounts/discount-types)، [Buy X get Y](https://help.shopify.com/en/manual/discounts/discount-types/buy-x-get-y)، [Combining discounts](https://help.shopify.com/en/manual/discounts/discount-combinations)، [About discounts for developers](https://shopify.dev/docs/apps/build/discounts) و [Discount Function API](https://shopify.dev/docs/api/functions/latest/discount).

---

## ۱۰. Metafields و Metaobjects؛ گسترش مدل داده Shopify

یکی از سؤال‌های مهم در شروع توسعه اپلیکیشن این است که داده‌های سفارشی خودمان را کجا باید ذخیره کنیم. آیا لازم است برای همه چیز یک دیتابیس مستقل داشته باشیم؟ آیا می‌تونیم یک فیلد جدید به Product شاپیفای اضافه کنیم؟

برای پاسخ، ابتدا باید مفهوم Metafield را درک کنیم.

### Metafield چیست و داده آن کجا ذخیره می‌شود؟

Shopify برای Product از قبل فیلدهایی مانند ID، Title، Description و Vendor دارد. فرض کنیم می‌خوایم برای هر محصول مشخص کنیم حداکثر چه درصدی تخفیف می‌تواند دریافت کند.

ما به دیتابیس داخلی Shopify دسترسی مستقیم نداریم و نمی‌تونیم Migration اجرا کنیم. اما می‌تونیم با استفاده از Metafield مدل داده را گسترش دهیم.

مثلاً:

| Product | custom.max_discount |
|---|---:|
| T-Shirt | 30 |
| Shoes | 20 |
| Jacket | 50 |

این مقادیر در سیستم ذخیره‌سازی خود Shopify ثبت می‌شوند. قرار نیست صرفاً در حافظه React یا localStorage مرورگر باقی بمانند. حتی می‌تونیم این داده‌ها را بدون داشتن دیتابیس مستقل برای اپلیکیشن مدیریت کنیم.

با این حال باید دو مفهوم را از هم جدا کنیم.

### Metafield Definition و Metafield Value

Metafield Definition ساختار و قواعد یک فیلد سفارشی را مشخص می‌کنه.

| مشخصه | مقدار نمونه |
|---|---|
| Name | Maximum Discount |
| Owner Type | Product |
| Namespace | custom |
| Key | max_discount |
| Type | number_integer |
| Validation | از ۰ تا ۱۰۰ |

وقتی این Definition را ایجاد می‌کنیم، هنوز لزوماً مقداری برای هیچ Product ذخیره نشده است. سپس می‌تونیم برای تیشرت مقدار ۳۰ و برای کفش مقدار ۲۰ تعیین کنیم.

به زبان ساده، Definition مشخص می‌کنه فیلد چیست؛ Value مشخص می‌کنه برای یک موجودیت خاص، چه مقداری دارد.

### آیا Metafield یک ستون جدید در دیتابیس Shopify ایجاد می‌کند؟

از دید مصرف‌کننده API انگار Product یک فیلد سفارشی دارد، اما نباید فرض کنیم Shopify واقعاً به جدول SQL داخلی Product یک ستون اضافه می‌کنه.

اگر بخوایم با دانش طراحی دیتابیس رابطه‌ای یک مدل ذهنی بسازیم، موجودیت Metafield را می‌تونیم شبیه چنین ساختاری تصور کنیم:

```prisma
model Metafield {
  id        String @id
  ownerId   String
  ownerType String
  namespace String
  key       String
  type      String
  value     String

  @@unique([ownerType, ownerId, namespace, key])
}
```

این مدل صرفاً یک تشبیه با Prisma است. مدل واقعی دیتابیس داخلی Shopify را نمی‌دونیم و این Schema نیز چیزی نیست که لازم باشد در اپلیکیشن خودمان ایجاد کنیم.

رابطه مفهومی به شکل زیر است:

```text
Product #101: T-Shirt
├── custom.material = "Cotton"
├── custom.max_discount = 30
└── custom.discount_eligible = true

Product #102: Shoes
├── custom.max_discount = 20
└── custom.discount_eligible = false
```

### Namespace، Key، Type، Value و Owner

- Namespace: فضای نام، برای سازمان‌دهی و جلوگیری از تداخل نام‌ها.
- Key: نام فیلد در آن Namespace.
- Type: نوع داده و semantics آن.
- Value: مقدار واقعی فیلد.
- Owner: Resource مشخصی که مقدار به آن تعلق دارد.

ترکیب Namespace و Key یک Metafield را در محدوده Owner مشخص می‌کنه.

برای مثال می‌توان دو فیلد `custom.material` و `discount_lab.material` داشت که نام Key یکسان اما Namespace متفاوت دارند.

البته Namespace عادی مانند custom به‌تنهایی کنترل دسترسی اختصاصی اپلیکیشن ایجاد نمی‌کنه.

### Metafield Types

Metafield می‌تواند از انواع مختلف داده پشتیبانی کند؛ از جمله:

| Type | کاربرد |
|---|---|
| single_line_text_field | متن کوتاه |
| number_integer | عدد صحیح |
| number_decimal | عدد اعشاری |
| boolean | وضعیت منطقی |
| date_time | تاریخ و زمان |
| money | مبلغ همراه با ارز |
| json | تنظیمات ساختاریافته |
| product_reference | ارجاع به Product |
| collection_reference | ارجاع به Collection |
| metaobject_reference | ارجاع به Metaobject |
| list.product_reference | لیستی از Productها |

در بسیاری از موارد، بهتر است Definition تایپ‌شده بسازیم تا اعتبارسنجی و امکانات مدیریتی پشتیبانی‌شده فعال شوند. ایجاد Metafield بدون Definition در موارد پشتیبانی‌شده از طریق API نیز امکان دارد، اما امکانات مدیریتی و اعتبارسنجی آن با Definition یکسان نیست.

### ساخت یک Metafield با Admin API

مثلاً بخوایم حداکثر تخفیف تیشرت را به ۳۰٪ تغییر دهیم.

```graphql
mutation SetMetafields($metafields: [MetafieldsSetInput!]!) {
  metafieldsSet(metafields: $metafields) {
    metafields {
      id
      namespace
      key
      type
      value
    }
    userErrors {
      field
      message
      code
    }
  }
}
```

Variables فرضی:

```json
{
  "metafields": [
    {
      "ownerId": "gid://shopify/Product/101",
      "namespace": "custom",
      "key": "max_discount",
      "type": "number_integer",
      "value": "30"
    }
  ]
}
```

توجه کنید که Value در این Input به شکل رشته ارسال می‌شه، حتی وقتی Type عدد صحیح است. برای JSON نیز می‌تونیم شیء معتبر را با `JSON.stringify` تبدیل کنیم.

اکنون از طریق Admin API می‌تونیم مقدار را از Shopify بخوانیم:

```graphql
query ProductDiscountLimit($id: ID!) {
  product(id: $id) {
    id
    title
    metafield(namespace: "custom", key: "max_discount") {
      type
      value
    }
  }
}
```

پاسخ ممکن است شامل `value: "30"` باشد. اگر برای Product مقداری ثبت نشده باشد، Metafield می‌تواند null باشد.

این Query و Mutation با داده‌های فرضی نوشته شده‌اند. برای استفاده واقعی نیازمند Resource ID صحیح، Scope مناسب، نسخه API مشخص و بررسی User Errors هستیم.

### Merchant-owned، App-owned و App-data

هر نوع Custom Data لزوماً از نظر مالکیت یکسان نیست.

| نوع | مفهوم | مثال |
|---|---|---|
| Merchant-owned | داده سفارشی قابل مدیریت توسط فروشنده و دسترسی‌های مجاز | custom.material |
| App-owned | داده‌ای که اپلیکیشن مالک و کنترل‌کننده آن است | namespace رزروشده app |
| App-data | داده متعلق به AppInstallation | وضعیت Onboarding یا تنظیمات نصب اپ |

برای مثال اگر تنظیمات اجرایی کمپین فقط باید توسط اپلیکیشن ما کنترل شوند، استفاده از App-owned Metafield و Namespace رزروشده `$app` در GraphQL مناسب‌تر است. در تنظیمات TOML، نحو رزروشده متناظر `app` استفاده می‌شه. سطح دسترسی Merchant، Storefront و سایر محیط‌ها را مطابق قابلیت هر مورد تنظیم می‌کنیم.

App-data Metafield روی Resource مربوط به نصب اپلیکیشن قرار دارد و با Metafield روی Product، Customer یا Discount یکسان نیست. این نوع داده نباید به‌صورت خودکار معادل داده قابل خواندن همه Functionها فرض شود.

### تفاوت Metafield با Tag

| Tag | Metafield |
|---|---|
| برچسب ساده | داده سفارشی با Type مشخص |
| مناسب دسته‌بندی | مناسب ذخیره ویژگی یا تنظیمات ساختاریافته |
| برای مثال vip | برای مثال loyalty_points = 500 |
| فاقد Schema اختصاصی مشابه Definition | قابلیت Definition و Validation |

اگر فقط می‌خوایم گروهی از محصولات را summer بنامیم، Tag ممکن است کافی باشد. اما اگر بخوایم نوع داده، حداکثر تخفیف، تاریخ انقضا، Reference به منابع دیگر یا تنظیمات JSON داشته باشیم، Metafield گزینه مناسب‌تری است.

### Metaobject چیست؟

Metafield برای اضافه کردن یک ویژگی به موجودیت موجود است، اما Metaobject امکان مدل‌سازی یک نوع موجودیت سفارشی با چند فیلد را فراهم می‌کنه.

مثلاً به جای ذخیره جدول سایزبندی یکسان روی ده‌ها Product، می‌تونیم یک Metaobject با نام Size Chart ایجاد کنیم و محصولات با Metaobject Reference به همان Entry ارجاع دهند.

نمونه دیگری برای Loyalty App:

| Field | Type |
|---|---|
| name | Text |
| minimum_points | Integer |
| discount_percentage | Integer |
| free_shipping | Boolean |

این Metaobject Definition است. سپس چند Entry تعریف می‌کنیم:

| Entry | Minimum Points | Discount | Free Shipping |
|---|---:|---:|---|
| Bronze | 0 | 5% | false |
| Silver | 200 | 10% | false |
| Gold | 500 | 15% | true |

حال می‌تونیم یک Customer Metafield از نوع Metaobject Reference تعریف کنیم و مشتری را به Entry مربوط به Gold متصل کنیم.

```text
Customer A ── membership_level ──┐
Customer B ── membership_level ──┤
Customer C ── membership_level ──┴── Gold Metaobject
                                      ├── points: 500
                                      ├── discount: 15
                                      └── free_shipping: true
```

Metaobject را می‌توان شبیه یک نوع Record سفارشی در Shopify در نظر گرفت. با این حال برای Queryهای پیچیده رابطه‌ای و پردازش حجم بالای داده، جایگزین قطعی یک دیتابیس رابطه‌ای نیست. همچنین خواندن Referenceها در Theme، API و Function به امکانات همان Schema بستگی دارد.

### Metafield چگونه به Shopify Function کمک می‌کند؟

فرض کنیم Merchant یک کمپین Quantity Break ایجاد می‌کنه:

- خرید ۳ تا ۴ کالا: ۱۰٪ تخفیف.
- خرید ۵ تا ۹ کالا: ۲۰٪ تخفیف.
- خرید ۱۰ کالا یا بیشتر: ۳۰٪ تخفیف.

اگر Function تمام این مقادیر را به‌صورت Hard-coded در کد داشته باشد، هر بار Merchant درصد تخفیف را عوض کند باید کد Function تغییر کند. این مدل برای اپلیکیشن چندفروشگاهی قابل قبول نیست.

به‌جای آن می‌تونیم یک Metafield از نوع JSON روی Discount مربوط به کمپین ذخیره کنیم:

```json
{
  "version": 1,
  "type": "quantity_break",
  "quantityScope": "product",
  "tiers": [
    { "minQuantity": 3, "percentage": 10 },
    { "minQuantity": 5, "percentage": 20 },
    { "minQuantity": 10, "percentage": 30 }
  ]
}
```

در معماری معمول، Backend تنظیمات را اعتبارسنجی می‌کنه و با Admin API آن‌ها را روی Discount منتشر می‌کنه. Shopify Function هنگام محاسبه می‌تواند داده Cart و تنظیمات منتشرشده را از Input Query دریافت کند.

```graphql
query Input {
  cart {
    lines {
      id
      quantity
      cost {
        amountPerQuantity {
          amount
          currencyCode
        }
        compareAtAmountPerQuantity {
          amount
        }
      }
      merchandise {
        ... on ProductVariant {
          id
          product {
            id
          }
        }
      }
    }
  }
  discount {
    metafield(namespace: "$app", key: "function-configuration") {
      jsonValue
    }
  }
}
```

این یک نمونه آموزشی برای ورودی Discount Function است، نه Query قابل ارسال به Admin API. این دو Schema متفاوت هستند. کد باید با Schema تولیدشده در نسخه Function پروژه تطبیق داده شود؛ برای مثال Target ارسال می‌تواند Input متفاوتی نسبت به Target تخفیف کالا داشته باشد.

این Query نشان می‌ده چگونه Function می‌تواند بدون درخواست معمول به سرور اپلیکیشن، تنظیمات کمپین و داده‌های موردنیاز خرید را دریافت کند. برخی امکانات Network Access برای موارد خاص وجود دارند، اما نباید دسترسی عمومی و نامحدود به دیتابیس خارجی را پیش‌فرض گرفت.

### اعتبارسنجی و Versioning تنظیمات

وجود Metafield به معنی معتبر بودن تمام ساختار JSON نیست. ممکن است مقدار وجود نداشته باشد، متعلق به نسخه قدیمی باشد یا مقدار منطقی نامعتبری داشته باشد.

در Backend می‌تونیم از ابزارهایی مانند Zod استفاده کنیم و در Function نیز یک اعتبارسنجی متناسب با محدودیت محیط اجرا داشته باشیم.

```typescript
import { z } from "zod";

const quantityBreakSchema = z.object({
  version: z.literal(1),
  type: z.literal("quantity_break"),
  quantityScope: z.enum(["line", "variant", "product", "cart"]),
  tiers: z.array(
    z.object({
      minQuantity: z.number().int().positive(),
      percentage: z.number().min(0).max(100),
    })
  ).min(1),
});
```

این Schema نمونه اولیه است؛ قواعد تجاری دیگری مانند یکتا بودن آستانه‌ها، مرتب‌سازی Tierها و سازگاری Scope نیز باید بررسی شوند.

بهتر است تنظیمات کمپین فیلد Version داشته باشند تا ارتقای نسخه Function باعث از کار افتادن کمپین‌های قبلی نشود. در صورت تنظیمات نامعتبر یا نسخه ناشناخته، Function نباید تخفیف اشتباه تولید کند؛ رفتار Fail-safe، ثبت خطای قابل عیب‌یابی و امکان مهاجرت نسخه‌ها اهمیت دارند.

### سؤال مهم: آیا باید Metafieldها را دوباره در دیتابیس خودمان ذخیره کنیم؟

به‌صورت پیش‌فرض خیر. دلیل ذخیره Metafield در Shopify این نیست که مجبور شویم همان اطلاعات را بدون نیاز در PostgreSQL کپی کنیم. اگر همان اطلاعات از Shopify قابل مدیریت و دریافت هستند، ذخیره‌سازی تکراری می‌تواند پیچیدگی جدیدی ایجاد کند.

سه سناریو برای تصمیم‌گیری وجود دارد:

#### Shopify Only

فرض کنیم فقط می‌خوایم حداکثر تخفیف هر Product را تعریف کنیم و Function همان مقدار را بررسی کند.

- مقدار روی Product Metafield ذخیره می‌شه.
- Admin API برای ایجاد و تغییر آن استفاده می‌شه.
- Function از Input Schema پشتیبانی‌شده می‌خواند.

برای این فیلد نیازی به ساخت جدول ProductMetafield در دیتابیس مستقل نداریم. در یک اپلیکیشن ساده ممکن است حتی تنظیمات کمپین‌های منتشرشده مستقیماً روی Discount و Metafieldهایش ذخیره شوند.

#### Database Only

فرض کنیم می‌خوایم گزارش‌گیری اختصاصی اپلیکیشن داشته باشیم؛ مانند ثبت بازدید Widget، تحلیل نرخ تبدیل، پیش‌نویس کمپین‌ها، Audit Log، Session، وضعیت Background Job یا تاریخچه تغییرات.

این مسئولیت‌ها لزوماً در Checkout و Shopify Function استفاده نمی‌شوند. PostgreSQL یا زیرساخت اختصاصی اپلیکیشن می‌تواند برای نیازهای رابطه‌ای، گزارش‌گیری و نگهداری تاریخچه مناسب‌تر باشد.

برای رویدادهای زیاد و Queryهای پیچیده، ذخیره تکرارشونده داده در Metafield انتخاب پیش‌فرض مناسبی نیست؛ البته خود Shopify نیز امکانات Analytics دارد که باید پیش از ساخت سیستم مستقل بررسی شوند.

#### Hybrid

اکنون فرض کنیم کمپین ما هم Draft و Audit Log و Analytics دارد و هم Function باید تنظیمات نسخه فعال را بخواند.

در این حالت طراحی پیشنهادی می‌تواند چنین باشد:

| App Database (Management) | Shopify (Execution) |
|---|---|
| شناسه داخلی کمپین و Shop | Discount Resource |
| تنظیمات موردنظر Merchant | تنظیمات اجرایی منتشرشده |
| Draft و تاریخچه | Discount Metafield |
| وضعیت انتشار و خطا | StartsAt و EndsAt و سایر فیلدهای استاندارد |
| گزارش اختصاصی | نتیجه تخفیف ثبت‌شده روی Order |

مثلاً دیتابیس اپلیکیشن چنین Recordی دارد:

```json
{
  "id": "campaign_123",
  "shopId": "shop_456",
  "shopifyDiscountId": "gid://shopify/DiscountAutomaticNode/789",
  "name": "Summer Quantity Break",
  "desiredConfig": {
    "version": 1,
    "tiers": [
      { "minQuantity": 3, "percentage": 10 },
      { "minQuantity": 5, "percentage": 20 }
    ]
  },
  "syncStatus": "SYNCED"
}
```

Metafield فقط بخش لازم برای Function را دریافت می‌کنه:

```json
{
  "version": 1,
  "tiers": [
    { "minQuantity": 3, "percentage": 10 },
    { "minQuantity": 5, "percentage": 20 }
  ]
}
```

به این ساختار می‌توان به چشم یک Runtime Configuration Projection نگاه کرد. تمام داده‌های Campaign را در Shopify کپی نکرده‌ایم، فقط تنظیمات موردنیاز برای اجرا را منتشر کرده‌ایم.

### Source of Truth و مشکل همگام‌سازی

وقتی یک داده در دو سیستم وجود دارد، باید مالکیت و مرجع معتبر آن را تعریف کنیم.

فرض کنیم کمپین اکنون ۲۰٪ تخفیف دارد و Merchant مقدار آن را به ۳۰٪ تغییر می‌ده. دیتابیس اپلیکیشن به‌روزرسانی می‌شه اما درخواست انتشار به Shopify شکست می‌خورد.

```text
App Database: desired configuration = 30%
                       |
                       X  Shopify update failed
                       |
Shopify Metafield: published configuration = 20%

Customer Checkout: applies the published 20% if eligible
```

در این شرایط UI نباید با موفقیت اعلام کند تخفیف ۳۰ درصدی فعال شده است. باید وضعیت Pending یا Failed را گزارش دهد، امکان Retry داشته باشد و نتیجه واقعی Shopify را پس از موفقیت بررسی کند.

در نسخه پیشرفته می‌تونیم Reconciliation، ثبت نسخه منتشرشده، Idempotency، Compare-and-set در صورت پشتیبانی و الگوهای مقاوم در برابر خطا را در نظر بگیریم. مسئله اصلی این است که PostgreSQL و Shopify در یک تراکنش اتمیک مشترک قرار ندارند.

### چه زمانی Metafield، چه زمانی دیتابیس؟

برای هر داده جدید، این سؤال‌ها را از خودمان بپرسیم:

1. آیا Shopify خودش فیلد استاندارد مناسبی دارد؟ اگر بله، ابتدا از آن استفاده کنیم. مثلاً تاریخ شروع کمپین دارای فیلد استاندارد است.
2. آیا یک ویژگی سفارشی متعلق به Shopify Resource است؟ Metafield گزینه اولیه برای بررسی است.
3. آیا یک Record سفارشی با چند ویژگی و قابلیت استفاده مجدد داریم؟ Metaobject را بررسی کنیم.
4. آیا داده باید در محیط Function، Theme یا API مشخص قابل خواندن باشد؟ در صورت پشتیبانی، آن را در Shopify نگه داریم.
5. آیا داده متعلق به عملیات داخلی اپلیکیشن، گزارش‌گیری یا تاریخچه است؟ دیتابیس مستقل را بررسی کنیم.
6. آیا یک نیاز واقعی به حضور داده در هر دو سیستم وجود دارد؟ فقط در این صورت Hybrid را انتخاب کنیم.

| داده | محل پیشنهادی |
|---|---|
| عنوان Product | فیلد استاندارد Shopify |
| تاریخ شروع Discount | فیلد استاندارد Shopify |
| حداکثر تخفیف محصول | Product / Variant Metafield طبق Scope |
| تنظیمات اجرایی تخفیف پلکانی | Discount Metafield |
| تعریف مشترک سطح وفاداری | Metaobject |
| تعداد کلیک روی Widget | دیتابیس یا سرویس Analytics مناسب |
| پیش‌نویس و تاریخچه کمپین | App Database |
| تنظیمات اجرایی همراه با جریان مدیریتی پیشرفته | Hybrid |
| توکن دسترسی و اسرار سمت سرور | فضای ذخیره‌سازی امن Backend |

دقت کنیم که Metafield قابل خواندن از Storefront یا Theme نباید حاوی اسرار Backend یا اطلاعات حساس غیرضروری باشد. محل ذخیره‌سازی به‌تنهایی جایگزین تعیین سطح دسترسی و سیاست امنیتی نیست.

**منابع:** [Custom data](https://shopify.dev/docs/apps/build/custom-data)، [Metafields and ownership](https://shopify.dev/docs/apps/build/metafields)، [Metafield definitions](https://shopify.dev/docs/apps/build/metafields/definitions)، [Metaobjects](https://shopify.dev/docs/apps/build/custom-data/metaobjects)، [metafieldsSet](https://shopify.dev/docs/api/admin-graphql/latest/mutations/metafieldsSet) و [Discount Function API](https://shopify.dev/docs/api/functions/latest/discount).

---

## ۱۱. Markets و Sales Channels؛ مشتری از کجا و چگونه خرید می‌کند؟

فرض کنیم یک Merchant می‌خواهد در آمریکا، آلمان و بریتانیا محصولات خود را بفروشد. به جای راه‌اندازی سه فروشگاه کاملاً مستقل، می‌تواند از Shopify Markets برای شخصی‌سازی تجربه خرید استفاده کند.

### Shopify Markets

Market مجموعه‌ای از مشتریان یا شرایط خرید است که برای آن می‌توان تنظیمات متفاوتی تعیین کرد. در مثال کلاسیک تجارت بین‌المللی، Market بر اساس کشور یا منطقه تعریف می‌شه، اما Markets در Shopify می‌تواند Contextهای دیگری مانند Company Locations در B2B، Retail Locations یا Sales Channels را نیز پوشش دهد. پشتیبانی دقیق متناسب با امکانات و پلن فروشگاه است.

برای نمونه:

| Market | Currency | Language | قیمت فرضی یک Variant |
|---|---|---|---:|
| United States | USD | English | $100 |
| Germany | EUR | German | €95 |
| United Kingdom | GBP | English | £85 |

قیمت، زبان و موجودیت‌های قابل عرضه بسته به Context می‌توانند تغییر کنند، در حالی که Resource اصلی Product یا Variant ممکن است همان شناسه قبلی را داشته باشد.

Market الزاماً با یک کشور برابر نیست. ممکن است چند کشور تحت یک Regional Market قرار گیرند، یا برای یک Context فروش، تنظیمات Market دقیق‌تری تعریف شود.

### Shop Currency و Presentment Currency

Shop Currency ارز پایه فروشگاه است. Presentment Currency ارز مورد استفاده برای نمایش قیمت در Context خرید مشتری است؛ پرداخت به همان ارز به تنظیمات پرداخت و شرایط فروشگاه بستگی دارد.

قیمت بازار دیگر الزاماً با تبدیل ساده ارز پایه به دست نمی‌آید. Merchant ممکن است price adjustment، fixed pricing یا قواعد گرد کردن بازار را تعیین کند.

مثلاً قیمت پایه یک کفش ۱۰۰ دلار است، ولی قیمت فروش آن در بازار آلمان می‌تواند ۹۹ یورو باشد؛ نه لزوماً حاصل ضرب ۱۰۰ در نرخ لحظه‌ای ارز.

### تأثیر چندارزی بر Discount

تخفیف درصدی معمولاً ساده‌تر است. بیست درصد از ۱۰۰ دلار می‌شه ۲۰ دلار و بیست درصد از ۹۵ یورو می‌شه ۱۹ یورو.

اما تخفیف ثابت ۱۰ دلاری با تخفیف ثابت ۱۰ یورویی یکسان نیست.

فرض کنیم نرخ تبدیل آموزشی برابر ۰٫۹۵ یورو برای هر دلار باشد:

| ارز | قیمت خرید | تخفیف معادل ۱۰ دلار | مبلغ نهایی |
|---|---:|---:|---:|
| USD | $100 | $10 | $90 |
| EUR | €95 | €9.50 | €85.50 |

اگر قصد فروشنده ارائه ۱۰ واحد از ارز محلی باشد، نتیجه برای EUR متفاوت خواهد بود. این دو Business Rule را باید از ابتدا تفکیک کنیم.

```typescript
type Money = {
  amount: string;
  currencyCode: string;
};

const baseCurrencyDiscount: Money = {
  amount: "10.00",
  currencyCode: "USD",
};
```

در Discount Function ممکن است بتوانیم نرخ تبدیل Presentment را از فیلدهای Schema مربوط دریافت کنیم. مهم است بدانیم ورودی مبلغ و خروجی تخفیف در API مورد استفاده چه مبنای ارزی دارند تا تبدیل را دوباره انجام ندهیم یا برعکس آن را فراموش نکنیم.

برای محاسبات واقعی پول از روش Decimal یا محاسبه با واحدهای کمینه ارز در صورت مناسب بودن استفاده کنید و قواعد گرد کردن و تعداد ارقام اعشاری ارز را در نظر بگیرید. نرخ‌های مثال بالا فرضی هستند.

### Sales Channel چیست؟

Sales Channel کانالی است که فروشنده از طریق آن محصولات خود را عرضه می‌کنه. مثلاً Online Store، Shopify POS، Shop یا سایر کانال‌های متصل به Shopify.

از نظر مفهومی Market تعیین می‌کنه تجربه خرید برای چه Context یا گروهی شخصی‌سازی شود و Sales Channel مسیر عرضه و خرید را مشخص می‌کنه. در نسخه‌های جدید Markets، خود کانال فروش نیز ممکن است یکی از شرایط تشکیل Market باشد؛ بنابراین این دو مفهوم می‌توانند با هم ارتباط داشته باشند، ولی معادل هم نیستند.

### فرق Shopify POS با Shop چیست؟

نام این دو سرویس ممکن است باعث سردرگمی شود.

**Shopify POS (Point of Sale)** سیستم فروش حضوری Shopify است. برای مثال مشتری در مغازه لباس انتخاب می‌کنه و صندوق‌دار از طریق POS کالا را به سبد فروش اضافه می‌کنه، پرداخت را دریافت می‌کنه و سفارش در Shopify ثبت می‌شه.

**Shop** یک محیط خرید متعلق به Shopify برای مشتریان است که می‌تواند شامل کشف فروشگاه‌ها، مشاهده و خرید محصولات و پیگیری سفارش باشد. دسترسی و امکان خرید مستقیم به شرایط Merchant، کشور و قابلیت‌های Shop بستگی دارد. مشتری در Shop لزوماً داخل سایت دارای Theme فروشنده حضور ندارد.

**Online Store** همان کانال فروش اینترنتی خود فروشنده است که مشتری معمولاً از طریق سایت آن خرید می‌کنه.

| ویژگی | Online Store | Shopify POS | Shop |
|---|---|---|---|
| محیط | سایت فروشنده | محیط فروش حضوری | اپلیکیشن یا محیط خرید Shop |
| کاربر اصلی | Customer | صندوق‌دار یا Merchant | Customer |
| تجربه خرید آنلاین | معمولاً بله | فروش حضوری | بله |
| اتکا به Theme فروشگاه | در Online Store مبتنی بر Theme، بله | خیر | خیر |
| اتصال به سفارش‌های Shopify | بله | بله | در خریدهای مرتبط با فروشگاه Shopify |

Shop Pay نیز با Shop یکسان نیست. Shop Pay قابلیت پرداخت و Checkout سریع است، در حالی که Shop یک محیط کشف و خرید برای مشتریان است.

### چرا در فرم کمپین گاهی Radio Button و گاهی Checkbox استفاده می‌شود؟

اگر بخوایم یک خرید فرضی مشتری را شبیه‌سازی کنیم، معمولاً Context یک کانال مشخص را در نظر می‌گیریم. بنابراین Radio Button برای انتخاب یکی از Online Store، POS یا Shop منطقی است.

اما وقتی Merchant در فرم مدیریت کمپین تعیین می‌کنه تخفیف در چه کانال‌هایی قابل استفاده باشد، ممکن است چند انتخاب هم‌زمان بخواهد. در این صورت Checkbox یا Multi-select مناسب‌تر است، البته تنها در صورتی که قابلیت انتخاب هم‌زمان واقعاً پشتیبانی شود.

تفاوت تکنیکی مهم‌تر این است که ساختن فیلد انتخاب کانال، حتی ذخیره آن در Metafield، تضمین نمی‌کنه Function بتواند همان محدودیت را در Checkout اجرا کند. ابتدا قابلیت‌های native و داده‌های معتبر در دسترس پلتفرم را بررسی می‌کنیم.

### Product Publishing

Active بودن محصول با امکان خرید در همه کانال‌ها و بازارها یکسان نیست.

مثلاً Product ممکن است Active باشد ولی در Online Store منتشر نشده باشد یا تحت شرایط Catalog مشخصی عرضه نشود. همچنین Shopify از مدیریت عرضه بعضی Variantهای مشخص در Sales Channels و Catalogs پشتیبانی می‌کنه.

پس Availability خرید نتیجه چند عامل است: وضعیت محصول، Publishing، Context بازار، Catalog، سیاست موجودی و محدودیت خود کانال.

### Catalog با Collection چه فرقی دارد؟

Collection برای گروه‌بندی و سازمان‌دهی محصولات به‌کار می‌رود. Catalog می‌تواند محصولات قابل عرضه و سیاست‌های قیمت‌گذاری را برای Contextهای مشخص تعیین کند.

| Collection | Catalog |
|---|---|
| Summer Collection | Europe Catalog |
| گروه‌بندی محصولات تابستانی | تعیین محصولات و قیمت‌های قابل عرضه در اروپا |
| می‌تواند برای Target تخفیف استفاده شود | به Availability و Contextual Pricing مرتبط است |

Catalog در B2B نیز اهمیت دارد، چون شرکت یا بازار عمده‌فروشی ممکن است محصولات و قیمت‌هایی متفاوت از مشتریان عادی داشته باشد.

### Market، Country، Location و Shipping Zone

این چهار اصطلاح را نیز باید جدا نگه داشت.

| مفهوم | سؤال |
|---|---|
| Market | چه Context تجاری و تجربه خریدی اعمال می‌شود؟ |
| Sales Channel | خرید از طریق چه کانالی انجام می‌شود؟ |
| Localization Country | کشور مرتبط با Context محلی خرید چیست؟ |
| Shipping Address Country | کالا قرار است به کدام کشور تحویل داده شود؟ |
| Location | موجودی یا عملیات فروش و تأمین در کدام مکان است؟ |
| Shipping Zone | در مدل مبتنی بر Profile، مقصد تحت کدام گروه نرخ ارسال است؟ |
| Currency | مبلغ در چه واحد پولی بیان شده است؟ |

مثلاً ممکن است مشتری ارزی به یورو مشاهده کند ولی مقصد ارسال او کشوری دیگر باشد. EUR بودن ارز نیز به معنی عضویت قطعی در یک Market مشخص نیست. برای محدودیت Market، Country، POS Location یا Shipping Address باید داده معتبر همان مفهوم را بررسی کنیم.

### کاربرد Markets و Sales Channels در توسعه Discount App

فرض کنیم کمپینی داریم که باید فقط برای مشتریان VIP، در بازار اروپا، در Online Store و با حداقل سه محصول تابستانی عمل کند.

از دید Product، تعریف این ویژگی بسیار ساده به نظر می‌رسد. اما باید برای هر شرط پاسخ سه سؤال مشخص باشد:

- Configuration: Merchant چه چیزی را انتخاب می‌کنه؟
- Persistence: تنظیمات کجا و چگونه ذخیره می‌شوند؟
- Enforcement: در محیط اجرایی چه داده معتبری برای اعمال شرط وجود دارد؟

ممکن است برای Country به Localization یا آدرس ارسال نیاز داشته باشیم؛ ممکن است Market یا Channel از راه دیگری توسط قابلیت‌های بومی تخفیف قابل محدود شدن باشد؛ یا ممکن است در یک Function Target به داده موردنیاز دسترسی نداشته باشیم. در چنین شرایطی نباید صرفاً به دلیل امکان طراحی UI این ویژگی را پشتیبانی‌شده اعلام کنیم.

ضمن اینکه Widget ساخته‌شده با Theme App Extension لزوماً در Shop یا Shopify POS نمایش داده نمی‌شه، حتی اگر تخفیف مربوط به آن در یک کانال دیگر نیز قابل محاسبه باشد. نمایش تخفیف و اجرای آن دو مسئولیت مستقل‌اند.

**منابع:** [Markets features and concepts](https://help.shopify.com/en/manual/markets/getting-started/overview)، [Sales channels and Markets](https://help.shopify.com/en/manual/online-sales-channels/channel-markets)، [Shop channel](https://help.shopify.com/en/manual/online-sales-channels/shop)، [Shopify POS](https://help.shopify.com/en/manual/sell-in-person)، [Catalog API](https://shopify.dev/docs/api/admin-graphql/latest/interfaces/Catalog) و [Product variants](https://help.shopify.com/en/manual/products/variants).

---

## ۱۲. طراحی یک کمپین تخفیف از ابتدا تا انتها

حالا می‌تونیم مفاهیم یازده بخش قبلی را در یک سناریوی نسبتاً واقعی کنار هم قرار دهیم.

فرض کنیم Product Team می‌خواهد یک کمپین تخفیف پلکانی طراحی کند:

> با خرید سه تا چهار عدد تیشرت ۱۰٪، پنج تا نه عدد ۲۰٪ و ده عدد یا بیشتر ۳۰٪ تخفیف اعمال شود. کمپین خودکار باشد، فقط مشتریان VIP بتوانند از آن استفاده کنند و Variantهای در حال حراج شامل تخفیف نشوند.

به جای شروع مستقیم از React و فرم ایجاد کمپین، ابتدا قواعد تجاری را مشخص می‌کنیم.

### مرحله اول: تعریف قرارداد کمپین

| محور | تصمیم آموزشی |
|---|---|
| Method | Automatic |
| Class | Product |
| Eligible products | Collection تابستانی |
| Customer eligibility | دارای Tag برابر vip و به شکل معتبر شناسایی‌شده |
| Quantity scope | مجموع Variantهای واجد شرایط هر Product |
| Tier logic | آخرین آستانه برقرار، روی همه واحدهای واجد شرایط |
| Sale exclusion | Variant دارای Compare-at Price بیشتر از Price، نه هر Discount دیگر |
| Unknown customer | واجد شرایط در نظر گرفته نمی‌شود |
| Combination with order discounts | مجاز در صورت سازگاری هر دو تخفیف |
| Combination with product discounts | برای این مثال غیرفعال |
| Scheduling | فیلدهای استاندارد Discount |

این تصمیم‌ها نمونه پیشنهادی برای سناریوی آموزشی‌اند؛ در پروژه واقعی باید از طرف Product Team یا Merchant تأیید شوند.

### مرحله دوم: بررسی قابلیت‌های Shopify

آیا Native Discount به‌تنهایی همه این نیازها را پوشش می‌ده؟ برای تخفیف پلکانی سفارشی با قواعد ترکیبی، احتمالاً نیازمند App Discount مبتنی بر Function هستیم.

باید قبل از ایجاد فرم بررسی کنیم که آیا Input Schema نسخه انتخابی، Cart Lines، قیمت Contextual و Compare-at Price، شناسه محصولات، بررسی عضویت Collection و Customer Tag را فراهم می‌کنه یا نه.

برای بررسی عضویت Collection و Tag می‌توان در صورت پشتیبانی از فیلدهای بررسی عضویت در Input Query استفاده کرد. اگر شناسه Collection و Tagها توسط Merchant تعیین می‌شوند، صرف ذخیره JSON کافی نیست؛ باید نحوه ارائه مقادیر متغیر به Input Query و تنظیمات Function را نیز طراحی کنیم.

### مرحله سوم: مدل تنظیمات

می‌تونیم اطلاعات اجرایی را در Metafield متعلق به Discount ذخیره کنیم:

```json
{
  "version": 1,
  "type": "quantity_break",
  "collectionIds": ["gid://shopify/Collection/1001"],
  "customerTags": ["vip"],
  "quantityScope": "product",
  "excludeOnSale": true,
  "tiers": [
    { "minQuantity": 3, "percentage": 10 },
    { "minQuantity": 5, "percentage": 20 },
    { "minQuantity": 10, "percentage": 30 }
  ]
}
```

زمان شروع، پایان و `combinesWith` را در فیلدهای استاندارد Shopify Discount قرار می‌دهیم، نه اینکه بی‌دلیل آن‌ها را به تنظیمات Function کپی کنیم.

### مرحله چهارم: ارزیابی Cart

فرض کنیم مشتری VIP خرید زیر را انجام داده است:

| Cart Line | Quantity | Price | Compare-at Price | Target Collection |
|---|---:|---:|---:|---|
| Black T-Shirt / L | 2 | $25 | — | بله |
| White T-Shirt / M | 3 | $20 | — | بله |
| Blue T-Shirt / S | 1 | $15 | $20 | بله |
| Running Shoes | 1 | $100 | — | خیر |

Black و White از یک Product هستند. Blue به دلیل حراج از شرط شمارش و پاداش این کمپین خارج شده است؛ این رفتار را به‌صورت صریح انتخاب کرده‌ایم.

تعداد واجد شرایط برای تیشرت برابر پنج عدد است. نرخ تخفیف ۲۰٪ خواهد بود.

| ردیف | Original Line Amount | Discount |
|---|---:|---:|
| Black T-Shirt / L | $50 | $10 |
| White T-Shirt / M | $60 | $12 |
| Blue T-Shirt / S | $15 | $0 |
| Running Shoes | $100 | $0 |
| مجموع | $225 | $22 |

مبلغ نهایی کالاها بدون ارسال، مالیات یا تخفیف‌های دیگر برابر ۲۰۳ دلار است.

این مثال یک نکته ظریف دارد: صرف اینکه سه Variant از یک Product هستند، لزوماً هر سه برای شرط تعداد شمرده نمی‌شوند. ابتدا Eligibility را ارزیابی می‌کنیم، سپس تعداد را در Scope موردنظر تجمیع می‌کنیم و در نهایت Reward را روی Targets مناسب پیشنهاد می‌دهیم تا Shopify آن را ارزیابی و اعمال کند.

### مرحله پنجم: تفکیک مسئولیت‌های اپلیکیشن

```text
Merchant
  |
App UI (campaign form)
  |
App Backend ── validate and publish
  |
Shopify Admin API
  |
Shopify Discount + Configuration Metafield
  |
  +-----------+ Customer Cart / Checkout
              |
        Shopify Function
              |
     Discount operations / candidates
              |
      Shopify discount evaluation
              |
            Order
```

- App UI مسئول دریافت تنظیمات و اطلاع‌رسانی وضعیت واقعی کمپین است.
- App Backend مسئول اعتبارسنجی و ارتباط با Admin API است.
- Shopify Discount Resource وضعیت و ویژگی‌های استاندارد تخفیف را نگهداری می‌کنه.
- Metafield تنظیمات سفارشی موردنیاز Function را نگهداری می‌کنه.
- Function قوانین مربوط به تخفیف خودش را ارزیابی و پیشنهاد تخفیف تولید می‌کنه.
- سیستم Shopify نتیجه معتبر را مطابق قواعد پلتفرم اعمال می‌کنه.
- Theme App Extension یا Widget می‌تواند پیشنهاد را به مشتری نمایش دهد، اما خودش مرجع محاسبه تخفیف معتبر نیست.
- Order اطلاعات ثبت‌شده برای گزارش‌گیری و بررسی نتیجه را در اختیار ما قرار می‌ده.

### مرحله ششم: تست قواعد تجاری

قبل از انتشار، حداقل این موارد را بررسی می‌کنیم:

| سناریو | انتظار در مدل آموزشی |
|---|---|
| ۲ کالای واجد شرایط | بدون تخفیف |
| ۳ کالا | ۱۰٪ |
| ۴ کالا | ۱۰٪ |
| ۵ کالا | ۲۰٪ |
| ۹ کالا | ۲۰٪ |
| ۱۰ کالا | ۳۰٪ |
| ۳ کالا از Variantهای یک Product | تجمیع در سطح Product |
| ۳ کالا از Productهای متفاوت و بدون کفایت هر گروه | بدون تخفیف |
| Cart Lineهای جدا از یک Variant | تجمیع بر اساس Scope تعریف‌شده |
| یک Variant در حراج | از شمارش و Reward خارج شود |
| مشتری غیر VIP | بدون تخفیف |
| مشتری ناشناس | بدون تخفیف تا احراز صلاحیت |
| Metafield نامعتبر یا غایب | بدون تخفیف نامعتبر |
| شکست انتشار تنظیمات جدید | نسخه منتشرشده قبلی ملاک اجرا؛ UI خطا را نشان دهد |
| وجود تخفیف Order دیگر | بررسی قواعد ترکیب Shopify |

این جدول یک قرارداد تست آموزشی است. برای تبدیل آن به یک قابلیت Production باید تست‌های Function، API، Lifecycle کمپین، چندارزی، کانال‌های پشتیبانی‌شده، Checkout واقعی Dev Store و حالت‌های همگام‌سازی نیز اضافه شوند.

---

## ۱۳. اشتباهات رایج و جمع‌بندی

اگر بخواهم مهم‌ترین نکات این مقاله را برای توسعه‌دهنده Shopify خلاصه کنم، فهرست زیر همان مواردی هستند که باید قبل از طراحی Feature بررسی شوند.

| اشتباه رایج | رویکرد مناسب |
|---|---|
| Product ID را همان Variant ID در نظر بگیریم | Resource و Target را از هم جدا کنیم |
| Quantity را برابر تعداد Cart Line بدانیم | Scope و مفهوم شمارش را صریح تعریف کنیم |
| Compare-at Price را Discount فرض کنیم | قیمت فروش، قیمت مرجع و تخفیف واقعی را تفکیک کنیم |
| تصور کنیم Inventory یک عدد روی Product است | Variant، InventoryItem و Location را در نظر بگیریم |
| Guest Customer را همیشه New Customer بدانیم | هویت و سابقه معتبر خرید را بررسی کنیم |
| فرض کنیم Collection شامل Variantهای مستقل است | عضویت Product را از Target سطح Variant جدا کنیم |
| Free Shipping Rate را همان Free Shipping Discount بدانیم | تعیین نرخ پایه و کاهش هزینه ارسال را جدا کنیم |
| برای محاسبه تخفیف به Widget اعتماد کنیم | از سازوکار اجرایی معتبر Shopify استفاده کنیم |
| فکر کنیم همه تخفیف‌های غیرقابل ترکیب جمع می‌شوند | قوانین انتخاب و Combination را بررسی کنیم |
| برای هر متادیتا در Shopify یک جدول هم در App DB بسازیم | Source of Truth و نیاز واقعی به کپی داده را تعریف کنیم |
| فکر کنیم Function به تمام اطلاعات Admin API دسترسی دارد | Input Schema و قابلیت‌های Target را بررسی کنیم |
| Market را معادل Country یا Channel بدانیم | Contextهای تجاری را مستقل مدل کنیم |
| Shop، Shop Pay و Shopify POS را یکی بدانیم | محیط خرید، سرویس پرداخت و فروش حضوری را تفکیک کنیم |
| ابتدا فرم بسازیم و بعد بررسی کنیم Shopify قابلیت را دارد یا نه | ابتدا امکان اجرای معتبر قانون را بررسی کنیم |

### یک تمرین عملی برای تثبیت مفاهیم

می‌تونیم این مقاله را با یک Dev Store به تمرین عملی تبدیل کنیم:

- [ ] یک Product با دو رنگ و سه سایز بسازیم و قیمت برخی Variantها را تغییر دهیم.
- [ ] روی یکی از Variantها Compare-at Price تعریف کنیم و نتیجه را در Storefront و Checkout بررسی کنیم.
- [ ] یک Manual Collection و یک Smart Collection بسازیم.
- [ ] برای یک InventoryItem دو Location با مقادیر موجودی متفاوت بررسی کنیم.
- [ ] چند مشتری آزمایشی با Tagهای متفاوت بسازیم و یک Customer Segment تعریف کنیم.
- [ ] یک سفارش آزمایشی ثبت کنیم و مبلغ و وضعیت‌های آن را بررسی کنیم.
- [ ] نرخ ارسال رایگان و تخفیف ارسال رایگان را جداگانه تست کنیم.
- [ ] تخفیف بومی خودکار، کد تخفیف و BXGY بسازیم.
- [ ] در صورت پشتیبانی، ترکیب یک Product Discount و Order Discount را آزمایش کنیم.
- [ ] یک Product Metafield Definition و چند Value بسازیم.
- [ ] یک Metaobject Definition و Entry ایجاد کنیم و ارتباط آن با Product را بررسی کنیم.
- [ ] Market و Publishing را بررسی کنیم و تفاوت Online Store، Shop و POS را توضیح دهیم.

### قدم بعد از Shopify Fundamentals

بعد از شناخت این Business Domain، وارد فاز فنی می‌شویم:

1. Shopify App Architecture و فرایند نصب اپلیکیشن.
2. Shopify CLI و قالب React Router.
3. App Bridge، رابط مدیریت Shopify و Polaris.
4. Authentication، Scopes و Session Management.
5. GraphQL Admin API، Pagination و Rate Limits.
6. مدیریت Native Discounts از طریق API.
7. پیاده‌سازی Shopify Discount Functions.
8. Theme App Extensions و نمایش پیشنهادهای تخفیف.
9. Webhooks، Multi-tenancy، امنیت، تست و معماری Production.
10. Billing، انتشار، مانیتورینگ و فرایند بررسی App Store.

در طول این مسیر، بهتر است هر قابلیت را به‌صورت End-to-End بسازیم: از تعریف نیاز Merchant تا اعمال معتبر تخفیف در Checkout و مشاهده نتیجه در Order.

ابزارهایی مثل React، TypeScript و هوش مصنوعی می‌توانند سرعت توسعه را بالا ببرند، اما تصمیم‌های اصلی را باید براساس درک Business Domain، قرارداد API و محدودیت‌های پلتفرم بگیریم.

به نظر من فرق اصلی میان صرفاً کدنویسی یک فرم و مهندسی یک Shopify App همین‌جاست: بدانیم چه داده‌ای در کجا زندگی می‌کنه، چه سیستمی مالک آن است، کدام قانون در کدام مرحله اجرا می‌شه و چطور می‌تونیم صحت نتیجه را بررسی کنیم.

---

## منابع برای ادامه مطالعه

- [Shopify Help Center](https://help.shopify.com/)
- [Shopify Developer Documentation](https://shopify.dev/docs)
- [GraphQL Admin API](https://shopify.dev/docs/api/admin-graphql)
- [Shopify Functions](https://shopify.dev/docs/apps/build/functions)
- [Discount App Development](https://shopify.dev/docs/apps/build/discounts)
- [Storefront API](https://shopify.dev/docs/api/storefront)
- [Shopify Developer changelog](https://shopify.dev/changelog)

یادداشت: مستندات رسمی برای نکات حساس مقاله تا ۱۹ دسامبر ۲۰۲۶ بررسی شده‌اند.

