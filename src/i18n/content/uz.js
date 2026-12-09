// O'zbekcha (lotin) versiya. Kirill versiyasi shu fayldan avtomatik transliteratsiya qilinadi.
// Qoida: faqat tasdiqlangan faktlar (src/data/business.js va katalog). Narxlar ko'rsatilmaydi.
// TODO: ona tilida so'zlashuvchi muharrir tomonidan tekshirilsin.

const PRICE_ANSWER =
  "Narx qadoq va buyurtma hajmiga bog'liq. Amaldagi narxni menejer +998 (91) 303-47-77 telefoni orqali yoki shu sahifadagi forma orqali yuborilgan so'rovga javoban aytadi."
const DELIVERY_ANSWER =
  "Ha, Nukus bo'ylab buyurtma kuni yetkazib beramiz. Qoraqalpog'istonning boshqa tumanlariga yetkazib berish imkoniyati va shartlarini menejerdan aniqlang."

export default {
  ui: {
    nav: { catalog: 'Katalog', categories: 'Bo\'limlar', about: 'Biz haqimizda', partners: 'Hamkorlar', contact: 'Aloqa', write: 'Bizga yozing', mainMenu: 'Asosiy menyu', openMenu: 'Menyuni ochish', closeMenu: 'Menyuni yopish', home: 'bosh sahifaga', logoAlt: 'Legend Stroy — qurilish materiallari', language: 'Sayt tili' },
    hero: {
      h1: 'Nukusda qurilish materiallari',
      big1: 'QURILISHINGIZ',
      big2: 'UCHUN HAMMASI',
      text: "Biz sizga qurilish materiallarining barcha turlarini taklif qilamiz.",
      cta1: "Katalogni ko'rish →",
      cta2: "Biz bilan bog'lanish",
      stats: ['Mavjud tovarlar', 'Yil bozorda', 'Mijozlar'],
      images: [
        { label: "Bo'yoqlar", alt: "Ichki va tashqi ishlar uchun bo'yoq bankalari", badge: 'Mavjud' },
        { label: "G'isht", alt: "Ombordagi qurilish g'ishti" },
        { label: 'Asboblar', alt: 'Qurilish asboblari' },
        { label: 'Pardozlash', alt: 'Interyer uchun pardozlash materiallari', badge: 'Yangiliklar' },
      ],
    },
    features: [
      { num: '1000+', title: 'Tovar turlari', desc: 'Omborda doimiy mavjud' },
      { num: '1 kun', title: 'Yetkazib berish', desc: "Obyektga tezkor yetkazib berish" },
      { num: '100%', title: 'Sertifikatlash', desc: 'Barcha tovarlar sertifikatli' },
      { num: '10 yil', title: 'Tajriba', desc: 'Quruvchilar uchun ishonchli hamkor' },
    ],
    catalog: {
      label: 'Bizning tovarlar', title1: 'MAHSULOTLAR', title2: 'KATALOGI', cta: "Narxlarni so'rash →", filterAria: "Bo'limlar bo'yicha saralash", price: 'Narxini bilish',
      filters: { all: 'Barcha tovarlar', paint: "Bo'yoqlar va qoplamalar", masonry: 'Terish materiallari', hydro: 'Gidroizolyatsiya', fastener: 'Mahkamlagichlar' },
    },
    about: {
      label: 'Kompaniya haqida', title1: 'BIZ ISHONCHINGIZNI', title2: 'QURAMIZ',
      p1: "Legend Stroy — 2016-yildan beri Nukusdagi ishonchli qurilish materiallari yetkazib beruvchingiz. Butun Qoraqalpog'iston bo'ylab ishlab chiqaruvchilar bilan bevosita ishlaymiz.",
      p2: "10 000 m² maydonli omborimiz tovarlarning doimiy mavjudligini ta'minlaydi. Buyurtma kuni obyektga yetkazib beramiz.",
      list: [
        { title: 'Keng assortiment', desc: "Yetakchi brendlarning 800+ turdagi tovari doim mavjud" },
        { title: 'Sifat kafolati', desc: "Barcha tovarlar sertifikatlangan va kirish nazoratidan o'tadi" },
        { title: 'Tezkor yetkazib berish', desc: "O'z avtoparkimiz — shahar bo'ylab 2 soatda yetkazib berish" },
        { title: 'Ulgurji shartlar', desc: 'Qurilish kompaniyalari uchun maxsus narxlar va to\'lovni kechiktirish' },
      ],
      warehouse: 'Ombor', warehouseNum: '10 000', warehouseText: "m² — barcha tovarlar doimo mavjud",
      goods: 'Tovarlar', goodsText: 'turdagi tovar mavjud',
      delivery: 'Yetkazib berish', deliveryNum: '1 kun', deliveryText: "shahar bo'ylab eng qisqa muddat",
    },
    partners: {
      label: 'Hamkorlar', title1: 'ISHONCHLI', title2: 'HAMKORLAR',
      intro: "Yetakchi qurilish kompaniyalari bilan uzoq muddatli hamkorlik — obro'yimizning asosi.",
      items: [
        { type: 'Bosh pudratchi', name: 'СтройМастер', text: "Legend Stroy barcha obyektlarimizni kerakli xususiyatlarga ega materiallar bilan o'z vaqtida ta'minlaydi. 4 yildan beri ishonchli hamkor.", years: '4 yil', badge: 'Asosiy hamkor' },
        { type: 'Uy-joy qurilishi', name: 'НовоДом', text: "Keng assortiment, tezkor yetkazib berish va qulay to'lov shartlari — qurilish kompaniyasiga aynan kerakli narsa. Tavsiya qilamiz.", years: '3 yil', badge: 'Doimiy mijoz' },
        { type: 'Sanoat qurilishi', name: 'ПромБилд', text: "Ishlab chiqarish obyektlari uchun sanoat qoplamalari va maxsus mahkamlagichlar yetkazib berish bo'yicha hamkorlik qilamiz. Sifati yuqori.", years: '2 yil', badge: 'Rasmiy hamkor' },
      ],
    },
    contact: {
      label: 'Aloqa', title1: "BIZ BILAN", title2: "BOG'LANING",
      text: "Menejerimiz bir soat ichida javob beradi va kerakli materiallarni maqbul narxda tanlashga yordam beradi. Nukus bo'ylab qurilish materiallarini buyurtma kuni yetkazib beramiz.",
      phone: 'Telefon', email: 'Email', address: 'Manzil', hours: 'Ish vaqti',
      formTitle: 'Bizga yozing', name: 'Ism', namePh: 'Ismingiz', company: 'Kompaniya', companyPh: 'Nomi',
      phonePh: '+998 (__) ___-__-__', interest: 'Qiziqtiradi', choose: "Bo'limni tanlang", general: 'Umumiy savol',
      message: 'Xabar', messagePh: "So'rovingizni yozing...", send: 'Xabar yuborish →', sent: '✓ Xabar yuborildi!',
    },
    footer: { about: "Obyektga yetkazib berish bilan qurilish materiallarining keng assortimenti. 2016-yildan beri ishlaymiz.", nav: 'Navigatsiya', catalog: 'Katalog', aboutLink: 'Kompaniya haqida', partners: 'Hamkorlar', contacts: 'Aloqa', categories: "Bo'limlar", rights: 'Barcha huquqlar himoyalangan.', tagline: 'Qurilish materiallari — Nukus' },
    home: { catsLabel: "Bo'limlar", catsTitle: "Qurilish materiallari bo'limlari", catsIntro: "Har bir bo'lim haqida batafsil: assortiment, tanlash bo'yicha maslahatlar va ko'p beriladigan savollarga javoblar." },
    category: {
      call: "Qo'ng'iroq qilish:", requestPrice: "Narxini so'rash", factWarehouse: 'Nukusdagi ombor', factDeliveryNum: '1 kun', factDelivery: "shahar bo'ylab yetkazish", factSince: '', factMarket: '-yildan beri bozorda',
      catalogLabel: 'Katalog', catsTitle: "Qurilish materiallari bo'limlari", catsIntro: "Tovarlar, tanlash bo'yicha maslahatlar va ko'p beriladigan savollarga javoblarni ko'rish uchun bo'limni tanlang.",
      productsLabel: 'Tovarlar', benefitsLabel: 'Afzalliklar', usesFaqAria: "Qo'llanilishi va ko'p beriladigan savollar", usesLabel: "Qo'llanilishi", faqLabel: 'Savol-javob', faqTitle: "Ko'p beriladigan savollar",
      relatedLabel: "Shuningdek ko'ring", relatedTitle: "Boshqa bo'limlar", relatedBefore: "Do'konning barcha bo'limlari — ", relatedLink: 'Nukusda qurilish materiallari', relatedAfter: ' sahifasida.',
      more: 'Batafsil',
    },
    notFound: { title: 'Sahifa topilmadi', text: "Ehtimol, manzil xato terilgan yoki sahifa ko'chirilgan. Bosh sahifaga o'ting yoki quyidagi kerakli bo'limni tanlang.", home: 'Bosh sahifaga', all: 'Barcha qurilish materiallari' },
    breadcrumbs: { aria: "Navigatsiya yo'li", home: 'Bosh sahifa' },
  },

  homeMeta: {
    title: "Legend Stroy — Nukusda qurilish materiallari do'koni | Knauf",
    description:
      "Legend Stroy Nukusda: Knauf, gipsokarton, bo'yoqlar, suvoq, gidroizolyatsiya. 10 000 m² ombor, shahar bo'ylab buyurtma kuni yetkazib berish. Tel: +998 91 303-47-77",
  },
  notFoundMeta: {
    title: 'Sahifa topilmadi — Legend Stroy',
    description: "Bunday sahifa yo'q. Bosh sahifaga yoki Nukusdagi Legend Stroy qurilish materiallari katalogiga o'ting.",
  },

  business: {
    city: 'Nukus',
    street: "Qoraqalpog'istonning 60 yilligi ko'chasi, 17/1",
    addressFull: "Nukus sh., Qoraqalpog'istonning 60 yilligi ko'chasi, 17/1",
    region: "Qoraqalpog'iston Respublikasi",
    hours: 'Du–Ya: 09:00 — 18:00',
    warehouse: '10 000 m²',
    delivery: "Nukus bo'ylab buyurtma kuni yetkazib berish",
  },

  slugs: {
    'stroymaterialy-nukus': 'qurilish-materiallari-nukus',
    'knauf-nukus': 'knauf-nukus',
    'gipsokarton-nukus': 'gipsokarton-nukus',
    'kraska-nukus': 'boyoq-nukus',
    'gidroizolyatsiya-nukus': 'gidroizolyatsiya-nukus',
    'shtukaturka-nukus': 'suvoq-nukus',
  },

  categories: {
    'stroymaterialy-nukus': {
      cardTitle: 'Barcha qurilish materiallari',
      cardText: "Nukusdagi qurilish materiallari do'koni: barcha bo'limlar va brendlar",
      heroAlt: "Qurilish obyektidagi qurilish kaskasi va asboblar",
      meta: {
        title: "Nukusda qurilish materiallari — Legend Stroy do'konidan sotib oling",
        description:
          "Nukusdagi qurilish materiallari do'koni: Knauf, gipsokarton, bo'yoqlar, suvoq, gidroizolyatsiya. 10 000 m² ombor, shahar bo'ylab buyurtma kuni yetkazib berish.",
      },
      breadcrumb: 'Nukusda qurilish materiallari',
      eyebrow: "Qurilish materiallari do'koni",
      h1: 'Nukusda qurilish materiallari',
      lead: [
        "Legend Stroy — 2016-yildan beri ishlab kelayotgan Nukusdagi qurilish materiallari do'koni. Bizda ta'mirlash va qurilish uchun materiallarni sotib olish mumkin: gipsokarton va uning qismlari, suvoq va shpaklyovkalar, bo'yoq va gruntovkalar, gidroizolyatsiya, mahkamlagichlar va issiqlik izolyatsiyasi.",
        "Biz Knauf, Eleron, UNI, Alina Paint, Bianco va Sobsan brendlari bilan ishlaymiz. 10 000 m² maydonli omborimiz Nukusda joylashgan, shahar bo'ylab materiallarni buyurtma kuni yetkazib beramiz. Qurilish kompaniyalari uchun ulgurji shartlar amal qiladi.",
      ],
      productsTitle: 'Ommabop qurilish tovarlari',
      productsIntro: "Nukusda kvartira, uy va tijorat obyektlarini ta'mirlash uchun eng ko'p sotib olinadigan materiallar.",
      benefitsTitle: 'Nega qurilish materiallarini bizdan olishadi',
      benefits: [
        { title: '2016-yildan beri ishlaymiz', text: "10 yildan beri Nukusdagi xususiy mijozlar, ustalar brigadalari va qurilish kompaniyalariga qurilish materiallari yetkazib beramiz." },
        { title: '10 000 m² ombor', text: "Nukusdagi o'z omborimiz asosiy tovarlarni uzoq kutmasdan mavjud bo'lishini ta'minlaydi." },
        { title: 'Buyurtma kuni yetkazish', text: "Nukus bo'ylab materiallarni buyurtma bergan kuningizning o'zida obyektga olib boramiz." },
        { title: 'Ulgurji shartlar', text: "Qurilish kompaniyalari uchun — maxsus narxlar va to'lovni kechiktirish. Shartlar menejer bilan kelishiladi." },
      ],
      usesTitle: "Do'konimiz kimlar uchun",
      uses: [
        "Xususiy mijozlar uchun — kvartira, uy yoki dala hovli ta'miri",
        "Ta'mirlash va pardozlash brigadalari uchun",
        'Qurilish kompaniyalari va pudratchilar uchun',
        "Tijorat obyektlari uchun: ofislar, do'konlar, omborlar",
      ],
      faq: [
        { q: "Legend Stroy qurilish materiallari do'koni qayerda joylashgan?", a: "Do'kon manzili: Nukus sh., Qoraqalpog'istonning 60 yilligi ko'chasi, 17/1, Qoraqalpog'iston Respublikasi." },
        { q: "Do'kon qaysi vaqtda ishlaydi?", a: 'Har kuni, dushanbadan yakshanbagacha, 09:00 dan 18:00 gacha ishlaymiz.' },
        { q: 'Qurilish materiallarini yetkazib berish bormi?', a: DELIVERY_ANSWER },
        { q: 'Qurilish materiallari narxini qanday bilsa bo\'ladi?', a: "Narxlar ro'yxatini +998 (91) 303-47-77 telefoni, linad-nukus@mail.ru pochtasi yoki saytdagi forma orqali so'rang. Menejer materiallarni maqbul narxda tanlashga yordam beradi." },
      ],
    },
    'knauf-nukus': {
      cardTitle: 'Knauf',
      cardText: 'Knauf Rotband, gipsokarton, gruntovkalar, gidroizolyatsiya va issiqlik izolyatsiyasi',
      heroAlt: 'Devorga Knauf gipsli suvog\'ini surtish',
      meta: {
        title: 'Knauf Nukusda — Rotband, gipsokarton, gruntovka sotib olish',
        description:
          "Nukusda Knauf sotib oling: Rotband suvog'i, gipsokarton, Multigrund, Tiefengrund, Flächendicht, Knauf Insulation. Shahar bo'ylab buyurtma kuni yetkazib berish.",
      },
      breadcrumb: 'Knauf Nukusda',
      eyebrow: 'Knauf materiallari',
      h1: 'Knauf Nukusda',
      lead: [
        "Legend Stroy do'konida Nukusda Knauf materiallarini sotib olish mumkin: Rotband gipsli suvog'i, gipsokarton listlari, Multigrund va Tiefengrund gruntovkalari, Flächendicht gidroizolyatsiyasi, Knauf Insulation issiqlik izolyatsiyasi va mustahkamlovchi serpyanka lentasi.",
        "Knauf — nemis ildizlariga ega xalqaro qurilish materiallari ishlab chiqaruvchisi. Uning materiallari devorlarni tekislash, to'siq va shiftlarni montaj qilish, asosni tayyorlash va nam xonalarni himoyalash uchun ishlatiladi. 10 000 m² maydonli omborimiz Nukusda Knauf'ning asosiy tovarlarini doim saqlash imkonini beradi.",
      ],
      productsTitle: 'Katalogdagi Knauf materiallari',
      productsIntro: "Muayyan tovarning mavjudligi va qadog'ini menejerdan aniqlang — kerak bo'lsa, o'xshashini tanlab beramiz.",
      benefitsTitle: 'Nega Knauf tanlashadi',
      benefits: [
        { title: 'Mos keluvchi tizim', text: "Bitta ishlab chiqaruvchining grunti, suvog'i, gipsokartoni va lentasi birgalikda qo'llash uchun mo'ljallangan." },
        { title: 'Barcha bosqichlar uchun', text: "Asosni tayyorlash va tekislashdan gidroizolyatsiya va issiqlik izolyatsiyasigacha — materiallarni turli joylardan qidirmasdan." },
        { title: 'Nukusdagi ombor', text: "Knauf'ni Nukusda sotib oling: 10 000 m² ombor va shahar bo'ylab buyurtma kuni yetkazib berish." },
        { title: 'Tanlashda yordam', text: "Menejer obyektingiz uchun qaysi Knauf materiallari kerakligini va ularni qaysi tartibda qo'llashni maslahat beradi." },
      ],
      usesTitle: 'Knauf materiallari qayerda qo\'llaniladi',
      uses: [
        "Rotband gipsli suvog'i bilan devor va shiftlarni tekislash",
        "Gipsokartondan to'siqlar va osma shiftlar montaji",
        "Suvoq, shpaklyovka va bo'yashdan oldin asosni gruntlash",
        'Vannaxona va dush xonalarini gidroizolyatsiyalash',
        "To'siq va qavatlararo yopmalarning issiqlik va tovush izolyatsiyasi",
      ],
      faq: [
        { q: 'Nukusda Knauf qayerdan sotib olsa bo\'ladi?', a: "Legend Stroy do'konida: Nukus sh., Qoraqalpog'istonning 60 yilligi ko'chasi, 17/1. Har kuni 09:00 dan 18:00 gacha ishlaymiz. Kerakli tovar mavjudligini +998 (91) 303-47-77 telefoni orqali oldindan aniqlash mumkin." },
        { q: "Knauf Rotband suvog'i qancha turadi?", a: PRICE_ANSWER },
        { q: 'Knauf materiallarini yetkazib berish bormi?', a: DELIVERY_ANSWER },
        { q: 'Qurilish kompaniyalari bilan ishlaysizmi?', a: "Ha. Qurilish kompaniyalari uchun ulgurji shartlar — maxsus narxlar va to'lovni kechiktirish amal qiladi. Tafsilotlarni telefonda kelishamiz." },
      ],
    },
    'gipsokarton-nukus': {
      cardTitle: 'Gipsokarton',
      cardText: "Knauf listlari, UNI profillari, serpyanka va to'siqlar uchun issiqlik izolyatsiyasi",
      heroAlt: 'Gipsokarton listlarini metall karkasga montaj qilish',
      meta: {
        title: 'Gipsokarton Nukusda — Knauf GKL va UNI profillarini sotib olish',
        description:
          "Nukusda gipsokarton sotib oling: Knauf listlari, UNI profillari, serpyanka va to'siq hamda shiftlar montaji uchun hamma narsa. Shahar bo'ylab buyurtma kuni yetkazish.",
      },
      breadcrumb: 'Gipsokarton Nukusda',
      eyebrow: 'Gipsokarton va qismlari',
      h1: 'Gipsokarton Nukusda',
      lead: [
        "Nukusda gipsokartonni Legend Stroy do'konidan sotib olish mumkin. Katalogda — Knauf gipsokarton listlari va montaj uchun kerakli hamma narsa: UNI metall profillari, yo'naltiruvchi profillar, mustahkamlovchi serpyanka lentasi va to'siqlarning tovush izolyatsiyasi uchun Knauf Insulation bazalt paxtasi.",
        "Gipsokarton (GKL) — qurilish kartoni bilan qoplangan gips listi. Undan tez to'siqlar, osma shiftlar, qutilar va tokchalar yig'iladi, shuningdek devorlar uzoq \"ho'l\" ishlarsiz tekislanadi. Listlar, karkas va qismlarni bir joydan sotib olish mumkin.",
      ],
      productsTitle: 'Gipsokarton va montaj materiallari',
      productsIntro: "Mavjud list o'lchamlari va turlarini menejerdan aniqlang.",
      benefitsTitle: 'Gipsokartonning afzalliklari',
      benefits: [
        { title: 'Tez montaj', text: "Quruq texnologiya: to'siq va shiftlar suvoq qurishini kutmasdan yig'iladi." },
        { title: 'Tekis yuza', text: "Shpaklyovka, bo'yash, gulqog'oz yoki dekorativ pardozlash uchun tayyor asos." },
        { title: 'Tovush izolyatsiyasi', text: "Gipsokarton tovushni yutadi, bazalt paxta bilan birga esa xonalar orasidagi shovqinni sezilarli kamaytiradi." },
        { title: 'Karkas uchun hammasi', text: "Ruxlangan po'latdan UNI profillari, yo'naltiruvchilar va serpyanka — bitta do'konda." },
      ],
      usesTitle: 'Gipsokarton qayerda qo\'llaniladi',
      uses: [
        "Kvartira, uy va ofislardagi xonalararo to'siqlar",
        "Osma va ko'p bosqichli shiftlar",
        'Devorlarni qoplash va tekislash',
        "Kommunikatsiyalar uchun qutilar, tokchalar va dekorativ konstruksiyalar",
      ],
      faq: [
        { q: 'Vannaxona uchun qanday gipsokarton tanlash kerak?', a: "Nam xonalar uchun odatda namlikka chidamli gipsokarton ishlatiladi va u qo'shimcha ravishda gidroizolyatsiya, masalan Knauf Flächendicht bilan himoyalanadi. Namlikka chidamli listlar mavjudligini menejerdan aniqlang." },
        { q: 'Gipsokarton montaji uchun qanday profillar kerak?', a: "Karkas konturni belgilovchi P-shaklidagi yo'naltiruvchi profillar hamda shift yoki devor profillaridan yig'iladi. Qalinligi 0,4–0,6 mm bo'lgan ruxlangan po'latdan UNI profillari katalogimizda bor." },
        { q: 'Nukusda gipsokarton qancha turadi?', a: PRICE_ANSWER },
        { q: 'Gipsokartonni yetkazib berishga buyurtma qilsa bo\'ladimi?', a: DELIVERY_ANSWER },
      ],
    },
    'kraska-nukus': {
      cardTitle: "Bo'yoqlar",
      cardText: 'Alina Paint, dekorativ Bianco va Sobsan, Knauf gruntovkalari',
      heroAlt: "Devor uchun interyer bo'yog'i bankalari",
      meta: {
        title: "Bo'yoq Nukusda — Alina Paint, Bianco va gruntovkalar sotib olish",
        description:
          "Nukusda bo'yoq sotib oling: Alina Paint akril bo'yoqlari, dekorativ Bianco Ottocento, Sobsan suvog'i, Knauf gruntovkalari. Shahar bo'ylab buyurtma kuni yetkazib berish.",
      },
      breadcrumb: "Bo'yoq Nukusda",
      eyebrow: "Bo'yoqlar va qoplamalar",
      h1: "Bo'yoq Nukusda",
      lead: [
        "Legend Stroy'da Nukusda ichki va tashqi ishlar uchun bo'yoq sotib olish mumkin. Katalogda — Alina Paint akril va suv-emulsiya bo'yoqlari, baxmal yoki ipak effektli Bianco Ottocento dekorativ bo'yog'i, travertin ko'rinishidagi Sobsan dekorativ suvog'i va devorlarni tayyorlash uchun Knauf gruntovkalari.",
        "Bo'yalgan yuzaning uzoq xizmat qilishi ko'p jihatdan asosning tayyorlanishiga bog'liq. Shuning uchun bo'yoq bilan birga gruntovka ham tanlash kerak: Multigrund asosning shimuvchanligini kamaytiradi, Tiefengrund esa uvalanuvchi yuzalarni mustahkamlaydi va yopishqoqlikni yaxshilaydi.",
      ],
      productsTitle: "Katalogdagi bo'yoq va gruntovkalar",
      productsIntro: "Ranglar, idish hajmlari va rang berish (kolerovka) imkoniyatini menejerdan aniqlang.",
      benefitsTitle: "Bo'yoq tanlashda nima muhim",
      benefits: [
        { title: 'Interyer va fasad uchun', text: "Alina Paint tarkiblari ichki va tashqi ishlar uchun mos, yaxshi qoplaydi va rangini yo'qotmaydi." },
        { title: 'Dekorativ effektlar', text: "Bianco Ottocento baxmal yoki ipak effektini, Sobsan esa tabiiy travertin toshi fakturasini yaratadi." },
        { title: 'Asosni tayyorlash', text: "Knauf gruntovkalari devorlarning shimuvchanligini tenglashtiradi va bo'yoqning tekis yotishiga yordam beradi." },
        { title: 'Vazifaga qarab tanlash', text: "Oshxona, bolalar xonasi, yo'lak yoki fasad uchun qaysi bo'yoq mos kelishini maslahat beramiz." },
      ],
      usesTitle: "Bo'yoqlarimiz qayerda qo'llaniladi",
      uses: [
        "Kvartira, uy va ofislarda devor va shiftlarni bo'yash",
        "Tashqi ishlar va fasadlarni bo'yash",
        "Mehmonxona, yotoqxona va tijorat interyerlarini dekorativ pardozlash",
        "Bo'yashdan oldin devorlarni gruntlash",
      ],
      faq: [
        { q: "Kvartiradagi devorlar uchun qanday bo'yoq tanlash kerak?", a: "Turar joy xonalari uchun ekologik akril va suv-emulsiya bo'yoqlari, masalan Alina Paint mos keladi. Baxmal yoki ipak effekti kerak bo'lsa, Bianco Ottocento'ga e'tibor bering." },
        { q: "Bo'yashdan oldin gruntovka kerakmi?", a: "Ha, gruntovka asosning shimuvchanligini tenglashtiradi va bo'yoqning devorga yopishishini yaxshilaydi. Ko'pchilik asoslar uchun Knauf Multigrund, zaif va uvalanuvchi asoslar uchun Tiefengrund mos keladi." },
        { q: "Nukusda bo'yoq qancha turadi?", a: PRICE_ANSWER },
        { q: "Bo'yoqni yetkazib berish bormi?", a: DELIVERY_ANSWER },
      ],
    },
    'gidroizolyatsiya-nukus': {
      cardTitle: 'Gidroizolyatsiya',
      cardText: 'Vannaxona va dush uchun Knauf Flächendicht, asos uchun gruntovkalar',
      heroAlt: 'Nam xonada gidroizolyatsiya surtish',
      meta: {
        title: 'Gidroizolyatsiya Nukusda — Knauf Flächendicht | Legend Stroy',
        description:
          "Nukusda qurilish gidroizolyatsiyasi: vannaxona va dush uchun Knauf Flächendicht, asosni tayyorlash uchun Tiefengrund gruntovkasi. Buyurtma kuni yetkazib berish.",
      },
      breadcrumb: 'Gidroizolyatsiya Nukusda',
      eyebrow: 'Gidroizolyatsiya materiallari',
      h1: 'Gidroizolyatsiya Nukusda',
      lead: [
        "Nukusda qurilish gidroizolyatsiyasini Legend Stroy do'konidan sotib olish mumkin. Nam xonalar uchun Knauf Flächendicht'ni taklif qilamiz — vannaxona va dush xonalari uchun gidroizolyatsiya, u namlikka sezgir gips va gipsokarton asoslarini himoya qiladi.",
        "Gidroizolyatsiyani surtishdan oldin asosni tayyorlash kerak: tozalash va gruntlash. Buning uchun chuqur singuvchi Knauf Tiefengrund gruntovkasi mos keladi — u yuzani mustahkamlaydi va keyingi qatlamning yopishishini yaxshilaydi.",
      ],
      productsTitle: 'Gidroizolyatsiya va asosni tayyorlash',
      productsIntro: "Poydevor, tom yoki basseyn uchun gidroizolyatsiya kerakmi? Menejerdan so'rang — mavjudligi bo'yicha maslahat beramiz.",
      benefitsTitle: 'Gidroizolyatsiya nima uchun kerak',
      benefits: [
        { title: 'Oqishdan himoya', text: "Gidroizolyatsiya qatlami suvning devor, yopma va pastdagi qo'shnilarga o'tishiga yo'l qo'ymaydi." },
        { title: 'Pardozni saqlash', text: "Namlanishi mumkin bo'lgan joylarda gipsli suvoq va gipsokartonni himoya qiladi." },
        { title: 'Knauf bilan mos', text: "Flächendicht gips va gipsokarton asoslarda qo'llash uchun mo'ljallangan." },
        { title: "To'g'ri tayyorlash", text: "Tiefengrund gruntovkasi gidroizolyatsiya surtishdan oldin asosni mustahkamlaydi." },
      ],
      usesTitle: 'Gidroizolyatsiya qayerda kerak',
      uses: [
        'Vannaxona va sanuzellar',
        'Dush zonalari va poddonlar',
        'Nam xonalarda kafel ostidagi devor va pollar',
        "Namlanish zonalarida gipsokarton va gipsli suvoqni himoyalash",
      ],
      faq: [
        { q: 'Kvartirada gidroizolyatsiya qayerda kerak?', a: "Avvalo vannaxona, dush va sanuzelda: polda, pol bilan devor tutashgan joylarda va suv tegadigan zonadagi devorlarda." },
        { q: 'Gidroizolyatsiyani gipsokartonga surtsa bo\'ladimi?', a: "Ha. Knauf Flächendicht jumladan namlikka sezgir gips va gipsokarton asoslarini himoyalash uchun mo'ljallangan." },
        { q: 'Gidroizolyatsiyadan oldin gruntovka kerakmi?', a: "Ha, asosni tozalash va gruntlash kerak. Buning uchun chuqur singuvchi Knauf Tiefengrund gruntovkasi mos keladi." },
        { q: 'Gidroizolyatsiya qancha turadi?', a: PRICE_ANSWER },
      ],
    },
    'shtukaturka-nukus': {
      cardTitle: 'Suvoq',
      cardText: "Gipsli Knauf Rotband, Eleron shpaklyovkasi, dekorativ Sobsan",
      heroAlt: 'Dekorativ suvoq bilan pardozlangan devor',
      meta: {
        title: "Suvoq Nukusda — Knauf Rotband, Eleron, Sobsan sotib olish",
        description:
          "Nukusda suvoq sotib oling: gipsli Knauf Rotband, Eleron shpaklyovkasi, travertin ko'rinishidagi dekorativ Sobsan. 10 000 m² ombor, buyurtma kuni yetkazib berish.",
      },
      breadcrumb: 'Suvoq Nukusda',
      eyebrow: 'Suvoq va shpaklyovkalar',
      h1: 'Suvoq Nukusda',
      lead: [
        "Nukusda suvoqni Legend Stroy do'konidan sotib olish mumkin. Katalogda — devor va shiftlarni tekislash uchun universal Knauf Rotband gipsli suvog'i, yakuniy pardozlash uchun Eleron gipsli shpaklyovkasi va travertin ko'rinishidagi Sobsan dekorativ suvog'i.",
        "Gipsli suvoqlar xonalar ichida qo'llaniladi: ular tekis silliq yuza beradi, uni ko'pincha qo'shimcha shpaklyovka qilish shart emas. Tabiiy tosh fakturali fasad va interyerlar uchun Sobsan dekorativ suvog'i mos keladi.",
      ],
      productsTitle: 'Katalogdagi suvoq va shpaklyovkalar',
      productsIntro: "Qadoq va mavjudligini menejerdan aniqlang — kerakli miqdorni hisoblashga yordam beramiz.",
      benefitsTitle: 'Suvoqlarimizning afzalliklari',
      benefits: [
        { title: 'Tekis devorlar', text: "Rotband devor va shiftlarni tekislaydi va pardozlash uchun silliq yuza beradi." },
        { title: 'Yakuniy pardoz', text: "Mayda fraksiyali Eleron shpaklyovkasi bo'yoq va gulqog'oz uchun mutlaqo silliq asos yaratadi." },
        { title: 'Dekorativ fakturalar', text: "Sobsan travertin tabiiy toshga o'xshatadi va fasad hamda interyerlar uchun mos." },
        { title: 'Asosni tayyorlash', text: "Knauf Tiefengrund gruntovkasi suvoqning devorga yopishishini yaxshilaydi." },
      ],
      usesTitle: 'Suvoq qayerda qo\'llaniladi',
      uses: [
        "Turar joy va ofis xonalarida devor va shiftlarni tekislash",
        "Devorlarni bo'yash, gulqog'oz va dekorativ pardozlash uchun tayyorlash",
        "Toza pardozdan oldin yakuniy shpaklyovka",
        "Fasad va interyerlarni tosh ko'rinishida dekorativ pardozlash",
      ],
      faq: [
        { q: 'Suvoq shpaklyovkadan nimasi bilan farq qiladi?', a: "Suvoq sezilarli notekisliklarni tekislash uchun qalinroq qatlamda surtiladi. Shpaklyovka esa bo'yash yoki gulqog'oz oldidan yakuniy silliqlash uchun yupqa qatlamda surtiladi." },
        { q: 'Rotband\'ni nam xonalarda ishlatsa bo\'ladimi?', a: "Gipsli suvoqlar namligi me'yoriy bo'lgan xonalar uchun mo'ljallangan. Suv bevosita tegadigan zonalarda ularning ustidan gidroizolyatsiya qo'llaniladi. Sizning holatingizga qaysi material mosligini menejerdan aniqlang." },
        { q: 'Qancha suvoq kerak bo\'ladi?', a: "Sarf maydon va qatlam qalinligiga bog'liq. Menejerga xona o'lchamlari va notekisliklar haqida ayting — u miqdorni hisoblashga yordam beradi." },
        { q: 'Nukusda suvoq qancha turadi?', a: PRICE_ANSWER },
      ],
    },
  },

  products: {
    p1: { badge: 'Terish', newBadge: 'Xit', name: 'Rotband', alt: "Knauf Rotband gipsli suvog'i", desc: "Xona ichida devor va shiftlarni tekislash uchun universal gipsli suvoq. Ko'pincha qo'shimcha shpaklyovka talab qilmaydigan silliq yuza beradi." },
    p2: { badge: 'Terish', name: 'Gipsli shpaklyovka', alt: 'Eleron gipsli shpaklyovkasi', desc: "Quruq xonalarni ichki pardozlash uchun mayda fraksiyali material. Bo'yoq, gulqog'oz yoki dekorativ suvoq uchun mutlaqo silliq devor va shiftlar yaratadi." },
    p3: { badge: 'Terish', name: "Gipsli quyma pol", alt: "Eleron gipsli quyma poli", desc: "Yuqori mustahkam va yeyilishga chidamli quyma pol. Katta yuklamalarga bardosh beradi, odam ko'p yuradigan xonalar uchun mos." },
    p4: { badge: 'Terish', name: 'Gipsokarton list', alt: 'Knauf gipsokarton listi', desc: "Devorlar, to'siqlar va dekorativ konstruksiyalarni qoplash uchun qurilish-pardozlash materiali. Tovushni yutadi." },
    p5: { badge: "Bo'yoqlar", name: 'Multigrund', alt: 'Knauf Multigrund universal gruntovkasi', desc: "Beton, g'isht, gips va sement yuzalarni ishlash uchun universal gruntovka. Asosning shimuvchanligini kamaytiradi." },
    p6: { badge: "Bo'yoqlar", name: 'Tiefengrund', alt: 'Knauf Tiefengrund chuqur singuvchi gruntovkasi', desc: "Bug' o'tkazuvchi chuqur singuvchi gruntovka. Uvalanuvchi yuzalarni mustahkamlaydi, shpaklyovka va bo'yashdan oldin yopishqoqlikni yaxshilaydi." },
    p7: { badge: 'Gidroizolyatsiya', name: 'Flächendicht', alt: 'Nam xonalar uchun Knauf Flächendicht gidroizolyatsiyasi', desc: "Nam xonalar — vannaxona va dushlar uchun gidroizolyatsiya. Namlikka sezgir gips va gipsokarton asoslarini himoya qiladi." },
    p8: { badge: 'Mahkamlagich', name: 'Gipsokarton uchun profil', alt: 'Gipsokarton uchun UNI metall profili', desc: "Karkas montaji uchun ruxlangan po'latdan metall elementlar. Qalinligi 0.4–0.6 mm, shift, devor va burchak turlariga bo'linadi." },
    p9: { badge: 'Mahkamlagich', name: "Yo'naltiruvchi profillar", alt: "Karkas uchun UNI yo'naltiruvchi profillari", desc: "Devor va shiftlarning qattiq karkasini hosil qilish uchun ruxlangan P-shakldagi profillar. Tekislikni belgilaydi va yuklamani taqsimlaydi." },
    p10: { badge: 'Terish', newBadge: 'Yangi', name: 'Knauf Insulation bazalt paxtasi', alt: 'Issiqlik izolyatsiyasi — Knauf Insulation bazalt paxtasi', desc: "ECOSE® texnologiyasi bo'yicha tog' jinslaridan tayyorlangan yuqori samarali ekologik issiqlik izolyatsiyasi. Issiqlik va shovqin izolyatsiyasini ta'minlaydi." },
    p11: { badge: 'Mahkamlagich', name: 'Knauf serpyankasi', alt: 'Knauf mustahkamlovchi serpyanka lentasi', desc: "O'zi yopishadigan qatlamli shisha toladan mustahkamlovchi lenta. Konstruksiyalarning birikmalari va burchaklarida shpaklyovka yorilishining oldini oladi." },
    p12: { badge: "Bo'yoqlar", name: "Alina Paint bo'yog'i", alt: "Alina Paint akril bo'yog'i", desc: "Ichki va tashqi ishlar uchun ekologik akril va suv-emulsiya tarkiblari. Yaxshi qoplaydi va rangini yo'qotmaydi." },
    p13: { badge: "Bo'yoqlar", newBadge: 'Yangi', name: 'Bianco Ottocento', alt: "Bianco Ottocento dekorativ bo'yog'i", desc: "Baxmal yoki ipak effektli bug' o'tkazuvchi bo'yoq. Turli yorug'likda tusini o'zgartirib, hashamatli velyur matoga o'xshaydi." },
    p14: { badge: "Bo'yoqlar", name: 'Sobsan travertin', alt: 'Sobsan travertin dekorativ suvog\'i', desc: "Tabiiy travertin toshiga o'xshatish uchun dekorativ suvoq. Fasad va interyerlar uchun mos, bug' o'tkazuvchanligi yuqori va uzoq xizmat qiladi." },
  },
}
