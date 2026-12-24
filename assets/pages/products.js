/* Page logic for products.html */
(function () {
  const SAFE = {
    samplekit: { l: 24, t: 26, w: 52, h: 46 },
    mailer: { l: 24, t: 26, w: 52, h: 46 },
    rigidbox: { l: 22, t: 24, w: 56, h: 52 },
    tuckbox: { l: 27, t: 18, w: 46, h: 66 },
    round: { l: 30, t: 22, w: 40, h: 56 },
    rect: { l: 17, t: 30, w: 66, h: 40 },
    sleeve: { l: 28, t: 28, w: 44, h: 44 },
    card: { l: 18, t: 18, w: 64, h: 64 },
    tag: { l: 40, t: 38, w: 20, h: 40 },
    mailerbag: { l: 34, t: 34, w: 32, h: 46 },
    carrybag: { l: 32, t: 40, w: 36, h: 38 },
    dustbag: { l: 30, t: 32, w: 40, h: 46 },
    pouch: { l: 30, t: 32, w: 40, h: 44 },
    honeycomb: { l: 20, t: 25, w: 60, h: 50 },
    tissue: { l: 14, t: 16, w: 72, h: 68 },
    tape: { l: 10, t: 40, w: 80, h: 20 }
  };

  const lidSVG = (whiteSurface) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs>
      <filter id="kf"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .25 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
      <rect width="400" height="300" fill="#efe9df"/>
      <rect x="44" y="40" width="312" height="226" rx="6" fill="#000" opacity=".12" transform="translate(4 8)"/>
      <rect x="44" y="40" width="312" height="226" rx="6" fill="${whiteSurface ? "#faf8f4" : "#d3ab78"}" stroke="${whiteSurface ? "#dcd6ca" : "none"}"/>
      ${whiteSurface ? "" : `<rect x="44" y="40" width="312" height="226" rx="6" fill="#fff" filter="url(#kf)"/>`}
      <path d="M44 62h312" stroke="${whiteSurface ? "#d0c8ba" : "#b48555"}" stroke-width="2"/><path d="M60 52h280" stroke="${whiteSurface ? "#ffffff" : "#e8cda5"}" stroke-width="3" stroke-linecap="round"/>
      <path d="M150 266 l20 -10 h60 l20 10" fill="none" stroke="${whiteSurface ? "#c8c0b2" : "#b48555"}" stroke-width="2"/></svg>`;

  const rigidSVG = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#ebe5db"/>
      <rect x="46" y="34" width="308" height="232" rx="4" fill="#000" opacity=".12" transform="translate(4 8)"/>
      <rect x="46" y="34" width="308" height="232" rx="4" fill="#f4efe6" stroke="#d9d0c0"/>
      <rect x="66" y="54" width="268" height="192" fill="none" stroke="#c8beac" stroke-width="2"/></svg>`;

  const tuckBoxFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#ebe7df"/>
      <rect x="92" y="22" width="216" height="256" rx="4" fill="#000" opacity=".1" transform="translate(4 7)"/>
      <rect x="92" y="22" width="216" height="256" rx="4" fill="#faf8f3" stroke="#d8d1c4"/>
      <path d="M92 48h216" stroke="#d0c8ba" stroke-width="1.5"/>
      <path d="M160 22 Q200 36 240 22" fill="none" stroke="#c6beb0" stroke-width="1.5"/>
      <path d="M92 252h216" stroke="#d8d1c4" stroke-dasharray="5 4"/></svg>`;

  const sleeveFace = (surface) => {
    const band = surface === "white" ? "#fbfaf6" : surface === "cotton" ? "#f4efe6" : surface === "seed" ? "#ece2cf" : "#c99f6d";
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#efe9df"/>
      <rect x="44" y="40" width="312" height="226" rx="6" fill="#d3ab78" stroke="#b48555"/>
      <rect x="108" y="34" width="184" height="238" fill="#000" opacity=".1" transform="translate(3 4)"/>
      <rect x="108" y="34" width="184" height="238" fill="${band}" stroke="#c2b6a1"/>
      ${surface === "seed" ? `<circle cx="140" cy="70" r="2.5" fill="#6b7d4e"/><circle cx="255" cy="210" r="2" fill="#8b6b42"/><circle cx="165" cy="225" r="2.2" fill="#6b7d4e"/>` : ""}</svg>`;
  };

  const stickerFace = (rect) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs>
      <filter id="kf"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
      <rect width="400" height="300" fill="#efe9df"/>
      ${rect ? `<rect x="54" y="74" width="292" height="152" rx="12" fill="#000" opacity=".12" transform="translate(3 6)"/><rect x="54" y="74" width="292" height="152" rx="12" fill="#fbfaf6" stroke="#d8cfbf"/>`
             : `<circle cx="200" cy="150" r="118" fill="#000" opacity=".12" transform="translate(3 6)"/><circle cx="200" cy="150" r="118" fill="#d3ab78"/><circle cx="200" cy="150" r="118" fill="#fff" filter="url(#kf)"/>`}</svg>`;

  const kraftDefs = `<defs><filter id="kf"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .25 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>`;
  const tagFace = (surface) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${kraftDefs}<rect width="400" height="300" fill="#efe9df"/>
      <path d="M150 54 L250 54 L250 290 L150 290Z M150 54 L172 16 L228 16 L250 54Z" fill="#000" opacity=".1" transform="translate(3 6)"/>
      <path d="M172 16 L228 16 L250 54 L250 290 L150 290 L150 54Z" fill="${surface === "cotton" ? "#f4efe6" : "#d3ab78"}"/>
      ${surface === "cotton" ? "" : `<path d="M172 16 L228 16 L250 54 L250 290 L150 290 L150 54Z" fill="#fff" filter="url(#kf)"/>`}
      <circle cx="200" cy="58" r="9" fill="#efe9df" stroke="#9c7446"/></svg>`;
  const bagFace = (carry) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${kraftDefs}<rect width="400" height="300" fill="#efe9df"/>
      ${carry ? `<path d="M165 92 C165 20 235 20 235 92" stroke="#8a6238" stroke-width="8" fill="none" stroke-linecap="round"/>` : ""}
      <rect x="110" y="${carry ? 80 : 30}" width="180" height="${carry ? 220 : 270}" fill="#000" opacity=".1" transform="translate(3 6)"/>
      <rect x="110" y="${carry ? 80 : 30}" width="180" height="${carry ? 220 : 270}" fill="#d3ab78"/><rect x="110" y="${carry ? 80 : 30}" width="180" height="${carry ? 220 : 270}" fill="#fff" filter="url(#kf)"/>
      ${carry ? `<path d="M110 104h180" stroke="#9c7446" opacity=".5"/>` : `<rect x="110" y="30" width="180" height="40" fill="#9c7446" opacity=".35"/><path d="M110 72h180" stroke="#7a5230" stroke-dasharray="7 5"/>`}</svg>`;
  const dustBagFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#e8e2d7"/>
      <path d="M115 36 L285 36 L296 276 Q200 286 104 276 Z" fill="#f4efe6" stroke="#d5cab7" stroke-width="2"/>
      <path d="M112 72 Q200 82 288 72" stroke="#bfb29b" stroke-width="2" stroke-dasharray="6 4" fill="none"/></svg>`;
  const pouchFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${kraftDefs}<rect width="400" height="300" fill="#efe9df"/>
      <path d="M110 26 L290 26 L302 276 Q200 284 98 276 Z" fill="#d3ab78"/><path d="M110 26 L290 26 L302 276 Q200 284 98 276 Z" fill="#fff" filter="url(#kf)"/>
      <path d="M110 62 L290 62" stroke="#7a5230" stroke-width="3"/></svg>`;
  const tissueFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#e4e0d8"/>
      <rect x="40" y="30" width="320" height="240" fill="#fdfdfb" stroke="#e6e2da"/></svg>`;
  const tapeFace = () => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${kraftDefs}<rect width="400" height="300" fill="#efe9df"/>
      <rect x="0" y="112" width="400" height="76" fill="#000" opacity=".1" transform="translate(0 5)"/><rect x="0" y="112" width="400" height="76" fill="#d3ab78"/><rect x="0" y="112" width="400" height="76" fill="#fff" filter="url(#f)"/></svg>`;
  const cardFace = (surface) => {
    const fill = surface === "seed" ? "#ece2cf" : surface === "cotton" ? "#f4efe6" : "#fdfbf7";
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#e7e1d6"/>
      <rect x="56" y="34" width="288" height="232" rx="4" fill="#000" opacity=".12" transform="translate(3 7)"/><rect x="56" y="34" width="288" height="232" rx="4" fill="${fill}" stroke="#e1d8c9"/></svg>`;
  };

  const PART_INFO = {
    top_lid: {
      en: { name: "Top Lid (Main Print Area)", desc: "Primary outer branding face where your logo or template prints crisp with low-VOC water-based ink. Keeps your parcel camera-ready during unboxing.", tip: "Keep key logos inside the safe dashed zone (12% margin from edges)." },
      bm: { name: "Penutup Atas (Kawasan Cetak Utama)", desc: "Muka penjenamaan utama di mana logo atau templat anda dicetak jelas menggunakan dakwat berasaskan air rendah VOC.", tip: "Pastikan logo penting kekal di dalam zon selamat bertitik." },
      zh: { name: "顶盖（主印刷区）", desc: "品牌核心展示面，采用低 VOC 水性环保油墨清晰印刷 Logo 或预设模板，开箱仪式感十足。", tip: "请将核心文字与 Logo 保持在虚线安全印刷区内（距边缘约 12%）。" }
    },
    base: {
      en: { name: "Base Panel", desc: "Load-bearing floor panel supporting your products during stacking and courier transit. Double-protected when folded with side walls.", tip: "Always pair with honeycomb filler paper for fragile glass or jars." },
      bm: { name: "Tapak Bawah", desc: "Panel dasar utama yang menampung berat produk semasa disusun & transit kurier.", tip: "Padankan dengan kertas pengisi sarang lebah untuk botol kaca atau item mudah pecah." },
      zh: { name: "底板（承重面）", desc: "整箱核心承重底面，在快递堆叠与运输途中稳固托举内部商品。", tip: "玻璃瓶或易碎品建议搭配牛皮蜂窝缓冲纸填充保护。" }
    },
    back_wall: {
      en: { name: "Back Wall (Hinge Spine)", desc: "Connects the base panel to the top lid with a reinforced scored crease so the box opens smoothly without tearing.", tip: "Ships flat-packed along this fold line to save storage space." },
      bm: { name: "Dinding Belakang (Tulang Engsel)", desc: "Menghubungkan tapak ke penutup atas dengan garis lipatan kukuh supaya kotak dibuka lancar tanpa koyak.", tip: "Dihantar rata (flat-pack) bagi menjimatkan ruang simpanan." },
      zh: { name: "后壁（翻盖折痕脊）", desc: "连接底板与顶盖的压痕折边，开合顺滑且不易撕裂。", tip: "发货时沿折痕平铺打包，大幅节省仓储空间。" }
    },
    front_wall: {
      en: { name: "Front Wall (Double-Wall Slot)", desc: "Folds upright and locks together with the side wings to create sturdy double-wall protection on the front edge.", tip: "No tape needed to hold the box shape — seal with paper tape for courier safety." },
      bm: { name: "Dinding Hadapan (Pengunci Dinding Berganda)", desc: "Dilipat menegak bersama sayap sisi bagi menghasilkan perlindungan dinding berganda yang kukuh.", tip: "Tampal pita kertas kraft untuk keselamatan tambahan semasa penghantaran." },
      zh: { name: "前壁（双层卡扣边）", desc: "与两侧翼片咬合锁定，形成双层加固前壁，显著提升抗摔抗压能力。", tip: "自身结构稳固免胶成型，快递发货建议贴上牛皮纸胶带封口。" }
    },
    side_wall: {
      en: { name: "Side Walls (Crush Protection)", desc: "Rigid E-Flute (250 gsm) or heavy B-Flute (300 gsm) walls resist parcel crushing when couriers stack heavy boxes on top.", tip: "B-Flute (L & XL sizes) offers thicker cushioning for gadgets & jars." },
      bm: { name: "Dinding Sisi (Perlindungan Himpitan)", desc: "Dinding E-Flute (250 gsm) atau B-Flute tebal (300 gsm) menahan tekanan tindanan kotak berat oleh kurier.", tip: "B-Flute (saiz L & XL) memberi kusyen lebih tebal untuk gajet & balang." },
      zh: { name: "侧壁（抗压保护墙）", desc: "采用 E 坑 (250 gsm) 或加厚 B 坑 (300 gsm) 瓦楞纸板，在快递堆压下强力保护商品不变形。", tip: "L 与 XL 大号采用加厚 B 坑，适合小家电与重货。" }
    },
    front_flap: {
      en: { name: "Front Tuck Flap", desc: "Slides cleanly into the front wall slot for a secure, frustration-free lock without plastic OPP tape.", tip: "Pair with a single eco kraft seal sticker for an extra branded touch." },
      bm: { name: "Penutup Selit Hadapan", desc: "Diselit kemas ke dalam slot dinding hadapan untuk penutupan kukuh tanpa pita plastik OPP.", tip: "Tambahkan pelekat kraft eko untuk kemasan jenama lebih eksklusif." },
      zh: { name: "前插舌（锁扣折页）", desc: "顺畅插入前壁卡槽，无需塑料胶带即可稳固闭合，提升客户开箱体验。", tip: "可搭配环保牛皮封口贴进一步强化品牌质感。" }
    },
    dust_flap: {
      en: { name: "Dust & Rain Flaps", desc: "Tuck inward beneath the lid to block dust, dirt, and light rain splashes from reaching your product.", tip: "Keep dry during transit — all corrugated edges are 100% recyclable." },
      bm: { name: "Sayap Habuk & Hujan", desc: "Dilipat ke dalam di bawah penutup bagi menghalang habuk serta percikan hujan masuk ke dalam kotak.", tip: "100% bahan tunggal kertas yang boleh dikitar semula." },
      zh: { name: "防尘防泼水护翼", desc: "折叠收拢于顶盖内侧，有效阻挡灰尘及雨水溅入箱内。", tip: "纯纸质单一材料结构，可整体投入蓝色回收桶。" }
    },
    lock_tab: {
      en: { name: "Side Locking Wings", desc: "Interlocking structural tabs fold inward to brace the corners and keep the mailer box rigid.", tip: "Pre-scored for quick 5-second hand assembly without glue." },
      bm: { name: "Sayap Pengunci Sisi", desc: "Kunci struktur yang melipat ke dalam bagi mengukuhkan penjuru kotak tanpa gam.", tip: "Sedia bergaris lipat untuk pemasangan pantas dalam 5 saat." },
      zh: { name: "侧边锁扣翼片", desc: "折叠后卡紧箱体四角，无胶水即可形成高强度稳固箱型。", tip: "精准压痕设计，单手 5 秒即可完成折盒。" }
    },
    tuck_body_front: {
      en: { name: "Front Display Panel (CMYK Print)", desc: "Smooth 350 gsm FSC paperboard printed full-color CMYK with water-based protective varnish — designed to shine on shelves and product photos.", tip: "Add 3 mm bleed for full-bleed background colour designs." },
      bm: { name: "Panel Paparan Hadapan (CMYK)", desc: "Papan FSC licin 350 gsm bercetak CMYK warna penuh dengan varnis pelindung berasaskan air.", tip: "Tambah bleed 3 mm untuk rekaan latar penuh." },
      zh: { name: "前主展示面（全彩 CMYK）", desc: "350 gsm 光滑 FSC 纸板搭配全彩 CMYK 印刷与水性保护光油，零售陈列与拍照质感出众。", tip: "满版底色设计请预留 3 mm 出血位。" }
    },
    tuck_top_flap: {
      en: { name: "Top Tuck Closure Flap", desc: "Clean straight-tuck retail closure for easy unboxing and neat shelf stacking.", tip: "Avoid placing tiny text across the crease line." },
      bm: { name: "Penutup Atas Lipat", desc: "Penutupan runcit kemas yang mudah dibuka & disusun rapi di rak.", tip: "Elakkan teks terlalu kecil melintasi garis lipatan." },
      zh: { name: "顶盖插口页", desc: "标准零售直插式盒盖，开启利落、货架叠放整齐美观。", tip: "请避免将极小文字排版在压痕折线上。" }
    },
    glue_tab: {
      en: { name: "Factory Glue Seam Tab", desc: "Precision-glued overlap tab hidden on the inner corner so all four exterior faces display cleanly.", tip: "Do not place artwork on this non-printing adhesive zone." },
      bm: { name: "Tab Gam Kilang", desc: "Bahagian sambungan gam tersembunyi di penjuru dalam supaya keempat-empat sisi luar kelihatan kemas.", tip: "Jangan letak teks atau logo pada zon gam ini." },
      zh: { name: "糊口粘接边", desc: "隐藏于箱体内侧的工业粘接边，确保四个外观面完整无拼接。", tip: "此区域为上胶粘合位，请勿放置印刷文字或图案。" }
    },
    bag_flap: {
      en: { name: "Peel-and-Seal Rain Flap", desc: "Integrated adhesive seal strip + clean tear-open notch so parcels seal quickly and resist rainwater without poly film.", tip: "Store flat away from heat to keep adhesive tacky." },
      bm: { name: "Penutup Gam Kalis Hujan", desc: "Jalur pelekat terbina + takuk koyak mudah untuk penutupan pantas & perlindungan hujan tanpa plastik.", tip: "Simpan rata jauh dari haba tinggi." },
      zh: { name: "自粘防雨封口舌", desc: "自带易撕胶条与防拆撕口，无需额外胶带即可快速封口，有效防雨水渗入。", tip: "平放阴凉处保存以保持胶条最佳粘性。" }
    },
    bag_body: {
      en: { name: "Water-Resistant Kraft Body", desc: "Thickened recycled kraft paper treated with an eco plant-wax or aqueous moisture barrier — lighter postage than rigid boxes.", tip: "Perfect for apparel, tudung, scarves & soft retail packs." },
      bm: { name: "Badan Kraft Kalis Air", desc: "Kertas kraft kitar semula tebal dengan salutan penghalang air berasaskan tumbuhan/akueus — pos lebih jimat berbanding kotak.", tip: "Sesuai untuk pakaian, tudung & produk lembut." },
      zh: { name: "防雨加厚牛皮袋身", desc: "加厚再生牛皮纸搭配环保植物蜡/水性防潮涂层，比硬纸盒更轻、运费更低。", tip: "特别适合服饰、头巾、软包装商品发货。" }
    },
    tape_strip: {
      en: { name: "Kraft Paper Adhesive Strip", desc: "100% plastic-free kraft sealing tape (48 mm × 50 m) that bonds tightly to corrugated boxes and recycles together with the carton.", tip: "Replaces conventional clear OPP plastic packing tape." },
      bm: { name: "Pita Pengedap Kertas Kraft", desc: "Pita pembungkusan kraft 100% bebas plastik (48 mm × 50 m) yang boleh dikitar semula bersama kotak.", tip: "Menggantikan pita plastik OPP biasa." },
      zh: { name: "无塑牛皮纸封箱带", desc: "48 mm × 50 m 无塑牛皮纸胶带，与瓦楞箱牢牢粘合，无需撕下即可整箱回收。", tip: "完美替代传统透明塑料 OPP 封箱胶带。" }
    },
    tape_core: {
      en: { name: "Recycled Paper Core", desc: "Plastic-free rigid cardboard inner core that goes straight into your blue recycling bin when finished.", tip: "Zero mixed-plastic waste left behind." },
      bm: { name: "Teras Kertas Kitar Semula", desc: "Teras kadbod bebas plastik yang boleh dibuang terus ke tong kitar semula biru selepas habis.", tip: "Sifar sisa plastik." },
      zh: { name: "再生纸质内芯", desc: "用完后整卷纸芯可直接投入蓝色废纸回收桶，零塑料残留。", tip: "真正实现从胶带到纸芯 100% 无塑。" }
    },
    filler_roll: {
      en: { name: "Honeycomb Kraft Cushion Roll", desc: "Die-cut kraft paper roll that stretches into a protective 3D honeycomb structure — replaces plastic bubble wrap.", tip: "Wrap 2–3 layers around jars, ceramics, or skincare bottles." },
      bm: { name: "Gulung Kusyen Sarang Lebah", desc: "Kertas kraft potongan khas yang mengembang menjadi struktur sarang lebah 3D menggantikan bubble wrap plastik.", tip: "Balut 2–3 lapis untuk balang kaca & seramik." },
      zh: { name: "牛皮蜂窝缓冲纸卷", desc: "模切牛皮纸拉伸后形成 3D 蜂窝网状结构，完全替代塑料气泡膜。", tip: "玻璃罐、陶瓷或精华瓶建议缠绕 2–3 层。" }
    },
    filler_sheet: {
      en: { name: "Expanded Honeycomb Mesh", desc: "Interlocking hexagonal cells grip fragile items snugly with zero tape needed between layers.", tip: "Looks refined and unboxing-friendly compared to plastic wrap." },
      bm: { name: "Jaringan Sarang Lebah", desc: "Sel heksagon berkait memegang produk rapuh tanpa memerlukan pita tambahan.", tip: "Memberi pengalaman unboxing yang lebih kemas & premium." },
      zh: { name: "拉伸蜂窝网层", desc: "六角蜂窝孔彼此咬合锁定，无需胶带即可牢牢包裹易碎品。", tip: "环保且开箱颜值远超传统塑料气泡袋。" }
    },
    sticker_face: {
      en: { name: "Eco Kraft Seal Sticker", desc: "Uncoated kraft paper sticker with low-VOC print — replaces vinyl/plastic glossy labels.", tip: "Great for sealing tissue paper, mailer flaps, and gift boxes." },
      bm: { name: "Pelekat Pengedap Kraft Eko", desc: "Pelekat kertas kraft tanpa salutan plastik dengan cetakan rendah VOC.", tip: "Sesuai untuk mengedap tisu, penutup beg & kotak hadiah." },
      zh: { name: "环保牛皮封口贴", desc: "无覆膜本色牛皮纸不干胶贴纸，替代传统 PVC/乙烯基亮膜贴纸。", tip: "适合封贴雪梨纸、快递盒口与礼盒袋。" }
    },
    card_front: {
      en: { name: "Uncoated FSC Printable Face", desc: "Smooth, writable uncoated FSC recycled paper stock — easy to handwrite customer notes or print crisp thank-you messages.", tip: "Pens & stamps won't smudge on this matte surface." },
      bm: { name: "Permukaan Kertas FSC Tanpa Salutan", desc: "Kertas kitar semula FSC matte yang mudah ditulis tangan & tidak comot dengan pen atau cop.", tip: "Sesuai untuk kad terima kasih & tag pakaian." },
      zh: { name: "无覆膜可书写 FSC 纸面", desc: "哑光细腻 FSC 再生纸面，钢笔/印章书写不晕染，环保且富有温度。", tip: "非常适合手写感谢卡与服饰吊牌。" }
    },
    sample_swatch: {
      en: { name: "Sample Swatch & Credit Voucher", desc: "Feel real corrugated flute strength, paper thickness (gsm), and eco barrier finishes before ordering 50+ pcs.", tip: "Includes RM 19 voucher credit toward your first bulk order." },
      bm: { name: "Sampel Bahan & Baucar Kredit", desc: "Rasa sendiri kekuatan flut, ketebalan kertas (gsm) & kemasan eko sebelum memesan 50+ keping.", tip: "Termasuk baucar RM 19 untuk pesanan pertama anda." },
      zh: { name: "材质样卡与抵用券", desc: "大货下单前亲手对比瓦楞坑型、纸张克重与防潮涂层手感。", tip: "内附 RM 19 抵用券，可于首单正式采购时抵扣。" }
    }
  };

  document.addEventListener("alpine:init", () => {
    Alpine.data("studio", () => ({
      group: "all", ind: "all", sku: "MB-M", search: "", sort: "featured",
      view: window.KK3D && !window.KK3D.supported ? "2d" : "3d", spin: false, has3D: true,
      unfold: 1, selectedPart: null,
      qty: 50, mode: "plain", userChosePrint: false, ink: "dark", tab: "size", opts: {}, turnaround: "standard", meta: null, pf: null, stickyAtc: false,
      logo: null, fileName: "", filePath: "", fileMsg: "", fileErr: false,
      scale: 60, posX: 0, posY: 0,
      tpl: "center", brand: "", handle: "", tagline: "",

      init() {
        const q = new URLSearchParams(location.search).get("logo");
        if (q && Object.prototype.hasOwnProperty.call(DEMO_LOGOS, q)) { this.userChosePrint = true; this.mode = "upload"; this.useDemo(q); }
        this.opts = KK.cleanOptions(this.p, {});
        this.readHash();
        window.addEventListener("hashchange", () => this.readHash());
        this.$watch("scale", () => this.runPreflight());
        KK.trackView(this.sku);
        this.$nextTick(() => {
          const btn = document.getElementById("main-atc"), cat = document.getElementById("catalog");
          if (!btn) return;
          let queued = false;
          const upd = () => {
            queued = false;
            const btnGone = btn.getBoundingClientRect().bottom < 0;
            const inCatalog = cat ? cat.getBoundingClientRect().top < innerHeight * 0.4 : false;
            const want = btnGone && !inCatalog;
            if (want !== this.stickyAtc) this.stickyAtc = want;
          };
          addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(upd); } }, { passive: true });
          upd();
        });
        const push = () => {
          if (!window.KK3D) return;
          if (!window.KK3D.supported) { this.has3D = false; this.view = "2d"; return; }
          const el = document.getElementById("viewer3d");
          if (el && this.view === "3d" && window.KK3D.mount(el)) {
            window.KK3D.setUnfold(this.unfold, true);
            window.KK3D.update(this.view3d);
          }
        };
        window.addEventListener("kk3d:ready", push);
        window.addEventListener("kk3d:part", (e) => { this.selectedPart = e.detail || null; });
        this.$watch("view3d", push);
        this.$watch("view", (v) => { if (v === "3d") this.$nextTick(push); });
        this.$watch("unfold", (val) => { if (window.KK3D) window.KK3D.setUnfold(val, false); });
        this.$nextTick(push);
      },
      get view3d() {
        return {
          product: this.p, mode: this.mode, ink: this.ink, logoSrc: this.logo ? this.logo.src : "", fileName: this.fileName,
          scale: this.scale, posX: this.posX, posY: this.posY, tpl: this.tpl, brand: this.brand, handle: this.handle, tagline: this.tagline,
          opts: this.opts
        };
      },
      get partDetail() {
        if (!this.selectedPart) return null;
        const lang = (window.Alpine && Alpine.store("lang") && Alpine.store("lang").code) || "en";
        const info = PART_INFO[this.selectedPart.id] || PART_INFO.top_lid;
        const loc = info[lang] || info.en;
        return { ...loc, dimText: this.selectedPart.dimText || "" };
      },
      toggleUnfold() { this.unfold = this.unfold > 0.5 ? 0 : 1; },
      clearPart() { this.selectedPart = null; if (window.KK3D) window.KK3D.clearPart(); },
      reset3d() { if (window.KK3D) window.KK3D.reset(); this.spin = false; },
      toggleSpin() { if (window.KK3D) this.spin = window.KK3D.toggleSpin(); },
      readHash() {
        const h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
        if (!h) return;
        if (h === "price-list") { this.scrollTo("price-list"); return; }
        if (h === "catalog" || h === "all") { this.group = "all"; this.ind = "all"; this.scrollTo("catalog"); return; }
        const grp = (window.PRODUCT_GROUPS || []).find((g) => g.id === h && g.id !== "popular");
        if (grp) { this.group = grp.id; this.ind = "all"; this.scrollTo("catalog"); return; }
        const legacyCatMap = {
          mailer_box: "mailer_boxes",
          mailer_bag: "mailer_bags",
          folding_carton: "folding_cartons",
          accessory: "accessories",
          bundle: "bundles",
          box: "mailer_boxes",
          bag: "mailer_bags"
        };
        if (legacyCatMap[h]) { this.group = legacyCatMap[h]; this.ind = "all"; this.scrollTo("catalog"); return; }
        if (INDUSTRIES.some((i) => i.id === h)) { this.ind = h; this.group = "all"; this.scrollTo("catalog"); return; }
        if (h === "new") { this.sort = "new"; this.scrollTo("catalog"); return; }
        const prod = CATALOG.find((x) => x.sku.toLowerCase() === h);
        if (prod) this.select(prod.sku, true);
      },
      scrollTo(id) { this.$nextTick(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }); },
      select(sku, fromHash) {
        const next = KK.product(sku);
        if (!next) return;
        this.sku = next.sku;
        this.qty = next.moq;
        this.tab = "size";
        this.opts = KK.cleanOptions(next, {});
        if (!next.supports_custom) {
          this.mode = "plain";
        } else if (next.printed_only) {
          this.mode = KK.isPrinted(this.mode) ? this.mode : "upload";
          if (this.mode === "upload" && !this.logo && !this.fileName) {
            this.useDemo(next.sku === "FC-FOD" ? "coffee" : "beauty");
          }
        } else {
          this.mode = this.userChosePrint ? this.mode : "plain";
        }
        this.runPreflight();
        KK.trackView(next.sku);
        if (!fromHash) { try { history.replaceState(null, "", "#" + next.sku.toLowerCase()); } catch (e) {} }
        this.scrollTo("studio");
      },
      setMode(m) {
        if (!this.p.supports_custom) {
          this.mode = "plain";
          return;
        }
        if (m === "plain" && this.p.printed_only) {
          this.mode = KK.isPrinted(this.mode) ? this.mode : "upload";
          return;
        }
        this.userChosePrint = m !== "plain";
        this.mode = m;
        if (m === "upload" && !this.logo && !this.fileName) {
          this.useDemo(this.p.sku === "FC-FOD" ? "coffee" : "beauty");
        }
      },

      get p() { return KK.product(this.sku) || CATALOG[0]; },
      get typeGroups() { return (window.PRODUCT_GROUPS || []).filter((g) => g.id !== "popular"); },
      get directoryItems() {
        if (this.group === "all") {
          const seen = new Set(), all = [];
          for (const g of this.typeGroups) {
            for (const it of g.items) {
              if (!seen.has(it.code)) { seen.add(it.code); all.push(it); }
            }
          }
          return all;
        }
        const g = this.typeGroups.find((x) => x.id === this.group);
        return g ? g.items : [];
      },
      get currentGroup() {
        const p = this.p;
        if (!p) return null;
        return this.typeGroups.find((g) => (g.skus || []).includes(p.sku)) || null;
      },
      get sameTypeItems() {
        const g = this.currentGroup;
        if (!g || !g.skus) return [];
        return g.skus.map(KK.product).filter(Boolean);
      },
      get bespokeForCurrent() {
        const g = this.currentGroup;
        const code = g && g.bespoke && g.bespoke[0];
        return code ? (window.TIER3B_PROJECTS || []).find((x) => x.code === code) : null;
      },
      get list() {
        const terms = this.search.toLowerCase().split(/\s+/).filter(Boolean);
        const activeGrp = this.group === "all" ? null : this.typeGroups.find((g) => g.id === this.group);
        const allowSkus = activeGrp ? new Set(activeGrp.skus || []) : null;
        const hay = (x) => [x.title, x.sku, x.fits_guide, x.material_spec, KK.typeLabel(x), x.category, x.industries.join(" ")].join(" ").toLowerCase();
        const out = CATALOG.filter((x) =>
          (!allowSkus || allowSkus.has(x.sku)) &&
          (this.ind === "all" || x.industries.includes(this.ind)) &&
          terms.every((t) => hay(x).includes(t))
        );
        const S = Alpine.store("social");
        const by = {
          new: (a, b) => (b.added_on || "").localeCompare(a.added_on || ""),
          price_asc: (a, b) => KK.fromSen(a) - KK.fromSen(b),
          price_desc: (a, b) => KK.fromSen(b) - KK.fromSen(a),
          moq: (a, b) => a.moq - b.moq || KK.fromSen(a) - KK.fromSen(b),
          rating: (a, b) => S.stats(b.sku).avg - S.stats(a.sku).avg || S.stats(b.sku).count - S.stats(a.sku).count
        }[this.sort];
        return by ? out.slice().sort(by) : out;
      },
      get bespokeList() {
        const projects = window.TIER3B_PROJECTS || [];
        if (this.group === "all") return projects;
        const g = this.typeGroups.find((x) => x.id === this.group);
        const codes = new Set((g && g.bespoke) || []);
        return projects.filter((b) => codes.has(b.code));
      },
      get addonEssentials() {
        return ["AC-TAPE", "AC-FILL", "AC-STKR", "AC-CARD"].map(KK.product).filter(Boolean);
      },
      get related() {
        const p = this.p; if (!p) return [];
        return CATALOG.filter((x) => x.sku !== p.sku && x.category !== p.category).slice(0, 3);
      },
      fmtDims(d) { return d ? d.replace(/x/g, " × ").replace(/(\d)$/, "$1 mm").replace("mm mm", "mm") : ""; },

      /* pricing */
      get printed() { return this.p.supports_custom && KK.isPrinted(this.mode); },
      get q() { return Math.max(this.p.moq, parseInt(this.qty, 10) || this.p.moq); },
      get tierObj() { return KK.tierFor(this.p, this.q); },
      get unit() { return KK.unitSen(this.p, this.q, this.mode, this.opts, this.turnaround); },
      cell(q, t) { return KK.unitSen(this.p, q, this.mode, this.opts, t) * q + KK.setupSen(this.p, q, this.mode); },
      get setup() { return KK.setupSen(this.p, this.q, this.mode); },
      get optionsExtra() { return this.printed ? KK.optionsSen(this.p, this.opts) : 0; },
      get matrixQtys() {
        const p = this.p; if (!p) return [];
        const set = new Set(p.pricing_tiers.map((t) => t.min));
        [2, 4, 10].forEach((k) => set.add(p.moq * k));
        set.add(this.q);
        return [...set].sort((a, b) => a - b).slice(0, 7);
      },
      get dates() { return KK.datesFor([{ mode: this.printed ? this.mode : "plain", turnaround: this.turnaround }], "west_my"); },
      get total() { return this.unit * this.q + this.setup; },
      get bench() { return (this.p.benchmark_moq_qty || 500) * (this.p.benchmark_unit_sen || 0); },
      get freed() { return this.bench - this.total; },
      get benchNote() {
        return `Benchmark assumption: a conventional custom-printed factory run of ${this.p.benchmark_moq_qty} pcs at ${KK.rm(this.p.benchmark_unit_sen)}/pc = ${KK.rm(this.bench)}. A stated estimate for comparison only — excludes plates, delivery and storage.`;
      },
      get nextTier() {
        const t = this.p.pricing_tiers.find((t) => t.min > this.q);
        if (!t) return "";
        const waiveNote = this.setup > 0 && t.min >= (STORE_CONFIG.printSetupWaiveQty || 250) ? " & waive the RM 25 setup fee" : "";
        return `Add ${t.min - this.q} more to pay ${KK.rm(KK.unitSen(this.p, t.min, this.mode, this.opts, this.turnaround))}/pc${waiveNote}.`;
      },
      bump(d) {
        const step = this.p.moq >= 100 ? 50 : this.p.moq >= 20 ? 10 : this.p.moq >= 6 ? 6 : 1;
        this.qty = Math.max(this.p.moq, this.q + d * step);
      },
      fixQty() { this.qty = this.q; },

      /* preview */
      get kraftFace() { return this.p.surface === "kraft"; },
      get safe() { return SAFE[this.p.shape] || SAFE.mailer; },
      get faceSVG() {
        switch (this.p.shape) {
          case "rigidbox": return rigidSVG();
          case "tuckbox": return tuckBoxFace();
          case "sleeve": return sleeveFace(this.p.surface);
          case "card": return cardFace(this.p.surface);
          case "round": return stickerFace(false);
          case "rect": return stickerFace(true);
          case "tag": return tagFace(this.p.surface);
          case "mailerbag": return bagFace(false);
          case "carrybag": return bagFace(true);
          case "dustbag": return dustBagFace();
          case "pouch": return pouchFace();
          case "honeycomb": return KK.honeycombSVG();
          case "tissue": return tissueFace();
          case "tape": return tapeFace();
          case "samplekit": return KK.sampleKitSVG();
          default: return lidSVG(this.p.surface === "white");
        }
      },
      get safeStyle() { const s = this.safe; return `left:${s.l}%;top:${s.t}%;width:${s.w}%;height:${s.h}%`; },
      get artStyle() {
        const s = this.safe;
        const cx = s.l + s.w / 2 + (this.posX / 100) * s.w, cy = s.t + s.h / 2 + (this.posY / 100) * s.h;
        return `left:${cx}%;top:${cy}%;width:${(s.w * this.scale) / 100}%;max-height:${s.h}%;object-fit:contain`;
      },
      useDemo(k) { this.logo = { src: DEMO_LOGOS[k].src, demo: k }; this.fileName = ""; this.filePath = ""; this.fileMsg = `Loaded sample logo: ${DEMO_LOGOS[k].name}`; this.fileErr = false; this.meta = { vector: true, size: 2000 }; this.runPreflight(); },
      runPreflight() { this.pf = this.meta && this.p ? KK.preflight(this.p, this.meta, this.scale) : null; },
      async onFile(e) {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        this.fileErr = false;
        if (f.size > 20 * 1024 * 1024) { this.fileErr = true; this.fileMsg = "That file is over 20 MB — please compress it or send it on WhatsApp."; e.target.value = ""; return; }
        if (!/\.(png|svg|jpe?g|pdf|ai)$/i.test(f.name)) { this.fileErr = true; this.fileMsg = "Please upload PNG, SVG, JPG, PDF or AI."; e.target.value = ""; return; }
        this.fileName = f.name;
        this.logo = /\.(png|svg|jpe?g)$/i.test(f.name) ? { src: URL.createObjectURL(f), demo: null } : null;
        this.meta = await KK.imageMeta(f); this.runPreflight();
        this.fileMsg = "Uploading…";
        try {
          this.filePath = await KK.db.uploadArtwork(f);
          KK.db.preflightServer(this.filePath, this.p.sku, this.scale).then((r) => { if (r && r.status === "fail" && this.pf) this.pf = r; });
          this.fileMsg = `Attached: ${f.name} — ready for pre-press proof`;
        } catch (err) { this.fileErr = true; this.fileMsg = "Upload failed — you can still order and send the file on WhatsApp."; }
      },
      addToCart() {
        const mode = KK.normMode(this.p, this.mode);
        if (mode === "upload" && !this.logo && !this.fileName) {
          this.fileErr = true; this.fileMsg = "Pick a sample logo or upload your artwork first — or switch to Plain stock."; return;
        }
        if (mode === "template" && !this.brand.trim()) { this.brand = this.brand.trim(); alertBrand(); return; }
        Alpine.store("cart").add({
          sku: this.p.sku, qty: this.q, mode, ink: this.printed ? this.ink : null,
          demo_logo: mode === "upload" && this.logo ? this.logo.demo : null,
          artwork_name: mode === "upload" ? (this.fileName || (this.logo && this.logo.demo ? "Sample: " + DEMO_LOGOS[this.logo.demo].name : "")) : null,
          artwork_path: mode === "upload" ? this.filePath || null : null,
          template_id: mode === "template" ? this.tpl : null,
          template_inputs: mode === "template" ? { brand: this.brand.trim(), handle: this.handle.trim(), tagline: this.tagline.trim() } : null,
          placement: this.printed ? { scale: this.scale, x: this.posX, y: this.posY } : null,
          options: this.printed ? KK.cleanOptions(this.p, this.opts) : null,
          turnaround: this.turnaround,
          preflight: mode === "upload" && this.pf ? this.pf.status : null
        });
      }
    }));
  });
  function alertBrand() { const el = document.querySelector('input[placeholder="Luma Skin"]'); if (el) { el.focus(); el.classList.add("ring-2", "ring-red-500"); setTimeout(() => el.classList.remove("ring-2", "ring-red-500"), 1800); } }
})();
