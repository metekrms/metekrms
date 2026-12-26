import type { Topic } from '../types/curriculum';

export const MAARIF_EXTRA_TOPICS: Topic[] = [
  // ================= İLKOKUL — MAARİF MODELİ =================
  {
    id: 'ilk-mat-veri',
    subjectId: 'ilk-mat',
    levelId: 'ilkokul',
    grade: 1,
    unit: '4. Tema · Veriye Dayalı Araştırma',
    theme: 'Veriye Dayalı Araştırma',
    skills: ['Veri Okuryazarlığı', 'Karşılaştırma', 'Sınıflandırma'],
    valueFocus: 'Doğruluk · Gözlemlerin dürüst ve düzenli kaydı',
    title: 'Veri Toplama ve Sütun Grafiği Okuma',
    durationMinutes: 7,
    summary: 'Meyve sayılarını kaydırarak en çok ve en az tercih edilen değerlerin sütun grafiğinde nasıl göründüğünü keşfedin.',
    overview: [
      'Türkiye Yüzyılı Maarif Modeli’nde veriyle düşünme ilkokul 1. sınıftan itibaren başlar. Günlük sorulara yanıt ararken nesneleri sayıp gruplandırmak bilimsel araştırmanın ilk adımıdır.',
      'Sütun grafiği, hangi grubun daha fazla ya da daha az olduğunu tek bakışta karşılaştırmayı sağlar.',
    ],
    dailyLifeExample:
      'Sınıfta en çok sevilen meyveyi belirlemek için herkesin seçimini tabloya yazıp sütunlara dökmek, veriye dayalı karar vermektir.',
    curiousFact:
      'İlk grafiksel tablolar yüzlerce yıl önce gemi yüklerini ve tarım hasadını hızlıca karşılaştırmak için çizilmiştir.',
    keyConcepts: [
      { term: 'Veri', definition: 'Araştırma sorusuna yanıt olarak toplanan sayı veya gözlemlerdir.' },
      { term: 'Açıklık', definition: 'En büyük değer ile en küçük değer arasındaki farktır.' },
      { term: 'Sütun Grafiği', definition: 'Kategorileri yükseklikleri değerle orantılı çubuklarla gösteren grafiktir.' },
    ],
    flashcards: [
      { front: 'Grafikte en uzun sütun neyi gösterir?', back: 'En büyük sayıya veya en çok seçilen seçeneğe karşılık gelir.' },
      { front: 'Veri toplamadan önce ne belirlenir?', back: 'Açık ve yanıtlanabilir bir araştırma sorusu belirlenir.' },
      { front: 'En büyük sayı 9, en küçük sayı 4 ise açıklık kaçtır?', back: '9 − 4 = 5 olur.' },
    ],
    quiz: [
      {
        question: 'Bir grafikte Elma 6, Armut 9, Muz 4 olarak gösteriliyor. En çok sevilen meyve hangisidir?',
        options: ['Elma', 'Armut', 'Muz', 'Hepsi eşittir'],
        correctIndex: 1,
        explanation: 'En yüksek sayısal değer (9) Armut grubuna aittir.',
      },
      {
        question: 'Yukarıdaki verilerde en büyük ve en küçük değer arasındaki fark (açıklık) kaçtır?',
        options: ['3', '4', '5', '6'],
        correctIndex: 2,
        explanation: 'En büyük değer 9, en küçük değer 4 olduğuna göre fark 9 − 4 = 5’tir.',
      },
      {
        question: 'Sütun grafiği kullanmanın temel yararı nedir?',
        options: ['Sayıları gizlemek', 'Grupları hızlıca karşılaştırmak', 'Kelimeleri hecelemek', 'Saat okumak'],
        correctIndex: 1,
        explanation: 'Çubuk yükseklikleri sayesinde karşılaştırma tek bakışta yapılır.',
      },
    ],
    lab: {
      type: 'statistics',
      mode: 'primary',
      title: 'İlkokul Meyve Grafiği ve Veri Sayacı',
      instruction: 'Her meyvenin sürgüsünü değiştirerek sütun yüksekliklerini, ortalamayı ve açıklığı inceleyin.',
    },
  },
  {
    id: 'ilk-hb-degerler',
    subjectId: 'ilk-hb',
    levelId: 'ilkokul',
    grade: 1,
    unit: '1. Öğrenme Alanı · Ben ve Okulum',
    theme: 'Ben ve Okulum',
    skills: ['Sosyal-Duygusal Öğrenme', 'Empati', 'İletişim'],
    valueFocus: 'Saygı ve Sorumluluk · Nezaket ve ortak yaşam kültürü',
    title: 'Okulda Saygı, Sorumluluk ve Birlikte Yaşam',
    durationMinutes: 6,
    summary: 'Günlük okul cümlelerindeki nezaket, adalet ve sorumluluk ifadelerini tıklayarak inceleyin.',
    overview: [
      'Hayat Bilgisi dersinin yeni öğrenme alanlarından “Ben ve Okulum”, öğrencinin kendini tanıması, okul kurallarının amacını kavraması ve arkadaşlarıyla sağlıklı iletişim kurmasına odaklanır.',
      'Maarif Modeli’nin üç çatı değeri olan Adalet, Saygı ve Sorumluluk okul içindeki en küçük günlük davranışlarda hayat bulur.',
    ],
    dailyLifeExample:
      'Söz alarak konuşmak saygıyı, sınıf eşyalarını özenle kullanmak sorumluluğu, oyun sırasına uymak ise adaleti gösterir.',
    curiousFact:
      'Araştırmalar, düzenli olarak “teşekkür ederim” ve “lütfen” kullanılan sınıflarda arkadaşlık ilişkilerinin ve odaklanmanın belirgin biçimde arttığını gösteriyor.',
    keyConcepts: [
      { term: 'Saygı', definition: 'Başkalarının haklarına, söz hakkına ve farklılıklarına özen göstermektir.' },
      { term: 'Sorumluluk', definition: 'Kendi görev ve davranışlarımızın sonucunu üstlenmektir.' },
      { term: 'Adalet', definition: 'Herkese eşit ve hakkaniyetli davranma bilincidir.' },
    ],
    flashcards: [
      { front: 'Maarif Modeli’nin üç çatı değeri nelerdir?', back: 'Adalet, Saygı ve Sorumluluk.' },
      { front: 'Kantin veya kütüphanede sıraya uymak hangi değeri gösterir?', back: 'Adalet ve başkalarının hakkına saygı değerini gösterir.' },
      { front: 'Ödevini zamanında yapmak hangi erdemle ilgilidir?', back: 'Sorumluluk ve çalışkanlık ile ilgilidir.' },
    ],
    quiz: [
      {
        question: 'Arkadaşı konuşurken sözünü kesmeden dinleyen bir öğrenci hangi değeri sergiler?',
        options: ['Saygı', 'Tasarruf', 'Acelecilik', 'Kayıtsızlık'],
        correctIndex: 0,
        explanation: 'Konuşan kişiyi dikkatle dinlemek iletişimde temel saygı davranışıdır.',
      },
      {
        question: 'Sınıf tahtasını silme görevi kendisinde olan bir öğrencinin görevini yerine getirmesi neyi gösterir?',
        options: ['Sorumluluk', 'Şans', 'Yorgunluk', 'Unutkanlık'],
        correctIndex: 0,
        explanation: 'Üstlenilen görevi düzenli yapmak sorumluluk bilincidir.',
      },
      {
        question: 'Aşağıdakilerden hangisi Türkiye Yüzyılı Maarif Modeli’nin çatı değerlerinden biridir?',
        options: ['Adalet', 'Rekabet', 'Hız', 'Şans'],
        correctIndex: 0,
        explanation: 'Modelin merkezindeki üç çatı değer Adalet, Saygı ve Sorumluluk olarak tanımlanır.',
      },
    ],
    lab: {
      type: 'sentence',
      title: 'Nezaket ve Değer Çözümleme',
      instruction: 'Cümle parçalarına tıklayarak hangi davranışın hangi erdemi ve iletişim becerisini yansıttığını görün.',
      sentenceExamples: [
        {
          label: 'Sınıf İçi İletişim',
          parts: [
            { text: 'Söz isteyip', role: 'Saygı', explanation: 'Başkalarının konuşma hakkına özen göstermeyi ifade eder.', highlight: true },
            { text: 'sıramı bekleyerek', role: 'Adalet ve Sabır', explanation: 'Herkesin eşit hakla paylaşım yapmasına katkı sunar.', highlight: true },
            { text: 'fikrimi nazikçe', role: 'Empati ve İletişim', explanation: 'Düşünceyi kırıcı olmadan açık biçimde dile getirmektir.' },
            { text: 'paylaştım.', role: 'Katılım', explanation: 'Sınıf içi iş birliğini güçlendiren aktif davranıştır.' },
          ],
          note: 'Günlük davranışlardaki küçük tercihler ortak yaşam kalitesini doğrudan belirler.',
        },
      ],
    },
  },
  {
    id: 'ilk-fen-surdurulebilir',
    subjectId: 'ilk-fen',
    levelId: 'ilkokul',
    grade: 4,
    unit: '6. Ünite · Sürdürülebilir Yaşam',
    theme: 'Sürdürülebilir Yaşam ve Doğa',
    skills: ['Çevre Okuryazarlığı', 'Sorgulama', 'Neden-Sonuç İlişkisi'],
    valueFocus: 'Tasarruf ve Duyarlılık · Gelecek kuşaklara temiz bir çevre',
    title: 'Atmosferimiz, İklim ve Doğa Bilinci',
    durationMinutes: 8,
    summary: 'Dünya’yı koruyan hava katmanlarını ve neden suyu, enerjiyi tasarruflu kullanmamız gerektiğini inceleyin.',
    overview: [
      'Yaşadığımız Dünya’nın çevresini saran hava örtüsü bize yalnızca nefes almamız için oksijen sağlamakla kalmaz; zararlı güneş ışınlarını ve aşırı sıcaklık değişimlerini de dengeler.',
      'Geri dönüşüm, su tasarrufu ve ağaçlandırma gibi küçük günlük alışkanlıklar doğanın dengesini korumaya yardımcı olur.',
    ],
    dailyLifeExample:
      'Kağıtları geri dönüşüm kutusuna ayırmak, diş fırçalarken musluğu kapatmak ve gereksiz ışıkları söndürmek çevreye doğrudan katkı sağlar.',
    curiousFact:
      'Geri dönüştürülen tek bir alüminyum kutu, bir televizyonu yaklaşık üç saat çalıştıracak kadar enerji tasarrufu sağlar.',
    keyConcepts: [
      { term: 'Sürdürülebilirlik', definition: 'Bugünün ihtiyaçlarını doğaya zarar vermeden, yarını düşünerek karşılamaktır.' },
      { term: 'Geri Dönüşüm', definition: 'Cam, kâğıt, plastik ve metal atıkların yeniden ham maddeye dönüştürülmesidir.' },
      { term: 'Troposfer', definition: 'Nefes aldığımız ve hava olaylarının yaşandığı en alt hava katmanıdır.' },
    ],
    flashcards: [
      { front: 'Üç temel çevre ilkesi (3R) nedir?', back: 'Azalt (Reduce), Yeniden Kullan (Reuse), Geri Dönüştür (Recycle).' },
      { front: 'Canlıların nefes aldığı katman hangisidir?', back: 'Troposfer katmanıdır.' },
      { front: 'Kâğıt tasarrufu neyi korur?', back: 'Ormanları, suyu ve enerji kaynaklarını korur.' },
    ],
    quiz: [
      {
        question: 'Aşağıdakilerden hangisi sürdürülebilir yaşam için olumlu bir davranıştır?',
        options: ['Suyu açık bırakmak', 'Atıkları türüne göre ayırmak', 'Plastik poşet tüketimini artırmak', 'Gereksiz ışıkları açık tutmak'],
        correctIndex: 1,
        explanation: 'Atıkları ayrıştırmak geri dönüşümü ve doğal kaynak tasarrufunu sağlar.',
      },
      {
        question: 'Bulut, yağmur ve rüzgâr gibi olaylar hangi hava katmanında gerçekleşir?',
        options: ['Troposfer', 'Mezosfer', 'Termosfer', 'Ekzosfer'],
        correctIndex: 0,
        explanation: 'Su buharı ve hava olayları en alt katman olan Troposfer’de görülür.',
      },
      {
        question: 'Gelecek nesillerin kaynaklarını tüketmeden yaşamaya ne ad verilir?',
        options: ['Tüketim', 'Sürdürülebilirlik', 'Atık oluşumu', 'Hava kirliliği'],
        correctIndex: 1,
        explanation: 'Doğayla dengeli ve uzun vadeli yaşam yaklaşımına sürdürülebilirlik denir.',
      },
    ],
    lab: {
      type: 'atmosphere',
      title: 'Dünya’yı Koruyan Hava Katmanları',
      instruction: 'Katmanlara tıklayarak soluduğumuz havanın ve koruyucu ozon tabakasının konumunu keşfedin.',
    },
  },

  // ================= ORTAOKUL — MAARİF MODELİ =================
  {
    id: 'ort-mat-istatistik',
    subjectId: 'ort-mat',
    levelId: 'ortaokul',
    grade: 5,
    unit: '6. Tema · İstatistiksel Araştırma Süreci',
    theme: 'İstatistiksel Araştırma Süreci',
    skills: ['Veri Okuryazarlığı', 'İstatistiksel Düşünme', 'Yorumlama'],
    valueFocus: 'Bilimsel Dürüstlük · Verileri tarafsız yorumlama',
    title: 'İstatistiksel Araştırma, Ortalama ve Açıklık',
    durationMinutes: 10,
    summary: 'Haftalık çalışma verilerini değiştirerek aritmetik ortalama, ortanca ve açıklık ölçümlerini canlı hesaplayın.',
    overview: [
      'Yeni Maarif Modeli’nde istatistiksel araştırma süreci; araştırma sorusu üretme, veri toplama, düzenleme-görselleştirme ve sonuçları yorumlama adımlarından oluşur.',
      'Aritmetik ortalama tüm değerlerin dengesini, ortanca (medyan) sıralı verinin tam ortasını, açıklık ise verilerin ne kadar dağınık olduğunu gösterir.',
    ],
    dailyLifeExample:
      'Meteoroloji bültenlerindeki haftalık ortalama sıcaklık tahmini ya da bir sınıfın deneme ortalaması aynı formülle hesaplanır.',
    curiousFact:
      'Veri kümesinde aşırı büyük tek bir uç değer varsa ortalama yanıltıcı olabilir; bu nedenle istatistikçiler ortanca (medyan) değerine de mutlaka bakar.',
    keyConcepts: [
      { term: 'Aritmetik Ortalama', definition: 'Veri toplamının veri sayısına bölümüdür.', formula: 'x̄ = (∑xᵢ) / n' },
      { term: 'Ortanca (Medyan)', definition: 'Sıralı veri grubunun tam ortasında yer alan değerdir.' },
      { term: 'Açıklık (Ranj)', definition: 'En büyük veri ile en küçük veri arasındaki farktır.', formula: 'A = x_max − x_min' },
    ],
    flashcards: [
      { front: 'Veri grubunda açıklık büyükse bu ne anlama gelir?', back: 'Veriler birbirinden daha uzak ve dağınık dağılmıştır.' },
      { front: '5, 10, 15 sayılarının aritmetik ortalaması kaçtır?', back: '(5 + 10 + 15) / 3 = 10’dur.' },
      { front: 'Ortancayı bulmak için ilk adım nedir?', back: 'Verileri küçükten büyüğe (veya büyükten küçüğe) sıralamaktır.' },
    ],
    quiz: [
      {
        question: '10, 14, 18, 22, 26 verilerinin aritmetik ortalaması kaçtır?',
        options: ['16', '18', '20', '22'],
        correctIndex: 1,
        explanation: 'Toplam 90’dır; 90 / 5 = 18 bulunur.',
      },
      {
        question: '4, 19, 7, 12, 9 veri grubunun açıklığı kaçtır?',
        options: ['10', '12', '15', '19'],
        correctIndex: 2,
        explanation: 'En büyük 19, en küçük 4 olduğuna göre açıklık 19 − 4 = 15’tir.',
      },
      {
        question: 'Sıralanmış 3, 7, 11, 20, 40 verilerinin ortancası (medyanı) hangisidir?',
        options: ['7', '11', '16', '20'],
        correctIndex: 1,
        explanation: '5 veriden tam ortadaki (3. sıradaki) değer 11’dir.',
      },
    ],
    lab: {
      type: 'statistics',
      title: 'İstatistiksel Veri ve Sütun Grafiği Laboratuvarı',
      instruction: 'Hafta içi günlerin değerlerini sürükleyerek ortalama, ortanca ve açıklık değişimini gerçek zamanlı gözlemleyin.',
    },
  },
  {
    id: 'ort-sos-ortakmiras',
    subjectId: 'ort-sos',
    levelId: 'ortaokul',
    grade: 5,
    unit: '3. Öğrenme Alanı · Ortak Mirasımız',
    theme: 'Ortak Mirasımız',
    skills: ['Tarihsel Empati', 'Kronolojik Düşünme', 'Kültürel Miras Bilinci'],
    valueFocus: 'Saygı ve Sahiplenme · İnsanlığın ortak mirasını koruma',
    title: 'Anadolu ve Mezopotamya Medeniyetleri',
    durationMinutes: 10,
    summary: 'Göbeklitepe’den Hititlere, Sümerlerden Lidyalılara ilk yerleşim ve buluşları zaman ekseninde inceleyin.',
    overview: [
      'Mezopotamya ve Anadolu, bereketli nehir havzaları ve geçiş yolları sayesinde insanlık tarihinin en eski yerleşimlerine ve büyük buluşlarına ev sahipliği yaptı.',
      'Yazının icadı, ilk yazılı kanunlar, barış antlaşmaları ve madeni paranın kullanımı bu coğrafyanın tüm dünyaya armağanıdır.',
    ],
    dailyLifeExample:
      'Bugün kullandığımız saatteki 60 dakika, bir yılın 12 ayı ve alışverişteki para kavramı binlerce yıl önceki Mezopotamya ve Anadolu toplumlarının mirasıdır.',
    curiousFact:
      'Şanlıurfa’daki Göbeklitepe, Mısır Piramitleri’nden yaklaşık 7.000 yıl önce inşa edilmiş bilinen en eski anıtsal yapı topluluklarından biridir.',
    keyConcepts: [
      { term: 'Çivi Yazısı (Sümerler)', definition: 'MÖ 3200 civarında kil tabletler üzerine geliştirilen ve tarihi başlatan yazı sistemidir.' },
      { term: 'Kadeş Antlaşması (Hititler)', definition: 'Tarihte bilinen ilk yazılı barış antlaşmasıdır.' },
      { term: 'İlk Madeni Para (Lidyalılar)', definition: 'Takas ekonomisini kolaylaştırıp ticareti hızlandıran Anadolu buluşudur.' },
    ],
    flashcards: [
      { front: 'Tarih çağlarını başlatan icat nedir ve kime aittir?', back: 'Sümerlerin icat ettiği çivi yazısıdır.' },
      { front: 'Kral Yolu hangi medeniyetle özdeşleşmiştir?', back: 'Lidyalılar (Sardes’ten Mezopotamya’ya uzanan ticaret yolu).' },
      { front: 'Dünyanın ilk yazılı antlaşması hangisidir?', back: 'Hititler ile Mısır arasındaki Kadeş Antlaşması.' },
    ],
    quiz: [
      {
        question: 'Takas yönteminin zorluklarını ortadan kaldırarak ilk madeni parayı kullanan Anadolu uygarlığı hangisidir?',
        options: ['Sümerler', 'Lidyalılar', 'Urartular', 'Asurlular'],
        correctIndex: 1,
        explanation: 'Batı Anadolu’da yaşayan Lidyalılar madeni parayı bularak ticaretin hızlanmasını sağlamıştır.',
      },
      {
        question: 'Çivi yazısını bularak tarih çağlarını başlatan uygarlık hangisidir?',
        options: ['Sümerler', 'Frigler', 'İyonlar', 'Hititler'],
        correctIndex: 0,
        explanation: 'Sümerler tarım ürünlerini kaydetmek için kil tabletlere çivi yazısını geliştirmiştir.',
      },
      {
        question: 'Şanlıurfa’daki Göbeklitepe neden dünya tarihi için benzersizdir?',
        options: ['İlk modern fabrika olması', 'Bilinen en eski anıtsal yapılardan biri olması', 'İlk matbaanın burada kurulması', 'Sadece 100 yıllık olması'],
        correctIndex: 1,
        explanation: 'Göbeklitepe yaklaşık 12.000 yıllık geçmişiyle insanlığın yerleşik yaşam öncesi inanç ve mimari anlayışını aydınlatır.',
      },
    ],
    lab: {
      type: 'timeline',
      title: 'İlk Uygarlıklar ve Buluşlar Kronolojisi',
      instruction: 'Dönem başlıklarına tıklayarak Anadolu ve Mezopotamya’daki büyük kırılmaları inceleyin.',
      timelineEvents: [
        {
          year: 'MÖ ~9600',
          title: 'Göbeklitepe',
          place: 'Şanlıurfa / Anadolu',
          summary: 'T biçimli anıtsal dikilitaşlarıyla avcı-toplayıcı toplulukların ortak buluşma alanını ortaya çıkardı.',
          impact: 'Tarım ve yerleşik hayata geçiş anlayışını kökten güncelledi.',
        },
        {
          year: 'MÖ ~3200',
          title: 'Çivi Yazısının İcadı',
          place: 'Sümerler / Mezopotamya',
          summary: 'Zigguratlardaki ürün kayıtlarını tutmak için kil tabletler üzerinde simgeler geliştirildi.',
          impact: 'Tarih öncesi dönem kapandı ve yazılı tarih çağları başladı.',
        },
        {
          year: 'MÖ ~1280',
          title: 'Kadeş Antlaşması',
          place: 'Hititler ve Mısır',
          summary: 'İki büyük devlet arasındaki barış ve eşitlik koşullarını kayıt altına alan antlaşma imzalandı.',
          impact: 'Tarihin bilinen ilk yazılı uluslararası diplomasi belgesi oldu.',
        },
        {
          year: 'MÖ ~650',
          title: 'İlk Madeni Para',
          place: 'Lidyalılar / Sardes',
          summary: 'Altın ve gümüş karışımı standart değerde sikkeler ticarette kullanılmaya başlandı.',
          impact: 'Ekonomi ve uzun mesafeli ticaret büyük bir ivme kazandı.',
        },
      ],
    },
  },
  {
    id: 'ort-bil-algoritma',
    subjectId: 'ort-bil',
    levelId: 'ortaokul',
    grade: 6,
    unit: '2. Ünite · Problem Çözme ve Algoritma',
    theme: 'Algoritmik Düşünme',
    skills: ['Bilgi İşlemsel Düşünme', 'Problem Çözme', 'Mantıksal Akıl Yürütme'],
    valueFocus: 'Sabır ve Düzen · Karmaşık sorunları adımlara ayırma',
    title: 'Algoritma Mantığı ve Koşullu Adımlar',
    durationMinutes: 9,
    summary: 'Bir sayının çift ya da tek oluşuna göre farklı işlem yapan akış algoritmasını adım adım çalıştırın.',
    overview: [
      'Algoritma, bir problemi çözmek için izlenen açık, sıralı ve sonlu adımlar dizisidir. Yemek tarifinden navigasyon uygulamasına kadar her düzenli süreç bir algoritmadır.',
      'Koşullu ifadeler (EĞER … İSE … DEĞİLSE) bilgisayarların duruma göre karar vermesini sağlar.',
    ],
    dailyLifeExample:
      'Trafik lambasının “kırmızı yanıyorsa dur, yeşil yanıyorsa geç” kuralı günlük hayattaki en yalın koşullu algoritmadır.',
    curiousFact:
      '“Algoritma” sözcüğü, 9. yüzyılda yaşamış büyük matematikçi ve bilgin El-Harezmi’nin Latinceye çevrilen adından (Algoritmi) türemiştir.',
    keyConcepts: [
      { term: 'Girdi (Input)', definition: 'Algoritmanın çalışmaya başlarken aldığı veridir.' },
      { term: 'Koşul (Karar)', definition: 'Sonuca göre hangi yoldan ilerleneceğini belirleyen mantıksal kontroldür.' },
      { term: 'Çıktı (Output)', definition: 'İşlemler tamamlandığında üretilen sonuçtur.' },
    ],
    flashcards: [
      { front: '“Algoritma” kelimesi hangi bilim insanının adından gelir?', back: 'Matematikçi El-Harezmi’nin adından gelir.' },
      { front: 'İyi bir algoritmanın en önemli özelliği nedir?', back: 'Açık, belirsizliğe yer vermeyen ve sonlu adımda biten bir yapıda olmasıdır.' },
      { front: '“Eğer sıcaklık < 10 ise mont giy” nasıl bir adımdır?', back: 'Koşullu (karar) adımıdır.' },
    ],
    quiz: [
      {
        question: 'Sayı çiftse 2’ye böl, tekse 3 katının 1 fazlasını al kuralında girdi 7 ise sonuç kaçtır?',
        options: ['14', '21', '22', '24'],
        correctIndex: 2,
        explanation: '7 tek sayı olduğundan 3 × 7 + 1 = 22 hesaplanır.',
      },
      {
        question: 'Algoritma kavramının adını borçlu olduğumuz 9. yüzyıl bilgini kimdir?',
        options: ['El-Harezmi', 'Pisagor', 'Galileo', 'İbn Sina'],
        correctIndex: 0,
        explanation: 'El-Harezmi’nin cebir ve hesap yöntemleri “algoritma” terimine kaynaklık etmiştir.',
      },
      {
        question: 'Aşağıdakilerden hangisi bir algoritmada mutlaka bulunması gereken ilkelerdendir?',
        options: ['Sonsuza kadar sürmesi', 'Adımların net ve sıralı olması', 'Sadece sayılar içermesi', 'Rastgele karar vermesi'],
        correctIndex: 1,
        explanation: 'Algoritmanın adımları açık, sıralı ve belirli bir çıktıyla sonlanan yapıda olmalıdır.',
      },
    ],
    lab: {
      type: 'algorithm',
      title: 'İnteraktif Akış ve Karar İzleyici',
      instruction: 'Başlangıç sayısını (n) değiştirin ve adımlara tıklayarak koşul dallanmasını adım adım takip edin.',
      initialParams: { n: 12 },
    },
  },
  {
    id: 'ort-fen-elektrik',
    subjectId: 'ort-fen',
    levelId: 'ortaokul',
    grade: 8,
    unit: '7. Ünite · Elektrik Yükleri ve Elektrik Enerjisi',
    theme: 'Yaşamımızdaki Elektrik',
    skills: ['Deneysel Tasarım', 'Gözlem ve Çıkarım', 'Enerji Okuryazarlığı'],
    valueFocus: 'Tasarruf · Elektrik enerjisini güvenli ve verimli kullanma',
    title: 'Basit Devrelerde Gerilim, Akım ve Güvenlik',
    durationMinutes: 9,
    summary: 'Pil gerilimi ve devre direncini değiştirerek lambanın çektiği akım ile güvenli çalışma sınırını gözlemleyin.',
    overview: [
      'Bir elektrik devresinde üreteç (pil) yükleri hareket ettiren enerjiyi sağlar; iletken teller bu enerjiyi taşır; ampul veya direnç ise elektrik enerjisini ışık ve ısıya dönüştürür.',
      'Devreye daha fazla direnç eklendiğinde akım zorlanır ve azalır; gerilim artırıldığında ise akım şiddeti artar.',
    ],
    dailyLifeExample:
      'Evlerdeki sigortalar, aşırı akım geçtiğinde devreyi otomatik açarak cihazları ve yaşam güvenliğini korur.',
    curiousFact:
      'LED ampuller aynı ışık miktarını klasik akkor telli ampullere kıyasla yaklaşık %80 daha az elektrik enerjisiyle üretir.',
    keyConcepts: [
      { term: 'Gerilim (V)', definition: 'Devredeki yükleri iten potansiyel farktır; birimi Volt’tur.' },
      { term: 'Akım (I)', definition: 'Birim zamanda iletkenden geçen yük miktarıdır; birimi Amper’dir.' },
      { term: 'Direnç (R)', definition: 'Akıma karşı gösterilen zorluktur; birimi Ohm’dur (Ω).' },
    ],
    flashcards: [
      { front: 'Akım şiddetini ölçen araç hangisidir?', back: 'Ampermetre’dir ve devreye seri bağlanır.' },
      { front: 'Gerilimi (potansiyel farkı) ölçen araç hangisidir?', back: 'Voltmetre’dir ve devreye paralel bağlanır.' },
      { front: 'Direnç arttıkça devredeki akım nasıl değişir?', back: 'Gerilim sabitken akım azalır.' },
    ],
    quiz: [
      {
        question: '12 V’luk bir pilin bağlı olduğu devrede direnç 4 Ω ise geçen akım kaç amperdir?',
        options: ['2 A', '3 A', '6 A', '8 A'],
        correctIndex: 1,
        explanation: 'I = V / R = 12 / 4 = 3 A olarak bulunur.',
      },
      {
        question: 'Evlerde kullanılan sigortaların temel görevi nedir?',
        options: ['Işığı renklendirmek', 'Aşırı akımda devreyi kesip güvenliği sağlamak', 'Pili şarj etmek', 'Direnci sıfırlamak'],
        correctIndex: 1,
        explanation: 'Sigorta yüksek akım tehlikesinde devreyi keser.',
      },
      {
        question: 'Bir devrede pil sayısı artırıldığında direnç sabitken akım nasıl değişir?',
        options: ['Azalır', 'Artar', 'Sıfırlanır', 'Değişmez'],
        correctIndex: 1,
        explanation: 'Gerilim arttığı için devreden geçen akım da artar.',
      },
    ],
    lab: {
      type: 'ohm',
      title: 'Basit Elektrik Devresi ve Akım Ölçer',
      instruction: 'Gerilim ve direnç sürgüleriyle devreden geçen akımı ve güvenlik sınırını canlı inceleyin.',
      initialParams: { voltage: 12, resistance: 6 },
    },
  },

  // ================= LİSE — MAARİF MODELİ =================
  {
    id: 'lis-mat-algoritma',
    subjectId: 'lis-mat',
    levelId: 'lise',
    grade: 9,
    unit: '5. Tema · Algoritma ve Bilişim',
    theme: 'Algoritma ve Bilişim',
    skills: ['Algoritmik Modelleme', 'Soyutlama', 'Problem Çözme'],
    valueFocus: 'Analitik Dürüstlük · Mantıksal tutarlılık ve doğrulama',
    title: 'Algoritmik Düşünme ve Collatz Adımları',
    durationMinutes: 12,
    summary: 'Türkiye Yüzyılı Maarif Modeli 9. sınıf Matematik temasındaki koşullu algoritma yapısını canlı izleyin.',
    overview: [
      'Yeni 9. sınıf Matematik programında eklenen “Algoritma ve Bilişim” teması, matematiğin yalnızca işlem yapmaktan değil; adım adım genel çözüm stratejisi kurmaktan oluştuğunu vurgular.',
      'Mantıksal bağlaçlar ve modüler aritmetik (bölünebilme/kalan), koşullu akış şemalarının temel yapı taşlarıdır.',
    ],
    dailyLifeExample:
      'Banka şifre kontrolü, harita rota hesaplama ve sınav optik okuyucularının değerlendirme yazılımları koşullu matematiksel algoritmalarla çalışır.',
    curiousFact:
      'Ünlü Collatz varsayımı “çiftse ikiye böl, tekse 3n + 1 al” kuralı tekrarlandığında her pozitif tam sayının en sonunda 1’e ulaştığını öne sürer; ancak hâlâ kesin olarak ispatlanamamıştır.',
    keyConcepts: [
      { term: 'Modüler Aritmetik', definition: 'Bir tam sayının başka bir sayıya bölümünden kalanı inceler.', formula: 'n mod 2 ∈ {0, 1}' },
      { term: 'Dallanma (Koşul)', definition: 'Önermenin doğruluk değerine göre farklı işlem yoluna geçiştir.' },
      { term: 'Sözde Kod (Pseudocode)', definition: 'Algoritmanın konuşma diline yakın mantıksal yazımıdır.' },
    ],
    flashcards: [
      { front: 'n mod 2 == 0 koşulu neyi kontrol eder?', back: 'n sayısının çift olup olmadığını kontrol eder.' },
      { front: 'Collatz kuralında n = 10 için sonraki sayı nedir?', back: '10 çift olduğundan 10 / 2 = 5 olur.' },
      { front: 'Collatz kuralında n = 5 için sonraki sayı nedir?', back: '5 tek olduğundan 3 · 5 + 1 = 16 olur.' },
    ],
    quiz: [
      {
        question: '“Eğer n mod 2 == 0 ise n/2, değilse 3n+1” algoritmasında n = 9 için çıktı nedir?',
        options: ['18', '26', '28', '30'],
        correctIndex: 2,
        explanation: '9 tek sayı olduğu için 3 · 9 + 1 = 28 elde edilir.',
      },
      {
        question: 'Aşağıdakilerden hangisi 9. sınıf Maarif Modeli Matematik temasının adıdır?',
        options: ['Algoritma ve Bilişim', 'Hücre Bölünmeleri', 'Osmanlı Kültür Tarihi', 'Optik Mercekler'],
        correctIndex: 0,
        explanation: 'Türkiye Yüzyılı Maarif Modeli 9. sınıf Matematik dersi 5. teması “Algoritma ve Bilişim”dir.',
      },
      {
        question: 'n = 16 için ardışık iki çift adımdan sonra sonuç kaç olur?',
        options: ['2', '4', '8', '10'],
        correctIndex: 1,
        explanation: '16 → 8 → 4 şeklinde iki kez 2’ye bölünür.',
      },
    ],
    lab: {
      type: 'algorithm',
      title: 'Koşullu Algoritma (Collatz) İzleyici',
      instruction: 'n girdisini değiştirerek mod 2 kontrolünü ve dallanma çıktısını adım adım çalıştırın.',
      initialParams: { n: 15 },
    },
  },
  {
    id: 'lis-fiz-akiskan',
    subjectId: 'lis-fiz',
    levelId: 'lise',
    grade: 9,
    unit: '3. Ünite · Akışkanlar',
    theme: 'Akışkanlar',
    skills: ['Bilimsel Modelleme', 'Nicel Muhakeme', 'Gözlem'],
    valueFocus: 'Bilimsel Merak · Doğa yasalarını deneyle doğrulama',
    title: 'Yoğunluk, Yüzdürme ve Kaldırma Kuvveti',
    durationMinutes: 12,
    summary: 'Cisim ve sıvı yoğunluklarını değiştirerek yüzme, askıda kalma ve batma dengesini gerçek zamanlı test edin.',
    overview: [
      'Arşimet ilkesine göre bir sıvıya bırakılan cisim, yerini değiştirdiği sıvının ağırlığı kadar yukarı yönlü bir kaldırma kuvvetiyle karşılaşır.',
      'Cisim yoğunluğu sıvıdan küçükse yüzer, eşitse askıda kalır, büyükse batar. Gemiler ise çelikten yapılmalarına rağmen içlerindeki geniş hava hacmiyle ortalama yoğunluklarını sudan düşük tutarlar.',
    ],
    dailyLifeExample:
      'Ölü Deniz veya tuz oranı yüksek göllerde sıvının yoğunluğu arttığı için insanlar tatlı suya göre çok daha rahat yüzeyde kalır.',
    curiousFact:
      'Buzdağlarının yoğunluğu deniz suyunun yaklaşık %90’ı kadar olduğundan gördüğümüz devasa kısmın yaklaşık 9 katı suyun altında gizlidir.',
    keyConcepts: [
      { term: 'Kaldırma Kuvveti', definition: 'Sıvının cisme uyguladığı yukarı yönlü net kuvvettir.', formula: 'F_k = V_batan · d_sıvı · g' },
      { term: 'Yüzme Şartı', definition: 'Cismin ortalama yoğunluğunun sıvıdan küçük olmasıdır.', formula: 'd_cisim < d_sıvı' },
      { term: 'Batma Şartı', definition: 'Cismin ağırlığının kaldırma kuvvetini aşmasıdır.', formula: 'd_cisim > d_sıvı' },
    ],
    flashcards: [
      { front: 'Yoğunluğu 0,8 g/cm³ olan cisim suda (1,0) nasıl davranır?', back: 'Hacminin %80’i batacak şekilde yüzer.' },
      { front: 'Sıvının yoğunluğu artırılırsa yüzen cismin batan hacmi ne olur?', back: 'Kaldırma kuvveti aynı ağırlığı dengeleyeceği için batan hacim azalır.' },
      { front: 'Askıda kalan cisimde F_k ile G arasındaki ilişki nedir?', back: 'Birbirine eşittir: F_k = G.' },
    ],
    quiz: [
      {
        question: 'Yoğunluğu 0,6 g/cm³ olan homojen bir cisim yoğunluğu 1,0 g/cm³ olan suya bırakılırsa hacminin yüzde kaçı batar?',
        options: ['%40', '%60', '%80', '%100'],
        correctIndex: 1,
        explanation: 'V_batan / V_cisim = d_cisim / d_sıvı = 0,6 / 1,0 = %60 batar.',
      },
      {
        question: 'Çelikten yapılan dev yük gemilerinin suda batmamasının temel fiziksel sebebi nedir?',
        options: ['Çeliğin sudan hafif olması', 'Gövdenin içi boş olduğundan ortalama yoğunluğun sudan küçük olması', 'Kaldırma kuvvetinin sadece sıcak suda çalışması', 'Yer çekiminin denizde sıfır olması'],
        correctIndex: 1,
        explanation: 'Geniş iç hava hacmi toplam kütleyi büyük bir hacme yayarak ortalama yoğunluğu düşürür.',
      },
      {
        question: 'Bir sıvıda askıda kalan cisim için hangi eşitlik daima doğrudur?',
        options: ['d_cisim = d_sıvı', 'd_cisim > d_sıvı', 'F_k = 0', 'F_k > G'],
        correctIndex: 0,
        explanation: 'Askıda kalma durumunda cisim ile sıvı yoğunluğu eşittir ve F_k = G olur.',
      },
    ],
    lab: {
      type: 'fluid',
      title: 'Akışkanlar ve Kaldırma Kuvveti Deneyi',
      instruction: 'Cisim ve sıvı yoğunluğunu kaydırarak yüzme, askıda kalma ve batma sınırlarını gözlemleyin.',
      initialParams: { obj: 0.7, liq: 1.0 },
    },
  },
  {
    id: 'lis-mat-olasilik',
    subjectId: 'lis-mat',
    levelId: 'lise',
    grade: 9,
    unit: '7. Tema · Veriden Olasılığa',
    theme: 'Veriden Olasılığa',
    skills: ['Veri Analizi', 'İstatistiksel Çıkarım', 'Karar Verme'],
    valueFocus: 'Kanıta Dayalı Düşünme · Tahminleri veriyle sınama',
    title: 'İstatistikten Olasılığa ve Veri Dağılımı',
    durationMinutes: 11,
    summary: 'Örneklem verilerinden yola çıkarak merkezi eğilim ölçülerini ve dağılım genişliğini canlı analiz edin.',
    overview: [
      'Gerçek yaşamda belirsizlik altında doğru kararlar almak için önce veri toplanır ve özetlenir; ardından deneysel olasılık yorumlarına geçilir.',
      'Ortalama, ortanca ve açıklık verinin hikâyesini farklı açılardan anlatan üç tamamlayıcı ölçüdür.',
    ],
    dailyLifeExample:
      'Sigorta risk hesapları, klinik ilaç testleri ve hava durumu olasılık yüzdeleri büyük veri kümelerinin analizine dayanır.',
    curiousFact:
      'Büyük sayılar yasasına göre bir deney ne kadar çok tekrarlanırsa gözlemlenen göreli sıklık teorik olasılık değerine o kadar yaklaşır.',
    keyConcepts: [
      { term: 'Merkezi Eğilim', definition: 'Verilerin hangi değer çevresinde toplandığını ölçer (ortalama, ortanca, tepe değer).' },
      { term: 'Açıklık (Ranj)', definition: 'Veri dağılımının en geniş aralığıdır.' },
      { term: 'Deneysel Olasılık', definition: 'Gerçekleştirilen denemelerde olayın göreli gerçekleşme sıklığıdır.' },
    ],
    flashcards: [
      { front: 'Büyük sayılar yasası kısaca ne söyler?', back: 'Deneme sayısı arttıkça deneysel sıklık teorik olasılığa yaklaşır.' },
      { front: 'Tepe değer (mod) nedir?', back: 'Bir veri grubunda en çok tekrar eden değerdir.' },
      { front: 'Uç değerlerden en çok etkilenen ölçü hangisidir?', back: 'Aritmetik ortalamadır.' },
    ],
    quiz: [
      {
        question: 'Uç (aşırı yüksek veya düşük) bir değer eklendiğinde hangi ölçü en fazla değişir?',
        options: ['Aritmetik ortalama', 'Ortanca', 'Tepe değer', 'Veri sırası'],
        correctIndex: 0,
        explanation: 'Ortalama tüm değerlerin toplamını kullandığı için uç değerlerden doğrudan etkilenir.',
      },
      {
        question: 'Bir madeni para 1000 kez atıldığında yazı gelme oranının %50’ye yaklaşması hangi yasayla açıklanır?',
        options: ['Ohm Yasası', 'Büyük Sayılar Yasası', 'Arşimet İlkesi', 'Pisagor Teoremi'],
        correctIndex: 1,
        explanation: 'Deneme sayısı arttıkça göreli sıklık teorik değere yaklaşır.',
      },
      {
        question: 'Veri grubunda en sık tekrarlanan gözlem değerine ne ad verilir?',
        options: ['Açıklık', 'Tepe değer (mod)', 'Standart hata', 'Karekök'],
        correctIndex: 1,
        explanation: 'En yüksek frekansa sahip değer mod olarak adlandırılır.',
      },
    ],
    lab: {
      type: 'statistics',
      title: 'Veri Dağılımı ve Eğilim Ölçüleri',
      instruction: 'Günlük gözlem değerlerini değiştirerek ortalama, ortanca ve açıklık davranışını karşılaştırın.',
    },
  },
  {
    id: 'lis-tar-eskicag',
    subjectId: 'lis-tar',
    levelId: 'lise',
    grade: 9,
    unit: '2. Ünite · Eski Çağ Medeniyetleri',
    theme: 'Eski Çağ Medeniyetleri',
    skills: ['Tarihsel Kanıt Kullanma', 'Neden-Sonuç Analizi', 'Medeniyet Bilinci'],
    valueFocus: 'Kültürel Çeşitliliğe Saygı · İnsanlık tarihini bütüncül okuma',
    title: 'Eski Çağ’da Hukuk, Bilim ve Ticaret',
    durationMinutes: 11,
    summary: 'Hammurabi’den Roma Hukuku’na, İyon bilim merkezlerinden Fenike alfabesine temel dönüşümleri inceleyin.',
    overview: [
      'Eski Çağ medeniyetleri yalnızca krallıkların savaşlarını değil; yazı, hukuk, astronomi ve deniz ticaretinin nasıl geliştiğini de anlamamızı sağlar.',
      'Mısır’daki geometri ihtiyacından Babil’deki hukuk kurallarına kadar her buluş günlük toplumsal sorunlara verilen akılcı bir yanıttır.',
    ],
    dailyLifeExample:
      'Bugünkü modern hukuk metinleri ve kullandığımız Latin alfabesinin kökeni sırasıyla Roma hukuk geleneğine ve Fenike alfabesine dayanır.',
    curiousFact:
      'Fenikeli denizcilerin ticareti kolaylaştırmak için geliştirdiği 22 harflik ses temelli alfabe, Yunan ve Latin alfabelerinin atası olmuştur.',
    keyConcepts: [
      { term: 'Hammurabi Kanunları', definition: 'Toplumsal düzeni sağlamak amacıyla taş dikilitaşa kazınmış kapsamlı Babil yasalarıdır.' },
      { term: 'Fenike Alfabesi', definition: 'Yüzlerce resim simge yerine seslere dayanan ilk yaygın alfabe sistemidir.' },
      { term: '12 Levha Kanunları', definition: 'Modern Avrupa ve dünya hukukuna temel olan Roma yazılı yasalarıdır.' },
    ],
    flashcards: [
      { front: 'Günümüz alfabesinin en eski atası hangi uygarlığa aittir?', back: 'Fenikelilere aittir.' },
      { front: 'Mısır’da geometrinin gelişmesinin pratik sebebi neydi?', back: 'Nil Nehri taşkınları sonrası tarla sınırlarını yeniden ölçme ihtiyacı.' },
      { front: 'Batı Anadolu’da özgür düşüncenin öncüsü uygarlık hangisidir?', back: 'İyonlar (Milet, Efes gibi liman kentleri).' },
    ],
    quiz: [
      {
        question: 'Fenike alfabesinin çivi yazısına göre en büyük avantajı neydi?',
        options: ['Daha az sembolle her sözcüğün kolayca yazılabilmesi', 'Sadece krallarca okunabilmesi', 'Sadece taşa yazılabilmesi', 'Sayıları tamamen kaldırması'],
        correctIndex: 0,
        explanation: '22 harflik ses temelli yapı okuma-yazmayı hızlandırdı ve ticaretle Akdeniz’e yayıldı.',
      },
      {
        question: 'Modern hukuk sistemlerinin temelini oluşturan 12 Levha Kanunları hangi uygarlığa aittir?',
        options: ['Roma', 'Asur', 'Urartu', 'İnka'],
        correctIndex: 0,
        explanation: 'Roma’da halkın baskısıyla yazıya geçirilen 12 Levha Kanunları hukuk devletinin önemli adımıdır.',
      },
      {
        question: 'Mısır uygarlığında astronomi ve geometrinin erken gelişmesinin ana nedeni hangisidir?',
        options: ['Nil Nehri’nin düzenli taşkınlarını izleme ve arazi ölçme ihtiyacı', 'Sürekli buzullarla kaplı olması', 'Denizciliğin yasak olması', 'Tarımın yapılmaması'],
        correctIndex: 0,
        explanation: 'Taşkın zamanlarını hesaplamak takvimi, tarlaları yeniden ölçmek ise geometriyi geliştirmiştir.',
      },
    ],
    lab: {
      type: 'timeline',
      title: 'Eski Çağ Hukuk, Alfabe ve Bilim Eksenleri',
      instruction: 'Tarihlere tıklayarak her gelişmenin toplumsal ihtiyacını ve günümüze uzanan mirasını okuyun.',
      timelineEvents: [
        {
          year: 'MÖ ~1750',
          title: 'Hammurabi Kanunları',
          place: 'Babil / Mezopotamya',
          summary: 'Ticaret, aile ve ceza kurallarını açıkça yazıya geçiren anıtsal yasa metni hazırlandı.',
          impact: 'Kuralların keyfilikten çıkıp yazılı biçimde duyurulması güçlendi.',
        },
        {
          year: 'MÖ ~1050',
          title: 'Fenike Alfabesi',
          place: 'Doğu Akdeniz',
          summary: 'Deniz ticareti sırasında kayıtları hızlandırmak için sese dayalı 22 harflik sistem yayıldı.',
          impact: 'Yunan ve Latin alfabelerine temel oluşturdu.',
        },
        {
          year: 'MÖ ~600',
          title: 'İyon Doğa Filozofları',
          place: 'Milet / Batı Anadolu',
          summary: 'Evreni mitolojiden ziyade akıl ve gözlemle açıklamaya çalışan düşünce okulları doğdu.',
          impact: 'Felsefenin ve bilimsel yöntemin ilk tohumları atıldı.',
        },
        {
          year: 'MÖ 451',
          title: '12 Levha Kanunları',
          place: 'Roma',
          summary: 'Sınıflar arası gerilimi azaltmak için vatandaş hak ve sorumlulukları kamusal alana asıldı.',
          impact: 'Çağdaş özel ve kamu hukukunun temel taşı oldu.',
        },
      ],
    },
  },
  {
    id: 'lis-fel-dusunme',
    subjectId: 'lis-fel',
    levelId: 'lise',
    grade: 10,
    unit: '2. Ünite · Bilgi Felsefesi',
    theme: 'Felsefi Düşünce',
    skills: ['Eleştirel Düşünme', 'Argümantasyon', 'Kavramsal Analiz'],
    valueFocus: 'Hikmet ve Özgür Düşünce · Kanıt arayışı ve hoşgörü',
    title: 'Bilgi Felsefesi ve Düşünce Akımları',
    durationMinutes: 10,
    summary: 'Doğru bilgiye akılla mı yoksa deneyimle mi ulaşılır? Antik Çağ’dan modern çağa temel yaklaşımları karşılaştırın.',
    overview: [
      'Felsefe, kesin yanıtlar ezberlemekten çok doğru soruları tutarlı gerekçelerle sorabilme disiplinidir. Bilgi felsefesi (epistemoloji) “Neyi, nasıl bilebiliriz?” sorusunu merkeze alır.',
      'Rasyonalizm bilgiyi akılda, empirizm deney ve gözlemde temellendirirken; Kant’ın kritisizmi ikisini birleştirir.',
    ],
    dailyLifeExample:
      'İnternette gördüğünüz bir bilginin kaynağını sorgulamak ve güvenilir kanıt aramak gündelik bir epistemoloji uygulamasıdır.',
    curiousFact:
      'Antik Yunanca kökenli “philosophia” sözcüğü “bilgeliği bilmek” değil, “bilgeliği sevmek ve aramak” anlamına gelir.',
    keyConcepts: [
      { term: 'Rasyonalizm (Akılcılık)', definition: 'Doğru bilginin kaynağını doğuştan gelen akılda arar (Descartes, Platon).' },
      { term: 'Empirizm (Deneycilik)', definition: 'Zihnin boş bir levha olduğunu, bilginin duyularla kazanıldığını savunur (Locke, Hume).' },
      { term: 'Kritisizm (Eleştiricilik)', definition: 'Bilginin deneyle başladığını ama akılla işlenerek anlam kazandığını öne sürer (Kant).' },
    ],
    flashcards: [
      { front: '“Tabula rasa” (boş levha) benzetmesi kime aittir?', back: 'Empirist düşünür John Locke’a aittir.' },
      { front: '“Düşünüyorum, öyleyse varım” sözü hangi akımla özdeşleşmiştir?', back: 'Descartes ve rasyonalizm (akılcılık) ile özdeşleşmiştir.' },
      { front: 'Felsefe sözcüğünün kelime anlamı nedir?', back: 'Bilgelik sevgisi (philos + sophia).' },
    ],
    quiz: [
      {
        question: '“Bütün bilgilerimiz deneyle başlar ama deneyden doğmaz; akıl verileri işler.” görüşü hangi akıma aittir?',
        options: ['Empirizm', 'Kritisizm (Eleştiricilik)', 'Septisizm', 'Nihilizm'],
        correctIndex: 1,
        explanation: 'Kant, deney ve aklın birlikte çalışmasını savunan kritisizmi kurmuştur.',
      },
      {
        question: 'İnsan zihnini doğuştan boş bir levhaya (tabula rasa) benzeten filozof kimdir?',
        options: ['John Locke', 'Platon', 'Descartes', 'Sokrates'],
        correctIndex: 0,
        explanation: 'John Locke, tüm bilgilerin sonradan deneyimlerle edinildiğini savunur.',
      },
      {
        question: 'Felsefenin temel ilgi alanı olan “bilginin kaynağı ve sınırlarını inceleme” disiplinine ne denir?',
        options: ['Epistemoloji', 'Estetik', 'Ontoloji', 'Etik'],
        correctIndex: 0,
        explanation: 'Epistemoloji bilgi felsefesidir; ontoloji varlık, etik ahlak, estetik sanat felsefesidir.',
      },
    ],
    lab: {
      type: 'timeline',
      title: 'Bilgi Felsefesi Düşünce Tarihçesi',
      instruction: 'Yaklaşımlara tıklayarak her düşünürün “Doğru bilgi nasıl mümkündür?” sorusuna verdiği yanıtı inceleyin.',
      timelineEvents: [
        {
          year: 'MÖ 4. yy',
          title: 'Platon ve İdealar',
          place: 'Atina',
          summary: 'Duyuların değişken olduğunu, kalıcı gerçek bilginin akıl yoluyla kavranan idealar dünyasında bulunduğunu savundu.',
          impact: 'Rasyonalist geleneğin ilk büyük sistemini kurdu.',
        },
        {
          year: '1637',
          title: 'Descartes · Yöntemli Şüphe',
          place: 'Avrupa',
          summary: 'Kuşku duyulamayacak sağlam temele ulaşmak için tüm ön kabulleri sorguladı ve akla dayalı bilgiyi merkeze aldı.',
          impact: 'Modern rasyonalizmin ve eleştirel yöntemin öncüsü oldu.',
        },
        {
          year: '1689',
          title: 'John Locke · Empirizm',
          place: 'İngiltere',
          summary: 'Doğuştan gelen fikirleri reddederek zihnin deneyim ve gözlemle dolduğunu öne sürdü.',
          impact: 'Modern deneysel bilimin felsefi zeminini güçlendirdi.',
        },
        {
          year: '1781',
          title: 'Immanuel Kant · Kritisizm',
          place: 'Königsberg',
          summary: 'Deneyimsiz kavramları boş, kavramsız deneyimleri kör sayarak akıl ile duyumu sentezledi.',
          impact: 'Aydınlanma sonrası bilgi kuramına yön verdi.',
        },
      ],
    },
  },
];
