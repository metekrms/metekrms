import type { Topic } from '../types/curriculum';

export const HIGH_TOPICS: Topic[] = [
  // ================= LİSE =================
  {
    id: 'lis-mat-parabol',
    subjectId: 'lis-mat',
    levelId: 'lise',
    grade: 11,
    unit: '3. Ünite · Fonksiyonlarda Uygulamalar',
    title: 'İkinci Dereceden Fonksiyonlar ve Parabol',
    durationMinutes: 14,
    summary: 'a, b ve c katsayılarını sürükleyerek parabolün tepe noktasını, diskriminantını ve köklerini gerçek zamanlı inceleyin.',
    overview: [
      'f(x) = ax² + bx + c (a ≠ 0) biçimindeki ikinci dereceden fonksiyonların grafiğine parabol denir. Baş katsayı a’nın işareti kolların yönünü, büyüklüğü ise parabolün açıklığını belirler.',
      'Diskriminant (Δ = b² − 4ac) parabolün x-eksenini kaç noktada kestiğini söyler: Δ > 0 ise iki farklı reel kök, Δ = 0 ise teğet tek kök, Δ < 0 ise reel kök yoktur.',
    ],
    dailyLifeExample:
      'Asma köprülerin taşıyıcı kabloları, uydu çanaklarının yansıtıcı kesiti ve yer çekimi altında atılan bir topun yörüngesi parabolik geometriye sahiptir.',
    curiousFact:
      'Parabolün geometrik simetrisi sayesinde eksene paralel gelen tüm ışık veya radyo dalgaları tek bir noktada (odak noktası) toplanır; teleskop aynaları bu ilkeyle üretilir.',
    keyConcepts: [
      { term: 'Tepe Noktası T(r, k)', definition: 'Parabolün simetri ekseni üzerindeki en küçük veya en büyük değer noktasıdır.', formula: 'r = −b / 2a,  k = f(r)' },
      { term: 'Diskriminant', definition: 'x-ekseni kesişim sayısını belirleyen ayırt edicidir.', formula: 'Δ = b² − 4ac' },
      { term: 'y-ekseni Kesimi', definition: 'x = 0 verildiğinde elde edilen sabit değerdir.', formula: '(0, c)' },
    ],
    flashcards: [
      { front: 'a < 0 olduğunda parabolün kolları ne yöndedir?', back: 'Aşağı doğrudur; tepe noktası fonksiyonun maksimum değerini verir.' },
      { front: 'Δ = 0 durumu grafikte nasıl görünür?', back: 'Parabol x-eksenine tepe noktasında teğet geçer.' },
      { front: 'Simetri ekseninin denklemi nedir?', back: 'x = r = −b / 2a doğrusudur.' },
    ],
    quiz: [
      {
        question: 'f(x) = x² − 6x + 5 parabolünün tepe noktasının apsisi (r) kaçtır?',
        options: ['−3', '2', '3', '5'],
        correctIndex: 2,
        explanation: 'r = −b / 2a = −(−6) / (2 · 1) = 3 bulunur.',
      },
      {
        question: 'f(x) = x² − 4x + 7 fonksiyonu x-eksenini kaç noktada keser?',
        options: ['0 (kesmez)', '1 (teğettir)', '2', '3'],
        correctIndex: 0,
        explanation: 'Δ = (−4)² − 4(1)(7) = 16 − 28 = −12 < 0 olduğu için reel kök yoktur.',
      },
      {
        question: 'f(x) = ax² + bx + c parabolünde c sabit sayısı grafiğin hangi özelliğini doğrudan verir?',
        options: ['Kolların açıklığını', 'y-eksenini kestiği noktayı', 'Simetri eksenini', 'Kökler çarpımını değil yönünü'],
        correctIndex: 1,
        explanation: 'x = 0 yazıldığında f(0) = c olduğundan (0, c) noktası y-ekseni kesimidir.',
      },
    ],
    lab: {
      type: 'parabola',
      title: 'İnteraktif Parabol Koordinat Düzlemi',
      instruction: 'a, b ve c sürgülerini kaydırarak simetri eksenini, Δ değerini ve köklerin konumunu eş zamanlı analiz edin.',
      initialParams: { a: 1, b: -2, c: -3 },
    },
  },
  {
    id: 'lis-fiz-atis',
    subjectId: 'lis-fiz',
    levelId: 'lise',
    grade: 11,
    unit: '2. Ünite · İki Boyutlu Hareket',
    title: 'İki Boyutlu Hareket ve Eğik Atış',
    durationMinutes: 13,
    summary: 'Fırlatma açısı ve ilk hızı değiştirerek yatay menzil, maksimum yükseklik ve uçuş süresini canlı simüle edin.',
    overview: [
      'Hava sürtünmesinin ihmal edildiği ortamda eğik atılan bir cisim, yatayda sabit hızlı hareket, düşeyde ise sabit yer çekimi ivmesiyle (g ≈ 10 m/s²) aşağı-yukarı hareket yapar.',
      'Yatay ve düşey bileşenler birbirinden bağımsızdır. Tepe noktasında düşey hız sıfırdır; ancak cismin yatay hızı (v₀ · cos α) hareket boyunca değişmez.',
    ],
    dailyLifeExample:
      'İtfaiye hortumundan çıkan suyun hedefe ulaşma mesafesi ve basketbol topunun çemberden geçme açısı eğik atış fiziğiyle belirlenir.',
    curiousFact:
      'Aynı ilk hızla ve sürtünmesiz ortamda birbirini 90°’ye tamamlayan açılarla (örneğin 30° ve 60°) atılan cisimler yatayda tam olarak aynı menzile ulaşır.',
    keyConcepts: [
      { term: 'Uçuş Süresi', definition: 'Cismin havada kaldığı toplam süredir.', formula: 't = 2v₀·sin(α) / g' },
      { term: 'Maksimum Yükseklik', definition: 'Düşey hızın sıfır olduğu tepe yüksekliğidir.', formula: 'H = v₀²·sin²(α) / 2g' },
      { term: 'Yatay Menzil', definition: 'Atış noktasına göre ulaşılan toplam yatay mesafedir.', formula: 'R = v₀²·sin(2α) / g' },
    ],
    flashcards: [
      { front: 'Maksimum yatay menzil hangi açıyla elde edilir?', back: 'Sürtünmesiz ortamda α = 45° iken sin(2α) = 1 olur ve menzil en büyüktür.' },
      { front: 'Tepe noktasında cismin hızı sıfır mıdır?', back: 'Hayır; yalnızca düşey hız (vy) sıfırdır, yatay hız (vx) sabit kalır.' },
      { front: '30° ve 60° atışlarının hangi büyüklüğü eşittir?', back: 'Aynı ilk hızla yapılırsa yatay menzilleri (R) eşittir.' },
    ],
    quiz: [
      {
        question: 'Sürtünmesiz ortamda sabit ilk hızla atılan bir cismin en uzak menzile ulaşması için atış açısı kaç derece olmalıdır?',
        options: ['30°', '45°', '60°', '75°'],
        correctIndex: 1,
        explanation: 'Menzil formülündeki sin(2α) ifadesi 2α = 90° yani α = 45° olduğunda maksimum (1) değerini alır.',
      },
      {
        question: 'Eğik atış hareketinde cisim tepe noktasına ulaştığında ivmesi için ne söylenebilir?',
        options: ['Sıfırdır', 'Aşağı doğru g kadardır', 'Yukarı doğru g kadardır', 'Yatay doğrultudadır'],
        correctIndex: 1,
        explanation: 'Hareketin her anında cisme etki eden tek kuvvet yer çekimi olduğundan ivme sabit ve aşağı doğru g’dir.',
      },
      {
        question: 'v₀ = 20 m/s hızla 30° açıyla atılan cismin uçuş süresi yaklaşık kaç saniyedir? (g = 10 m/s², sin30° = 0,5)',
        options: ['1 s', '2 s', '3 s', '4 s'],
        correctIndex: 1,
        explanation: 'vy = 20 · 0,5 = 10 m/s. Çıkış 1 s, iniş 1 s olmak üzere toplam t = 2 saniyedir.',
      },
    ],
    lab: {
      type: 'projectile',
      title: 'Eğik Atış Yörünge Simülasyonu',
      instruction: 'İlk hız (v₀) ve açı (α) sürgülerini değiştirin; “Atışı Başlat” düğmesiyle cismin yörünge hareketini izleyin.',
      initialParams: { velocity: 28, angle: 45 },
    },
  },
  {
    id: 'lis-fiz-ohm',
    subjectId: 'lis-fiz',
    levelId: 'lise',
    grade: 10,
    unit: '1. Ünite · Elektrik ve Manyetizma',
    title: 'Ohm Yasası ve Elektrik Devreleri',
    durationMinutes: 11,
    summary: 'Gerilim ve direnç değerlerini değiştirerek akım şiddeti, elektriksel güç ve yük akış hızını doğrudan gözlemleyin.',
    overview: [
      'Georg Simon Ohm’un ortaya koyduğu temel yasa, bir iletkenden geçen akım şiddetinin (I) uçları arasındaki potansiyel farkla (V) doğru, dirençle (R) ters orantılı olduğunu gösterir.',
      'Devredeki direnç arttıkça yüklerin hareketine karşı gösterilen zorluk artar ve aynı pil geriliminde daha az akım geçer.',
    ],
    dailyLifeExample:
      'Telefon şarj adaptörlerinin farklı watt değerleri (örneğin 20 W veya 65 W), gerilim ve akımın çarpımı olan elektriksel güçten (P = V · I) gelir.',
    curiousFact:
      'Süperiletken malzemeler belirli bir kritik sıcaklığın altında sıfır direnç (R = 0) gösterir; bu nedenle içlerinde akım enerji kaybetmeden dolaşabilir.',
    keyConcepts: [
      { term: 'Ohm Yasası', definition: 'Gerilim, akım ve direnç arasındaki temel ilişkidir.', formula: 'V = I · R' },
      { term: 'Elektriksel Güç', definition: 'Birim zamanda harcanan elektrik enerjisidir.', formula: 'P = V · I  (Watt)' },
      { term: 'Direnç (Ω)', definition: 'İletkenin elektrik akımına karşı gösterdiği zorluktur.' },
    ],
    flashcards: [
      { front: 'V = 12 V ve R = 4 Ω ise devreden kaç amper akım geçer?', back: 'I = V / R = 12 / 4 = 3 A geçer.' },
      { front: 'Gerilim sabitken direnç iki katına çıkarsa akım ne olur?', back: 'Ters orantılı olduğu için yarıya düşer.' },
      { front: 'Elektriksel gücün SI birimi nedir?', back: 'Watt (W)’tır; 1 W = 1 V · 1 A.' },
    ],
    quiz: [
      {
        question: 'Uçları arasına 24 V uygulanan 6 Ω dirençten geçen akım şiddeti kaç amperdir?',
        options: ['2 A', '4 A', '6 A', '18 A'],
        correctIndex: 1,
        explanation: 'Ohm yasasına göre I = V / R = 24 / 6 = 4 A bulunur.',
      },
      {
        question: '10 V gerilimle 2 A akım çeken bir lambanın elektriksel gücü kaç watt’tır?',
        options: ['5 W', '12 W', '20 W', '40 W'],
        correctIndex: 2,
        explanation: 'P = V · I = 10 · 2 = 20 Watt olarak hesaplanır.',
      },
      {
        question: 'Bir devrede direnç sabit tutulup pilin gerilimi yarıya indirilirse akım nasıl değişir?',
        options: ['İki katına çıkar', 'Yarıya düşer', 'Değişmez', 'Dört katına çıkar'],
        correctIndex: 1,
        explanation: 'Direnç sabitken gerilim ile akım doğru orantılıdır; V yarıya inerse I da yarıya iner.',
      },
    ],
    lab: {
      type: 'ohm',
      title: 'İnteraktif Ohm Yasası Devresi',
      instruction: 'Gerilim (V) ve direnç (R) sürgüleriyle yük akış hızını, akımı ve devre gücünü canlı gözlemleyin.',
      initialParams: { voltage: 12, resistance: 6 },
    },
  },
  {
    id: 'lis-kim-atom',
    subjectId: 'lis-kim',
    levelId: 'lise',
    grade: 9,
    unit: '1. Tema · Etkileşim',
    title: 'Atom Modelleri ve Elektron Katmanları',
    durationMinutes: 12,
    summary: 'İlk 20 elementi seçerek proton, nötron ve elektron katman dizilimlerini Bohr modeli üzerinde inceleyin.',
    overview: [
      'Atomun çekirdeğinde pozitif yüklü protonlar ve yüksüz nötronlar yer alır; çekirdek çevresindeki enerji katmanlarında ise negatif yüklü elektronlar bulunur.',
      'Bir elementin kimyasal kimliğini belirleyen değer atom numarasıdır (proton sayısı). Son katmandaki değerlik elektronları ise bağ yapma ve periyodik grup özelliklerini belirler.',
    ],
    dailyLifeExample:
      'Sodyum (11) ve Klor (17) atomları tek başına tehlikeli olabilse de elektron alışverişi yaparak soframızdaki kararlı yemek tuzunu (NaCl) oluştururlar.',
    curiousFact:
      'Bir atomu dev bir stadyum büyüklüğüne getirseydik çekirdeği sahanın ortasındaki küçük bir bilye kadar olurdu; maddenin neredeyse tamamı boşluktur.',
    keyConcepts: [
      { term: 'Atom Numarası (Z)', definition: 'Çekirdekteki proton sayısıdır; nötr atomda elektrona eşittir.' },
      { term: 'Değerlik Elektronu', definition: 'En dış katmandaki elektron sayısıdır ve kimyasal davranışı belirler.' },
      { term: 'Katman Dizilimi', definition: 'İlk 20 elementte katman kapasiteleri sırasıyla 2, 8, 8, 2 düzenini izler.' },
    ],
    flashcards: [
      { front: 'Karbon (Z = 6) atomunun katman dizilimi nasıldır?', back: '2, 4 şeklindedir; 2. periyot 4A grubundadır.' },
      { front: 'Nötr bir atomda hangi tanecik sayıları daima eşittir?', back: 'Proton ve elektron sayıları birbirine eşittir.' },
      { front: 'Soygazların en belirgin ortak özelliği nedir?', back: 'En dış katmanları tam doludur (He: 2, Ne/Ar: 8); kararlıdırlar.' },
    ],
    quiz: [
      {
        question: 'Atom numarası 12 olan Magnezyum (Mg) elementinin elektron katman dizilimi hangisidir?',
        options: ['2 - 8 - 2', '2 - 6 - 4', '2 - 8 - 1', '2 - 4 - 6'],
        correctIndex: 0,
        explanation: 'İlk katman 2, ikinci katman 8 elektron alır; kalan 2 elektron üçüncü katmana yerleşir.',
      },
      {
        question: 'Aşağıdaki atomlardan hangisinin periyodik sistemde 3. periyotta olduğu kesindir?',
        options: ['Oksijen (Z=8)', 'Neon (Z=10)', 'Silisyum (Z=14)', 'Potasyum (Z=19)'],
        correctIndex: 2,
        explanation: 'Silisyumun dizilimi 2-8-4 şeklindedir; 3 katmanı olduğundan 3. periyottadır.',
      },
      {
        question: 'Bir elementin kimyasal kimliğini aşağıdakilerden hangisi tek başına belirler?',
        options: ['Nötron sayısı', 'Proton sayısı (Atom numarası)', 'Kütle numarası', 'Elektron kütlesi'],
        correctIndex: 1,
        explanation: 'Her element kendine özgü sabit bir proton sayısına (Z) sahiptir.',
      },
    ],
    lab: {
      type: 'atom',
      title: 'Bohr Atom Katman Modeli',
      instruction: 'Atom numarasını (Z = 1–20) değiştirerek proton, nötron, değerlik elektronu ve periyodik yer bilgisini inceleyin.',
      initialParams: { z: 6 },
    },
  },
  {
    id: 'lis-biy-dna',
    subjectId: 'lis-biy',
    levelId: 'lise',
    grade: 12,
    unit: '1. Ünite · Genden Proteine',
    title: 'DNA Yapısı ve Baz Eşleşmesi',
    durationMinutes: 12,
    summary: 'Kalıp zincir üzerindeki bazlara tıklayarak tamamlayıcı nükleotidi ve hidrojen bağı sayılarını canlı kurgulayın.',
    overview: [
      'DNA (Deoksiribonükleik asit), iki antiparalel polinükleotit zincirin sarmal oluşturmasıyla meydana gelen kalıtım molekülüdür. Yapı taşı olan nükleotit; fosfat, deoksiriboz şekeri ve azotlu organik bazdan oluşur.',
      'Chargaff kuralına göre çift zincirli DNA’da Adenin (A) daima Timin (T) ile iki hidrojen bağı, Guanin (G) ise Sitozin (C) ile üç hidrojen bağı kurarak eşleşir.',
    ],
    dailyLifeExample:
      'Adli tıpta kimlik belirleme, genetik hastalık taraması ve aşı geliştirme çalışmaları DNA dizilimindeki baz sıralarının okunmasına dayanır.',
    curiousFact:
      'Tek bir insan hücresindeki DNA zinciri uç uca açılırsa yaklaşık 2 metre uzunluğa ulaşır; ancak histon proteinlerine sarılarak mikroskobik çekirdeğe sığar.',
    keyConcepts: [
      { term: 'A = T Eşleşmesi', definition: 'Adenin ile Timin arasında ikili hidrojen bağı bulunur.' },
      { term: 'G ≡ C Eşleşmesi', definition: 'Guanin ile Sitozin arasında üçlü hidrojen bağı bulunur.' },
      { term: 'Yarı Korunumlu Eşleme', definition: 'Yeni DNA moleküllerinin her birinde bir eski, bir yeni zincir yer alır.' },
    ],
    flashcards: [
      { front: 'Guanin–Sitozin oranı yüksek DNA neden ısıya daha dayanıklıdır?', back: 'Arada üç hidrojen bağı olduğu için zincirleri ayırmak daha fazla enerji ister.' },
      { front: 'Bir DNA nükleotidi hangi üç bölümden oluşur?', back: 'Fosfat grubu, 5 karbonlu deoksiriboz şekeri ve azotlu organik baz.' },
      { front: 'A + G sayısı neye eşittir?', back: 'Pürinlerin toplamı pirimidinlerin toplamına eşittir: A + G = T + C.' },
    ],
    quiz: [
      {
        question: 'Kalıp zincirde “A - T - G - C - A” sırası varsa tamamlayıcı zincir hangisidir?',
        options: ['T - A - C - G - T', 'A - T - G - C - A', 'G - C - T - A - G', 'T - A - G - C - T'],
        correctIndex: 0,
        explanation: 'A ile T, G ile C karşılıklı eşleştiğinde T - A - C - G - T dizisi oluşur.',
      },
      {
        question: 'Toplam 1000 nükleotitli bir DNA parçasında 200 Adenin varsa kaç Guanin vardır?',
        options: ['200', '300', '400', '600'],
        correctIndex: 1,
        explanation: 'A = T = 200 olduğundan G + C = 600 kalır. G = C olduğu için 300 Guanin vardır.',
      },
      {
        question: 'G ≡ C çiftini A = T çiftinden yapısal olarak ayıran temel fark nedir?',
        options: ['Şeker türünün farklı olması', '3 hidrojen bağı içermesi', 'Fosfat grubu içermemesi', 'Yalnızca RNA’da bulunması'],
        correctIndex: 1,
        explanation: 'Guanin ve Sitozin arasında 3, Adenin ve Timin arasında ise 2 hidrojen bağı kurulur.',
      },
    ],
    lab: {
      type: 'dna',
      title: 'DNA Çift Sarmal Baz Eşleyici',
      instruction: 'Üstteki bazlara tıklayarak nükleotidi değiştirin ve eşleşen tamamlayıcı zincir ile toplam hidrojen bağını hesaplayın.',
    },
  },
  {
    id: 'lis-cog-atmosfer',
    subjectId: 'lis-cog',
    levelId: 'lise',
    grade: 9,
    unit: '3. Ünite · Doğal Sistemler ve Süreçler',
    title: 'Atmosferin Katmanları ve İklim',
    durationMinutes: 10,
    summary: 'Yerden yüksekliğe göre atmosfer katmanlarını, sıcaklık değişimini ve her katmandaki fiziksel olayları inceleyin.',
    overview: [
      'Atmosfer, Dünya’yı çepeçevre saran ve yer çekiminin etkisiyle tutulan gaz örtüsüdür. Gazların yaklaşık %78’i azot, %21’i oksijen ve %1’i diğer gazlardır.',
      'İklim olaylarının tamamı su buharının yoğun olduğu en alt katman olan Troposfer’de gerçekleşir; Stratosfer’deki ozon tabakası ise zararlı morötesi (UV) ışınları süzer.',
    ],
    dailyLifeExample:
      'Yolcu uçakları türbülans ve hava muhalefetinden kaçınmak için genellikle Troposfer’in üst sınırı ile Stratosfer’in alt katmanı arasında uçar.',
    curiousFact:
      'Troposfer’de yükseldikçe sıcaklık her 200 metrede yaklaşık 1 °C düşer; çünkü atmosfer güneşten doğrudan değil, yerden yansıyan ışıma ile alttan ısınır.',
    keyConcepts: [
      { term: 'Troposfer (0–12 km)', definition: 'Tüm hava olaylarının ve canlı yaşamının yer aldığı alt katmandır.' },
      { term: 'Stratosfer (12–50 km)', definition: 'Ozon tabakasını (O₃) barındırır; sıcaklık yeniden artar.' },
      { term: 'Mezosfer (50–85 km)', definition: 'Meteorların yanarak parçalandığı en soğuk katmandır.' },
    ],
    flashcards: [
      { front: 'Kutup ışıkları (Aurora) hangi katmanda oluşur?', back: 'Termosfer / İyonosfer katmanında güneş rüzgarlarıyla oluşur.' },
      { front: 'Ozon tabakası hangi katmandadır?', back: 'Stratosfer katmanında bulunur.' },
      { front: 'Yağmur, kar ve rüzgâr neden sadece Troposfer’de görülür?', back: 'Su buharının neredeyse tamamı bu katmanda toplandığı için.' },
    ],
    quiz: [
      {
        question: 'Güneş’ten gelen zararlı UV ışınlarını süzen ozon tabakası hangi katmanda yer alır?',
        options: ['Troposfer', 'Stratosfer', 'Mezosfer', 'Ekzosfer'],
        correctIndex: 1,
        explanation: 'Ozon (O₃) molekülleri Stratosfer’de yoğunlaşarak canlıları zararlı ışınımdan korur.',
      },
      {
        question: 'Dünya atmosferine giren meteorların büyük bölümünün yanarak parçalandığı katman hangisidir?',
        options: ['Troposfer', 'Stratosfer', 'Mezosfer', 'Ekzosfer'],
        correctIndex: 2,
        explanation: 'Mezosfer, atmosferin en soğuk ve gök taşlarının sürtünmeyle yandığı katmandır.',
      },
      {
        question: 'Troposfer’de yerden yükseldikçe sıcaklığın azalmasının temel sebebi nedir?',
        options: ['Ozonun azalması', 'Atmosferin alttan (yerden yansıma ile) ısınması', 'Rüzgâr hızının durması', 'Azot oranının sıfırlanması'],
        correctIndex: 1,
        explanation: 'Güneş ışınları önce yeryüzünü ısıtır, hava da yerden yansıyan ışıma ile aşağıdan yukarı ısınır.',
      },
    ],
    lab: {
      type: 'atmosphere',
      title: 'Atmosfer Dikey Kesit İncelemesi',
      instruction: 'İrtifa sürgüsünü hareket ettirerek veya katman adlarına tıklayarak sıcaklık değişimini ve atmosferik olayları inceleyin.',
      initialParams: { altitude: 10 },
    },
  },
  {
    id: 'lis-tar-fetih',
    subjectId: 'lis-tar',
    levelId: 'lise',
    grade: 10,
    unit: '2. Ünite · Dünya Gücü Osmanlı',
    title: 'İstanbul’un Fethi ve Yeni Çağ’ın Başlangıcı',
    durationMinutes: 11,
    summary: '1453’e uzanan hazırlıkları, kuşatma aşamalarını ve dünya tarihini etkileyen sonuçlarını kronolojik olarak izleyin.',
    overview: [
      '29 Mayıs 1453’te İstanbul’un fethi yalnızca bir şehrin el değiştirmesi değil; Orta Çağ’ın kapanıp Yeni Çağ’ın açılmasına zemin hazırlayan askerî, siyasi ve ekonomik bir kırılmadır.',
      'Büyük topların surları aşabileceğinin görülmesi Avrupa’da feodal derebeylik düzeninin çözülmesine, ticaret yollarının değişmesi ise Coğrafi Keşiflerin hızlanmasına katkıda bulundu.',
    ],
    dailyLifeExample:
      'İstanbul’un coğrafi konumu bugün de Asya ve Avrupa arasındaki boğaz geçişi ve küresel ulaşım ağları açısından aynı stratejik önemini korumaktadır.',
    curiousFact:
      'Kuşatma öncesinde Rumeli Hisarı’nın inşası yalnızca dört ay gibi rekor bir sürede tamamlanarak boğaz kontrol altına alınmıştır.',
    keyConcepts: [
      { term: 'Rumeli Hisarı', definition: 'Karadeniz’den gelecek yardımları engellemek amacıyla inşa edilen stratejik kale.' },
      { term: 'Şahi Topları', definition: 'Sur mimarisinin çağını kapatan yüksek tahrip gücüne sahip Osmanlı topları.' },
      { term: 'Coğrafi Keşifler', definition: 'Doğu ticaret yollarının denetim değişikliği sonrası Avrupa’nın yeni deniz yolları araması.' },
    ],
    flashcards: [
      { front: 'Fetih dünya tarihi açısından hangi çağların sınırı kabul edilir?', back: 'Orta Çağ’ın sonu ve Yeni Çağ’ın başlangıcı olarak kabul edilir.' },
      { front: 'Feodaliteyi zayıflatan askerî gelişme nedir?', back: 'Büyük toplarla kalın kale surlarının yıkılabileceğinin kanıtlanmasıdır.' },
      { front: 'İtalya’ya giden bilginler Avrupa’da hangi süreci destekledi?', back: 'Rönesans hareketinin güçlenmesine katkı sağladı.' },
    ],
    quiz: [
      {
        question: 'İstanbul’un fethinin Avrupa’daki feodalite (derebeylik) sistemini zayıflatmasının temel nedeni nedir?',
        options: ['Kuşatma toplarının kalın surları yıkabildiğinin görülmesi', 'Kağıdın bulunması', 'Pusulanın yasaklanması', 'İpek Yolu’nun kapanması'],
        correctIndex: 0,
        explanation: 'Güçlü surların toplar karşısında savunulamayacağı anlaşılınca merkezî krallıklar güç kazandı.',
      },
      {
        question: 'Boğazdan gelecek yardımları kesmek için inşa edilen yapı hangisidir?',
        options: ['Topkapı Sarayı', 'Rumeli Hisarı', 'Kız Kulesi', 'Galata Kulesi'],
        correctIndex: 1,
        explanation: 'II. Mehmed, Anadolu Hisarı’nın karşısına 1452’de Rumeli Hisarı’nı yaptırmıştır.',
      },
      {
        question: 'Ticaret yollarının Osmanlı denetimine geçmesi Avrupa’da hangi gelişmeye hız vermiştir?',
        options: ['Coğrafi Keşiflere', 'Sanayi Devrimine', 'Fransız İhtilaline', 'Kavimler Göçüne'],
        correctIndex: 0,
        explanation: 'Avrupalı devletler Hindistan ve Çin’e ulaşacak alternatif deniz yolları aramaya yönelmiştir.',
      },
    ],
    lab: {
      type: 'timeline',
      title: '1453 Kuşatma ve Sonuçları',
      instruction: 'Tarihsel aşamalara tıklayarak stratejik hamleleri ve hem Osmanlı hem dünya tarihindeki etkilerini inceleyin.',
      timelineEvents: [
        {
          year: '1452',
          title: 'Rumeli Hisarı’nın İnşası',
          place: 'İstanbul Boğazı',
          summary: 'Boğazın en dar noktasında dört ayda tamamlanan hisar ile deniz geçişi denetim altına alındı.',
          impact: 'Karadeniz üzerinden Bizans’a askerî yardım ulaşması önlendi.',
        },
        {
          year: 'Nisan 1453',
          title: 'Kuşatmanın Başlaması',
          place: 'Tarihî Sur Hattı',
          summary: 'Büyük kuşatma topları mevzilendirildi; denizde ve karada eş zamanlı baskı kuruldu.',
          impact: 'Donanmanın Haliç’e indirilmesi kuşatmanın dengesini değiştirdi.',
        },
        {
          year: '29 Mayıs 1453',
          title: 'Fetih ve Başkent İlanı',
          place: 'İstanbul',
          summary: 'Osmanlı ordusu şehre girdi; İstanbul devletin yeni başkenti ve bilim-kültür merkezi oldu.',
          impact: 'Osmanlı İmparatorluk statüsüne yükseldi; Anadolu ve Rumeli toprakları birleşti.',
        },
        {
          year: 'Sonrası',
          title: 'Küresel Kırılmalar',
          place: 'Avrupa ve Akdeniz',
          summary: 'Feodalite çözülmeye başladı, Rönesans beslendi ve yeni deniz yolları arayışı hızlandı.',
          impact: 'Orta Çağ kapanıp Yeni Çağ’ın ekonomik ve siyasal düzeni doğdu.',
        },
      ],
    },
  },
  {
    id: 'lis-edb-sozsanatlari',
    subjectId: 'lis-edb',
    levelId: 'lise',
    grade: 10,
    unit: '2. Tema · Kelimelerin Ritmi',
    title: 'Şiirde Söz Sanatları ve İnceleme',
    durationMinutes: 9,
    summary: 'Seçkin Türkçe dizeler üzerinde tıklayarak teşbih, istiare, kişileştirme ve anlam katmanlarını çözümleyin.',
    overview: [
      'Edebiyat, günlük dilin sınırlarını genişleterek imgeler ve söz sanatları yoluyla çok katmanlı anlamlar üretir. Şiirdeki bir sözcük yalnızca düz anlamıyla değil, yarattığı çağrışımla okunur.',
      'Benzetme (teşbih), eğretileme (istiare), kişileştirme (teşhis) ve abartma (mübalağa) Türk şiirinde duygu yoğunluğunu artıran başlıca anlatım araçlarıdır.',
    ],
    dailyLifeExample:
      'Gündelik konuşmada “Zaman su gibi geçti” dediğimizde aslında zamanı akıcılık yönünden suya benzeterek bir teşbih kurmuş oluruz.',
    curiousFact:
      'Teşhis (kişileştirme) sanatının bulunduğu her dizede dolaylı olarak insan dışı bir varlığa insan özelliği verildiği için aynı zamanda kapalı istiare de yer alır.',
    keyConcepts: [
      { term: 'Teşbih (Benzetme)', definition: 'Zayıf olan kavramı güçlü olana bir yönüyle benzetmektir.' },
      { term: 'Teşhis (Kişileştirme)', definition: 'İnsan dışı varlıklara insana özgü nitelikler yüklemektir.' },
      { term: 'İstiare (Eğretileme)', definition: 'Benzeyen ya da benzetilenden yalnızca biriyle yapılan benzetmedir.' },
    ],
    flashcards: [
      { front: '“Rüzgâr pencereye yaslanıp fısıldadı” dizesindeki sanat nedir?', back: 'Teşhis (kişileştirme) ve intak (konuşturma) sanatına örnektir.' },
      { front: 'Tam benzetmenin dört ögesi nelerdir?', back: 'Benzeyen, kendisine benzetilen, benzetme yönü ve benzetme edatı.' },
      { front: '“Gözlerinden inciler döküldü” dizesinde hangi sanat vardır?', back: 'Gözyaşı yerine “inci” kullanıldığı için açık istiare vardır.' },
    ],
    quiz: [
      {
        question: '“Akşam, yorgun bir yolcu gibi şehrin üzerine çöktü.” cümlesindeki baskın sanat hangisidir?',
        options: ['Mübalağa', 'Teşbih ve Teşhis', 'Kinaye', 'Tevriye'],
        correctIndex: 1,
        explanation: 'Akşam “gibi” edatıyla yorgun bir yolcuya benzetilmiş (teşbih) ve insani bir hâl verilmiştir (teşhis).',
      },
      {
        question: 'Benzeyen ile benzetilenden yalnızca birinin söylenmesiyle kurulan sanat hangisidir?',
        options: ['İstiare', 'Tekrir', 'Cinas', 'Seci'],
        correctIndex: 0,
        explanation: 'Tek ögeli benzetmeye istiare (eğretileme) denir.',
      },
      {
        question: '“Bir of çeksem karşıki dağlar yıkılır.” dizesinde hangi anlatım sanatı görülür?',
        options: ['Teşhis', 'Mübalağa (Abartma)', 'Kinaye', 'Tevriye'],
        correctIndex: 1,
        explanation: 'Duygu gücünü vurgulamak için olay olduğundan çok büyük gösterilmiştir (mübalağa).',
      },
    ],
    lab: {
      type: 'sentence',
      title: 'Dize ve Söz Sanatı Çözümleyici',
      instruction: 'Dizelerin parçalarına tıklayarak kullanılan edebî sanatı ve anlam katmanını inceleyin.',
      sentenceExamples: [
        {
          label: 'Çözümleme 1 · İmge ve Kişileştirme',
          parts: [
            { text: 'Marmara’nın serin rüzgârı', role: 'Benzeyen / Kişileştirilen', explanation: 'Doğaya ait bir unsur olarak insani davranışın öznesi hâline getirilmiştir.', highlight: true },
            { text: 'eski kıyılara', role: 'Mekân İmgesi', explanation: 'Şiire tarihsel ve duygusal derinlik kazandıran yer ögesi.' },
            { text: 'bir dost gibi', role: 'Benzetme Edatı', explanation: '“gibi” edatı açık benzetme (teşbih) ilgisi kurar.', highlight: true },
            { text: 'selam getirdi.', role: 'Teşhis (Kişileştirme)', explanation: 'Selam getirme eylemi insana ait olduğu için kişileştirme oluşur.', highlight: true },
          ],
          note: 'Bir dizede hem benzetme edatı hem de insana özgü eylem bir arada kullanılabilir.',
        },
        {
          label: 'Çözümleme 2 · Açık İstiare ve Abartma',
          parts: [
            { text: 'Gökyüzünün lacivert kubbesi', role: 'Kapalı Çağrışım', explanation: 'Gökyüzü mimari bir kubbeye benzetilerek görsel genişlik kurulur.', highlight: true },
            { text: 'yüzlerce gümüş fenerle', role: 'Açık İstiare', explanation: 'Yıldız sözcüğü söylenmeden doğrudan “gümüş fener” denilmiştir.', highlight: true },
            { text: 'bütün vadiyi', role: 'Kapsam', explanation: 'İmgenin yayıldığı geniş coğrafi alanı bildirir.' },
            { text: 'gündüzden de parlak aydınlattı.', role: 'Mübalağa (Abartma)', explanation: 'Gece ışığının gündüzü aşması duygusal vurgu için abartılmıştır.', highlight: true },
          ],
          note: 'Açık istiarede kendisine benzetilen söylenir, benzeyen okuyucunun zihnine bırakılır.',
        },
      ],
    },
  },
];
