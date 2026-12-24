/* =====================================================================
   TerraPack i18n Engine — Full EN / BM / 中文 Sitewide Translation
   Snapshots original English text nodes & attributes once via WeakMap,
   applies exact + dynamic pattern translations reactively across ALL
   static HTML, Alpine.js templates, JS-injected chrome, and modals.
   ===================================================================== */
(function () {
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();

  /* Format: [bm, zh] keyed by exact normalized English text */
  const DICT = {
    /* ---------- DOCUMENT TITLES ---------- */
    "TerraPack — Plastic-Free Eco Packaging from 50 Pieces": [
      "TerraPack — Pembungkusan Eko Bebas Plastik dari 50 Keping",
      "TerraPack — 50 件起订无塑环保电商包装"
    ],
    "Shop & 3D Studio — TerraPack": [
      "Kedai & Studio 3D — TerraPack",
      "产品商店与 3D 工作室 — TerraPack"
    ],
    "About Us — TerraPack": [
      "Tentang Kami — TerraPack",
      "关于我们 — TerraPack"
    ],
    "Track Order — TerraPack": [
      "Jejak Pesanan — TerraPack",
      "查询订单 — TerraPack"
    ],
    "Contact Us & Custom Packaging Quote — TerraPack": [
      "Hubungi Kami & Sebut Harga Khas — TerraPack",
      "联系我们与定制包装报价 — TerraPack"
    ],
    "Checkout & reorder — TerraPack": [
      "Pembayaran & Pesan Semula — TerraPack",
      "结账与快速复购 — TerraPack"
    ],
    "Policies & Terms — TerraPack": [
      "Polisi & Terma — TerraPack",
      "店铺政策与条款 — TerraPack"
    ],
    "Photograph credits — TerraPack": [
      "Kredit Foto — TerraPack",
      "图片来源署名 — TerraPack"
    ],

    /* ---------- GLOBAL HEADER, NAV, MEGA MENU & FOOTER ---------- */
    "Free West MY shipping from RM 300 (up to 15 kg) · Gang-run eco packaging · Mon–Fri 9am–6pm MYT": [
      "Penghantaran percuma Semenanjung dari RM 300 (hingga 15 kg) · Bebas plastik · Isn–Jum 9pg–6ptg MYT",
      "西马满 RM 300 免运费 (限 15 kg) · 无塑环保拼版包装 · 周一至五 9am–6pm MYT"
    ],
    "Eco packaging": ["Pembungkusan eko", "环保包装"],
    "About": ["Tentang Kami", "关于我们"],
    "About Us": ["Tentang Kami", "关于我们"],
    "Products": ["Produk", "产品"],
    "Price List": ["Senarai Harga", "价格表"],
    "Track Order": ["Jejak Pesanan", "查询订单"],
    "Contact Us": ["Hubungi Kami", "联系我们"],
    "Home": ["Utama", "首页"],
    "Shop": ["Kedai", "商店"],
    "Company & Help": ["Syarikat & Bantuan", "公司与帮助"],
    "Seller Updates": ["Kemas Kini Penjual", "卖家动态订阅"],
    "100% plastic-free eco packaging · grouped by product type · from 50 pieces": [
      "Pembungkusan eko 100% bebas plastik · mengikut jenis produk · dari 50 keping",
      "100% 无塑环保包装 · 按产品类型分类 · 50 件起订"
    ],
    "View all products in this category →": [
      "Lihat semua produk dalam kategori ini →",
      "查看该分类全部产品 →"
    ],
    "WhatsApp us": ["WhatsApp kami", "联系 WhatsApp"],
    "Support hours: Mon–Fri, 9:00 AM – 6:00 PM MYT": [
      "Waktu sokongan: Isn–Jum, 9:00 PG – 6:00 PTG MYT",
      "客服时间：周一至周五 9:00 AM – 6:00 PM MYT"
    ],
    "Plastic-free mailer boxes, rain-safe paper bags, FSC folding cartons & packing essentials — low upfront cost from 50 pcs. 100% plastic-free mono-material packaging produced in Malaysia.": [
      "Kotak pengeposan bebas plastik, beg kertas kalis hujan, karton lipat FSC & kelengkapan pembungkusan — kos permulaan rendah dari 50 keping. 100% bahan tunggal bebas plastik buatan Malaysia.",
      "无塑快递盒、防雨牛皮纸袋、FSC 折叠纸盒及打包配件 — 50 件起订，前期成本低。100% 无塑单一材料，马来西亚本地生产。"
    ],
    "Boxes Price List": ["Senarai Harga Kotak", "纸盒价格表"],
    "Custom & Bulk Quote": ["Sebut Harga Khas & Pukal", "定制与批量报价"],
    "Quick Reorder": ["Pesan Semula Pantas", "快速复购"],
    "Review an Order": ["Ulas Pesanan", "评价订单"],
    "FAQ": ["Soalan Lazim", "常见问题"],
    "Shipping Policy": ["Polisi Penghantaran", "配送政策"],
    "Refund & Reprint": ["Pemulangan & Cetak Semula", "退款与重印政策"],
    "Privacy (PDPA)": ["Privasi (PDPA)", "隐私政策 (PDPA)"],
    "Terms of Service": ["Terma Perkhidmatan", "服务条款"],
    "Get restock alerts, seasonal packaging guides & new size launches.": [
      "Dapatkan makluman stok semula, panduan pembungkusan bermusim & saiz baharu.",
      "获取补货通知、节日包装指南及新尺寸上线提醒。"
    ],
    "Email or WhatsApp no.": ["Emel atau no. WhatsApp", "电子邮箱或 WhatsApp 号码"],
    "Join updates": ["Langgan kemas kini", "订阅动态"],
    "Subscribed! We will share seasonal stock & packaging updates.": [
      "Berjaya dilanggan! Kami akan berkongsi kemas kini stok & pembungkusan.",
      "订阅成功！我们将第一时间分享补货及包装上新资讯。"
    ],
    "PDPA Privacy": ["Privasi PDPA", "PDPA 隐私"],
    "Terms": ["Terma", "条款"],
    "Credits": ["Kredit", "署名"],
    "All rights reserved": ["Hak cipta terpelihara", "版权所有"],
    "Chat · 9am–6pm MYT": ["Sembang · 9pg–6ptg MYT", "在线咨询 · 9am–6pm"],
    "We use essential storage to keep your cart, language & order drafts. See our": [
      "Kami menggunakan storan asas untuk menyimpan troli, bahasa & draf pesanan anda. Lihat",
      "我们使用必要本地存储以保存您的购物车、语言偏好及订单草稿。请参阅"
    ],
    "PDPA Privacy Policy": ["Polisi Privasi PDPA", "PDPA 隐私政策"],
    "Accept": ["Terima", "同意"],

    /* ---------- DRAWERS, MODALS, SEARCH, WISHLIST & FEEDBACK ---------- */
    "Your cart": ["Troli anda", "您的购物车"],
    "Your": ["Troli", "您的"],
    "cart": ["anda", "购物车"],
    "Your cart is empty.": ["Troli anda kosong.", "您的购物车是空的。"],
    "Browse eco packaging": ["Lihat pembungkusan eko", "浏览环保包装"],
    "Remove": ["Padam", "移除"],
    "1-Click Packing Add-Ons (Boost Protection)": [
      "Tambahan Pembungkusan 1-Klik (Perlindungan Ekstra)",
      "一键加购打包配件（增强防护）"
    ],
    "+ Add": ["+ Tambah", "+ 加购"],
    "+ More": ["+ Lagi", "+ 再加"],
    "✓ +More": ["✓ +Lagi", "✓ +再加"],
    "Subtotal": ["Jumlah Kecil", "小计"],
    "Shipping & optional RM 15 Artwork Touch-Up calculated at checkout.": [
      "Kos penghantaran & pilihan Suntingan Rekaan RM 15 dikira semasa pembayaran.",
      "运费及可选的 RM 15 稿件优化费将在结账时计算。"
    ],
    "Checkout as guest": ["Bayar sebagai tetamu", "免注册游客结账"],
    "Popular": ["Popular", "热门搜索"],
    "Nothing matches.": ["Tiada padanan ditemui.", "未找到匹配商品。"],
    "Request a custom packaging quote": ["Minta sebut harga pembungkusan khas", "申请定制包装报价"],
    "Search mailer box, white kraft, water-resistant bag, paper tape, sample pack…": [
      "Cari kotak mailer, kraft putih, beg kalis air, pita kertas, pek sampel…",
      "搜索快递盒、白牛皮、防雨纸袋、牛皮纸胶带、样品包…"
    ],
    "Open in 3D Studio": ["Buka dalam Studio 3D", "在 3D 工作室打开"],
    "Saved items": ["Item disimpan", "收藏夹"],
    "Saved": ["Item", "已收藏"],
    "items": ["disimpan", "商品"],
    "Tap the heart on any product to save it here.": [
      "Tekan ikon hati pada mana-mana produk untuk menyimpannya di sini.",
      "点击任意商品上的爱心图标即可收藏至此处。"
    ],
    "Customise": ["Sesuaikan", "定制"],
    "View cart": ["Lihat troli", "查看购物车"],
    "10-second feedback": ["Maklum balas 10 saat", "10 秒快速反馈"],
    "Help us improve our packaging & ordering experience.": [
      "Bantu kami menambah baik pengalaman pembungkusan & tempahan anda.",
      "帮助我们持续改进包装品质与下单体验。"
    ],
    "Where do you mainly sell?": ["Di manakah anda biasanya menjual?", "您主要在哪个平台销售？"],
    "Other": ["Lain-lain", "其他"],
    "How easy was this? (1 = hard, 5 = very easy)": [
      "Sejauh mana mudah proses ini? (1 = sukar, 5 = sangat mudah)",
      "这次体验有多顺畅？（1 = 困难，5 = 非常顺畅）"
    ],
    "What should we improve?": ["Apakah yang boleh kami perbaiki?", "有哪些地方需要我们改进？"],
    "Optional": ["Pilihan", "选填"],
    "You may show my comment on the website (first name and selling channel only)": [
      "Anda boleh memaparkan komen saya di laman web (nama pertama & saluran jualan sahaja)",
      "允许在网站展示我的评价（仅显示名字与销售渠道）"
    ],
    "Name to show": ["Nama paparan", "展示名称"],
    "Send feedback": ["Hantar maklum balas", "提交反馈"],
    "Thank you — your feedback was saved.": [
      "Terima kasih — maklum balas anda telah disimpan.",
      "感谢您 — 您的反馈已保存。"
    ],
    "Quick view": ["Lihat pantas", "快速预览"],

    /* ---------- CATALOG GROUPS, PRODUCTS & TYPES ---------- */
    "Most Popular": ["Paling Popular", "最受欢迎"],
    "Corrugated Mailer Boxes": ["Kotak Mailer Beralun", "瓦楞快递盒"],
    "Water-Resistant Mailer Bags": ["Beg Mailer Kalis Air", "防雨牛皮纸袋"],
    "FSC Folding Cartons": ["Karton Lipat FSC", "FSC 折叠彩盒"],
    "Packing Essentials": ["Kelengkapan Pembungkusan", "打包必备配件"],
    "Samples & Bundles": ["Pek Sampel & Pakej", "样品包与套装"],
    "Sample Pack & Bundles": ["Pek Sampel & Pakej", "样品包与套装"],
    "Corrugated Mailer Box": ["Kotak Mailer Beralun", "瓦楞快递盒"],
    "Water-Resistant Mailer Bag": ["Beg Mailer Kalis Air", "防雨纸袋"],
    "FSC Folding Carton": ["Karton Lipat FSC", "FSC 折叠纸盒"],
    "Kraft Paper Tape": ["Pita Kertas Kraft", "牛皮纸胶带"],
    "Kraft Filler Paper": ["Kertas Pengisi Kraft", "牛皮缓冲纸"],
    "Eco Paper Sticker": ["Pelekat Kertas Eko", "环保纸质封口贴"],
    "Thank-You Card": ["Kad Terima Kasih", "感谢卡"],
    "Sample Kit": ["Pek Sampel", "样品包"],
    "Seller Bundle": ["Pakej Penjual", "卖家套装"],
    "Eco Packaging": ["Pembungkusan Eko", "环保包装"],
    "In Stock": ["Sedia Ada", "现货供应"],
    "Ready Stock": ["Stok Sedia Ada", "现货速发"],
    "Plain + Logo Upgrade": ["Polos + Naik Taraf Logo", "素色 + 可升级印标"],
    "Plain stock default · optional logo": ["Stok polos asal · logo pilihan", "默认素色现货 · 可选印标"],
    "Full-color CMYK on FSC board": ["CMYK warna penuh atas kertas FSC", "FSC 纸板全彩 CMYK 印刷"],
    "Ready-sourced stock essential": ["Keperluan pembungkusan sedia ada", "精选现货打包配件"],
    "Verified Eco": ["Eko Disahkan", "环保认证"],
    "Select / Customise": ["Pilih / Sesuaikan", "选择 / 定制"],
    "Customise CMYK": ["Sesuaikan CMYK", "定制 CMYK 彩盒"],
    "View / Add": ["Lihat / Tambah", "查看 / 加购"],

    /* Product Titles */
    "Corrugated Mailer Box XS": ["Kotak Mailer Beralun XS", "瓦楞快递盒 XS"],
    "Corrugated Mailer Box S": ["Kotak Mailer Beralun S", "瓦楞快递盒 S"],
    "Corrugated Mailer Box M": ["Kotak Mailer Beralun M", "瓦楞快递盒 M"],
    "Corrugated Mailer Box L": ["Kotak Mailer Beralun L", "瓦楞快递盒 L"],
    "Corrugated Mailer Box XL": ["Kotak Mailer Beralun XL", "瓦楞快递盒 XL"],
    "Mailer Box S — White Kraft": ["Kotak Mailer S — Kraft Putih", "瓦楞快递盒 S — 白牛皮"],
    "Mailer Box M — White Kraft": ["Kotak Mailer M — Kraft Putih", "瓦楞快递盒 M — 白牛皮"],
    "Water-Resistant Kraft Mailer Bag S": ["Beg Mailer Kraft Kalis Air S", "防雨牛皮纸快递袋 S"],
    "Water-Resistant Kraft Mailer Bag M": ["Beg Mailer Kraft Kalis Air M", "防雨牛皮纸快递袋 M"],
    "Extra-Thick Gusseted Paper Mailer Bag L": ["Beg Mailer Kertas Tebal Gusset L", "加厚风琴防雨纸袋 L"],
    "FSC Folding Carton — Cosmetic & Serum Box": ["Karton Lipat FSC — Kotak Kosmetik & Serum", "FSC 折叠盒 — 美妆精华盒"],
    "FSC Folding Carton — Supplement & Jar Box": ["Karton Lipat FSC — Kotak Suplemen & Balang", "FSC 折叠盒 — 保健品罐装盒"],
    "FSC Folding Carton — Specialty Food & Tea Box": ["Karton Lipat FSC — Kotak Makanan & Teh", "FSC 折叠盒 — 精品食品茶盒"],
    "Kraft Paper Packing Tape 48 mm × 50 m": ["Pita Pembungkusan Kertas Kraft 48 mm × 50 m", "牛皮纸封箱胶带 48 mm × 50 m"],
    "Kraft Cushioning Filler Paper 38 cm × 50 m": ["Kertas Pengisi Kusyen Kraft 38 cm × 50 m", "牛皮蜂窝缓冲纸 38 cm × 50 m"],
    "Eco Kraft Seal Stickers 50 mm": ["Pelekat Pengedap Kraft Eko 50 mm", "环保牛皮封口贴 50 mm"],
    "FSC Recycled Thank-You Cards A6": ["Kad Terima Kasih Kitar Semula FSC A6", "FSC 再生纸感谢卡 A6"],
    "Thermal Waybill Labels A6 (500 pcs/roll)": ["Label Bil Jalan Termal A6 (500 kpg/gulung)", "热敏快递面单 A6（500 张/卷）"],
    "Starter Material & Size Sample Pack": ["Pek Sampel Bahan & Saiz Permulaan", "入门材质与尺寸样品包"],
    "Beauty & Gift Launch Bundle (50 Parcels)": ["Pakej Pelancaran Kecantikan & Hadiah (50 Bungkusan)", "美妆礼盒启动套装（50 套）"],
    "Apparel Rain-Safe Bundle (50 Parcels)": ["Pakej Pakaian Kalis Hujan (50 Bungkusan)", "服饰防雨发货套装（50 套）"],

    /* Industries, Ink Colors, Templates */
    "Any industry": ["Semua industri", "全部行业"],
    "Beauty & Skincare": ["Kecantikan & Penjagaan Kulit", "美妆护肤"],
    "Apparel & Scarves": ["Pakaian & Tudung", "服饰与头巾"],
    "Accessories & Phone Cases": ["Aksesori & Sarung Telefon", "配饰与手机壳"],
    "Small Appliances & Gadgets": ["Peralatan Kecil & Gajet", "小家电与数码"],
    "Snacks & Specialty Food": ["Snek & Makanan Khas", "零食与特色食品"],
    "Health Supplements": ["Suplemen Kesihatan", "健康保健品"],
    "Charcoal Black": ["Hitam Arang", "炭黑色"],
    "Opaque White": ["Putih Legap", "不透明白"],
    "Midnight Navy": ["Biru Kelasi", "午夜藏蓝"],
    "Forest Green": ["Hijau Hutan", "森林绿"],
    "Kraft Terracotta": ["Terakota Kraft", "牛皮陶土棕"],
    "Centered wordmark": ["Teks Tengah", "居中文字标"],
    "Round stamp": ["Cop Bulat", "圆形印章"],
    "Corner tag": ["Tag Bucu", "角标样式"],

    /* ---------- HOME PAGE (index.html) ---------- */
    "100% Plastic-Free · Core Packaging & Add-Ons": [
      "100% Bebas Plastik · Pembungkusan Utama & Tambahan",
      "100% 无塑 · 核心包装与打包配件"
    ],
    "Mailer boxes, paper bags": ["Kotak mailer, beg kertas", "瓦楞快递盒、防雨纸袋"],
    "& brand cartons built for sellers.": ["& karton jenama untuk penjual.", "与品牌折叠盒，专为电商打造。"],
    "Low total upfront cost via gang-run digital batching & standardized sizes — brown & white kraft mailer boxes, rain-safe paper bags, FSC folding cartons, and ready-stock essentials from 50 pcs.": [
      "Kos permulaan rendah melalui cetakan kelompok digital & saiz standard — kotak mailer kraft coklat & putih, beg kertas kalis hujan, karton lipat FSC serta kelengkapan stok sedia ada dari 50 keping.",
      "通过数码拼版批量生产与标准化尺寸降低前期投入 — 棕/白牛皮快递盒、防雨纸袋、FSC 折叠彩盒及现货打包配件，50 件起订。"
    ],
    "Design in 3D Studio": ["Reka di Studio 3D", "进入 3D 工作室设计"],
    "Order RM 19 Sample Pack": ["Pesan Pek Sampel RM 19", "订购 RM 19 样品包"],
    "lineup, from 50 pcs.": ["pelbagai pilihan, dari 50 kpg.", "全线产品，50 件起订。"],
    "plastic-free": ["bebas plastik", "无塑环保"],
    "Preview boxes, bags & FSC cartons —": ["Pratonton kotak, beg & karton FSC —", "3D 预览纸盒、纸袋与 FSC 彩盒 —"],
    "in 3D": ["dalam 3D", "立体查看"],
    "Browse by Product Type": ["Layari Mengikut Jenis Produk", "按产品类型浏览"],
    "Eco packaging,": ["Pembungkusan eko,", "环保包装，"],
    "zero plastic film.": ["sifar filem plastik.", "零塑料薄膜。"],
    "Pick exact mailer box sizes, rain-safe paper mailer bags, FSC folding cartons, packing essentials, or start with a sample pack.": [
      "Pilih saiz kotak mailer tepat, beg mailer kertas kalis hujan, karton lipat FSC, kelengkapan pembungkusan, atau mulakan dengan pek sampel.",
      "挑选标准尺寸快递盒、防雨纸袋、FSC 折叠纸盒、打包配件，或先入手样品包实测品质。"
    ],
    "Browse all products": ["Lihat semua produk", "浏览全部产品"],
    "The 3D studio": ["Studio 3D", "3D 设计工作室"],
    "Your brand,": ["Jenama anda,", "您的品牌，"],
    "in true 3D.": ["dalam 3D sebenar.", "真实 3D 立体预览。"],
    "Switch between corrugated mailer boxes, water-resistant kraft mailer bags, FSC paperboard folding cartons, kraft tape and thank-you cards at true dimensions.": [
      "Tukar antara kotak mailer beralun, beg mailer kraft kalis air, karton lipat FSC, pita kraft & kad terima kasih pada dimensi sebenar.",
      "按真实比例自由切换瓦楞快递盒、防雨牛皮纸袋、FSC 折叠纸盒、牛皮纸胶带与感谢卡。"
    ],
    "Full lineup in 3D": ["Koleksi penuh dalam 3D", "全线产品 3D 预览"],
    "Preview brown kraft, white kraft, or custom logo printing before ordering": [
      "Pratonton kraft coklat, kraft putih atau cetakan logo tersuai sebelum membuat pesanan",
      "下单前预览本色牛皮、白牛皮及定制 Logo 印刷效果"
    ],
    "Pre-press + RM 15 Touch-Up": ["Pra-cetak + Suntingan RM 15", "印前检测 + RM 15 修图"],
    "Auto DPI check plus optional vector redraw at checkout": [
      "Semakan DPI automatik serta pilihan lakar semula vektor semasa pembayaran",
      "自动检测 DPI 清晰度，结账时可选矢量重绘服务"
    ],
    "2–3 day Express (+20%)": ["Ekspres 2–3 hari (+20%)", "2–3 天加急 (+20%)"],
    "Live quantity × turnaround matrix with MY public holidays": [
      "Matriks kuantiti × tempoh masa langsung mengikut cuti umum MY",
      "实时数量 × 交期报价矩阵（已自动跳过马来西亚公假）"
    ],
    "Open the studio": ["Buka studio", "打开工作室"],
    "Item": ["Produk", "产品"],
    "Brand": ["Jenama", "示例品牌"],
    "“Proof first,": ["“Semak bukti dulu,", "“先确认样稿，"],
    "print second.”": ["cetak kemudian.”", "再安排印刷。”"],
    "Every printed order gets a WhatsApp proof to approve.": [
      "Setiap pesanan bercetak akan menerima bukti digital WhatsApp untuk kelulusan.",
      "每一笔定制印刷订单均通过 WhatsApp 发送电子确认稿。"
    ],
    "Need custom box or carton sizes?": ["Perlukan saiz kotak atau karton khas?", "需要定制非标尺寸纸盒或彩盒？"],
    "Request bespoke dimensions or bulk wholesale quotes.": [
      "Minta dimensi tersuai atau sebut harga borong pukal.",
      "提交定制尺寸需求或获取大批量批发报价。"
    ],
    "The shop": ["Kedai kami", "精选产品"],
    "Chosen by": ["Pilihan", "深受"],
    "Malaysian brands.": ["jenama Malaysia.", "马来西亚品牌信赖。"],
    "Core picks": ["Pilihan utama", "核心热卖"],
    "New arrivals": ["Ketibaan baharu", "新品上架"],
    "Packaging Showcase": ["Galeri Pembungkusan", "包装实景展示"],
    "Built for": ["Direka untuk", "专为"],
    "every e-commerce parcel.": ["setiap bungkusan e-dagang.", "每一件电商包裹打造。"],
    "Browse all products →": ["Lihat semua produk →", "浏览全部产品 →"],
    "Size Finder": ["Pencari Saiz", "智能尺寸匹配"],
    "Will my product fit?": ["Adakah produk saya muat?", "我的产品能装下吗？"],
    "Enter your item dimensions in millimetres and we'll recommend the closest ready-stock box or rain-safe mailer.": [
      "Masukkan dimensi produk anda dalam milimeter dan kami akan mencadangkan kotak stok sedia atau beg kalis hujan yang paling sesuai.",
      "输入您的商品尺寸（毫米），系统将自动推荐最合适的现货纸盒或防雨纸袋。"
    ],
    "Length (mm)": ["Panjang (mm)", "长度 (mm)"],
    "Width (mm)": ["Lebar (mm)", "宽度 (mm)"],
    "Height (mm)": ["Tinggi (mm)", "高度 (mm)"],
    "Preview in 3D →": ["Pratonton 3D →", "3D 预览 →"],
    "Request Quote →": ["Minta Sebut Harga →", "申请报价 →"],
    "Ready-Stock Essentials · Complete Your Parcel": [
      "Kelengkapan Stok Sedia · Lengkapkan Bungkusan Anda",
      "现货打包配件 · 一站式配齐包裹"
    ],
    "One-Stop": ["Sehenti", "一站式"],
    "Packing Bundles & Supplies": ["Pakej & Bekalan Pembungkusan", "打包套装与耗材"],
    "Pair your boxes with kraft paper tape, honeycomb cushioning, BPA-free thermal waybill labels, eco stickers & thank-you cards in one delivery.": [
      "Padankan kotak anda dengan pita kertas kraft, pengisi sarang lebah, label termal bebas BPA, pelekat eko & kad terima kasih dalam satu penghantaran.",
      "将纸盒与牛皮纸胶带、蜂窝缓冲纸、无 BPA 热敏面单、环保贴纸及感谢卡一站式合并发货。"
    ],
    "View Bundles & Samples": ["Lihat Pakej & Sampel", "查看套装与样品包"],
    "Why TerraPack": ["Mengapa TerraPack", "为何选择 TerraPack"],
    "Everything your parcel": ["Segala keperluan bungkusan", "让您的每一件包裹"],
    "needs to arrive right.": ["untuk tiba dengan sempurna.", "安全体面地送达。"],
    "Request custom quote": ["Minta sebut harga khas", "申请定制报价"],
    "About TerraPack": ["Tentang TerraPack", "关于 TerraPack"],
    "Better than": ["Lebih baik daripada", "超越"],
    "legacy print.": ["percetakan tradisional.", "传统印刷厂。"],
    "Practical plastic-free packaging built for Malaysian e-commerce sellers — low MOQs from 50 pcs, rain-safe paper bags, FSC cartons & bundled packing essentials.": [
      "Pembungkusan bebas plastik praktikal untuk penjual e-dagang Malaysia — MOQ rendah dari 50 kpg, beg kalis hujan, karton FSC & kelengkapan bersepadu.",
      "专为马来西亚电商卖家打造的实用无塑包装 — 50 件低起订、防雨纸袋、FSC 彩盒及一站式打包耗材。"
    ],
    "Conventional / Legacy": ["Konvensional / Tradisional", "传统工厂"],
    "Minimum order": ["Pesanan minimum", "起订量"],
    "500–1,000 pcs": ["500–1,000 kpg", "500–1,000 件"],
    "From 50 pcs (Folding cartons: 100)": [
      "Dari 50 kpg (Karton lipat: 100)",
      "50 件起订（折叠彩盒：100 件）"
    ],
    "Customer Feedback": ["Ulasan Pelanggan", "客户真实评价"],
    "Trusted by": ["Dipercayai oleh", "深受"],
    "growing MY shops.": ["kedai tempatan yang berkembang.", "成长型电商品牌喜爱。"],
    "Leave a review →": ["Tulis ulasan →", "撰写评价 →"],
    "Recently viewed": ["Dilihat baru-baru ini", "最近浏览"],
    "Questions": ["Soalan", "常见问题"],
    "Good to": ["Perlu", "下单前"],
    "know.": ["diketahui.", "必看。"],
    "Ask on WhatsApp": ["Tanya di WhatsApp", "在 WhatsApp 咨询"],
    "Start today": ["Mula hari ini", "立即开始"],
    "Start from 50 pcs,": ["Mula dari 50 kpg,", "50 件起订，"],
    "scale plastic-free.": ["berkembang bebas plastik.", "轻松升级无塑包装。"],
    "Shop Mailer Boxes": ["Beli Kotak Mailer", "选购瓦楞快递盒"],
    "Contact & Custom Quote": ["Hubungi & Sebut Harga Khas", "联系与定制报价"],
    "About Us →": ["Tentang Kami →", "关于我们 →"],

    /* Home Benchmarks */
    "Brown & white kraft from 50 pcs": ["Kraft coklat & putih dari 50 kpg", "棕/白牛皮纸，50 件起订"],
    "Water-resistant thickened paper mailers": ["Beg mailer kertas tebal kalis air", "加厚防雨牛皮纸快递袋"],
    "Full-color retail inner cartons": ["Karton dalaman runcit warna penuh", "全彩零售级内包装彩盒"],
    "One-Stop Packing Essentials": ["Kelengkapan Pembungkusan Sehenti", "一站式打包必备配件"],
    "Ready-stock sealing & cushioning": ["Pengedap & kusyen stok sedia", "现货封箱胶带与缓冲材料"],
    "Low-MOQ Flexibility": ["Fleksibiliti MOQ Rendah", "灵活低起订量"],
    "Start from 50 pcs (cartons 100 pcs)": ["Mula dari 50 kpg (karton 100 kpg)", "50 件起订（彩盒 100 件）"],
    "Sample pack available from RM 19": ["Pek sampel tersedia dari RM 19", "样品包仅需 RM 19"],
    "Mono-Material Recyclability": ["Kitar Semula Bahan Tunggal", "单一材料易回收"],
    "100% plastic-free parcel ecosystem": ["Ekosistem bungkusan 100% bebas plastik", "100% 无塑环保包裹体系"],
    "Zero OPP tape, vinyl, or plastic film": ["Sifar pita OPP, vinil atau filem plastik", "零 OPP 胶带、零乙烯基、零塑料覆膜"],

    /* Home FAQs */
    "What are your main packaging lines?": [
      "Apakah rangkaian produk pembungkusan utama anda?",
      "你们主要提供哪些包装产品系列？"
    ],
    "Corrugated Mailer Boxes (brown & white kraft, XS–XL), Water-Resistant Paper Mailer Bags (S–L), FSC Paperboard Folding Cartons (CMYK inner boxes for beauty, supplements & food), Packing Essentials (kraft tape, honeycomb wrap, thermal labels, stickers & cards), plus Sample Packs and Seller Bundles.": [
      "Kotak Mailer Beralun (kraft coklat & putih, XS–XL), Beg Mailer Kertas Kalis Air (S–L), Karton Lipat Kertas FSC (kotak CMYK untuk kecantikan, suplemen & makanan), Kelengkapan Pembungkusan (pita kraft, pembalut sarang lebah, label termal, pelekat & kad), serta Pek Sampel dan Pakej Penjual.",
      "涵盖瓦楞快递盒（棕/白牛皮，XS–XL）、防雨牛皮纸袋（S–L）、FSC 折叠彩盒（美妆/保健品/食品 CMYK 内盒）、打包配件（牛皮纸胶带、蜂窝缓冲纸、热敏面单、封口贴与感谢卡），以及样品包和卖家套装。"
    ],
    "Are your paper mailer bags waterproof for rainy transit?": [
      "Adakah beg mailer kertas anda kalis hujan semasa penghantaran?",
      "你们的纸质快递袋能防雨吗？"
    ],
    "Yes. PM-S, PM-M and PM-L use thickened 160–200 gsm kraft/recycled paper finished with an eco plant-wax or aqueous water-resistant barrier coating so they resist rain splashes without plastic poly film.": [
      "Ya. PM-S, PM-M dan PM-L menggunakan kertas kraft/kitar semula tebal 160–200 gsm dengan salutan lilin tumbuhan atau akueus kalis air mesra alam untuk menepis percikan hujan tanpa filem plastik.",
      "可以。PM-S、PM-M 与 PM-L 采用 160–200 gsm 加厚再生牛皮纸，配合环保植物蜡/水性防潮涂层，无需塑料膜即可有效防泼水防雨。"
    ],
    "Can I order samples before committing to 50 or 100 pcs?": [
      "Bolehkah saya memesan sampel sebelum membeli 50 atau 100 keping?",
      "正式下单 50 或 100 件之前，可以先买样品包吗？"
    ],
    "Yes — grab the Starter Material & Size Sample Pack (SP-ECO) for RM 19 to test board thickness, mailer sizes, rain-safe bags, paper tape, and card stock before placing your main order.": [
      "Ya — dapatkan Pek Sampel Bahan & Saiz Permulaan (SP-ECO) berharga RM 19 untuk menguji ketebalan kotak, saiz mailer, beg kalis hujan, pita kertas dan stok kad sebelum pesanan utama.",
      "可以！仅需 RM 19 即可选购入门材质与尺寸样品包（SP-ECO），先亲手测试纸板厚度、快递盒尺寸、防雨纸袋、纸胶带及卡片手感。"
    ],
    "Do Corrugated Mailer Boxes require printing?": [
      "Adakah Kotak Mailer Beralun wajib dicetak?",
      "瓦楞快递盒必须定制印刷吗？"
    ],
    "No — plain kraft stock ships fastest in 2 working days at our lowest price. You can switch to Logo Template or Add Logo Print in the 3D Studio anytime.": [
      "Tidak — stok kraft polos dihantar paling pantas dalam 2 hari bekerja pada harga terendah. Anda boleh bertukar ke Templat Logo atau Tambah Cetakan Logo di Studio 3D bila-bila masa.",
      "不需要。素色牛皮现货价格最低，2 个工作日即可快速发出；您也可以随时在 3D 工作室切换至 Logo 模板或上传印刷。"
    ],
    "Why do FSC Folding Cartons have a 100-pc minimum & custom print?": [
      "Mengapa Karton Lipat FSC mempunyai minimum 100 keping & cetakan khas?",
      "为什么 FSC 折叠纸盒起订量为 100 件且含定制印刷？"
    ],
    "Our FSC Folding Cartons (FC-COS, FC-SUP, FC-FOD) are 350 gsm smooth retail inner boxes printed full-color CMYK with water-based protective varnish included.": [
      "Karton Lipat FSC kami (FC-COS, FC-SUP, FC-FOD) ialah kotak runcit licin 350 gsm bercetak CMYK warna penuh dengan varnis pelindung berasaskan air.",
      "我们的 FSC 折叠纸盒（FC-COS、FC-SUP、FC-FOD）采用 350 gsm 光滑 FSC 纸板，默认包含全彩 CMYK 印刷与水性保护光油。"
    ],
    "How do I pay & approve artwork?": [
      "Bagaimanakah cara membayar & meluluskan rekaan?",
      "如何付款并确认印刷稿件？"
    ],
    "Pay via FPX online banking, Visa/Mastercard, GrabPay, or DuitNow transfer. Every custom-printed order receives a final digital proof on WhatsApp for written approval before production begins.": [
      "Bayar melalui perbankan dalam talian FPX, Visa/Mastercard, GrabPay atau pindahan DuitNow. Setiap pesanan bercetak menerima bukti digital akhir di WhatsApp untuk kelulusan bertulis sebelum pengeluaran bermula.",
      "支持 FPX 网银、Visa/Mastercard、GrabPay 或 DuitNow 转账。所有定制印刷订单在正式生产前，都会通过 WhatsApp 发送最终电子样稿供您书面确认。"
    ],

    /* ---------- PRODUCTS & 3D STUDIO (products.html) ---------- */
    "3D view": ["Paparan 3D", "3D 视图"],
    "2D print face": ["Muka cetak 2D", "2D 平面印稿"],
    "Spin": ["Pusing", "自动旋转"],
    "Pause spin": ["Henti pusing", "暂停旋转"],
    "Reset view": ["Set semula paparan", "重置视角"],
    "Fold box": ["Lipat kotak", "折叠还原"],
    "Unfold (Flat)": ["Buka rata (展开)", "展开视图"],
    "Fold": ["Lipat", "折叠"],
    "Unfold": ["Buka", "展开"],
    "Unfold packaging": ["Buka lipatan pembungkusan", "展开包装"],
    "Click any part for explanation · drag to rotate · scroll to zoom": [
      "Klik mana-mana bahagian untuk penerangan · seret untuk pusing · skrol untuk zum",
      "点击任意部位查看说明 · 拖动旋转 · 滚轮缩放"
    ],
    "Drag to rotate · scroll or pinch to zoom · true-to-size proportions": [
      "Seret untuk memusing · skrol atau cubit untuk zum · perkadaran saiz sebenar",
      "拖动旋转 · 滚轮或双指缩放 · 真实尺寸比例"
    ],
    "Safe print area": ["Kawasan cetak selamat", "安全印刷区"],
    "Your logo goes here": ["Logo anda di sini", "您的 Logo 将显示在此处"],
    "Vector file attached — placed on your WhatsApp proof": [
      "Fail vektor dilampirkan — akan diletakkan pada bukti WhatsApp anda",
      "已上传矢量文件 — 将在 WhatsApp 确认稿中呈现排版"
    ],
    "Plain kraft stock": ["Stok kraft polos", "素色牛皮现货"],
    "Logo template": ["Templat logo", "Logo 模板"],
    "Add logo print": ["Tambah cetak logo", "上传印标"],
    "Preset brand template": ["Templat jenama sedia", "预设品牌模板"],
    "Upload CMYK artwork": ["Muat naik rekaan CMYK", "上传 CMYK 稿件"],
    "Ready-sourced wholesale packing essential — 100% plastic-free, dispatches in 1–2 working days.": [
      "Kelengkapan pembungkusan borong sedia ada — 100% bebas plastik, dihantar dalam 1–2 hari bekerja.",
      "精选现货打包配件 — 100% 无塑环保，1–2 个工作日发出。"
    ],
    "No logo file handy? Try a sample:": ["Tiada fail logo buat masa ini? Cuba sampel:", "手边没有 Logo 文件？试试示例品牌："],
    "Upload your artwork": ["Muat naik rekaan anda", "上传您的设计稿"],
    "PNG, SVG, PDF or AI · up to 20 MB · attached securely to your order": [
      "PNG, SVG, PDF atau AI · maksimum 20 MB · dilampirkan dengan selamat pada pesanan",
      "支持 PNG、SVG、PDF 或 AI · 最大 20 MB · 安全绑定至您的订单"
    ],
    "Artwork Guidelines & File Prep FAQ": [
      "Panduan Rekaan & Penyediaan Fail",
      "设计稿规范与文件准备指南"
    ],
    "Brand name": ["Nama jenama", "品牌名称"],
    "IG / TikTok handle": ["Akaun IG / TikTok", "IG / TikTok 账号"],
    "Short tagline": ["Slogan ringkas", "简短口号"],
    "Water-based ink colour": ["Warna dakwat berasaskan air", "水性油墨颜色"],
    "Left ↔ right": ["Kiri ↔ kanan", "左右位置"],
    "Up ↕ down": ["Atas ↕ bawah", "上下位置"],
    "Center artwork": ["Pusatkan rekaan", "居中对齐"],
    "Printed with low-VOC water-based aqueous inks for clean recyclability.": [
      "Dicetak menggunakan dakwat akueus rendah VOC untuk kitar semula bersih.",
      "采用低 VOC 水性环保油墨印刷，不影响废纸回收。"
    ],
    "White ink is meant for kraft board — on light stock it won't show.": [
      "Dakwat putih sesuai untuk papan kraft — tidak jelas pada permukaan cerah.",
      "白色油墨适用于本色牛皮纸板，在浅色纸面可能不明显。"
    ],
    "Turnaround": ["Tempoh Siap", "生产周期"],
    "Standard": ["Standard", "标准"],
    "Express (2–3 days)": ["Ekspres (2–3 hari)", "加急 (2–3 天)"],
    "Quantity": ["Kuantiti", "数量"],
    "Add to cart": ["Tambah ke troli", "加入购物车"],
    "PDF dieline": ["Dieline PDF", "PDF 刀模图"],
    "Share": ["Kongsi", "分享"],
    "Printed orders: we WhatsApp you a final proof for written approval before anything is printed.": [
      "Pesanan bercetak: kami akan menghantar bukti akhir di WhatsApp untuk kelulusan bertulis sebelum mencetak.",
      "定制印刷订单：开印前我们会通过 WhatsApp 发送最终确认稿。"
    ],
    "1-Click Packing Essentials": ["Kelengkapan Pembungkusan 1-Klik", "一键加购打包必备"],
    "Add ready-stock tape, filler paper, stickers & thank-you cards to your shipment": [
      "Tambah pita kertas, kertas pengisi, pelekat & kad terima kasih ke penghantaran anda",
      "将纸胶带、缓冲纸、封口贴与感谢卡一并加入发货"
    ],
    "Size & material": ["Saiz & bahan", "尺寸与材质"],
    "Verified eco & recycling": ["Pengesahan eko & kitar semula", "环保认证与回收指南"],
    "Internal (usable space)": ["Dalaman (ruang guna)", "内部可用尺寸"],
    "External (courier size)": ["Luaran (saiz kurier)", "外部快递尺寸"],
    "What fits": ["Kesesuaian", "适用产品"],
    "Material": ["Bahan", "材质"],
    "Flute": ["Flut", "瓦楞坑型"],
    "Paper": ["Kertas", "克重"],
    "Weight": ["Berat", "单件重量"],
    "Packing": ["Pembungkusan", "包装方式"],
    "Shipped flat-packed": ["Dihantar rata (flat-pack)", "平铺折叠发货"],
    "Spec PDF": ["PDF Spesifikasi", "规格书 PDF"],
    "Recycling in Malaysia — mono-material steps": [
      "Kitar semula di Malaysia — langkah bahan tunggal",
      "马来西亚回收指南 — 单一材料步骤"
    ],
    "No reviews for this item yet.": ["Belum ada ulasan untuk produk ini.", "该商品暂无评价。"],
    "Bought this before?": ["Pernah beli sebelum ini?", "曾经购买过？"],
    "Review it with your order number": ["Ulas menggunakan nombor pesanan anda", "使用订单号发表评价"],
    "Pairs well with": ["Sesuai dipadankan dengan", "推荐搭配"],
    "Products by Type": ["Produk Mengikut Jenis", "按类型浏览全部产品"],
    "Corrugated mailer boxes, rain-safe paper mailer bags, FSC folding cartons, packing essentials, sample packs & seller bundles": [
      "Kotak mailer beralun, beg kertas kalis hujan, karton lipat FSC, kelengkapan pembungkusan, pek sampel & pakej penjual",
      "瓦楞快递盒、防雨纸袋、FSC 折叠纸盒、打包配件、样品包与卖家套装"
    ],
    "All Types": ["Semua Jenis", "全部类型"],
    "Sort: Featured": ["Susun: Pilihan", "排序：精选"],
    "Newest first": ["Terbaharu dahulu", "最新上架"],
    "Price: low to high": ["Harga: rendah ke tinggi", "价格：从低到高"],
    "Price: high to low": ["Harga: tinggi ke rendah", "价格：从高到低"],
    "Lowest MOQ": ["MOQ terendah", "最低起订量"],
    "Top rated": ["Penilaian tertinggi", "评分最高"],
    "Search: mailer box, water-resistant bag, FSC folding carton, tape, filler…": [
      "Cari: kotak mailer, beg kalis air, karton lipat FSC, pita, pengisi…",
      "搜索：快递盒、防雨纸袋、FSC 彩盒、纸胶带、缓冲纸…"
    ],
    "Boxes & Packaging Price List": ["Senarai Harga Kotak & Pembungkusan", "纸盒与包装价格表"],
    "Transparent RM pricing per unit by product type — click any row to open it in the 3D Studio.": [
      "Harga RM telus seunit mengikut jenis produk — klik mana-mana baris untuk buka dalam Studio 3D.",
      "按产品类型展示透明单价（RM）— 点击任意行即可在 3D 工作室打开。"
    ],
    "Need custom dimensions? →": ["Perlukan saiz khas? →", "需要定制尺寸？→"],
    "Product": ["Produk", "产品"],
    "Type": ["Jenis", "类型"],
    "Size / Spec": ["Saiz / Spesifikasi", "尺寸 / 规格"],
    "MOQ": ["MOQ", "起订量"],
    "Base (MOQ)": ["Asas (MOQ)", "基础单价"],
    "Best Volume Price": ["Harga Pukal Terbaik", "最优批量价"],
    "Action": ["Tindakan", "操作"],
    "Open": ["Buka", "打开"],

    /* ---------- ABOUT PAGE (about.html) ---------- */
    "Our Story": ["Kisah Kami", "品牌故事"],
    "Making plastic-free packaging": ["Menjadikan pembungkusan bebas plastik", "让无塑环保包装"],
    "accessible to every Malaysian brand.": ["mudah diakses oleh setiap jenama Malaysia.", "惠及每一个成长型品牌。"],
    "Browse Packaging": ["Lihat Pembungkusan", "浏览包装产品"],
    "Request Bulk Quote": ["Minta Sebut Harga Pukal", "申请批量报价"],
    "01 · Low Minimums": ["01 · Minimum Rendah", "01 · 低起订量"],
    "Start small, scale fast": ["Mula kecil, berkembang pantas", "小批量起步，快速放量"],
    "Test new product sizes and seasonal launches with orders from 50 pieces (100 pcs for custom folding cartons) — without locking cash in pallets of boxes or RM 2,000+ die-plate fees.": [
      "Uji saiz produk baharu & pelancaran bermusim bermula dari 50 keping (100 kpg untuk karton lipat khas) — tanpa mengikat modal dengan ribuan kotak atau yuran acuan RM 2,000+.",
      "50 件起订（定制折叠彩盒 100 件起）即可测试新尺寸与节日礼盒 — 无需压货数千个纸箱或支付 RM 2,000+ 的刀模费用。"
    ],
    "02 · Zero Plastic Film": ["02 · Sifar Filem Plastik", "02 · 零塑料覆膜"],
    "Truly mono-material": ["Benar-benar bahan tunggal", "真正单一材料"],
    "No OPP tape, vinyl stickers, or plastic matte lamination. Every box, rain-safe paper mailer, honeycomb wrap, and seal recycles directly in a single blue paper bin.": [
      "Tiada pita OPP, pelekat vinil atau laminasi plastik. Setiap kotak, beg kertas kalis hujan, pembalut sarang lebah & pelekat boleh dikitar semula terus dalam tong kertas biru.",
      "无 OPP 胶带、无乙烯基贴纸、无塑料哑膜。所有纸盒、防雨纸袋、蜂窝缓冲纸与封口贴均可直接投入蓝色废纸回收桶。"
    ],
    "03 · Proof First": ["03 · Bukti Dahulu", "03 · 先审稿后印刷"],
    "Print with confidence": ["Cetak dengan yakin", "安心印刷出品"],
    "Preview artwork live in 3D, pass our instant DPI pre-press check, and approve a final digital proof on WhatsApp before anything hits the press.": [
      "Pratonton rekaan secara langsung dalam 3D, semak DPI automatik, dan luluskan bukti digital akhir di WhatsApp sebelum percetakan bermula.",
      "3D 实时预览印稿，自动通过 DPI 印前检测，开印前通过 WhatsApp 书面确认最终电子样稿。"
    ],
    "TerraPack helps online sellers, indie skincare labels, apparel shops, and food brands upgrade from flimsy poly mailers and generic bulk boxes to durable, 100% recyclable kraft packaging — starting from just 50 pieces.": [
      "TerraPack membantu penjual dalam talian, jenama penjagaan kulit indie, kedai pakaian & makanan menaik taraf daripada beg plastik nipis kepada pembungkusan kraft 100% boleh dikitar semula — bermula dari hanya 50 keping.",
      "TerraPack 助力电商品牌、独立美妆、服饰店铺与食品商家摆脱廉价塑料快递袋，升级为耐用且 100% 可回收的牛皮纸环保包装 — 仅需 50 件起订。"
    ],
    "We work directly with audited local converting, offset, and corrugated facilities across Melaka, Shah Alam, and the Klang Valley to deliver consistent board strength, food-grade inks, and dependable dispatch timelines across West and East Malaysia.": [
      "Kami bekerjasama terus dengan kilang kotak beralun, ofset & penukaran kertas tempatan yang diaudit di Melaka, Shah Alam dan Lembah Klang bagi memastikan ketahanan papan konsisten, dakwat selamat makanan & masa penghantaran terjamin ke Semenanjung serta Sabah/Sarawak.",
      "我们与马六甲、莎阿南及巴生谷经过审核的本地瓦楞纸箱、胶印与纸袋工厂直接合作，确保纸板强度稳定、油墨安全环保，并覆盖全马可靠发货。"
    ],
    "Standard Dispatch:": ["Penghantaran Standard:", "标准发货："],
    "2 working days for plain ready stock, 7 working days for custom printed orders.": [
      "2 hari bekerja untuk stok polos sedia ada, 7 hari bekerja untuk pesanan bercetak.",
      "素色现货 2 个工作日发出，定制印刷订单 7 个工作日发出。"
    ],
    "Express Turnaround:": ["Tempoh Ekspres:", "加急周期："],
    "1 working day plain / 3 working days printed (+20%) for urgent campaigns.": [
      "1 hari bekerja stok polos / 3 hari bekerja bercetak (+20%) untuk kempen segera.",
      "素色 1 个工作日 / 定制印刷 3 个工作日 (+20%)，满足紧急活动需求。"
    ],
    "Quality Guarantee:": ["Jaminan Kualiti:", "品质保障："],
    "Every batch is inspected for flute crush strength, crease alignment, and colour consistency.": [
      "Setiap kelompok diperiksa dari segi kekuatan flut, ketepatan lipatan dan konsistensi warna.",
      "每批次均经过瓦楞抗压强度、压痕对齐与印刷色差检测。"
    ],
    "pcs minimum order": ["keping pesanan minimum", "最低起订件数"],
    "plastic-free lineup": ["rangkaian bebas plastik", "无塑产品线"],
    "standard mailer sizes": ["saiz mailer standard", "标准快递盒尺寸"],
    "digital proof turnaround": ["tempoh bukti digital", "电子样稿确认"],
    "FSC Board & Kraft Spec": ["Spesifikasi Papan FSC & Kraft", "FSC 纸板与牛皮纸规格"],
    "Moisture Barrier Spec": ["Spesifikasi Penghalang Lembapan", "防潮防水涂层规格"],
    "Food-Contact Ink & Board": ["Dakwat & Papan Sentuhan Makanan", "食品接触级油墨与纸板"],
    "PDF · Corrugated & 350gsm board": ["PDF · Papan beralun & 350gsm", "PDF · 瓦楞与 350gsm 纸板"],
    "PDF · Aqueous & plant-wax coating": ["PDF · Salutan akueus & lilin tumbuhan", "PDF · 水性与植物蜡涂层"],
    "PDF · Low-migration soy/water inks": ["PDF · Dakwat soya/air migrasi rendah", "PDF · 低迁移大豆/水性油墨"],
    "We back sustainability claims with transparent material specification sheets so your brand can share accurate recycling guidance with customers.": [
      "Kami menyokong dakwaan kelestarian dengan helaian spesifikasi bahan yang telus supaya jenama anda dapat berkongsi panduan kitar semula yang tepat kepada pelanggan.",
      "我们以透明的材质技术规格书支撑每一项环保承诺，帮助您的品牌向客户传递准确的回收指引。"
    ],

    /* ---------- TRACK ORDER EXTRA ---------- */
    "Typical fulfilment timeline": ["Garis masa pemenuhan biasa", "常规履约时效"],
    "Plain Stock:": ["Stok Polos:", "素色现货："],
    "Ships in 2 working days (1 day Express).": ["Dihantar dalam 2 hari bekerja (1 hari Ekspres).", "2 个工作日发出（加急 1 个工作日）。"],
    "Custom Printed:": ["Cetakan Khas:", "定制印刷："],
    "Proof sent within 24h; ships 7 working days after approval (3 days Express).": [
      "Bukti dihantar dalam 24 jam; dihantar 7 hari bekerja selepas kelulusan (3 hari Ekspres).",
      "24 小时内发出确认稿；确认后 7 个工作日发货（加急 3 个工作日）。"
    ],
    "Courier Transit:": ["Transit Kurier:", "快递时效："],
    "1–3 days West MY · 3–6 days East MY.": ["1–3 hari Semenanjung · 3–6 hari Sabah/Sarawak.", "西马 1–3 天 · 东马 3–6 天。"],
    "Changes are accepted before written proof approval or dispatch. Reach our support team Mon–Fri, 9am–6pm MYT with your order number.": [
      "Perubahan diterima sebelum kelulusan bukti bertulis atau penghantaran. Hubungi pasukan kami Isn–Jum, 9pg–6ptg MYT bersama nombor pesanan anda.",
      "在书面确认样稿或发货前均可申请修改。请于周一至周五 9am–6pm MYT 携带订单号联系客服。"
    ],
    "Enter your TerraPack order number (e.g. ": ["Masukkan nombor pesanan TerraPack anda (cth. ", "输入您的 TerraPack 订单号（例如 "],
    ") to check payment verification, print proof approval, production progress, and courier tracking.": [
      ") untuk menyemak pengesahan bayaran, kelulusan bukti cetak, kemajuan pengeluaran & penjejakan kurier.",
      "）以查看付款核实、样稿确认、生产进度及物流单号。"
    ],

    /* ---------- CUSTOM QUOTE EXTRA ---------- */
    "Request non-standard Corrugated Mailer Box dimensions, custom-cut FSC Folding Cartons, bulk Mailer Bags, or wholesale packing accessories.": [
      "Minta dimensi Kotak Mailer Beralun khas, Karton Lipat FSC potongan tersuai, Beg Mailer pukal atau kelengkapan pembungkusan borong.",
      "申请非标尺寸瓦楞快递盒、定制刀模 FSC 折叠彩盒、批量防雨纸袋或打包配件批发报价。"
    ],
    "Inside dimensions (mm)": ["Dimensi dalaman (mm)", "内部尺寸 (mm)"],
    "— length × width × height": ["— panjang × lebar × tinggi", "— 长 × 宽 × 高"],
    "Flat items (cards, mailer bags, stickers): leave height empty.": [
      "Item rata (kad, beg mailer, pelekat): biarkan tinggi kosong.",
      "平面产品（卡片、纸袋、贴纸）：高度可留空。"
    ],
    "Artwork / brief file": ["Fail rekaan / taklimat", "设计稿 / 需求文件"],
    "(optional)": ["(pilihan)", "（选填）"],
    "Custom Dielines & Structural Support": ["Dieline Khas & Sokongan Struktur", "定制刀模与结构支持"],
    "Send your product dimensions and we prepare production-ready PDF dielines before printing.": [
      "Hantar dimensi produk anda dan kami sediakan dieline PDF sedia cetak sebelum pengeluaran.",
      "提供产品尺寸，我们将在印刷前为您准备可直接生产的 PDF 刀模图。"
    ],
    "Corporate & Bulk Accounts": ["Akaun Korporat & Pukal", "企业与批量客户"],
    "Staged warehouse deliveries, recurring restock pricing, and dedicated WhatsApp account support.": [
      "Penghantaran gudang berperingkat, harga stok semula berkala & sokongan WhatsApp khusus.",
      "支持分批入仓交付、长期复购阶梯价及专属 WhatsApp 顾问对接。"
    ],
    "Audited Local Production": ["Pengeluaran Tempatan Diaudit", "本地审核工厂生产"],
    "Produced across certified corrugated, paper bag, and FSC offset facilities in Melaka & Selangor.": [
      "Dihasilkan di kilang kotak beralun, beg kertas & ofset FSC bertauliah di Melaka & Selangor.",
      "由马六甲与雪兰莪经认证的瓦楞箱、纸袋及 FSC 胶印工厂生产。"
    ],
    "Response Time": ["Masa Respons", "回复时效"],
    "Quotes issued within 1 working day · Mon–Fri, 9:00 AM – 6:00 PM MYT.": [
      "Sebut harga dikeluarkan dalam 1 hari bekerja · Isn–Jum, 9:00 PG – 6:00 PTG MYT.",
      "1 个工作日内出具报价 · 周一至周五 9:00 AM – 6:00 PM MYT。"
    ],
    "Order our 11 standard Mailer Boxes, Mailer Bags & FSC Folding Cartons directly online.": [
      "Pesan 11 saiz standard Kotak Mailer, Beg Mailer & Karton Lipat FSC terus dalam talian.",
      "直接在线选购 11 款标准尺寸快递盒、防雨纸袋及 FSC 折叠彩盒。"
    ],

    /* ---------- CHECKOUT & INVOICE EXTRA ---------- */
    "Have a low-res Canva PNG or phone screenshot? Our pre-press designer converts it into a crisp print-ready vector before sending your WhatsApp proof.": [
      "Ada PNG Canva resolusi rendah atau tangkapan skrin? Pereka pra-cetak kami menukarnya kepada vektor tajam sebelum menghantar bukti WhatsApp anda.",
      "只有低清 Canva PNG 或手机截图？我们的印前设计师会将其重绘为清晰矢量图，再发送 WhatsApp 确认稿。"
    ],
    "Shown on your invoice": ["Dipaparkan pada invois", "将显示在发票上"],
    "Order notes / delivery instructions": ["Nota pesanan / arahan penghantaran", "订单备注 / 配送说明"],
    "Billing address": ["Alamat pengebilan", "账单地址"],
    "Online banking from any Malaysian bank, card or GrabPay.": [
      "Perbankan dalam talian dari mana-mana bank Malaysia, kad atau GrabPay.",
      "支持马来西亚各大银行网银、信用卡或 GrabPay 在线支付。"
    ],
    "Transfer from your banking app, then upload the receipt.": [
      "Buat pindahan dari aplikasi bank anda, kemudian muat naik resit.",
      "通过手机银行完成转账后上传回执即可。"
    ],
    "Encrypted checkout · All totals verified securely before order confirmation.": [
      "Pembayaran disulitkan · Semua jumlah disahkan dengan selamat sebelum pesanan disahkan.",
      "加密结账 · 所有金额在订单确认前均经过安全核验。"
    ],
    "Enter your order number. We'll load the same items, quantities and artwork settings into your cart.": [
      "Masukkan nombor pesanan anda. Kami akan memuatkan item, kuantiti & tetapan rekaan yang sama ke dalam troli.",
      "输入您的订单编号，系统将自动把相同的商品、数量与印刷设置载入购物车。"
    ],
    "Enter your paid order number to rate items you ordered.": [
      "Masukkan nombor pesanan yang telah dibayar untuk menilai produk yang dibeli.",
      "输入已付款的订单号即可为已购产品评分评价。"
    ],
    "Plain stock": ["Stok polos", "素色现货"],
    "Shipping": ["Penghantaran", "运费"],
    "Estimated arrival": ["Anggaran tiba", "预计送达"],
    "in West Malaysia": ["di Semenanjung Malaysia", "（西马地区）"],
    "Totals are confirmed before your order number is issued. See our": [
      "Jumlah disahkan sebelum nombor pesanan dikeluarkan. Lihat",
      "订单号生成前将核实总额。请参阅我们的"
    ],

    /* ---------- POLICIES EXTRA ---------- */
    "Last updated: December 2026 · Applicable to orders placed with TerraPack.": [
      "Kemas kini terakhir: Disember 2026 · Terpakai kepada semua pesanan bersama TerraPack.",
      "最后更新：2026 年 12 月 · 适用于所有在 TerraPack 下达的订单。"
    ],
    "Plain ready-stock items typically dispatch within 2 working days (1 working day for Express). Custom-printed items dispatch within 7 working days (3 working days for Express) after written proof approval and payment confirmation.": [
      "Item stok polos biasanya dihantar dalam 2 hari bekerja (1 hari bekerja untuk Ekspres). Item bercetak khas dihantar dalam 7 hari bekerja (3 hari bekerja untuk Ekspres) selepas kelulusan bukti bertulis dan pengesahan bayaran.",
      "素色现货通常在 2 个工作日内发出（加急为 1 个工作日）。定制印刷订单在书面确认样稿及付款到账后 7 个工作日内发出（加急为 3 个工作日）。"
    ],
    "Production operates Monday–Friday excluding Malaysian federal public holidays. Orders placed after 2:00 PM MYT are queued for the next working day.": [
      "Pengeluaran beroperasi Isnin–Jumaat kecuali cuti umum persekutuan Malaysia. Pesanan selepas jam 2:00 PTG MYT akan diproses pada hari bekerja berikutnya.",
      "工厂于周一至周五运行（马来西亚联邦公假除外）。2:00 PM MYT 之后提交的订单将于下一个工作日排单。"
    ],
    "Corrugated mailer boxes and folding cartons ship flat-packed to minimise shipping volume and protect edges during courier transit. Estimated courier delivery is 1–3 working days for West Malaysia and 3–6 working days for East Malaysia. Free West Malaysia shipping applies on orders of RM 300+ up to 15 kg (excess weight above 15 kg is billed at RM 2.00/kg).": [
      "Kotak mailer beralun dan karton lipat dihantar rata (flat-pack) bagi mengurangkan saiz isipadu dan melindungi bucu semasa transit. Anggaran penghantaran ialah 1–3 hari bekerja untuk Semenanjung dan 3–6 hari bekerja untuk Sabah/Sarawak. Penghantaran percuma Semenanjung terpakai untuk pesanan RM 300+ sehingga 15 kg (berat melebihi 15 kg dicaj RM 2.00/kg).",
      "瓦楞快递盒与折叠彩盒均采用平铺打包以节省体积并保护边角。预计西马派送 1–3 个工作日，东马 3–6 个工作日。西马满 RM 300 免运费（限 15 kg，超出部分按 RM 2.00/kg 计费）。"
    ],
    "Please inspect parcel quantity and outer condition upon delivery and report any courier damage within 48 hours with clear photos of the shipping label and affected bundles.": [
      "Sila periksa kuantiti & keadaan luaran bungkusan semasa penerimaan dan laporkan sebarang kerosakan kurier dalam tempoh 48 jam beserta gambar label penghantaran yang jelas.",
      "签收时请核对数量与外箱状态，如发现运输损坏，请在 48 小时内连同清晰的快递面单及受损照片联系我们。"
    ],
    "Because custom-branded boxes, mailers, folding cartons, and printed cards are manufactured specifically with your artwork, change-of-mind cancellations and cash refunds cannot be accepted once a digital proof has been approved and sent to production.": [
      "Oleh kerana kotak berjenama, Beg Mailer, karton lipat dan kad bercetak dihasilkan khas menggunakan rekaan anda, pembatalan atas sebab berubah fikiran & bayaran balik tunai tidak diterima setelah bukti digital diluluskan untuk pengeluaran.",
      "由于定制印标纸盒、纸袋、折叠彩盒及印刷卡片均为专属定制生产，一旦电子样稿确认并进入排产，将不支持无理由取消或现金退款。"
    ],
    "Unopened, unused plain-stock bundles in original flat-packed condition may be returned or exchanged within 7 calendar days of delivery (return shipping borne by the buyer).": [
      "Bungkusan stok polos yang belum dibuka & belum digunakan dalam keadaan rata asal boleh dipulangkan atau ditukar dalam tempoh 7 hari kalendar selepas diterima (kos pemulangan ditanggung pembeli).",
      "未拆封、未使用且保持原始平铺状态的素色现货，可在收货后 7 个自然日内申请退换（退货运费由买家承担）。"
    ],
    "If items arrive with structural defects, incorrect dimensions beyond standard ±2 mm corrugated tolerance, or print errors deviating significantly from your approved proof, we will reprint the affected quantity or issue a pro-rated refund/credit after review. Report issues within 7 days of receipt with photo/video evidence.": [
      "Jika produk tiba dengan kecacatan struktur, perbezaan saiz melebihi toleransi ±2 mm atau ralat cetakan ketara berbanding bukti yang diluluskan, kami akan mencetak semula atau memberi bayaran balik/kredit mengikut kadar selepas semakan. Laporkan dalam 7 hari beserta bukti gambar/video.",
      "如收到货品存在结构缺陷、尺寸偏差超出 ±2 mm 常规瓦楞公差，或印刷与确认稿严重不符，经核实后我们将免费重印或按比例退款/抵扣。请在签收后 7 天内提供照片或视频凭证。"
    ],
    "In accordance with Malaysia's": ["Selaras dengan", "根据马来西亚"],
    "All prices are quoted in Malaysian Ringgit (MYR). Orders are confirmed once payment is cleared and verified. TerraPack reserves the right to cancel and fully refund any order affected by stock outages or manifest pricing errors.": [
      "Semua harga dinyatakan dalam Ringgit Malaysia (MYR). Pesanan disahkan sebaik bayaran dijelaskan & disahkan. TerraPack berhak membatalkan & memulangkan bayaran penuh sekiranya berlaku kehabisan stok atau ralat harga ketara.",
      "所有价格均以马来西亚林吉特 (MYR) 计价。款项确认到账后订单正式生效。若遇库存短缺或明显标价错误，TerraPack 保留取消订单并全额退款的权利。"
    ],

    /* ---------- EXTRA UI LABELS ---------- */
    "Print sides": ["Muka cetakan", "印刷面"],
    "Card / tag format": ["Format kad / tag", "卡片 / 吊牌规格"],
    "Eco finish (plastic-free)": ["Kemasan eko (bebas plastik)", "环保工艺（无塑）"],
    "Benchmark assumption": ["Andaian penanda aras", "对比基准说明"],
    "Product type": ["Jenis produk", "产品类型"],
    "Saved for later": ["Simpan untuk kemudian", "稍后查看"],
    "Open": ["Buka", "打开"],
    "Date": ["Tarikh", "日期"],
    "Status": ["Status", "状态"],
    "Bill to": ["Bil kepada", "账单抬头"],
    "Bank": ["Bank", "银行"],
    "Account name": ["Nama akaun", "账户名称"],
    "Account no.": ["No. akaun", "银行账号"],
    "Payment reference": ["Rujukan bayaran", "付款附言 / 参考号"],
    "How We Operate": ["Cara Kami Beroperasi", "我们的运营模式"],
    "Built around": ["Dibina mengikut", "立足"],
    "Malaysian fulfilment.": ["keperluan logistik Malaysia.", "马来西亚本地履约。"],
    "Material Specifications": ["Spesifikasi Bahan", "材质技术规格"],
    "Documentation you can download": ["Dokumen untuk dimuat turun", "可下载的技术文档"],
    "Download": ["Muat Turun", "下载"],

    /* ---------- TRACK ORDER PAGE (track.html) ---------- */
    "Order Status": ["Status Pesanan", "订单状态"],
    "Track your": ["Jejak", "查询您的"],
    "order.": ["pesanan anda.", "订单进度。"],
    "Track order": ["Jejak pesanan", "查询订单"],
    "Checking…": ["Menyemak…", "查询中…"],
    "Order Reference": ["Rujukan Pesanan", "订单编号"],
    "Order & Payment": ["Pesanan & Pembayaran", "下单与付款"],
    "Artwork Proof": ["Bukti Rekaan", "稿件确认"],
    "Production": ["Pengeluaran", "生产制作"],
    "Shipped": ["Dihantar", "已发货"],
    "Reorder this batch": ["Pesan semula kelompok ini", "一键复购此批次"],
    "WhatsApp support": ["Sokongan WhatsApp", "联系 WhatsApp 客服"],
    "Typical fulfilment timeline": ["Garis masa pemenuhan biasa", "常规履约时效"],
    "Need to amend artwork or address?": ["Perlu tukar rekaan atau alamat?", "需要修改设计稿或收货地址？"],
    "Message on WhatsApp →": ["Hantar mesej di WhatsApp →", "通过 WhatsApp 联系 →"],

    /* ---------- CUSTOM QUOTE PAGE (custom.html) ---------- */
    "Contact Us · Custom Sizes & Wholesale Quotes": [
      "Hubungi Kami · Saiz Khas & Sebut Harga Borong",
      "联系我们 · 定制尺寸与批发报价"
    ],
    "Contact Us & Custom Packaging Quote": [
      "Hubungi Kami & Sebut Harga Pembungkusan Khas",
      "联系我们与定制包装报价"
    ],
    "Item / project type": ["Jenis produk / projek", "产品 / 项目类型"],
    "Length": ["Panjang", "长度"],
    "Width": ["Lebar", "宽度"],
    "Height": ["Tinggi", "高度"],
    "Quantity (pcs)": ["Kuantiti (kpg)", "数量（件）"],
    "Eco Finish (Plastic-Free)": ["Kemasan Eko (Bebas Plastik)", "环保表面工艺（无塑）"],
    "Sizing / printing / quantity notes": ["Nota saiz / cetakan / kuantiti", "尺寸 / 印刷 / 数量备注"],
    "Your name *": ["Nama anda *", "您的姓名 *"],
    "Company / brand name": ["Nama syarikat / jenama", "公司 / 品牌名称"],
    "WhatsApp number *": ["Nombor WhatsApp *", "WhatsApp 号码 *"],
    "Email address": ["Alamat emel", "电子邮箱"],
    "Target delivery date": ["Tarikh penghantaran sasaran", "预计收货日期"],
    "Submit quote & open WhatsApp": ["Hantar sebut harga & buka WhatsApp", "提交报价并打开 WhatsApp"],
    "Submitting request…": ["Menghantar permohonan…", "正在提交…"],
    "Enquiry received": ["Pertanyaan diterima", "已收到您的询价"],
    "Open WhatsApp chat": ["Buka sembang WhatsApp", "打开 WhatsApp 对话"],
    "Copy message": ["Salin mesej", "复制内容"],
    "Copied": ["Disalin", "已复制"],
    "New request": ["Permohonan baharu", "重新询价"],
    "Why Order Custom With Us": ["Mengapa Tempah Khas Dengan Kami", "为何选择我们定制"],
    "Standard sizes ship right away": ["Saiz standard dihantar terus", "标准尺寸现货速发"],
    "Not sure yet": ["Belum pasti lagi", "暂不确定"],

    /* ---------- CHECKOUT PAGE (checkout.html) ---------- */
    "Checkout": ["Pembayaran", "结账"],
    "Fast guest checkout — no account needed. Prices & availability verified automatically before confirmation.": [
      "Pembayaran tetamu pantas — tidak perlu akaun. Harga & stok disahkan automatik sebelum pengesahan.",
      "免注册极速结账 — 提交前系统将自动核实价格与库存。"
    ],
    "1. Your items": ["1. Item anda", "1. 选购商品"],
    "Browse packaging": ["Lihat pembungkusan", "浏览包装"],
    "Reorder a past order": ["Pesan semula pesanan lepas", "复购历史订单"],
    "Artwork Touch-Up & Vector Conversion": [
      "Suntingan Rekaan & Penukaran Vektor",
      "稿件优化与矢量重绘服务"
    ],
    "2. Delivery & invoice details": ["2. Butiran penghantaran & invois", "2. 收货与发票信息"],
    "Full name *": ["Nama penuh *", "全名 *"],
    "Shop / company name": ["Nama kedai / syarikat", "店铺 / 公司名称"],
    "Email": ["Emel", "电子邮箱"],
    "Ship to *": ["Hantar ke *", "配送区域 *"],
    "Address line 1 *": ["Alamat baris 1 *", "详细地址 1 *"],
    "Address line 2": ["Alamat baris 2", "详细地址 2"],
    "Postcode *": ["Poskod *", "邮编 *"],
    "City *": ["Bandar *", "城市 *"],
    "State *": ["Negeri *", "州属 *"],
    "Choose…": ["Pilih…", "请选择…"],
    "Billing address is the same as shipping address": [
      "Alamat pengebilan sama dengan alamat penghantaran",
      "账单地址与收货地址相同"
    ],
    "3. Payment": ["3. Pembayaran", "3. 支付方式"],
    "Pay online now": ["Bayar dalam talian sekarang", "在线立即支付"],
    "DuitNow QR / bank transfer": ["DuitNow QR / pindahan bank", "DuitNow QR / 银行转账"],
    "Order summary": ["Ringkasan pesanan", "订单汇总"],
    "Artwork Touch-Up": ["Suntingan Rekaan", "稿件优化费"],
    "Place order": ["Buat pesanan", "提交订单"],
    "Placing order…": ["Membuat pesanan…", "提交中…"],
    "Copy quote summary for approval": ["Salin ringkasan sebut harga", "复制报价摘要供审批"],
    "Quote summary copied!": ["Ringkasan sebut harga disalin!", "报价摘要已复制！"],
    "Quick reorder": ["Pesan semula pantas", "快速复购"],
    "Order number": ["Nombor pesanan", "订单编号"],
    "Find order": ["Cari pesanan", "查找订单"],
    "Review a past order": ["Ulas pesanan lepas", "评价历史订单"],
    "Submit review": ["Hantar ulasan", "提交评价"],
    "Total": ["Jumlah", "总计"],
    "Free": ["Percuma", "免费"],
    "Payment received": ["Pembayaran diterima", "已收到付款"],
    "Pay with DuitNow": ["Bayar melalui DuitNow", "使用 DuitNow 支付"],
    "What happens next": ["Langkah seterusnya", "后续流程"],
    "Print / save A4 invoice (PDF)": ["Cetak / simpan invois A4 (PDF)", "打印 / 保存 A4 发票 (PDF)"],
    "Keep shopping": ["Terus membeli-belah", "继续选购"],
    "Invoice preview": ["Pratonton invois", "发票预览"],

    /* ---------- POLICIES & CREDITS ---------- */
    "Policies & Legal": ["Polisi & Perundangan", "政策与法律声明"],
    "Store policies": ["Polisi kedai", "店铺政策"],
    "& terms.": ["& terma.", "与条款。"],
    "Shipping & Delivery": ["Penghantaran", "配送与发货"],
    "Defects, Reprints & Refunds": ["Kecacatan, Cetak Semula & Pemulangan", "瑕疵、重印与退款"],
    "Privacy Policy (PDPA)": ["Polisi Privasi (PDPA)", "隐私政策 (PDPA)"],
    "Terms & Conditions": ["Terma & Syarat", "条款与条件"],
    "1. Shipping & Delivery Policy": ["1. Polisi Penghantaran", "1. 配送与发货政策"],
    "2. Defect, Reprint & Refund Policy": ["2. Polisi Kecacatan, Cetak Semula & Pemulangan", "2. 瑕疵、重印与退款政策"],
    "3. Privacy Policy (PDPA Malaysia)": ["3. Polisi Privasi (PDPA Malaysia)", "3. 隐私政策 (马来西亚 PDPA)"],
    "4. Terms & Conditions": ["4. Terma & Syarat", "4. 条款与条件"],
    "Photograph credits": ["Kredit fotografi", "图片来源署名"],
    "← Back to TerraPack": ["← Kembali ke TerraPack", "← 返回 TerraPack"]
  };

  /* Dynamic regex rules for numbers, SKUs, prices, dates */
  const PATTERNS = [
    [/^from RM ([\d,.]+)\/pc$/i, (m) => ({ bm: `dari RM ${m[1]}/kpg`, zh: `低至 RM ${m[1]}/件` })],
    [/^from RM ([\d,.]+)$/i, (m) => ({ bm: `dari RM ${m[1]}`, zh: `低至 RM ${m[1]}` })],
    [/^(\d[\d,]*) pcs$/i, (m) => ({ bm: `${m[1]} kpg`, zh: `${m[1]} 件` })],
    [/^(\d+) products$/i, (m) => ({ bm: `${m[1]} produk`, zh: `${m[1]} 款产品` })],
    [/^Total for (\d+) pcs$/i, (m) => ({ bm: `Jumlah untuk ${m[1]} kpg`, zh: `${m[1]} 件总计` })],
    [/^Reviews \((\d+)\)$/i, (m) => ({ bm: `Ulasan (${m[1]})`, zh: `评价 (${m[1]})` })],
    [/^MOQ (\d+)$/i, (m) => ({ bm: `MOQ ${m[1]}`, zh: `起订 ${m[1]} 件` })],
    [/^Size (.+)$/i, (m) => ({ bm: `Saiz ${m[1]}`, zh: `尺寸 ${m[1]}` })],
    [/^More in (.+)$/i, (m) => ({ bm: `Lain-lain dalam ${trText(m[1], "bm")}`, zh: `${trText(m[1], "zh")} 系列更多款` })],
    [/^Add (\d+) plain$/i, (m) => ({ bm: `Tambah ${m[1]} polos`, zh: `加购 ${m[1]} 件素色` })],
    [/^Custom CMYK · MOQ (\d+)$/i, (m) => ({ bm: `CMYK Khas · MOQ ${m[1]}`, zh: `定制 CMYK · 起订 ${m[1]} 件` })],
    [/^Place order & pay RM ([\d,.]+)$/i, (m) => ({ bm: `Buat pesanan & bayar RM ${m[1]}`, zh: `提交订单并支付 RM ${m[1]}` })],
    [/^Free West MY shipping unlocked \(up to 15 kg\)$/i, () => ({ bm: "Penghantaran percuma Semenanjung dibuka (hingga 15 kg)", zh: "已解锁西马免运费（限 15 kg）" })],
    [/^(\d+) g each$/i, (m) => ({ bm: `${m[1]} g setiap satu`, zh: `每件 ${m[1]} g` })],
    [/^\+RM ([\d,.]+)\/pc$/i, (m) => ({ bm: `+RM ${m[1]}/kpg`, zh: `+RM ${m[1]}/件` })],
    [/^\+RM ([\d,.]+) \/ order$/i, (m) => ({ bm: `+RM ${m[1]} / pesanan`, zh: `+RM ${m[1]} / 单` })],
    [/^Best match: (.+)$/i, (m) => ({ bm: `Padanan terbaik: ${m[1]}`, zh: `最佳匹配：${m[1]}` })],
    [/^Custom size recommended$/i, () => ({ bm: "Saiz khas disyorkan", zh: "建议定制非标尺寸" })],
    [/^Scale (\d+)%$/i, (m) => ({ bm: `Skala ${m[1]}%`, zh: `缩放比例 ${m[1]}%` })],
    [/^(\d+) working days · ships (.+)$/i, (m) => ({ bm: `${m[1]} hari bekerja · hantar ${m[2]}`, zh: `${m[1]} 个工作日 · 预计 ${m[2]} 发出` })],
    [/^Added (\d+) × (.+)$/i, (m) => ({ bm: `Ditambah ${m[1]} × ${m[2]}`, zh: `已加购 ${m[1]} × ${m[2]}` })],
    [/^(\d+) verified reviews?$/i, (m) => ({ bm: `${m[1]} ulasan disahkan`, zh: `${m[1]} 条真实评价` })]
  ];

  /* Partial substring replacements for longer paragraphs/sentences in BM/ZH */
  const PHRASES = {
    bm: [
      ["Corrugated Mailer Box", "Kotak Mailer Beralun"],
      ["Water-Resistant Kraft Mailer Bag", "Beg Mailer Kraft Kalis Air"],
      ["FSC Folding Carton", "Karton Lipat FSC"],
      ["working days", "hari bekerja"],
      ["Free West MY shipping", "Penghantaran percuma Semenanjung"]
    ],
    zh: [
      ["Corrugated Mailer Box", "瓦楞快递盒"],
      ["Water-Resistant Kraft Mailer Bag", "防雨牛皮纸袋"],
      ["FSC Folding Carton", "FSC 折叠彩盒"],
      ["working days", "个工作日"],
      ["Free West MY shipping", "西马免运费"]
    ]
  };

  function trText(raw, lang) {
    if (lang === "en") return raw;
    const key = norm(raw);
    if (!key) return raw;
    const hit = DICT[key];
    if (hit) {
      const idx = lang === "bm" ? 0 : 1;
      if (hit[idx] !== undefined && hit[idx] !== "") return hit[idx];
    }
    for (const [re, fn] of PATTERNS) {
      const m = key.match(re);
      if (m) return fn(m)[lang];
    }
    return raw;
  }

  const origText = new WeakMap();
  const origAttr = new WeakMap();
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "PATH", "CIRCLE", "RECT", "LINE", "POLYGON", "POLYLINE", "TEXTAREA", "CODE", "PRE"]);
  const ATTRS = ["placeholder", "aria-label", "title"];
  let applying = false;
  let origTitle = document.title;

  function translateTextNode(node, lang) {
    const p = node.parentElement;
    if (!p || SKIP_TAGS.has(p.tagName) || p.closest("[data-no-i18n],svg,script,style,code,pre")) return;
    if (!origText.has(node)) {
      origText.set(node, node.nodeValue);
    }
    const base = origText.get(node);
    const trimmed = norm(base);
    if (!trimmed) return;
    const lead = (base.match(/^\s*/) || [""])[0];
    const trail = (base.match(/\s*$/) || [""])[0];
    const next = lang === "en" ? base : (() => {
      const t = trText(trimmed, lang);
      if (t !== trimmed) return lead + t + trail;
      // Handle "Label · extra" compound labels
      if (trimmed.includes(" · ")) {
        const parts = trimmed.split(" · ");
        const mapped = parts.map((pt) => trText(pt, lang));
        if (mapped.some((v, i) => v !== parts[i])) return lead + mapped.join(" · ") + trail;
      }
      return base;
    })();
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateAttrs(el, lang) {
    if (!el || el.nodeType !== 1 || el.closest("[data-no-i18n],svg")) return;
    let saved = origAttr.get(el);
    if (!saved) { saved = {}; origAttr.set(el, saved); }
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      if (!(a in saved)) saved[a] = el.getAttribute(a);
      const base = saved[a];
      const next = lang === "en" ? base : trText(base, lang);
      if (el.getAttribute(a) !== next) el.setAttribute(a, next);
    }
  }

  function applyLang(code, root) {
    const lang = ["en", "bm", "zh"].includes(code) ? code : "en";
    if (applying) return;
    applying = true;
    try {
      document.documentElement.lang = lang === "bm" ? "ms" : lang === "zh" ? "zh-Hans" : "en";
      const nextTitle = lang === "en" ? origTitle : trText(origTitle, lang);
      if (document.title !== nextTitle) document.title = nextTitle;

      const target = root || document.body;
      if (!target) return;

      const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, null);
      let n;
      while ((n = walker.nextNode())) translateTextNode(n, lang);

      if (target.nodeType === 1) translateAttrs(target, lang);
      const els = target.querySelectorAll("[placeholder],[aria-label],[title]");
      for (const el of els) translateAttrs(el, lang);
    } finally {
      applying = false;
    }
  }

  let currentLang = "en";
  try {
    const qp = new URLSearchParams(location.search).get("lang");
    if (qp && ["en", "bm", "zh"].includes(qp.toLowerCase())) {
      currentLang = qp.toLowerCase();
      localStorage.setItem("kk_lang", JSON.stringify(currentLang));
    } else {
      currentLang = JSON.parse(localStorage.getItem("kk_lang") || '"en"');
    }
  } catch (e) {}
  if (!["en", "bm", "zh"].includes(currentLang)) currentLang = "en";

  window.KK_I18N = {
    dict: DICT,
    t: (k, lang) => trText(k, lang || currentLang),
    apply: (code) => {
      currentLang = ["en", "bm", "zh"].includes(code) ? code : "en";
      applyLang(currentLang);
    }
  };

  /* Hook Alpine lang store so switching EN / BM / 中文 immediately updates the whole DOM */
  document.addEventListener("alpine:init", () => {
    const hook = () => {
      const s = window.Alpine && Alpine.store("lang");
      if (!s || s._i18nHooked) return;
      s._i18nHooked = true;
      currentLang = ["en", "bm", "zh"].includes(s.code) ? s.code : "en";
      const origSet = s.set.bind(s);
      s.set = (c) => {
        origSet(c);
        currentLang = s.code;
        applyLang(currentLang);
        setTimeout(() => applyLang(currentLang), 40);
        setTimeout(() => applyLang(currentLang), 180);
      };
    };
    hook();
    setTimeout(hook, 0);
  });

  /* Re-translate dynamically added/updated Alpine nodes (modals, filters, cart, tracker) */
  let rafId = null;
  const obs = new MutationObserver(() => {
    if (applying || currentLang === "en") return;
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      applyLang(currentLang);
    });
  });

  const boot = () => {
    applyLang(currentLang);
    if (document.body) {
      obs.observe(document.body, { childList: true, subtree: true, characterData: false });
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { boot(); setTimeout(() => applyLang(currentLang), 120); });
  } else {
    boot();
    setTimeout(() => applyLang(currentLang), 120);
  }
})();
