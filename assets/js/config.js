/* ==========================================================
   لافورا — الإعدادات والمنتجات
   كل اللي محتاج يتغير في الموقع موجود في الملف ده بس.
   ========================================================== */

window.LAFFORA = {
  /* رقم الواتساب بالصيغة الدولية من غير + ولا مسافات (مثال: 201012345678) */
  whatsapp: "201000000000",
  /* يوزر الانستجرام من غير @ */
  instagram: "laffora",
  /* نسبة العربون لتأكيد الطلب */
  depositPercent: 50,
  /* شريط العروض فوق الموقع (سيبه فاضي "" لو مش عايزه) */
  promo: {
    ar: "كل هدية بتتعمل بالإيد مخصوص ليك · توصيل لكل محافظات مصر · عربون ٥٠٪ لتأكيد الطلب",
    en: "Every gift is handmade to order · Delivery across Egypt · 50% deposit confirms your order"
  },

  categories: [
    { id: "bouquets",        icon: "chenille-tulip",  ar: "بوكيهات ورد",          en: "Flower bouquets" },
    { id: "lamps",           icon: "flower-lamp",   ar: "أباجورات ورد",         en: "Flower lamps" },
    { id: "frames",          icon: "small-frame",  ar: "براويز بالطلب",        en: "Keepsake frames" },
    { id: "gift-boxes",      icon: "open-gift-box", ar: "بوكسات هدايا",   en: "Gift boxes" },
    { id: "crochet-shawls",  icon: "crochet-yarn",   ar: "شيلان كروشيه",         en: "Crochet shawls" },
    { id: "crochet-flowers", icon: "crochet-rose",  ar: "ورد وإكسسوارات كروشيه", en: "Crochet flowers & charms" },
    { id: "custom-gifts",    icon: "handmade-card", ar: "هدايا مخصوص",          en: "Custom keepsakes" }
  ],

  /* الأسعار دي مبدئية — عدّلها بأسعاركم الحقيقية.
     old = السعر قبل الخصم (اختياري)، best = يظهر في "الأكثر طلباً"
     الصور دي توضيحية متولدة؛ استبدلها بتصوير حقيقي لشغلكم بنفس الاسم. */
  products: [
    { id: "blush-tulips",        cat: "bouquets",        price: 650, old: 760, best: true,
      ar: "بوكيه توليب بلاش",     en: "Blush tulip bouquet",
      dAr: "١٢ توليبة شنيل بدرجات البينك والكريمي، ملفوفة بورق مطفي وشريطة ساتان برقوقي.",
      dEn: "Twelve chenille tulips in blush and cream, wrapped in matte paper with a plum satin ribbon." },
    { id: "burgundy-roses",      cat: "bouquets",        price: 720,
      ar: "بوكيه ورد بورجندي",    en: "Burgundy rose bouquet",
      dAr: "ورد أحمر غامق معمول بالإيد، للخطوبة والذكرى السنوية واللحظات اللي محتاجة هدية تقيلة.",
      dEn: "Deep burgundy handmade roses for engagements, anniversaries and big moments." },
    { id: "pastel-lilies",       cat: "bouquets",        price: 690,
      ar: "بوكيه ليليوم لافندر",  en: "Lavender lily bouquet",
      dAr: "ليليوم بلون اللافندر مع أوراق خضرا ناعمة، تقدر تضيف عليه إضاءة صغيرة.",
      dEn: "Lavender lilies with soft green leaves; fairy lights can be added." },
    { id: "bedside-tulip-lamp",  cat: "lamps",           price: 820, old: 960, best: true,
      ar: "أباجورة توليب",        en: "Bedside tulip lamp",
      dAr: "أباجورة توليب بإضاءة دافية جنب السرير، الهدية اللي بتفضل منورة.",
      dEn: "A warm-glow tulip lamp for the bedside, a gift that keeps shining." },
    { id: "glowing-lilac-lamp",  cat: "lamps",           price: 880,
      ar: "أباجورة توليب منورة",  en: "Glowing tulip pot lamp",
      dAr: "مجموعة توليب منورة في قصرية كروشيه وشريطة، مناسبة للمكتب أو التسريحة.",
      dEn: "A cluster of glowing tulips in a crochet pot with a ribbon, for a desk or dresser." },
    { id: "three-tulip-lamp",    cat: "lamps",           price: 760,
      ar: "أباجورة ٣ توليب",      en: "Three-tulip lamp",
      dAr: "تصميم بسيط وهادي بـ٣ توليبات على قاعدة حجر، يمشي مع أي ديكور.",
      dEn: "A calm three-tulip design on a stone base that suits any room." },
    { id: "ivory-blank-frame",   cat: "frames",          price: 480, best: true,
      ar: "برواز ذكريات عاجي",    en: "Ivory keepsake frame",
      dAr: "برواز بلون العاج متزين بورد كروشيه، ابعتلنا الصورة ونطبعها ونركبها.",
      dEn: "An ivory frame dressed with crochet flowers. Send us the photo and we print and fit it." },
    { id: "lilac-blank-frame",   cat: "frames",          price: 450,
      ar: "برواز ليلك وديزي",     en: "Lilac daisy frame",
      dAr: "برواز ليلك بورد ديزي وفيونكة، لطيف لصورة صحاب أو عيلة.",
      dEn: "A lilac frame with daisies and a bow, made for friends and family photos." },
    { id: "paired-blank-frames", cat: "frames",          price: 690,
      ar: "طقم برواز توأم",       en: "Paired keepsake frames",
      dAr: "برواز كبير ومعاه برواز بيضاوي صغير، لصورتين بيحكوا حكاية واحدة.",
      dEn: "A large frame and a small oval one, for two photos that tell one story." },
    { id: "open-gift-box",       cat: "gift-boxes",      price: 890, best: true,
      ar: "بوكس الهدية البرقوقي", en: "The plum gift box",
      dAr: "بوكس برقوقي فيه بوكيه كروشيه وكارت بكلامك انت، جاهز يتسلم على طول.",
      dEn: "A plum box with a crochet bouquet and a card in your words, ready to hand over." },
    { id: "wrapped-ivory-box",   cat: "gift-boxes",      price: 390,
      ar: "بوكس عاجي بفيونكة",    en: "Ivory ribbon box",
      dAr: "علبة عاجي بشريطة برقوقي، نملاها باللي تختاره من منتجاتنا.",
      dEn: "An ivory box tied with a plum ribbon, filled with anything you choose from our pieces." },
    { id: "nested-gift-boxes",   cat: "gift-boxes",      price: 1150,
      ar: "بوكس الشال والورد",    en: "Shawl & flowers box",
      dAr: "شال كروشيه ملفوف مع ورد مجفف وكارت، هدية كاملة في علبة واحدة.",
      dEn: "A rolled crochet shawl with dried flowers and a card: a whole gift in one box." },
    { id: "ivory-crochet-shawl", cat: "crochet-shawls",  price: 950,
      ar: "شال كروشيه عاجي",      en: "Ivory crochet shawl",
      dAr: "شال كروشيه خفيف بغرزة الصدف، يتلبس في الشتا ويتعلق ذكرى.",
      dEn: "A light shell-stitch crochet shawl to wear in winter and keep for years." },
    { id: "mauve-crochet-shawl", cat: "crochet-shawls",  price: 920,
      ar: "شال كروشيه موف",       en: "Mauve crochet shawl",
      dAr: "شال بلون الموف الدافي، بييجي متطبق ومربوط بشريطة.",
      dEn: "A warm mauve shawl, delivered folded and tied with a ribbon." },
    { id: "plum-crochet-lace",   cat: "crochet-shawls",  price: 980,
      ar: "شال دانتيل برقوقي",    en: "Plum crochet lace shawl",
      dAr: "شال دانتيل برقوقي بغرزة مخرمة، فخم ومناسب للسهرات.",
      dEn: "An openwork plum lace shawl, elegant enough for evenings out." },
    { id: "crochet-charms",      cat: "crochet-flowers", price: 160,
      ar: "ميداليات ورد كروشيه",  en: "Crochet flower charms",
      dAr: "ميداليات ورد صغيرة للشنطة أو المفاتيح، وتنفع تتعلق على أي هدية.",
      dEn: "Little flower charms for bags or keys, or to tie onto any gift." },
    { id: "crochet-daisies",     cat: "crochet-flowers", price: 420,
      ar: "فازة ديزي كروشيه",     en: "Crochet daisy vase",
      dAr: "ديزي كروشيه في فازة سيراميك، ورد بيفضل زي ما هو.",
      dEn: "Crochet daisies in a ceramic vase, flowers that stay as they are." },
    { id: "crochet-rose-bouquet",cat: "crochet-flowers", price: 540,
      ar: "بوكيه ورد كروشيه صغير",en: "Mini crochet rose bouquet",
      dAr: "بوكيه صغير من ورد الكروشيه الأحمر، هدية لطيفة من غير مناسبة.",
      dEn: "A small bouquet of red crochet roses, a sweet gift for no reason at all." },
    { id: "framed-keepsake",     cat: "custom-gifts",    price: 780,
      ar: "بوكس الذكريات",        en: "Keepsake memory box",
      dAr: "برواز بيضاوي وورد وكارت وجواب مربوط، كل حاجة بالتفاصيل اللي تحكيها لنا.",
      dEn: "An oval frame, flowers, a card and a tied letter, all built around your story." },
    { id: "keepsake-pouch",      cat: "custom-gifts",    price: 620,
      ar: "بوكس التوليب والقلب",  en: "Tulip & heart keepsake",
      dAr: "توليبة كروشيه وقلب وكيس قماش وكارت فاضي لكلامك انت.",
      dEn: "A crochet tulip, a heart, a linen pouch and a blank card for your own words." },
    { id: "textile-keepsake",    cat: "custom-gifts",    price: 360,
      ar: "مخدة ليليوم معطرة",    en: "Lily sachet keepsake",
      dAr: "مخدة صغيرة متطرزة بالليليوم ومعطرة، ومعاها تاج تكتب عليه الاسم.",
      dEn: "A small embroidered lily sachet, scented, with a tag for a name." }
  ],

  occasions: [
    { id: "birthday",        ar: "عيد ميلاد",   en: "Birthday" },
    { id: "engagement",      ar: "خطوبة",       en: "Engagement" },
    { id: "graduation",      ar: "تخرج",        en: "Graduation" },
    { id: "anniversary",     ar: "ذكرى سنوية",  en: "Anniversary" },
    { id: "valentine",       ar: "فالنتاين",    en: "Valentine's" },
    { id: "mothers-day",     ar: "عيد الأم",    en: "Mother's Day" },
    { id: "friendship",      ar: "لصاحبتك",     en: "Friendship" },
    { id: "ramadan-eid",     ar: "رمضان والعيد",en: "Ramadan & Eid" },
    { id: "thank-you",       ar: "شكراً",       en: "Thank you" },
    { id: "just-because",    ar: "من غير مناسبة",en: "Just because" }
  ],

  governorates: [
    "القاهرة","الجيزة","الإسكندرية","القليوبية","الشرقية","الدقهلية","الغربية","المنوفية","البحيرة","كفر الشيخ",
    "دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان",
    "البحر الأحمر","مطروح","شمال سيناء","جنوب سيناء","الوادي الجديد"
  ]
};
