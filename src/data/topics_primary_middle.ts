import type { Topic } from '../types/curriculum';

export const PRIMARY_MIDDLE_TOPICS: Topic[] = [
  // ================= İLKOKUL =================
  {
    id: 'ilk-mat-kesirler',
    subjectId: 'ilk-mat',
    levelId: 'ilkokul',
    grade: 3,
    unit: '2. Ünite · Kesirler',
    title: 'Kesirler ve Bütünün Parçaları',
    durationMinutes: 8,
    summary: 'Bir bütünün eş parçalara nasıl ayrıldığını daire ve şerit modelleriyle doğrudan gözlemleyin.',
    overview: [
      'Kesir, bir bütünün eşit büyüklükte parçalara bölünmesiyle elde edilen parçaları ifade eder. Payda bütünün kaç eş parçaya bölündüğünü, pay ise bu parçalardan kaç tanesinin seçildiğini gösterir.',
      'Matematikte kesirlerin en önemli şartı parçaların birbirine eşit olmasıdır. Farklı büyüklükteki dilimler kesir olarak sayılamaz.',
    ],
    dailyLifeExample:
      'Dört kişilik bir sofrada bir tepsi böreği dört eş dilime ayırdığınızda her bir dilim bütünün 1/4’üne (çeyreğine) eşittir. İki dilim alındığında 2/4 yani yarım börek alınmış olur.',
    curiousFact:
      'Eski Mısırlılar neredeyse tüm kesirleri payı 1 olan "birim kesirlerin" toplamı şeklinde yazardı; örneğin 3/4 yerine 1/2 + 1/4 kullanırlardı.',
    keyConcepts: [
      { term: 'Pay', definition: 'Eş parçalardan kaç tanesinin alındığını gösterir; kesir çizgisinin üstündedir.' },
      { term: 'Payda', definition: 'Bütünün kaç eşit parçaya bölündüğünü gösterir; asla 0 olamaz.', formula: 'a / b  (b ≠ 0)' },
      { term: 'Birim Kesir', definition: 'Payı 1 olan kesirlerdir (1/2, 1/4, 1/8 gibi).' },
    ],
    flashcards: [
      { front: 'Payda bize neyi söyler?', back: 'Bir bütünün toplamda kaç eşit parçaya ayrıldığını söyler.' },
      { front: '1/2 ile 2/4 arasındaki ilişki nedir?', back: 'İkisi de aynı büyüklüğü gösterir; bunlara denk kesir denir.' },
      { front: '3/5 kesri nasıl okunur?', back: '“Beşte üç” veya “üç bölü beş” şeklinde okunur.' },
    ],
    quiz: [
      {
        question: '8 eş dilime ayrılan bir pastanın 3 dilimi yenmiştir. Kalan pasta kesirle nasıl gösterilir?',
        options: ['3/8', '5/8', '8/5', '5/3'],
        correctIndex: 1,
        explanation: '8 eş dilimden 3’ü yendiğinde geriye 5 dilim kalır. Kalan kısım bütünün 5/8’idir.',
      },
      {
        question: 'Aşağıdaki kesirlerden hangisi “çeyrek” anlamına gelir?',
        options: ['1/2', '1/3', '1/4', '1/8'],
        correctIndex: 2,
        explanation: 'Bir bütünün 4 eş parçasından 1’i çeyrek (1/4) olarak adlandırılır.',
      },
      {
        question: 'Payı 1 olan kesirlere ne ad verilir?',
        options: ['Bileşik kesir', 'Birim kesir', 'Tam sayılı kesir', 'Denk kesir'],
        correctIndex: 1,
        explanation: 'Bir bütünün tek bir eş parçasını temsil eden, payı 1 olan kesirler birim kesirdir.',
      },
    ],
    lab: {
      type: 'fractions',
      title: 'Kesir ve Ondalık Modelleyici',
      instruction: 'Pay ve payda sürgülerini değiştirerek daire ve şerit üzerindeki eş parçaları, ondalık ve yüzde karşılıklarını karşılaştırın.',
      initialParams: { num: 3, den: 8 },
    },
  },
  {
    id: 'ilk-mat-geometri',
    subjectId: 'ilk-mat',
    levelId: 'ilkokul',
    grade: 4,
    unit: '3. Ünite · Geometrik Şekiller',
    title: 'Üçgenler, Kenarlar ve Alan Sezgisi',
    durationMinutes: 9,
    summary: 'Taban ve yükseklik değiştiğinde üçgenin alanının ve çevresinin nasıl değiştiğini ölçerek keşfedin.',
    overview: [
      'Geometrik şekilleri yalnızca ezberlemek yerine kenar uzunlukları ve açılar arasındaki ilişkiyi görmek, çevre ve alan hesaplarını kalıcı hâle getirir.',
      'Dikdörtgenin köşegeninden kesildiğinde iki eş dik üçgen elde edilmesi, üçgen alan formülünün en yalın görsel ispatıdır.',
    ],
    dailyLifeExample:
      'Bir odanın duvarını boyarken duvarın alanı, süpürgelik takarken ise odanın çevresi hesaplanır. Çatı makaslarının üçgen yapılmasının nedeni ise yük altında şeklini en iyi koruyan çokgen olmasıdır.',
    curiousFact:
      'Köprülerden Eyfel Kulesi’ne kadar mühendisler kare yerine üçgen kafesler kullanır; çünkü üçgenin kenarları sabitken açıları değiştirilemez.',
    keyConcepts: [
      { term: 'Alan', definition: 'Bir yüzeyin kapladığı birimkare sayısıdır.', formula: 'A = (a × h) / 2' },
      { term: 'Çevre', definition: 'Şeklin tüm kenar uzunluklarının toplamıdır.' },
      { term: 'Dik Açı', definition: 'Ölçüsü tam olarak 90° olan açıdır.' },
    ],
    flashcards: [
      { front: 'Üçgenin iç açıları toplamı kaç derecedir?', back: 'Her üçgende iç açılar toplamı 180°’dir.' },
      { front: 'Alan ile çevre arasındaki fark nedir?', back: 'Çevre şeklin dış sınır uzunluğu, alan ise kapladığı yüzeydir.' },
      { front: 'Tabanı 6 cm, yüksekliği 4 cm olan dik üçgenin alanı kaç cm²’dir?', back: '(6 × 4) / 2 = 12 cm²’dir.' },
    ],
    quiz: [
      {
        question: 'Dik kenarları 6 cm ve 8 cm olan bir dik üçgenin alanı kaç cm²’dir?',
        options: ['14', '24', '28', '48'],
        correctIndex: 1,
        explanation: 'Dik üçgenin alanı iki dik kenarın çarpımının yarısıdır: (6 × 8) / 2 = 24 cm².',
      },
      {
        question: 'Mühendislerin köprü yapımında en çok üçgen biçimini tercih etmesinin temel nedeni nedir?',
        options: ['En az kenara sahip olması', 'Yük altında şeklini kolayca kaybetmemesi', 'Dairelerden daha büyük alan kaplaması', 'Çiziminin kolay olması'],
        correctIndex: 1,
        explanation: 'Üçgen, kenar uzunlukları sabitken esnemeyen en rijit çokgendir.',
      },
      {
        question: 'Bir kenarı 5 cm olan eşkenar üçgenin çevresi kaç cm’dir?',
        options: ['10', '15', '20', '25'],
        correctIndex: 1,
        explanation: 'Eşkenar üçgenin üç kenarı da eşittir: 5 + 5 + 5 = 15 cm.',
      },
    ],
    lab: {
      type: 'geometry',
      title: 'Dik Üçgen ve Ölçüm Çizimi',
      instruction: 'Taban ve yükseklik değerlerini ayarlayarak üçgenin alan, çevre ve hipotenüs uzunluğunu anlık gözlemleyin.',
      mode: 'basic',
      initialParams: { a: 6, b: 8 },
    },
  },
  {
    id: 'ilk-tur-cumle',
    subjectId: 'ilk-tur',
    levelId: 'ilkokul',
    grade: 4,
    unit: '1. Ünite · Dil Bilgisi Temelleri',
    title: 'Anlamlı Cümle ve Temel Ögeler',
    durationMinutes: 7,
    summary: 'Cümledeki her kelimenin hangi soruya yanıt verdiğini tıklayarak çözümleyin.',
    overview: [
      'Bir duyguyu, düşünceyi veya olayı tam olarak anlatan sözcük dizisine cümle denir. Her kurallı cümlenin kalbi, yapılan işi bildiren yüklemdir.',
      'Özne işi yapanı, yer tamlayıcısı eylemin nerede gerçekleştiğini, zaman bildiren sözcükler ise olayın ne zaman olduğunu anlatır.',
    ],
    dailyLifeExample:
      'Haber okurken “Kim, neyi, nerede, ne zaman yaptı?” sorularını sorduğunuzda aslında bir cümlenin temel ögelerini bulmuş olursunuz.',
    curiousFact:
      'Türkçenin sondan eklemeli yapısı sayesinde tek bir kelime olan “gelebilecekmiş” bazen başka dillerde dört kelimelik bir cümleye karşılık gelir.',
    keyConcepts: [
      { term: 'Yüklem', definition: 'Cümlede işi, oluşu ya da durumu bildiren temel ögedir.' },
      { term: 'Özne', definition: 'Yükleme sorulan “kim?” veya “ne?” sorularının yanıtıdır.' },
      { term: 'Kurallı Cümle', definition: 'Yüklemi sonda bulunan cümle türüdür.' },
    ],
    flashcards: [
      { front: 'Cümle çözümlerken önce hangi öge bulunur?', back: 'Her zaman önce yüklem bulunur; diğer tüm sorular yükleme sorulur.' },
      { front: '“Nerede?” sorusu hangi ögeyi buldurur?', back: 'Yer tamlayıcısını (dolaylı tümleci) buldurur.' },
      { front: 'Devrik cümle nedir?', back: 'Yüklemi sonda değil, cümlenin başında veya ortasında olan cümledir.' },
    ],
    quiz: [
      {
        question: '“Defne sabah kütüphanede kitap okudu.” cümlesinde yüklem hangisidir?',
        options: ['Defne', 'sabah', 'kütüphanede', 'okudu'],
        correctIndex: 3,
        explanation: 'Yapılan işi bildiren ve cümleyi yargıya bağlayan sözcük “okudu” yüklemidir.',
      },
      {
        question: 'Yukarıdaki cümlede “kitap okuyan kim?” sorusunun yanıtı nedir?',
        options: ['sabah', 'Defne', 'kitap', 'kütüphanede'],
        correctIndex: 1,
        explanation: 'Eylemi gerçekleştiren kişi “Defne” öznesidir.',
      },
      {
        question: '“Ne zaman?” sorusu hangi tür bilgiyi ortaya çıkarır?',
        options: ['Zaman tümleci', 'Özne', 'Yüklem', 'Belirtili nesne'],
        correctIndex: 0,
        explanation: 'Olayın gerçekleşme vaktini bildiren sözcükler zaman bildiren zarf tümlecidir.',
      },
    ],
    lab: {
      type: 'sentence',
      title: 'Cümle Parçalarını İncele',
      instruction: 'Aşağıdaki cümle bölümlerinin üzerine tıklayarak her bir sözcük grubunun hangi soruyu yanıtladığını inceleyin.',
      sentenceExamples: [
        {
          label: 'Örnek 1 · Günlük Anlatım',
          parts: [
            { text: 'Küçük gözlemci', role: 'Özne', explanation: '“İnceledi, kim?” sorusuna yanıt verir; eylemi yapan kişidir.', highlight: true },
            { text: 'sabah erken saatlerde', role: 'Zarf Tümleci', explanation: '“Ne zaman?” sorusunu yanıtlar; olayın zamanını belirtir.' },
            { text: 'pencere kenarında', role: 'Yer Tamlayıcısı', explanation: '“Nerede?” sorusunu yanıtlar; yer bilgisini verir.' },
            { text: 'yaprakları', role: 'Belirtili Nesne', explanation: '“Neyi?” sorusunu yanıtlar; işten etkilenen varlıktır.' },
            { text: 'büyüteçle inceledi.', role: 'Yüklem', explanation: 'Cümlede yapılan işi ve zamanı bildiren ana yargıdır.', highlight: true },
          ],
          note: 'Türkçe kurallı cümlelerde yüklem genellikle en sonda yer alır.',
        },
        {
          label: 'Örnek 2 · Bilim Anlatımı',
          parts: [
            { text: 'Güneş ışığı', role: 'Özne', explanation: 'Eylemi gerçekleştiren doğal etkendir.', highlight: true },
            { text: 'prizmadan geçerken', role: 'Zarf Tümleci', explanation: '“Ne zaman / nasıl?” sorusuna yanıt verir.' },
            { text: 'duvarın üzerinde', role: 'Yer Tamlayıcısı', explanation: 'Oluşumun gerçekleştiği konumu gösterir.' },
            { text: 'renkli bir tayf', role: 'Belirtisiz Nesne', explanation: '“Ne oluşturdu?” sorusunun cevabıdır.' },
            { text: 'oluşturdu.', role: 'Yüklem', explanation: 'Cümleyi tamamlayan temel eylemdir.', highlight: true },
          ],
          note: 'Belirtisiz nesne hâl eki almadan yükleme sorulan “ne?” sorusuyla bulunur.',
        },
      ],
    },
  },
  {
    id: 'ilk-fen-haller',
    subjectId: 'ilk-fen',
    levelId: 'ilkokul',
    grade: 4,
    unit: '4. Ünite · Maddenin Özellikleri',
    title: 'Maddenin Halleri ve Isı Etkisi',
    durationMinutes: 8,
    summary: 'Sıcaklık değiştiğinde su, demir ve oksijen taneciklerinin nasıl davrandığını canlı olarak gözlemleyin.',
    overview: [
      'Çevremizdeki maddeler doğada çoğunlukla katı, sıvı ve gaz olmak üzere üç temel hâlde bulunur. Madde ısı aldığında tanecikleri daha hızlı hareket etmeye başlar ve aralarındaki mesafe açılır.',
      'Erime, buharlaşma, yoğuşma ve donma gibi hâl değişimleri yalnızca fiziksel görünümü değiştirir; maddenin kimliği aynı kalır.',
    ],
    dailyLifeExample:
      'Soğuk bir kış sabahı çaydanlıktan çıkan buharın mutfak camına çarpıp su damlacıklarına dönüşmesi, gaz hâlden sıvı hâle geçiş (yoğuşma) örneğidir.',
    curiousFact:
      'Su, donarken hacmi genişleyen nadir maddelerden biridir. Bu yüzden buz, sıvı suyun üzerinde yüzer ve kışın göllerin altındaki canlılar donmadan yaşayabilir.',
    keyConcepts: [
      { term: 'Katı', definition: 'Tanecikleri düzenli ve birbirine çok yakındır; belirli şekli vardır.' },
      { term: 'Sıvı', definition: 'Tanecikleri öteleme hareketi yapar; bulunduğu kabın şeklini alır.' },
      { term: 'Gaz', definition: 'Tanecikleri hızla ve serbestçe dağılır; tüm ortama yayılır.' },
    ],
    flashcards: [
      { front: 'Katı maddenin ısı alarak sıvıya geçmesine ne denir?', back: 'Erime denir.' },
      { front: 'Gazın ısı vererek sıvı hâle dönüşmesine ne denir?', back: 'Yoğuşma (yoğunlaşma) denir.' },
      { front: 'Suyun deniz seviyesinde kaynama noktası kaç derecedir?', back: '100 °C’dir.' },
    ],
    quiz: [
      {
        question: 'Sıcaklık arttığında maddenin tanecik hareketinde nasıl bir değişim olur?',
        options: ['Hareket durur', 'Hızlanır ve aralıkları artar', 'Kütleleri azalır', 'Renkleri kaybolur'],
        correctIndex: 1,
        explanation: 'Isı alan taneciklerin kinetik enerjisi artar, böylece daha hızlı hareket edip birbirlerinden uzaklaşırlar.',
      },
      {
        question: 'Buzdolabından çıkarılan soğuk şişenin dışının terlemesi hangi hâl değişimidir?',
        options: ['Erime', 'Donma', 'Yoğuşma', 'Süblimleşme'],
        correctIndex: 2,
        explanation: 'Havadaki su buharı soğuk yüzeye değip ısı verir ve sıvı damlacıklara dönüşür (yoğuşma).',
      },
      {
        question: 'Hangi hâldeki maddelerin belirli bir şekli ve hacmi vardır?',
        options: ['Katı', 'Sıvı', 'Gaz', 'Buhar'],
        correctIndex: 0,
        explanation: 'Katı tanecikleri birbirine sıkı bağlı olduğundan sabit şekil ve hacme sahiptir.',
      },
    ],
    lab: {
      type: 'states',
      title: 'Tanecik ve Hâl Değişimi Deneyi',
      instruction: 'Maddeyi seçin ve sıcaklık sürgüsünü kaydırarak katı, sıvı ve gaz geçişlerindeki tanecik düzenini inceleyin.',
      initialParams: { temp: 25 },
    },
  },
  {
    id: 'ilk-fen-gunes',
    subjectId: 'ilk-fen',
    levelId: 'ilkokul',
    grade: 4,
    unit: '1. Ünite · Yer Kabuğu ve Gökyüzü',
    title: 'Güneş Sistemi ve Gezegenler',
    durationMinutes: 10,
    summary: 'Güneş çevresindeki 8 gezegenin yörünge mesafelerini, sıcaklıklarını ve dönüş sürelerini karşılaştırın.',
    overview: [
      'Güneş Sistemi, merkezdeki orta büyüklükte bir yıldız olan Güneş ile onun çekim alanında dolanan sekiz gezegenden oluşur. Gezegenler kendi ışığını üretmez, Güneş’ten aldıkları ışığı yansıtır.',
      'İç gezegenler (Merkür, Venüs, Dünya, Mars) kayalık yapıdadır; dış gezegenler (Jüpiter, Satürn, Uranüs, Neptün) ise dev gaz ve buz küreleridir.',
    ],
    dailyLifeExample:
      'Dünya’nın kendi ekseni etrafında 24 saatte dönmesi gece ve gündüzü, Güneş çevresindeki 365 gün 6 saatlik hareketi ve eksen eğikliği ise mevsimleri oluşturur.',
    curiousFact:
      'Venüs, Güneş’e Merkür’den daha uzak olmasına rağmen çok kalın karbondioksit atmosferi (sera etkisi) yüzünden Güneş Sistemi’nin en sıcak gezegenidir.',
    keyConcepts: [
      { term: 'Astronomik Birim (AB)', definition: 'Dünya ile Güneş arasındaki yaklaşık 150 milyon km’lik ortalama mesafedir.' },
      { term: 'Karasal Gezegen', definition: 'Yüzeyi kaya ve metallerden oluşan iç dört gezegendir.' },
      { term: 'Yörünge', definition: 'Bir gök cisminin başka bir cisim çevresinde izlediği kapalı yoldur.' },
    ],
    flashcards: [
      { front: 'Güneş Sistemi’nin en büyük gezegeni hangisidir?', back: 'Jüpiter’dir; diğer tüm gezegenlerin toplamından daha kütlelidir.' },
      { front: 'Hangi gezegen halkalarıyla en çok tanınır?', back: 'Satürn’dür (buz ve kaya parçacıklarından oluşan geniş halkalar).' },
      { front: 'Gece-gündüz döngüsünün sebebi nedir?', back: 'Dünya’nın kendi ekseni etrafında dönmesidir.' },
    ],
    quiz: [
      {
        question: 'Aşağıdaki gezegenlerden hangisi Güneş Sistemi’nin en sıcak gezegenidir?',
        options: ['Merkür', 'Venüs', 'Mars', 'Jüpiter'],
        correctIndex: 1,
        explanation: 'Venüs yoğun karbondioksit atmosferinin yarattığı güçlü sera etkisi nedeniyle yaklaşık 465 °C yüzey sıcaklığına ulaşır.',
      },
      {
        question: 'Güneş’e en uzak gezegen hangisidir?',
        options: ['Uranüs', 'Satürn', 'Neptün', 'Mars'],
        correctIndex: 2,
        explanation: 'Neptün, Güneş’ten yaklaşık 30 AB uzaklıkta bulunur ve bir turunu 165 Dünya yılında tamamlar.',
      },
      {
        question: 'Aşağıdakilerden hangisi karasal (kayalık) bir gezegen değildir?',
        options: ['Dünya', 'Mars', 'Venüs', 'Satürn'],
        correctIndex: 3,
        explanation: 'Satürn dev bir gaz gezegenidir; Merkür, Venüs, Dünya ve Mars ise karasal gezegenlerdir.',
      },
    ],
    lab: {
      type: 'orbit',
      title: 'Güneş Sistemi Yörünge Atlası',
      instruction: 'Gezegenlere tıklayarak Güneş’e olan uzaklıklarını, yıl sürelerini ve temel fiziksel özelliklerini karşılaştırın.',
    },
  },
  {
    id: 'ilk-sos-cumhuriyet',
    subjectId: 'ilk-sos',
    levelId: 'ilkokul',
    grade: 4,
    unit: '2. Ünite · Kültür ve Miras',
    title: 'Millî Uyanış ve Cumhuriyetin Doğuşu',
    durationMinutes: 9,
    summary: '1919’dan 1923’e uzanan tarihi dönüm noktalarını kronoloji ekseni üzerinde inceleyin.',
    overview: [
      'Birinci Dünya Savaşı sonrasında ülkenin içinde bulunduğu zor koşullarda Mustafa Kemal Atatürk ve Türk milleti bağımsızlık mücadelesi başlattı.',
      'Kongrelerden TBMM’nin açılışına, zaferlerden Cumhuriyetin ilanına kadar her adım, millet egemenliğini kurma iradesinin bir parçasıdır.',
    ],
    dailyLifeExample:
      'Her yıl kutladığımız 23 Nisan, 19 Mayıs, 30 Ağustos ve 29 Ekim bayramları bu kronolojik adımların toplumsal hafızamızdaki yaşayan izleridir.',
    curiousFact:
      '23 Nisan 1920’de açılan Türkiye Büyük Millet Meclisi, dünyada çocuklara armağan edilmiş tek ulusal bayramın doğduğu gündür.',
    keyConcepts: [
      { term: 'Millî Egemenlik', definition: 'Yönetim gücünün doğrudan millete ait olmasıdır.' },
      { term: 'Kronoloji', definition: 'Tarihsel olayların gerçekleşme sırasına göre dizilmesidir.' },
      { term: 'Cumhuriyet', definition: 'Halkın yöneticilerini belirli aralıklarla seçimle belirlediği yönetim biçimidir.' },
    ],
    flashcards: [
      { front: '19 Mayıs 1919’da ne gerçekleşti?', back: 'Mustafa Kemal’in Samsun’a çıkışıyla Millî Mücadele başladı.' },
      { front: 'TBMM hangi tarihte açıldı?', back: '23 Nisan 1920 tarihinde Ankara’da açıldı.' },
      { front: 'Cumhuriyet ne zaman ilan edildi?', back: '29 Ekim 1923 tarihinde ilan edildi.' },
    ],
    quiz: [
      {
        question: 'Millî Mücadele’nin başlangıç noktası olarak kabul edilen tarih ve şehir hangisidir?',
        options: ['23 Nisan 1920 · Ankara', '19 Mayıs 1919 · Samsun', '29 Ekim 1923 · İstanbul', '30 Ağustos 1922 · İzmir'],
        correctIndex: 1,
        explanation: 'Mustafa Kemal Paşa’nın 19 Mayıs 1919’da Samsun’a çıkması kurtuluş mücadelesini başlatan ilk adımdır.',
      },
      {
        question: 'Türkiye Büyük Millet Meclisi hangi amaçla açılmıştır?',
        options: ['Ticaret anlaşması yapmak için', 'Millî egemenliği temsil edip mücadeleyi yönetmek için', 'Sadece eğitim kuralları belirlemek için', 'Demiryolu inşa etmek için'],
        correctIndex: 1,
        explanation: 'TBMM, halkın iradesini temsil eden en yüksek meclis olarak bağımsızlık savaşını yönetmiştir.',
      },
      {
        question: 'Aşağıdaki olaylardan hangisi kronolojik olarak en son gerçekleşmiştir?',
        options: ['TBMM’nin açılışı', 'Samsun’a çıkış', 'Cumhuriyetin ilanı', 'Erzurum Kongresi'],
        correctIndex: 2,
        explanation: 'Cumhuriyetin ilanı 29 Ekim 1923 tarihinde diğer olaylardan sonra gerçekleşmiştir.',
      },
    ],
    lab: {
      type: 'timeline',
      title: '1919–1923 Kurtuluş Kronolojisi',
      instruction: 'Tarih noktalarına tıklayarak her dönüm noktasının yerini, önemini ve sonraki adıma etkisini okuyun.',
      timelineEvents: [
        {
          year: '1919',
          title: 'Samsun’a Çıkış',
          place: 'Samsun',
          summary: '19 Mayıs 1919’da Mustafa Kemal’in Samsun’a ulaşmasıyla örgütlü bağımsızlık mücadelesi başladı.',
          impact: 'Ardından gelen Amasya Genelgesi ve kongrelerin önünü açtı.',
        },
        {
          year: '1920',
          title: 'TBMM’nin Açılışı',
          place: 'Ankara',
          summary: '23 Nisan 1920’de milletin seçtiği temsilciler Ankara’da toplandı ve yeni devletin temeli atıldı.',
          impact: '“Egemenlik kayıtsız şartsız milletindir” ilkesi resmîleşti.',
        },
        {
          year: '1922',
          title: 'Büyük Taarruz ve Zafer',
          place: 'Dumlupınar / İzmir',
          summary: '30 Ağustos 1922’de kazanılan Başkomutanlık Meydan Muharebesi ile işgal sona erdirildi.',
          impact: 'Diplomasi ve barış görüşmeleri sürecini başlattı.',
        },
        {
          year: '1923',
          title: 'Cumhuriyetin İlanı',
          place: 'Ankara',
          summary: '29 Ekim 1923’te Türkiye Cumhuriyeti ilan edildi ve yeni çağdaş yönetim biçimi benimsendi.',
          impact: 'Eğitim, hukuk ve toplumsal hayatta kapsamlı yenilikler başladı.',
        },
      ],
    },
  },

  // ================= ORTAOKUL =================
  {
    id: 'ort-mat-oran',
    subjectId: 'ort-mat',
    levelId: 'ortaokul',
    grade: 7,
    unit: '3. Ünite · Oran, Orantı ve Yüzdeler',
    title: 'Oran, Orantı ve Yüzde Hesaplamaları',
    durationMinutes: 10,
    summary: 'İki büyüklüğün birbirine oranını ve harita ölçeği gibi gerçek yaşam problemlerini canlı ölçeklerle deneyin.',
    overview: [
      'Oran, aynı veya farklı birimlerdeki iki çokluğun birbirine bölünmesiyle karşılaştırılmasıdır. İki oranın eşitliği ise orantı oluşturur.',
      'Doğru orantıda çokluklardan biri arttığında diğeri de aynı oranda artar; yüzde hesapları da paydası 100 olan özel bir orandır.',
    ],
    dailyLifeExample:
      'Bir kek tarifini 4 kişilikten 10 kişiliğe çıkarırken her malzeme 2,5 katına çıkarılır. Harita ölçekleri ve mağaza indirim oranları da aynı matematiksel ilkeyle çalışır.',
    curiousFact:
      'Sanat ve doğada sıklıkla karşılaşılan Altın Oran (φ ≈ 1,618), bir bütünün parçalarının estetik dengesini tanımlayan ünlü bir irrasyonel orandır.',
    keyConcepts: [
      { term: 'Oran', definition: 'a çokluğunun b çokluğuna bölümüdür (b ≠ 0).', formula: 'a / b' },
      { term: 'Orantı Sabiti (k)', definition: 'Doğru orantılı çoklukların sabit bölümüdür.', formula: 'y / x = k' },
      { term: 'Yüzde', definition: 'Bir bütünü 100 eş parçada ifade etme biçimidir.', formula: '%p = p / 100' },
    ],
    flashcards: [
      { front: '3/4 oranı yüzde kaçtır?', back: 'Payda 25 ile genişletildiğinde 75/100 yani %75 olur.' },
      { front: 'Doğru orantı grafiği nasıl görünür?', back: 'Orijinden (0,0) geçen bir doğru şeklindedir.' },
      { front: 'Bir ürüne %20 zam yapılırsa yeni fiyat kaç katına çıkar?', back: '1 + 0,20 = 1,20 katına çıkar.' },
    ],
    quiz: [
      {
        question: '2 kg elma 60 TL ise aynı kalitedeki 5 kg elma kaç TL tutar?',
        options: ['120', '140', '150', '180'],
        correctIndex: 2,
        explanation: 'Birim fiyat 60 / 2 = 30 TL’dir. Doğru orantı gereği 5 × 30 = 150 TL olur.',
      },
      {
        question: '250 sayfalık bir kitabın %40’ını okuyan öğrenci kaç sayfa okumuştur?',
        options: ['80', '90', '100', '110'],
        correctIndex: 2,
        explanation: '250 × (40 / 100) = 100 sayfa okunmuştur.',
      },
      {
        question: 'Bir haritada 1:100.000 ölçeği ne anlama gelir?',
        options: ['1 cm = 10 m', '1 cm = 100 m', '1 cm = 1 km', '1 cm = 10 km'],
        correctIndex: 2,
        explanation: '100.000 cm = 1.000 metre = 1 kilometre anlamına gelir.',
      },
    ],
    lab: {
      type: 'ratio',
      title: 'Karşılaştırmalı Oran ve Ölçek Çubuğu',
      instruction: 'İki büyüklüğün değerlerini ve çarpan kat sayısını değiştirerek oran sabitinin (k) ve yüzde dağılımının korunmasını görün.',
      initialParams: { partA: 3, partB: 5, scale: 2 },
    },
  },
  {
    id: 'ort-mat-pisagor',
    subjectId: 'ort-mat',
    levelId: 'ortaokul',
    grade: 8,
    unit: '5. Ünite · Üçgenler ve Uygulamaları',
    title: 'Pisagor Bağıntısı ve Dik Üçgen',
    durationMinutes: 11,
    summary: 'Dik kenarların karelerinin toplamının neden hipotenüsün karesine eşit olduğunu görsel kare alanlarıyla sınayın.',
    overview: [
      'Bir dik üçgende 90°’lik açının karşısındaki en uzun kenara hipotenüs denir. Pisagor bağıntısı, iki dik kenar uzunluğu bilindiğinde üçüncü kenarı doğrudan hesaplamamızı sağlar.',
      'Bu bağıntı yalnızca Öklid geometrisinde değil, GPS konum hesaplarından ekran köşegeni ölçümüne kadar modern teknolojinin temelindedir.',
    ],
    dailyLifeExample:
      'Televizyon ve bilgisayar ekranlarının inç cinsinden boyutu, en ve boy uzunluklarının Pisagor bağıntısıyla hesaplanan köşegen uzunluğudur.',
    curiousFact:
      '3-4-5 üçgeni Babilliler tarafından Pisagor’dan yaklaşık bin yıl önce kil tabletlerde arazi ölçümü ve yapı dikliği kontrolünde kullanılıyordu.',
    keyConcepts: [
      { term: 'Hipotenüs (c)', definition: 'Dik üçgende 90° karşısındaki en uzun kenardır.' },
      { term: 'Pisagor Teoremi', definition: 'Dik kenarların kareleri toplamı hipotenüsün karesine eşittir.', formula: 'a² + b² = c²' },
      { term: 'Özel Üçgenler', definition: 'Kenarları tam sayı olan 3-4-5, 5-12-13, 8-15-17 üçgenleridir.' },
    ],
    flashcards: [
      { front: 'Dik kenarları 5 cm ve 12 cm olan üçgenin hipotenüsü kaçtır?', back: '5² + 12² = 25 + 144 = 169 = 13², cevap 13 cm’dir.' },
      { front: 'Pisagor bağıntısı hangi üçgenlerde geçerlidir?', back: 'Yalnızca dik açılı (90° içeren) üçgenlerde geçerlidir.' },
      { front: 'Kenarları 6, 8, 10 olan üçgen dik üçgen midir?', back: 'Evet, 3-4-5 üçgeninin 2 katıdır (36 + 64 = 100).' },
    ],
    quiz: [
      {
        question: 'Dik kenarları 9 cm ve 12 cm olan bir dik üçgenin hipotenüsü kaç cm’dir?',
        options: ['13', '15', '18', '21'],
        correctIndex: 1,
        explanation: '3-4-5 üçgeninin 3 katıdır: 9² + 12² = 81 + 144 = 225 = 15².',
      },
      {
        question: 'Hipotenüsü 10 cm ve bir dik kenarı 6 cm olan üçgenin diğer dik kenarı kaçtır?',
        options: ['4', '6', '8', '9'],
        correctIndex: 2,
        explanation: '6² + b² = 10² ⇒ b² = 100 - 36 = 64 ⇒ b = 8 cm.',
      },
      {
        question: 'Aşağıdaki kenar üçlülerinden hangisi bir dik üçgen oluşturur?',
        options: ['4 - 5 - 6', '5 - 12 - 13', '6 - 7 - 8', '2 - 3 - 4'],
        correctIndex: 1,
        explanation: '5² + 12² = 25 + 144 = 169 = 13² eşitliğini yalnızca 5-12-13 sağlar.',
      },
    ],
    lab: {
      type: 'geometry',
      title: 'Pisagor Teoremi Laboratuvarı',
      instruction: 'Dik kenar uzunluklarını (a ve b) sürükleyerek kare alanları toplamının hipotenüs karesine (c²) eşitliğini gözlemleyin.',
      mode: 'pythagoras',
      initialParams: { a: 3, b: 4 },
    },
  },
  {
    id: 'ort-fen-asitbaz',
    subjectId: 'ort-fen',
    levelId: 'ortaokul',
    grade: 8,
    unit: '4. Ünite · Madde ve Endüstri',
    title: 'Asitler, Bazlar ve pH Ölçeği',
    durationMinutes: 10,
    summary: 'Günlük yaşamdan sıvıların pH değerini değiştirerek asidik, nötr ve bazik özelliklerini ölçün.',
    overview: [
      'Sulu çözeltilerde hidrojen iyonu (H⁺) derişimi yüksek olan maddeler asidik, hidroksit iyonu (OH⁻) derişimi yüksek olanlar bazik özellik gösterir. Saf su gibi dengeli ortamlar nötrdür.',
      'pH ölçeği 0 ile 14 arasındadır ve logaritmik çalışır: pH’ın 1 birim değişmesi asitlik/bazlık gücünün 10 kat değişmesi demektir.',
    ],
    dailyLifeExample:
      'Mide asidi sindirime yardımcı olur (pH ≈ 1,5); karbonatlı veya antiasit içerikli maddeler bazik yapısıyla aşırı asitliği dengelemek için nötralleşme tepkimesi verir.',
    curiousFact:
      'Kırmızı lahana suyu doğal bir belirteçtir: Asit damlatıldığında pembeye, baz damlatıldığında yeşil-mavi tonlara dönüşür.',
    keyConcepts: [
      { term: 'Asit (pH < 7)', definition: 'Suda H⁺ iyonu verir; mavi turnusolu kırmızıya çevirir.' },
      { term: 'Nötr (pH = 7)', definition: 'H⁺ ve OH⁻ derişimlerinin eşit olduğu saf su gibi ortamlardır.' },
      { term: 'Baz (pH > 7)', definition: 'Suda OH⁻ iyonu verir; kırmızı turnusolu maviye çevirir.' },
    ],
    flashcards: [
      { front: 'pH değeri 3 olan madde mi, 6 olan madde mi daha güçlü asittir?', back: 'pH 3 olan madde daha güçlü asittir (0’a yaklaştıkça asitlik artar).' },
      { front: 'Asit ile baz tepkimeye girdiğinde genelde ne oluşur?', back: 'Nötralleşme tepkimesiyle tuz ve su oluşur.' },
      { front: 'Sabun ve deterjanlar hangi gruptadır?', back: 'Kayganlık hissi veren bazik maddelerdir (pH > 7).' },
    ],
    quiz: [
      {
        question: 'pH değeri 2,2 olan limon suyu için aşağıdakilerden hangisi doğrudur?',
        options: ['Zayıf bazdır', 'Nötr maddedir', 'Güçlü asit özelliği gösterir', 'Kırmızı turnusolu maviye çevirir'],
        correctIndex: 2,
        explanation: 'pH değeri 7’den oldukça küçük olduğu için limon suyu belirgin asidik özellik taşır.',
      },
      {
        question: 'pH’ın 5’ten 4’e düşmesi ortamdaki asitlik derişimini nasıl değiştirir?',
        options: ['2 kat artırır', '10 kat artırır', '10 kat azaltır', 'Değiştirmez'],
        correctIndex: 1,
        explanation: 'pH ölçeği logaritmiktir; her 1 birimlik düşüş H⁺ derişimini 10 kat artırır.',
      },
      {
        question: 'Mavi turnusol kâğıdını kırmızıya çevirmeyen, ele kayganlık hissi veren sıvının pH’ı hangisi olabilir?',
        options: ['1,5', '4,0', '6,5', '10,5'],
        correctIndex: 3,
        explanation: 'Kayganlık hissi bazlara özgüdür ve bazların pH değeri 7’den büyüktür.',
      },
    ],
    lab: {
      type: 'ph',
      title: 'İnteraktif pH Ölçeği ve Belirteç',
      instruction: 'pH sürgüsünü hareket ettirin veya örnek maddelere tıklayarak turnusol rengi ile H⁺/OH⁻ oranını inceleyin.',
      initialParams: { ph: 7 },
    },
  },
  {
    id: 'ort-fen-hucre',
    subjectId: 'ort-fen',
    levelId: 'ortaokul',
    grade: 7,
    unit: '3. Ünite · Vücudumuzdaki Sistemler',
    title: 'Hücre Yapısı ve Organeller',
    durationMinutes: 10,
    summary: 'Bitki ve hayvan hücresini karşılaştırarak her bir organelin görevini kesit üzerinde keşfedin.',
    overview: [
      'Canlıların canlılık özelliği gösteren en küçük yapısal ve işlevsel birimi hücredir. Bir hücre dıştan içe doğru hücre zarı, sitoplazma ve çekirdekten oluşur.',
      'Bitki hücreleri hayvan hücrelerinden farklı olarak hücre duvarı, kloroplast ve büyük merkezi koful içerir.',
    ],
    dailyLifeExample:
      'Hücre tıpkı planlı bir şehir gibidir: Çekirdek yönetim merkezi, mitokondri enerji santrali, hücre zarı ise giriş-çıkışı kontrol eden güvenlik kapısıdır.',
    curiousFact:
      'Yetişkin bir insan vücudunda yaklaşık 30 trilyon hücre bulunur ve her saniye milyonlarca yeni hücre eskiyenlerin yerini alır.',
    keyConcepts: [
      { term: 'Mitokondri', definition: 'Hücresel solunumla ATP enerjisi üreten organeldir.' },
      { term: 'Kloroplast', definition: 'Bitki hücrelerinde fotosentezle besin ve oksijen üretir.' },
      { term: 'Ribozom', definition: 'Tüm canlı hücrelerde ortak bulunan protein sentez merkezidir.' },
    ],
    flashcards: [
      { front: 'Hücre duvarı hangi hücre tipinde bulunur?', back: 'Bitki, mantar ve bakteri hücrelerinde bulunur; hayvan hücresinde yoktur.' },
      { front: 'Protein sentezinden sorumlu organel hangisidir?', back: 'Ribozomdur (zarsız en küçük organeldir).' },
      { front: 'Hücrede enerji üretim merkezi hangisidir?', back: 'Mitokondridir.' },
    ],
    quiz: [
      {
        question: 'Aşağıdaki yapılardan hangisi bitki hücresinde bulunup hayvan hücresinde bulunmaz?',
        options: ['Çekirdek', 'Mitokondri', 'Kloroplast', 'Ribozom'],
        correctIndex: 2,
        explanation: 'Kloroplast fotosentez yaptığı için yalnızca bitki ve alg gibi üretici hücrelerde bulunur.',
      },
      {
        question: 'Hücrenin yönetim ve kalıtım merkezi olan yapı hangisidir?',
        options: ['Golgi aygıtı', 'Çekirdek', 'Koful', 'Endoplazmik retikulum'],
        correctIndex: 1,
        explanation: 'Çekirdek, DNA’yı barındırır ve hücredeki tüm yaşamsal olayları yönetir.',
      },
      {
        question: 'Bütün canlı hücrelerde ortak olarak bulunan zarsız organel hangisidir?',
        options: ['Mitokondri', 'Kloroplast', 'Ribozom', 'Merkezi koful'],
        correctIndex: 2,
        explanation: 'Protein sentezi her canlı hücrede zorunlu olduğundan ribozom tüm hücrelerde ortaktır.',
      },
    ],
    lab: {
      type: 'cell',
      title: 'Hücre Kesiti ve Organel Rehberi',
      instruction: 'Hayvan ve bitki hücresi arasında geçiş yapın; organellere tıklayarak görevlerini ve benzetmelerini okuyun.',
    },
  },
  {
    id: 'ort-ink-mucadele',
    subjectId: 'ort-ink',
    levelId: 'ortaokul',
    grade: 8,
    unit: '2. Ünite · Millî Uyanış',
    title: 'Kongrelerden Lozan’a Bağımsızlık Süreci',
    durationMinutes: 11,
    summary: 'Millî Mücadele’nin diplomatik ve askerî kararlarını tek bir kronolojik eksen üzerinde karşılaştırın.',
    overview: [
      'Amasya Genelgesi’nde “Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır” ilkesi ilan edilerek hareketin amacı ve yöntemi belirlendi.',
      'Erzurum ve Sivas Kongreleri ile yerel cemiyetler tek çatı altında birleştirildi; Sakarya ve Büyük Taarruz sonrasında ise Lozan Barış Antlaşması ile bağımsızlık uluslararası alanda tanındı.',
    ],
    dailyLifeExample:
      'Bugünkü anayasal haklar, eğitim kurumları ve ekonomik bağımsızlık kavramlarının pek çoğu Lozan ve Cumhuriyet dönemindeki temel kararlara dayanır.',
    curiousFact:
      'Sivas Kongresi tüm yurdu kapsayan ilk ve tek kongre olarak Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti’ni kurarak birlik mesajını resmîleştirmiştir.',
    keyConcepts: [
      { term: 'Misak-ı Millî', definition: 'Son Osmanlı Mebusan Meclisi’nde kabul edilen millî sınırlar ve tam bağımsızlık belgesidir.' },
      { term: 'Tekalif-i Millîye', definition: 'Sakarya Savaşı öncesinde ordunun ihtiyaçlarını karşılamak için çıkarılan dayanışma emirleridir.' },
      { term: 'Lozan Antlaşması', definition: '24 Temmuz 1923’te imzalanan ve Türkiye’nin bağımsızlığını tanıyan uluslararası antlaşmadır.' },
    ],
    flashcards: [
      { front: 'Manda ve himaye kesin olarak nerede reddedildi?', back: 'Sivas Kongresi’nde kesin olarak reddedildi.' },
      { front: 'TBMM’yi uluslararası alanda ilk tanıyan devlet hangisidir?', back: 'Gümrü Antlaşması ile Ermenistan’dır.' },
      { front: 'Lozan Barış Antlaşması’nda Türk heyetinin başkanı kimdir?', back: 'İsmet İnönü’dür.' },
    ],
    quiz: [
      {
        question: '“Millî sınırlar içinde vatan bir bütündür, parçalanamaz” kararı ilk kez nerede alınmıştır?',
        options: ['Erzurum Kongresi', 'Lozan Antlaşması', 'Amasya Görüşmeleri', 'Mudanya Ateşkesi'],
        correctIndex: 0,
        explanation: 'Bu karar ilk kez Erzurum Kongresi’nde alınmış ve daha sonra Misak-ı Millî’ye temel olmuştur.',
      },
      {
        question: 'Kapitülasyonların tamamen kaldırıldığı antlaşma hangisidir?',
        options: ['Mondros Ateşkesi', 'Gümrü Antlaşması', 'Lozan Barış Antlaşması', 'Ankara Antlaşması'],
        correctIndex: 2,
        explanation: 'Ekonomik bağımsızlığımızı kısıtlayan kapitülasyonlar 24 Temmuz 1923 Lozan Antlaşması ile kaldırılmıştır.',
      },
      {
        question: 'Sivas Kongresi’nin Erzurum Kongresi’nden en temel farkı nedir?',
        options: ['Toplanış ve karar bakımından tüm yurdu kapsaması', 'Sadece askerî kararlar alması', 'İstanbul’da toplanması', 'Yabancı devletlerce desteklenmesi'],
        correctIndex: 0,
        explanation: 'Sivas Kongresi hem toplanış biçimi hem de aldığı kararlar yönüyle ulusal bir kongredir.',
      },
    ],
    lab: {
      type: 'timeline',
      title: 'İnkılap Tarihi Karar Eksenleri',
      instruction: 'Tarihlere tıklayarak her gelişmenin siyasi sonucunu ve bir sonraki aşamayla bağlantısını inceleyin.',
      timelineEvents: [
        {
          year: 'Temmuz 1919',
          title: 'Erzurum Kongresi',
          place: 'Erzurum',
          summary: 'Toplanışı bölgesel, kararları ulusal olan ilk kongre olarak millî sınırlar vurgulandı.',
          impact: 'Manda ve himaye ilk kez burada reddedildi.',
        },
        {
          year: 'Eylül 1919',
          title: 'Sivas Kongresi',
          place: 'Sivas',
          summary: 'Tüm yararlı cemiyetler Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti altında birleştirildi.',
          impact: 'Ulusal mücadelede tam örgütlenme sağlandı.',
        },
        {
          year: 'Ocak 1920',
          title: 'Misak-ı Millî',
          place: 'İstanbul',
          summary: 'Bağımsız Türkiye’nin sınırlarını ve ekonomik özgürlüğünü tarif eden tarihî bildiri kabul edildi.',
          impact: 'TBMM’nin dış politikadaki temel hedef listesi oldu.',
        },
        {
          year: 'Temmuz 1923',
          title: 'Lozan Antlaşması',
          place: 'İsviçre',
          summary: 'Yeni Türk devletinin bağımsızlığı ve eşitliği dünya devletleri tarafından kabul edildi.',
          impact: 'Kapitülasyonlar kaldırıldı ve barış dönemi başladı.',
        },
      ],
    },
  },
  {
    id: 'ort-ing-tenses',
    subjectId: 'ort-ing',
    levelId: 'ortaokul',
    grade: 7,
    unit: '2. Ünite · Biographies & Daily Life',
    title: 'İngilizcede Zaman Yapıları (Tenses)',
    durationMinutes: 9,
    summary: 'Aynı eylemin geçmiş, genel, şimdiki ve gelecek zamanlarda nasıl şekil değiştirdiğini karşılaştırın.',
    overview: [
      'İngilizcede zamanlar yalnızca “ne zaman” sorusunu değil, eylemin alışkanlık mı yoksa şu an süren geçici bir durum mu olduğunu da ifade eder.',
      'Present Simple düzenli alışkanlıkları ve genel doğruları, Present Continuous ise tam konuşma anındaki hareketi anlatır.',
    ],
    dailyLifeExample:
      '“I read every evening” düzenli bir rutini, “I am reading right now” ise o saniyede elinizde kitap olduğunu anlatır.',
    curiousFact:
      'İngilizcede “know, believe, love, want” gibi durum fiilleri genellikle “-ing” ekiyle kullanılmaz.',
    keyConcepts: [
      { term: 'Present Simple', definition: 'Genel doğrular, alışkanlıklar ve bilimsel gerçekler.', formula: 'S + V1 / V(s)' },
      { term: 'Present Continuous', definition: 'Konuşma anında devam eden eylemler.', formula: 'S + am/is/are + V-ing' },
      { term: 'Past Simple', definition: 'Geçmişte belirli bir zamanda tamamlanmış olaylar.', formula: 'S + V2' },
    ],
    flashcards: [
      { front: '“Every morning, always, usually” hangi zamanla kullanılır?', back: 'Present Simple (geniş zaman) ile kullanılır.' },
      { front: '“Right now, at the moment” ipuçları hangi zamanı gösterir?', back: 'Present Continuous (şimdiki zaman) yapısını gösterir.' },
      { front: '“Yesterday, last year, ago” neyin işaretidir?', back: 'Past Simple (belirli geçmiş zaman) işaretidir.' },
    ],
    quiz: [
      {
        question: '“Look! The train ____ right now.” cümlesindeki boşluğa hangisi gelmelidir?',
        options: ['arrives', 'arrived', 'is arriving', 'will arrive'],
        correctIndex: 2,
        explanation: '“Look!” ve “right now” ifadeleri eylemin tam şu an gerçekleştiğini gösterir.',
      },
      {
        question: '“Water ____ at 100 degrees Celsius.” cümlesi için doğru seçim hangisidir?',
        options: ['is boiling', 'boils', 'boiled', 'boiling'],
        correctIndex: 1,
        explanation: 'Bilimsel ve genel doğrular Present Simple ile ifade edilir.',
      },
      {
        question: '“We ____ to Ankara last summer.” cümlesi hangi fiil biçimini ister?',
        options: ['go', 'goes', 'went', 'are going'],
        correctIndex: 2,
        explanation: '“Last summer” geçmişte tamamlanmış bir zamanı belirttiği için fiilin 2. hâli (went) kullanılır.',
      },
    ],
    lab: {
      type: 'tense',
      title: 'Zaman Değiştirici ve Yapı Karşılaştırma',
      instruction: 'Zaman sekmeleri arasında geçiş yaparak fiilin, yardımcı fiilin ve zaman zarflarının değişimini görün.',
      tenseScenarios: [
        {
          tenseName: 'Past Simple',
          trLabel: 'Geçmiş Zaman',
          formula: 'Özne + V2 (studied) + Zaman',
          sentence: 'Deniz studied astronomy in the library yesterday.',
          highlightedWord: 'studied',
          turkish: 'Deniz dün kütüphanede astronomi çalıştı.',
          usage: 'Geçmişte başlayıp bitmiş ve zamanı belli olan olayları anlatır.',
        },
        {
          tenseName: 'Present Simple',
          trLabel: 'Geniş Zaman',
          formula: 'Özne + V(s) (studies)',
          sentence: 'Deniz studies astronomy in the library every Friday.',
          highlightedWord: 'studies',
          turkish: 'Deniz her cuma kütüphanede astronomi çalışır.',
          usage: 'Tekrarlanan rutinleri, alışkanlıkları ve genel gerçekleri ifade eder.',
        },
        {
          tenseName: 'Present Continuous',
          trLabel: 'Şimdiki Zaman',
          formula: 'Özne + is/are + V-ing',
          sentence: 'Deniz is studying astronomy in the library right now.',
          highlightedWord: 'is studying',
          turkish: 'Deniz şu anda kütüphanede astronomi çalışıyor.',
          usage: 'Konuşma anında devam etmekte olan eylemleri aktarır.',
        },
        {
          tenseName: 'Future (will)',
          trLabel: 'Gelecek Zaman',
          formula: 'Özne + will + V1',
          sentence: 'Deniz will study astronomy at university next year.',
          highlightedWord: 'will study',
          turkish: 'Deniz gelecek yıl üniversitede astronomi okuyacak.',
          usage: 'Geleceğe yönelik öngörü, söz ve kararları bildirir.',
        },
      ],
    },
  },
  {
    id: 'ort-tur-fiilimsi',
    subjectId: 'ort-tur',
    levelId: 'ortaokul',
    grade: 8,
    unit: '1. Ünite · Sözcükte ve Cümlede Yapı',
    title: 'Fiilimsiler (Eylemsiler) ve Cümle İşlevi',
    durationMinutes: 9,
    summary: 'İsim-fiil, sıfat-fiil ve zarf-fiil eklerini gerçek cümleler üzerinde tıklayarak ayırt edin.',
    overview: [
      'Fiilimsiler, fiil kök veya gövdelerinden belirli yapım ekleriyle türetilen ancak cümle içinde isim, sıfat ya da zarf görevi üstlenen sözcüklerdir. Kip ve kişi eki almazlar.',
      'Olumsuzluk eki (-ma/-me) alabilmeleri onları kalıcı isimlerden ayıran en pratik testtir.',
    ],
    dailyLifeExample:
      '“Gelen yolcuları karşılamak için erken çıktık” cümlesinde “gelen” bir sıfat-fiil (hangi yolcular?), “karşılamak” ise bir isim-fiildir (ne için?).',
    curiousFact:
      'Türkçedeki “dolma, dondurma, çakmak” gibi sözcükler köken olarak fiilimsi eki taşısa da zamanla tek bir nesneyi karşılayarak kalıcı isme dönüşmüştür.',
    keyConcepts: [
      { term: 'İsim-Fiil (Mastar)', definition: 'Fiili ad görevine dönüştüren -ma, -ış, -mak ekleriyle kurulur.' },
      { term: 'Sıfat-Fiil (Ortaç)', definition: 'Bir ismi niteleyen -an, -ası, -mez, -ar, -dik, -ecek, -miş ekleriyle oluşur.' },
      { term: 'Zarf-Fiil (Bağ-Fiil)', definition: 'Yükleme “ne zaman?” veya “nasıl?” sorusunu yanıtlar (-ıp, -arak, -ken, -dıkça).' },
    ],
    flashcards: [
      { front: 'Fiilimsiler kip ve kişi eki alır mı?', back: 'Hayır; yalnızca fiilimsi ve gerektiğinde isim çekim ekleri alırlar.' },
      { front: '“Çakmak” sözcüğü “ateş yakma aracı” anlamında fiilimsi midir?', back: 'Hayır; olumsuzluk eki alamadığı için kalıcı isimdir.' },
      { front: 'Zarf-fiil eki taşıyan sözcük hangi soruları yanıtlar?', back: 'Çoğunlukla “ne zaman?” ve “nasıl?” sorularını yanıtlar.' },
    ],
    quiz: [
      {
        question: '“Gülümseyerek odaya giren öğrenci soruyu çözmeyi başardı.” cümlesinde kaç fiilimsi vardır?',
        options: ['1', '2', '3', '4'],
        correctIndex: 2,
        explanation: '“gülümseyerek” (zarf-fiil), “giren” (sıfat-fiil) ve “çözmeyi” (isim-fiil) olmak üzere 3 fiilimsi vardır.',
      },
      {
        question: 'Aşağıdaki cümlelerin hangisinde sıfat-fiil kullanılmıştır?',
        options: ['Kitap okumayı seviyorum.', 'Koşa koşa durağa yetişti.', 'Kırılan camı hemen temizledik.', 'Yarın erken kalkacağız.'],
        correctIndex: 2,
        explanation: '“Kırılan” sözcüğü “cam” ismini nitelediği için sıfat-fiildir (-an).',
      },
      {
        question: 'Bir sözcüğün isim-fiil mi yoksa kalıcı isim mi olduğunu anlamak için hangi ek denenir?',
        options: ['Çoğul eki (-lar)', 'Olumsuzluk eki (-ma/-me)', 'Bulunma eki (-da)', 'İyelik eki (-m)'],
        correctIndex: 1,
        explanation: 'Fiilimsiler olumsuzluk eki (-ma/-me) alabilir; kalıcı isimler bu anlamda olumsuz yapılamaz.',
      },
    ],
    lab: {
      type: 'sentence',
      title: 'Fiilimsi Türü Çözümleyici',
      instruction: 'Cümle içindeki sözcük gruplarına tıklayarak hangi fiilimsi ekiyle türediğini ve cümledeki görevini inceleyin.',
      sentenceExamples: [
        {
          label: 'Örnek 1 · Üç Tür Bir Arada',
          parts: [
            { text: 'Sabah erken uyanıp', role: 'Zarf-Fiil (-ıp)', explanation: '“Nasıl/ne zaman?” sorusunu yanıtlayarak eylemi bağlar.', highlight: true },
            { text: 'bahçede açan', role: 'Sıfat-Fiil (-an)', explanation: '“Çiçekleri” ismini niteleyen ortaç görevindedir.', highlight: true },
            { text: 'çiçekleri sulamayı', role: 'İsim-Fiil (-ma)', explanation: 'Eylemin adını oluşturup nesne görevinde kullanılmıştır.', highlight: true },
            { text: 'hiç aksatmazdı.', role: 'Çekimli Fiil (Yüklem)', explanation: 'Kip ve kişi eki almış asıl yüklemdir; fiilimsi değildir.' },
          ],
          note: 'Bir cümlede kaç fiilimsi varsa o kadar yan yargı bulunur.',
        },
        {
          label: 'Örnek 2 · Kalıcı İsim Ayrımı',
          parts: [
            { text: 'Mutfaktan gelen', role: 'Sıfat-Fiil (-an)', explanation: '“Koku” ismini niteler; olumsuz hâli “gelmeyen” olabilir.', highlight: true },
            { text: 'dolma', role: 'Kalıcı İsim', explanation: 'Bir yemeğin adı hâline gelmiştir; fiilimsi değildir.' },
            { text: 'kokusunu duyar duymaz', role: 'Zarf-Fiil (-r ... -maz)', explanation: '“Ne zaman?” sorusuna yanıt verir; tezlik bildirir.', highlight: true },
            { text: 'masaya geçti.', role: 'Çekimli Fiil (Yüklem)', explanation: 'Görülen geçmiş zaman eki almış temel yüklemdir.' },
          ],
          note: '“Dolma” sözcüğüne olumsuzluk eki (-ma) getirildiğinde anlam bozulduğu için kalıcı isim sayılır.',
        },
      ],
    },
  },
];
