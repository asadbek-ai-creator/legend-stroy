// Qaraqalpaqsha (latın) versiya. Kirill versiyası usı fayldan avtomat transliteraciya etiledi.
// Qaǵıyda: tek tastıyıqlanǵan faktler (src/data/business.js hám katalog). Bahalar kórsetilmeydi.
// TODO: ana tilinde sóylewshi redaktor tárepinen tekserilsin.

const PRICE_ANSWER =
  'Baha qadaqlawǵa hám buyırtpa kólemine baylanıslı. Házirgi bahanı menedjer +998 (91) 303-47-77 telefonı arqalı yamasa usı bettegi forma arqalı jiberilgen sorawǵa juwap retinde aytadı.'
const DELIVERY_ANSWER =
  'Awa, Nókis boyınsha buyırtpa kúni jetkerip beremiz. Qaraqalpaqstannıń basqa rayonlarına jetkerip beriw múmkinshiligin hám shártlerin menedjerden anıqlań.'

export default {
  ui: {
    nav: { catalog: 'Katalog', categories: 'Bólimler', about: 'Biz haqqımızda', partners: 'Sherikler', contact: 'Baylanıs', write: 'Bizge jazıń', mainMenu: 'Tiykarǵı menyu', openMenu: 'Menyunı ashıw', closeMenu: 'Menyunı jabıw', home: 'bas betke', logoAlt: 'Legend Stroy — qurılıs materialları', language: 'Sayt tili' },
    hero: {
      h1: 'Nókiste qurılıs materialları',
      big1: 'QURÍLÍSÍŃÍZ',
      big2: 'USHÍN BÁRI',
      text: 'Biz sizge qurılıs materiallarınıń barlıq túrlerin usınamız.',
      cta1: 'Katalogtı kóriw →',
      cta2: 'Biz benen baylanısıw',
      stats: ['Bar tovarlar', 'Jıl bazarda', 'Klientler'],
      images: [
        { label: 'Boyawlar', alt: 'Ishki hám sırtqı jumıslar ushın boyaw bankaları', badge: 'Bar' },
        { label: 'Kirpish', alt: 'Skladtaǵı qurılıs kirpishi' },
        { label: 'Ásbaplar', alt: 'Qurılıs ásbapları' },
        { label: 'Pardozlaw', alt: 'Interyer ushın pardozlaw materialları', badge: 'Jańalıqlar' },
      ],
    },
    features: [
      { num: '1000+', title: 'Tovar túrleri', desc: 'Skladta turaqlı bar' },
      { num: '1 kún', title: 'Jetkerip beriw', desc: 'Obyektke tez jetkerip beriw' },
      { num: '100%', title: 'Sertifikatlaw', desc: 'Barlıq tovarlar sertifikatlı' },
      { num: '10 jıl', title: 'Tájiriybe', desc: 'Quruwshılar ushın isenimli sherik' },
    ],
    catalog: {
      label: 'Biziń tovarlar', title1: 'ÓNIMLER', title2: 'KATALOGÍ', cta: 'Bahalardı sorań →', filterAria: 'Bólimler boyınsha saralaw', price: 'Bahasın biliw',
      filters: { all: 'Barlıq tovarlar', paint: 'Boyawlar hám qaplamalar', masonry: 'Órim materialları', hydro: 'Gidroizolyaciya', fastener: 'Bekitkishler' },
    },
    about: {
      label: 'Kompaniya haqqında', title1: 'BIZ ISENIMIŃIZDI', title2: 'QURAMÍZ',
      p1: 'Legend Stroy — 2016-jıldan berli Nókistegi isenimli qurılıs materialların jetkerip beriwshińiz. Pútkil Qaraqalpaqstan boyınsha islep shıǵarıwshılar menen tikkeley isleymiz.',
      p2: '10 000 m² maydanlı skladımız tovarlardıń turaqlı bar bolıwın támiyinleydi. Buyırtpa kúni obyektke jetkerip beremiz.',
      list: [
        { title: 'Keń assortiment', desc: 'Jetekshi brendlerdiń 800+ túrdegi tovarı ádette bar' },
        { title: 'Sapa kepilligi', desc: 'Barlıq tovarlar sertifikatlanǵan hám kiris qadaǵalawınan ótedi' },
        { title: 'Tez jetkerip beriw', desc: 'Óz avtoparkimiz — qala boyınsha 2 saatta jetkerip beriw' },
        { title: 'Kóterme shártler', desc: 'Qurılıs kompaniyaları ushın arnawlı bahalar hám tólemdi keyinge qaldırıw' },
      ],
      warehouse: 'Sklad', warehouseNum: '10 000', warehouseText: 'm² — barlıq tovarlar turaqlı bar',
      goods: 'Tovarlar', goodsText: 'túrdegi tovar bar',
      delivery: 'Jetkerip beriw', deliveryNum: '1 kún', deliveryText: 'qala boyınsha eń qısqa múddet',
    },
    partners: {
      label: 'Sherikler', title1: 'ISENIMLI', title2: 'SHERIKLER',
      intro: 'Jetekshi qurılıs kompaniyaları menen uzaq múddetli sheriklik — abıroyımızdıń tiykarı.',
      items: [
        { type: 'Bas podryadshı', name: 'СтройМастер', text: 'Legend Stroy barlıq obyektlerimizdi kerekli qásiyetlerge iye materiallar menen óz waqtında támiyinleydi. 4 jıldan berli isenimli sherik.', years: '4 jıl', badge: 'Tiykarǵı sherik' },
        { type: 'Turaq jay qurılısı', name: 'НовоДом', text: 'Keń assortiment, tez jetkerip beriw hám qolaylı tólem shártleri — qurılıs kompaniyasına dál kerekli nárse. Usınamız.', years: '3 jıl', badge: 'Turaqlı klient' },
        { type: 'Sanaat qurılısı', name: 'ПромБилд', text: 'Islep shıǵarıw obyektleri ushın sanaat qaplamaların hám arnawlı bekitkishlerdi jetkerip beriw boyınsha birge isleymiz. Sapası joqarı.', years: '2 jıl', badge: 'Rásmiy sherik' },
      ],
    },
    contact: {
      label: 'Baylanıs', title1: 'BIZ BENEN', title2: 'BAYLANÍSÍŃ',
      text: 'Menedjerimiz bir saat ishinde juwap beredi hám kerekli materiallardı maqul bahada tańlawǵa járdem beredi. Nókis boyınsha qurılıs materialların buyırtpa kúni jetkerip beremiz.',
      phone: 'Telefon', email: 'Email', address: 'Mánzil', hours: 'Jumıs waqtı',
      formTitle: 'Bizge jazıń', name: 'Atı', namePh: 'Atıńız', company: 'Kompaniya', companyPh: 'Atawı',
      phonePh: '+998 (__) ___-__-__', interest: 'Qızıqtıradı', choose: 'Bólimdi tańlań', general: 'Ulıwma soraw',
      message: 'Xabar', messagePh: 'Sorawıńızdı jazıń...', send: 'Xabar jiberiw →', sent: '✓ Xabar jiberildi!',
    },
    footer: { about: 'Obyektke jetkerip beriw menen qurılıs materiallarınıń keń assortimenti. 2016-jıldan berli isleymiz.', nav: 'Navigaciya', catalog: 'Katalog', aboutLink: 'Kompaniya haqqında', partners: 'Sherikler', contacts: 'Baylanıs', categories: 'Bólimler', rights: 'Barlıq huqıqlar qorǵalǵan.', tagline: 'Qurılıs materialları — Nókis' },
    home: { catsLabel: 'Bólimler', catsTitle: 'Qurılıs materialları bólimleri', catsIntro: 'Hár bir bólim haqqında tolıǵıraq: assortiment, tańlaw boyınsha másláhátler hám jiyi beriletuǵın sorawlarǵa juwaplar.' },
    category: {
      call: 'Qońıraw etiw:', requestPrice: 'Bahasın sorań', factWarehouse: 'Nókistegi sklad', factDeliveryNum: '1 kún', factDelivery: 'qala boyınsha jetkeriw', factSince: '', factMarket: '-jıldan berli bazarda',
      catalogLabel: 'Katalog', catsTitle: 'Qurılıs materialları bólimleri', catsIntro: 'Tovarlardı, tańlaw boyınsha másláhátlerdi hám jiyi beriletuǵın sorawlarǵa juwaplardı kóriw ushın bólimdi tańlań.',
      productsLabel: 'Tovarlar', benefitsLabel: 'Artıqmashılıqlar', usesFaqAria: 'Qollanılıwı hám jiyi beriletuǵın sorawlar', usesLabel: 'Qollanılıwı', faqLabel: 'Soraw-juwap', faqTitle: 'Jiyi beriletuǵın sorawlar',
      relatedLabel: 'Sonday-aq kóriń', relatedTitle: 'Basqa bólimler', relatedBefore: 'Dúkannıń barlıq bólimleri — ', relatedLink: 'Nókiste qurılıs materialları', relatedAfter: ' betinde.',
      more: 'Tolıǵıraq',
    },
    notFound: { title: 'Bet tabılmadı', text: 'Múmkin, mánzil qáte terilgen yamasa bet kóshirilgen. Bas betke ótiń yamasa tómendegi kerekli bólimdi tańlań.', home: 'Bas betke', all: 'Barlıq qurılıs materialları' },
    breadcrumbs: { aria: 'Navigaciya jolı', home: 'Bas bet' },
  },

  homeMeta: {
    title: 'Legend Stroy — Nókiste qurılıs materialları dúkanı | Knauf',
    description:
      'Legend Stroy Nókiste: Knauf, gipsokarton, boyawlar, suwaq, gidroizolyaciya. 10 000 m² sklad, qala boyınsha buyırtpa kúni jetkerip beriw. Tel: +998 91 303-47-77',
  },
  notFoundMeta: {
    title: 'Bet tabılmadı — Legend Stroy',
    description: 'Bunday bet joq. Bas betke yamasa Nókistegi Legend Stroy qurılıs materialları katalogına ótiń.',
  },

  business: {
    city: 'Nókis',
    street: 'Qaraqalpaqstannıń 60 jıllıǵı kóshesi, 17/1',
    addressFull: 'Nókis q., Qaraqalpaqstannıń 60 jıllıǵı kóshesi, 17/1',
    region: 'Qaraqalpaqstan Respublikası',
    hours: 'Dú–Ek: 09:00 — 18:00',
    warehouse: '10 000 m²',
    delivery: 'Nókis boyınsha buyırtpa kúni jetkerip beriw',
  },

  slugs: {
    'stroymaterialy-nukus': 'qurilis-materiallari-nokis',
    'knauf-nukus': 'knauf-nokis',
    'gipsokarton-nukus': 'gipsokarton-nokis',
    'kraska-nukus': 'boyaw-nokis',
    'gidroizolyatsiya-nukus': 'gidroizolyaciya-nokis',
    'shtukaturka-nukus': 'suwaq-nokis',
  },

  categories: {
    'stroymaterialy-nukus': {
      cardTitle: 'Barlıq qurılıs materialları',
      cardText: 'Nókistegi qurılıs materialları dúkanı: barlıq bólimler hám brendler',
      heroAlt: 'Qurılıs obyektindegi qurılıs kaskası hám ásbaplar',
      meta: {
        title: 'Nókiste qurılıs materialları — Legend Stroy dúkanınan satıp alıń',
        description:
          'Nókistegi qurılıs materialları dúkanı: Knauf, gipsokarton, boyawlar, suwaq, gidroizolyaciya. 10 000 m² sklad, qala boyınsha buyırtpa kúni jetkerip beriw.',
      },
      breadcrumb: 'Nókiste qurılıs materialları',
      eyebrow: 'Qurılıs materialları dúkanı',
      h1: 'Nókiste qurılıs materialları',
      lead: [
        'Legend Stroy — 2016-jıldan berli islep kiyatırǵan Nókistegi qurılıs materialları dúkanı. Bizde remont hám qurılıs ushın materiallardı satıp alıwǵa boladı: gipsokarton hám onıń bólekleri, suwaq hám shpaklyovkalar, boyaw hám gruntovkalar, gidroizolyaciya, bekitkishler hám jılılıq izolyaciyası.',
        'Biz Knauf, Eleron, UNI, Alina Paint, Bianco hám Sobsan brendleri menen isleymiz. 10 000 m² maydanlı skladımız Nókiste jaylasqan, qala boyınsha materiallardı buyırtpa kúni jetkerip beremiz. Qurılıs kompaniyaları ushın kóterme shártler ámel etedi.',
      ],
      productsTitle: 'Talaptaǵı qurılıs tovarları',
      productsIntro: 'Nókiste kvartira, úy hám kommerciyalıq obyektlerdi remontlaw ushın eń kóp satıp alınatuǵın materiallar.',
      benefitsTitle: 'Nege qurılıs materialların bizden aladı',
      benefits: [
        { title: '2016-jıldan berli isleymiz', text: '10 jıldan berli Nókistegi jeke klientlerge, ustalar brigadalarına hám qurılıs kompaniyalarına qurılıs materialların jetkerip beremiz.' },
        { title: '10 000 m² sklad', text: 'Nókistegi óz skladımız tiykarǵı tovarlardıń uzaq kútpey-aq bar bolıwın támiyinleydi.' },
        { title: 'Buyırtpa kúni jetkeriw', text: 'Nókis boyınsha materiallardı buyırtpa bergen kúnińizdiń ózinde obyektke alıp baramız.' },
        { title: 'Kóterme shártler', text: 'Qurılıs kompaniyaları ushın — arnawlı bahalar hám tólemdi keyinge qaldırıw. Shártler menedjer menen kelisiledi.' },
      ],
      usesTitle: 'Dúkanımız kimler ushın',
      uses: [
        'Jeke klientler ushın — kvartira, úy yamasa dacha remontı',
        'Remont hám pardozlaw brigadaları ushın',
        'Qurılıs kompaniyaları hám podryadshılar ushın',
        'Kommerciyalıq obyektler ushın: keńseler, dúkanlar, skladlar',
      ],
      faq: [
        { q: 'Legend Stroy qurılıs materialları dúkanı qay jerde jaylasqan?', a: 'Dúkan mánzili: Nókis q., Qaraqalpaqstannıń 60 jıllıǵı kóshesi, 17/1, Qaraqalpaqstan Respublikası.' },
        { q: 'Dúkan qaysı waqıtta isleydi?', a: 'Hár kúni, dúyshembiden ekshembige shekem, 09:00 den 18:00 ge shekem isleymiz.' },
        { q: 'Qurılıs materialların jetkerip beriw bar ma?', a: DELIVERY_ANSWER },
        { q: 'Qurılıs materiallarınıń bahasın qalay biliwge boladı?', a: 'Bahalar dizimin +998 (91) 303-47-77 telefonı, linad-nukus@mail.ru pochtası yamasa sayttaǵı forma arqalı sorań. Menedjer materiallardı maqul bahada tańlawǵa járdem beredi.' },
      ],
    },
    'knauf-nukus': {
      cardTitle: 'Knauf',
      cardText: 'Knauf Rotband, gipsokarton, gruntovkalar, gidroizolyaciya hám jılılıq izolyaciyası',
      heroAlt: 'Diywalǵa Knauf gipsli suwaǵın jaǵıw',
      meta: {
        title: 'Knauf Nókiste — Rotband, gipsokarton, gruntovka satıp alıw',
        description:
          'Nókiste Knauf satıp alıń: Rotband suwaǵı, gipsokarton, Multigrund, Tiefengrund, Flächendicht, Knauf Insulation. Qala boyınsha buyırtpa kúni jetkerip beriw.',
      },
      breadcrumb: 'Knauf Nókiste',
      eyebrow: 'Knauf materialları',
      h1: 'Knauf Nókiste',
      lead: [
        'Legend Stroy dúkanında Nókiste Knauf materialların satıp alıwǵa boladı: Rotband gipsli suwaǵı, gipsokarton listleri, Multigrund hám Tiefengrund gruntovkaları, Flächendicht gidroizolyaciyası, Knauf Insulation jılılıq izolyaciyası hám bekkemlewshi serpyanka lentası.',
        'Knauf — nemis tamırlarına iye xalıqaralıq qurılıs materialların islep shıǵarıwshı. Onıń materialları diywallardı tegislew, perdeler hám potoloklardı montajlaw, tiykardı tayarlaw hám ızǵar bólmelerdi qorǵaw ushın qollanıladı. 10 000 m² maydanlı skladımız Nókiste Knauf tiykarǵı tovarların turaqlı saqlawǵa múmkinshilik beredi.',
      ],
      productsTitle: 'Katalogtaǵı Knauf materialları',
      productsIntro: 'Belgili bir tovardıń bar ekenligin hám qadaqlawın menedjerden anıqlań — kerek bolsa, uqsasın tańlap beremiz.',
      benefitsTitle: 'Nege Knauf tańlaydı',
      benefits: [
        { title: 'Sáykes keletuǵın sistema', text: 'Bir islep shıǵarıwshınıń grunt, suwaq, gipsokarton hám lentası birge qollanıw ushın esaplanǵan.' },
        { title: 'Barlıq basqıshlar ushın', text: 'Tiykardı tayarlaw hám tegislewden gidroizolyaciya hám jılılıq izolyaciyasına shekem — materiallardı hár túrli jerden izlemey-aq.' },
        { title: 'Nókistegi sklad', text: 'Knauf tı Nókiste satıp alıń: 10 000 m² sklad hám qala boyınsha buyırtpa kúni jetkerip beriw.' },
        { title: 'Tańlawda járdem', text: 'Menedjer obyektińiz ushın qaysı Knauf materialları kerek ekenin hám olardı qanday tártipte qollanıw kerekligin aytıp beredi.' },
      ],
      usesTitle: 'Knauf materialları qay jerde qollanıladı',
      uses: [
        'Rotband gipsli suwaǵı menen diywal hám potoloklardı tegislew',
        'Gipsokartonnan perdeler hám asma potoloklardı montajlaw',
        'Suwaq, shpaklyovka hám boyawdan aldın tiykardı gruntlaw',
        'Vanna bólmeleri hám dush bólmelerin gidroizolyaciyalaw',
        'Perdeler hám qabatlar aralıq jabıwlardıń jılılıq hám dawıs izolyaciyası',
      ],
      faq: [
        { q: 'Nókiste Knauf tı qay jerden satıp alıwǵa boladı?', a: 'Legend Stroy dúkanında: Nókis q., Qaraqalpaqstannıń 60 jıllıǵı kóshesi, 17/1. Hár kúni 09:00 den 18:00 ge shekem isleymiz. Kerekli tovardıń bar ekenligin +998 (91) 303-47-77 telefonı arqalı aldınnan anıqlawǵa boladı.' },
        { q: 'Knauf Rotband suwaǵı qansha turadı?', a: PRICE_ANSWER },
        { q: 'Knauf materialların jetkerip beriw bar ma?', a: DELIVERY_ANSWER },
        { q: 'Qurılıs kompaniyaları menen isleysiz be?', a: 'Awa. Qurılıs kompaniyaları ushın kóterme shártler — arnawlı bahalar hám tólemdi keyinge qaldırıw ámel etedi. Tolıq maǵlıwmattı telefon arqalı kelisemiz.' },
      ],
    },
    'gipsokarton-nukus': {
      cardTitle: 'Gipsokarton',
      cardText: 'Knauf listleri, UNI profilleri, serpyanka hám perdeler ushın jılılıq izolyaciyası',
      heroAlt: 'Gipsokarton listlerin metall karkasqa montajlaw',
      meta: {
        title: 'Gipsokarton Nókiste — Knauf GKL hám UNI profillerin satıp alıw',
        description:
          'Nókiste gipsokarton satıp alıń: Knauf listleri, UNI profilleri, serpyanka hám perde hám potoloklardı montajlaw ushın bári. Qala boyınsha buyırtpa kúni jetkeriw.',
      },
      breadcrumb: 'Gipsokarton Nókiste',
      eyebrow: 'Gipsokarton hám bólekleri',
      h1: 'Gipsokarton Nókiste',
      lead: [
        'Nókiste gipsokartondı Legend Stroy dúkanınan satıp alıwǵa boladı. Katalogta — Knauf gipsokarton listleri hám montaj ushın kerekli bári: UNI metall profilleri, baǵıtlawshı profiller, bekkemlewshi serpyanka lentası hám perdelerdiń dawıs izolyaciyası ushın Knauf Insulation bazalt paxtası.',
        'Gipsokarton (GKL) — qurılıs kartonı menen qaplanǵan gips listi. Onnan tez perdeler, asma potoloklar, qutılar hám tokshalar jıynaladı, sonday-aq diywallar uzaq «ızǵar» jumıslarsız tegislenedi. Listlerdi, karkastı hám bóleklerin bir jerden satıp alıwǵa boladı.',
      ],
      productsTitle: 'Gipsokarton hám montaj materialları',
      productsIntro: 'Bar list ólshemlerin hám túrlerin menedjerden anıqlań.',
      benefitsTitle: 'Gipsokartonnıń artıqmashılıqları',
      benefits: [
        { title: 'Tez montaj', text: 'Qurǵaq texnologiya: perdeler hám potoloklar suwaqtıń qurǵawın kútpey jıynaladı.' },
        { title: 'Tegis bet', text: 'Shpaklyovka, boyaw, oboy yamasa dekorativ pardozlaw ushın tayar tiykar.' },
        { title: 'Dawıs izolyaciyası', text: 'Gipsokarton dawıstı jutadı, al bazalt paxta menen birge bólmeler arasındaǵı shawqımdı sezilerli azaytadı.' },
        { title: 'Karkas ushın bári', text: 'Cinklengen polattan UNI profilleri, baǵıtlawshılar hám serpyanka — bir dúkanda.' },
      ],
      usesTitle: 'Gipsokarton qay jerde qollanıladı',
      uses: [
        'Kvartira, úy hám keńselerdegi bólmeler aralıq perdeler',
        'Asma hám kóp qabatlı potoloklar',
        'Diywallardı qaplaw hám tegislew',
        'Kommunikaciyalar ushın qutılar, tokshalar hám dekorativ konstrukciyalar',
      ],
      faq: [
        { q: 'Vanna bólmesi ushın qanday gipsokarton tańlaw kerek?', a: 'Izǵar bólmeler ushın ádette ızǵarǵa shıdamlı gipsokarton qollanıladı hám ol qosımsha gidroizolyaciya, mısalı Knauf Flächendicht penen qorǵaladı. Izǵarǵa shıdamlı listlerdiń bar ekenligin menedjerden anıqlań.' },
        { q: 'Gipsokarton montajı ushın qanday profiller kerek?', a: 'Karkas konturdı belgileytuǵın P-tárizli baǵıtlawshı profillerden hám potolok yamasa diywal profillerinen jıynaladı. Qalıńlıǵı 0,4–0,6 mm bolǵan cinklengen polattan UNI profilleri katalogımızda bar.' },
        { q: 'Nókiste gipsokarton qansha turadı?', a: PRICE_ANSWER },
        { q: 'Gipsokartondı jetkerip beriwge buyırtpa beriwge bola ma?', a: DELIVERY_ANSWER },
      ],
    },
    'kraska-nukus': {
      cardTitle: 'Boyawlar',
      cardText: 'Alina Paint, dekorativ Bianco hám Sobsan, Knauf gruntovkaları',
      heroAlt: 'Diywal ushın interyer boyawı bankaları',
      meta: {
        title: 'Boyaw Nókiste — Alina Paint, Bianco hám gruntovkalar satıp alıw',
        description:
          'Nókiste boyaw satıp alıń: Alina Paint akril boyawları, dekorativ Bianco Ottocento, Sobsan suwaǵı, Knauf gruntovkaları. Qala boyınsha buyırtpa kúni jetkerip beriw.',
      },
      breadcrumb: 'Boyaw Nókiste',
      eyebrow: 'Boyawlar hám qaplamalar',
      h1: 'Boyaw Nókiste',
      lead: [
        'Legend Stroy da Nókiste ishki hám sırtqı jumıslar ushın boyaw satıp alıwǵa boladı. Katalogta — Alina Paint akril hám suw-emulsiya boyawları, barqıt yamasa jipek effektli Bianco Ottocento dekorativ boyawı, travertin kórinisindegi Sobsan dekorativ suwaǵı hám diywallardı tayarlaw ushın Knauf gruntovkaları.',
        'Boyalǵan bettiń uzaq xızmet etiwi kóbinese tiykardıń tayarlanıwına baylanıslı. Sonlıqtan boyaw menen birge gruntovka da tańlaw kerek: Multigrund tiykardıń sińiriwshiligin azaytadı, al Tiefengrund uwalanıwshı betlerdi bekkemleydi hám jabısıwshılıqtı jaqsılaydı.',
      ],
      productsTitle: 'Katalogtaǵı boyaw hám gruntovkalar',
      productsIntro: 'Reńlerdi, ıdıs kólemlerin hám reń beriw (kolerovka) múmkinshiligin menedjerden anıqlań.',
      benefitsTitle: 'Boyaw tańlawda ne áhmiyetli',
      benefits: [
        { title: 'Interyer hám fasad ushın', text: 'Alina Paint quramları ishki hám sırtqı jumıslar ushın sáykes, jaqsı qaplaydı hám reńin joǵaltpaydı.' },
        { title: 'Dekorativ effektler', text: 'Bianco Ottocento barqıt yamasa jipek effektin, al Sobsan tábiyiy travertin tasınıń fakturasın jaratadı.' },
        { title: 'Tiykardı tayarlaw', text: 'Knauf gruntovkaları diywallardıń sińiriwshiligin teńlestiredi hám boyawdıń tegis jatıwına járdem beredi.' },
        { title: 'Wazıypaǵa qarap tańlaw', text: 'As úy, balalar bólmesi, dáliz yamasa fasad ushın qaysı boyaw sáykes keletuǵının aytıp beremiz.' },
      ],
      usesTitle: 'Boyawlarımız qay jerde qollanıladı',
      uses: [
        'Kvartira, úy hám keńselerde diywal hám potoloklardı boyaw',
        'Sırtqı jumıslar hám fasadlardı boyaw',
        'Qonaq bólme, jataq bólme hám kommerciyalıq interyerlerdi dekorativ pardozlaw',
        'Boyawdan aldın diywallardı gruntlaw',
      ],
      faq: [
        { q: 'Kvartiradaǵı diywallar ushın qanday boyaw tańlaw kerek?', a: 'Turaq jay bólmeleri ushın ekologiyalıq akril hám suw-emulsiya boyawları, mısalı Alina Paint sáykes keledi. Barqıt yamasa jipek effekti kerek bolsa, Bianco Ottocento ǵa itibar beriń.' },
        { q: 'Boyawdan aldın gruntovka kerek pe?', a: 'Awa, gruntovka tiykardıń sińiriwshiligin teńlestiredi hám boyawdıń diywalǵa jabısıwın jaqsılaydı. Kópshilik tiykarlar ushın Knauf Multigrund, ázzi hám uwalanıwshı tiykarlar ushın Tiefengrund sáykes keledi.' },
        { q: 'Nókiste boyaw qansha turadı?', a: PRICE_ANSWER },
        { q: 'Boyawdı jetkerip beriw bar ma?', a: DELIVERY_ANSWER },
      ],
    },
    'gidroizolyatsiya-nukus': {
      cardTitle: 'Gidroizolyaciya',
      cardText: 'Vanna hám dush ushın Knauf Flächendicht, tiykar ushın gruntovkalar',
      heroAlt: 'Izǵar bólmede gidroizolyaciya jaǵıw',
      meta: {
        title: 'Gidroizolyaciya Nókiste — Knauf Flächendicht | Legend Stroy',
        description:
          'Nókiste qurılıs gidroizolyaciyası: vanna hám dush ushın Knauf Flächendicht, tiykardı tayarlaw ushın Tiefengrund gruntovkası. Buyırtpa kúni jetkerip beriw.',
      },
      breadcrumb: 'Gidroizolyaciya Nókiste',
      eyebrow: 'Gidroizolyaciya materialları',
      h1: 'Gidroizolyaciya Nókiste',
      lead: [
        'Nókiste qurılıs gidroizolyaciyasın Legend Stroy dúkanınan satıp alıwǵa boladı. Izǵar bólmeler ushın Knauf Flächendicht ti usınamız — vanna hám dush bólmeleri ushın gidroizolyaciya, ol ızǵarǵa sezgir gips hám gipsokarton tiykarların qorǵaydı.',
        'Gidroizolyaciyanı jaǵıwdan aldın tiykardı tayarlaw kerek: tazalaw hám gruntlaw. Bunıń ushın tereń sińiwshi Knauf Tiefengrund gruntovkası sáykes keledi — ol betti bekkemleydi hám keyingi qabattıń jabısıwın jaqsılaydı.',
      ],
      productsTitle: 'Gidroizolyaciya hám tiykardı tayarlaw',
      productsIntro: 'Fundament, tóbe yamasa basseyn ushın gidroizolyaciya kerek pe? Menedjerden sorań — bar ekenligi boyınsha másláhát beremiz.',
      benefitsTitle: 'Gidroizolyaciya ne ushın kerek',
      benefits: [
        { title: 'Aǵıwdan qorǵaw', text: 'Gidroizolyaciya qabatı suwdıń diywallarǵa, jabıwlarǵa hám tómendegi qońsılarǵa ótiwine jol qoymaydı.' },
        { title: 'Pardozdı saqlaw', text: 'Izǵarlanıwı múmkin bolǵan jerlerde gipsli suwaq hám gipsokartondı qorǵaydı.' },
        { title: 'Knauf penen sáykes', text: 'Flächendicht gips hám gipsokarton tiykarlarda qollanıw ushın esaplanǵan.' },
        { title: 'Durıs tayarlaw', text: 'Tiefengrund gruntovkası gidroizolyaciya jaǵıwdan aldın tiykardı bekkemleydi.' },
      ],
      usesTitle: 'Gidroizolyaciya qay jerde kerek',
      uses: [
        'Vanna bólmeleri hám sanuzeller',
        'Dush zonaları hám poddonlar',
        'Izǵar bólmelerde kafel astındaǵı diywal hám poller',
        'Izǵarlanıw zonalarında gipsokarton hám gipsli suwaqtı qorǵaw',
      ],
      faq: [
        { q: 'Kvartirada gidroizolyaciya qay jerde kerek?', a: 'Eń aldı menen vanna, dush hám sanuzelde: polda, pol menen diywal tutasqan jerlerde hám suw tiyetuǵın zonadaǵı diywallarda.' },
        { q: 'Gidroizolyaciyanı gipsokartonǵa jaǵıwǵa bola ma?', a: 'Awa. Knauf Flächendicht sonıń ishinde ızǵarǵa sezgir gips hám gipsokarton tiykarların qorǵaw ushın arnalǵan.' },
        { q: 'Gidroizolyaciyadan aldın gruntovka kerek pe?', a: 'Awa, tiykardı tazalaw hám gruntlaw kerek. Bunıń ushın tereń sińiwshi Knauf Tiefengrund gruntovkası sáykes keledi.' },
        { q: 'Gidroizolyaciya qansha turadı?', a: PRICE_ANSWER },
      ],
    },
    'shtukaturka-nukus': {
      cardTitle: 'Suwaq',
      cardText: 'Gipsli Knauf Rotband, Eleron shpaklyovkası, dekorativ Sobsan',
      heroAlt: 'Dekorativ suwaq penen pardozlanǵan diywal',
      meta: {
        title: 'Suwaq Nókiste — Knauf Rotband, Eleron, Sobsan satıp alıw',
        description:
          'Nókiste suwaq satıp alıń: gipsli Knauf Rotband, Eleron shpaklyovkası, travertin kórinisindegi dekorativ Sobsan. 10 000 m² sklad, buyırtpa kúni jetkerip beriw.',
      },
      breadcrumb: 'Suwaq Nókiste',
      eyebrow: 'Suwaq hám shpaklyovkalar',
      h1: 'Suwaq Nókiste',
      lead: [
        'Nókiste suwaqtı Legend Stroy dúkanınan satıp alıwǵa boladı. Katalogta — diywal hám potoloklardı tegislew ushın universal Knauf Rotband gipsli suwaǵı, juwmaqlawshı pardozlaw ushın Eleron gipsli shpaklyovkası hám travertin kórinisindegi Sobsan dekorativ suwaǵı.',
        'Gipsli suwaqlar bólmeler ishinde qollanıladı: olar tegis jılmaq bet beredi, onı kóbinese qosımsha shpaklyovkalaw shárt emes. Tábiyiy tas fakturalı fasad hám interyerler ushın Sobsan dekorativ suwaǵı sáykes keledi.',
      ],
      productsTitle: 'Katalogtaǵı suwaq hám shpaklyovkalar',
      productsIntro: 'Qadaqlawdı hám bar ekenligin menedjerden anıqlań — kerekli muǵdardı esaplawǵa járdem beremiz.',
      benefitsTitle: 'Suwaqlarımızdıń artıqmashılıqları',
      benefits: [
        { title: 'Tegis diywallar', text: 'Rotband diywal hám potoloklardı tegisleydi hám pardozlaw ushın jılmaq bet beredi.' },
        { title: 'Juwmaqlawshı pardoz', text: 'Mayda fraksiyalı Eleron shpaklyovkası boyaw hám oboy ushın pútkilley jılmaq tiykar jaratadı.' },
        { title: 'Dekorativ fakturalar', text: 'Sobsan travertin tábiyiy tasqa uqsaydı hám fasad hám interyerler ushın sáykes.' },
        { title: 'Tiykardı tayarlaw', text: 'Knauf Tiefengrund gruntovkası suwaqtıń diywalǵa jabısıwın jaqsılaydı.' },
      ],
      usesTitle: 'Suwaq qay jerde qollanıladı',
      uses: [
        'Turaq jay hám keńse bólmelerinde diywal hám potoloklardı tegislew',
        'Diywallardı boyaw, oboy hám dekorativ pardozlaw ushın tayarlaw',
        'Taza pardozdan aldın juwmaqlawshı shpaklyovka',
        'Fasad hám interyerlerdi tas kórinisinde dekorativ pardozlaw',
      ],
      faq: [
        { q: 'Suwaq shpaklyovkadan nesi menen parıq qıladı?', a: 'Suwaq sezilerli tegis emeslikti tegislew ushın qalıńıraq qabatta jaǵıladı. Al shpaklyovka boyaw yamasa oboydan aldın juwmaqlawshı jılmaqlaw ushın juqa qabatta jaǵıladı.' },
        { q: 'Rotband tı ızǵar bólmelerde qollanıwǵa bola ma?', a: 'Gipsli suwaqlar ızǵarlıǵı normal bólmeler ushın esaplanǵan. Suw tikkeley tiyetuǵın zonalarda olardıń ústinen gidroizolyaciya qollanıladı. Sizdiń jaǵdayıńızǵa qaysı material sáykes keletuǵının menedjerden anıqlań.' },
        { q: 'Qansha suwaq kerek boladı?', a: 'Sarıp maydanǵa hám qabat qalıńlıǵına baylanıslı. Menedjerge bólme ólshemlerin hám tegis emesliklerdi aytıń — ol muǵdardı esaplawǵa járdem beredi.' },
        { q: 'Nókiste suwaq qansha turadı?', a: PRICE_ANSWER },
      ],
    },
  },

  products: {
    p1: { badge: 'Órim', newBadge: 'Xit', name: 'Rotband', alt: 'Knauf Rotband gipsli suwaǵı', desc: 'Bólme ishinde diywal hám potoloklardı tegislew ushın universal gipsli suwaq. Kóbinese qosımsha shpaklyovkanı talap etpeytuǵın jılmaq bet beredi.' },
    p2: { badge: 'Órim', name: 'Gipsli shpaklyovka', alt: 'Eleron gipsli shpaklyovkası', desc: 'Qurǵaq bólmelerdi ishki pardozlaw ushın mayda fraksiyalı material. Boyaw, oboy yamasa dekorativ suwaq ushın pútkilley jılmaq diywal hám potoloklar jaratadı.' },
    p3: { badge: 'Órim', name: 'Gipsli quyma pol', alt: 'Eleron gipsli quyma polı', desc: 'Joqarı bekkem hám tozıwǵa shıdamlı quyma pol. Úlken júklemelerge shıdaydı, adam kóp júretuǵın bólmeler ushın sáykes.' },
    p4: { badge: 'Órim', name: 'Gipsokarton list', alt: 'Knauf gipsokarton listi', desc: 'Diywallardı, perdelerdi hám dekorativ konstrukciyalardı qaplaw ushın qurılıs-pardozlaw materialı. Dawıstı jutadı.' },
    p5: { badge: 'Boyawlar', name: 'Multigrund', alt: 'Knauf Multigrund universal gruntovkası', desc: 'Beton, kirpish, gips hám cement betlerin islew ushın universal gruntovka. Tiykardıń sińiriwshiligin azaytadı.' },
    p6: { badge: 'Boyawlar', name: 'Tiefengrund', alt: 'Knauf Tiefengrund tereń sińiwshi gruntovkası', desc: 'Puw ótkeriwshi tereń sińiwshi gruntovka. Uwalanıwshı betlerdi bekkemleydi, shpaklyovka hám boyawdan aldın jabısıwshılıqtı jaqsılaydı.' },
    p7: { badge: 'Gidroizolyaciya', name: 'Flächendicht', alt: 'Izǵar bólmeler ushın Knauf Flächendicht gidroizolyaciyası', desc: 'Izǵar bólmeler — vanna hám dushlar ushın gidroizolyaciya. Izǵarǵa sezgir gips hám gipsokarton tiykarların qorǵaydı.' },
    p8: { badge: 'Bekitkish', name: 'Gipsokarton ushın profil', alt: 'Gipsokarton ushın UNI metall profili', desc: 'Karkas montajı ushın cinklengen polattan metall elementler. Qalıńlıǵı 0.4–0.6 mm, potolok, diywal hám múyesh túrlerine bólinedi.' },
    p9: { badge: 'Bekitkish', name: 'Baǵıtlawshı profiller', alt: 'Karkas ushın UNI baǵıtlawshı profilleri', desc: 'Diywal hám potoloklardıń qattı karkasın payda etiw ushın cinklengen P-tárizli profiller. Tegislikti belgileydi hám júklemeni bóledi.' },
    p10: { badge: 'Órim', newBadge: 'Jańa', name: 'Knauf Insulation bazalt paxtası', alt: 'Jılılıq izolyaciyası — Knauf Insulation bazalt paxtası', desc: 'ECOSE® texnologiyası boyınsha taw jınıslarınan tayarlanǵan joqarı nátiyjeli ekologiyalıq jılılıq izolyaciyası. Jılılıq hám shawqım izolyaciyasın támiyinleydi.' },
    p11: { badge: 'Bekitkish', name: 'Knauf serpyankası', alt: 'Knauf bekkemlewshi serpyanka lentası', desc: 'Ózi jabısatuǵın qabatlı shiyshe talshıqtan bekkemlewshi lenta. Konstrukciyalardıń biriktiriwlerinde hám múyeshlerinde shpaklyovkanıń jarılıwınıń aldın aladı.' },
    p12: { badge: 'Boyawlar', name: 'Alina Paint boyawı', alt: 'Alina Paint akril boyawı', desc: 'Ishki hám sırtqı jumıslar ushın ekologiyalıq akril hám suw-emulsiya quramları. Jaqsı qaplaydı hám reńin joǵaltpaydı.' },
    p13: { badge: 'Boyawlar', newBadge: 'Jańa', name: 'Bianco Ottocento', alt: 'Bianco Ottocento dekorativ boyawı', desc: 'Barqıt yamasa jipek effektli puw ótkeriwshi boyaw. Hár túrli jaqtılıqta reńin ózgertip, hashamatlı velyur matanı eske túsiredi.' },
    p14: { badge: 'Boyawlar', name: 'Sobsan travertin', alt: 'Sobsan travertin dekorativ suwaǵı', desc: 'Tábiyiy travertin tasına uqsatıw ushın dekorativ suwaq. Fasad hám interyerler ushın sáykes, puw ótkeriwshiligi joqarı hám uzaq xızmet etedi.' },
  },
}
