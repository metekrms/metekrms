import type { LabType, LevelId, MaarifThemeEntry, Topic } from '../types/curriculum';

function pickLabForTheme(
  subjectId: string,
  title: string,
  grade: number,
): { type: LabType; title: string; instruction: string; mode?: string } {
  const t = title.toLocaleLowerCase('tr-TR');

  if (subjectId.includes('mat')) {
    if (t.includes('kesir')) {
      return {
        type: 'fractions',
        title: `${title} — Kesir Modelleyici`,
        instruction: 'Pay ve payda sürgülerini değiştirerek bütünün parçalarını, ondalık ve yüzde karşılıklarını keşfedin.',
      };
    }
    if (t.includes('veri') || t.includes('grafik') || t.includes('istatistik') || t.includes('olasılık') || t.includes('sayma')) {
      return {
        type: 'statistics',
        mode: grade <= 4 ? 'primary' : undefined,
        title: `${title} — Veri Grafiği`,
        instruction: 'Sürgüleri kaydırarak sütun yüksekliği, ortalama, ortanca ve açıklık ölçümlerini canlı karşılaştırın.',
      };
    }
    if (t.includes('algoritma') || t.includes('dizi') || t.includes('kümeler')) {
      return {
        type: 'algorithm',
        title: `${title} — Mantıksal Akış`,
        instruction: 'Girdi değerini değiştirip adımları sırayla işleterek kuralın çıktısını doğrulayın.',
      };
    }
    if (t.includes('üçgen') || t.includes('geometri') || t.includes('alan') || t.includes('çember') || t.includes('dörtgen') || t.includes('açı') || t.includes('pisagor')) {
      return {
        type: 'geometry',
        mode: grade >= 8 ? 'pythagoras' : 'basic',
        title: `${title} — Geometrik Çizim`,
        instruction: 'Kenar uzunluklarını değiştirerek alan, çevre ve hipotenüs bağıntısını doğrudan gözlemleyin.',
      };
    }
    if (t.includes('parabol') || t.includes('fonksiyon') || t.includes('denklem') || t.includes('polinom') || t.includes('türev') || t.includes('limit') || t.includes('integral') || t.includes('logaritma') || t.includes('trigonometri') || t.includes('eşitsizlik') || t.includes('eğim')) {
      return {
        type: 'parabola',
        title: `${title} — Grafik ve Değişim`,
        instruction: 'Katsayıları ayarlayarak eğrinin tepe noktasını, eksen kesimlerini ve değişim hızını inceleyin.',
      };
    }
    return {
      type: 'ratio',
      title: `${title} — Oran ve Ölçek`,
      instruction: 'Değerleri ve çarpan katını değiştirerek nicelikler arasındaki sabit ilişkiyi sınayın.',
    };
  }

  if (subjectId.includes('fiz')) {
    if (t.includes('elektrik') || t.includes('manyet') || t.includes('ohm')) {
      return {
        type: 'ohm',
        title: `${title} — Devre Modeli`,
        instruction: 'Gerilim ve direnç sürgüleriyle akım şiddeti ve elektriksel güç ilişkisini test edin.',
      };
    }
    if (t.includes('akışkan') || t.includes('basınç') || t.includes('kaldırma') || t.includes('yoğunluk')) {
      return {
        type: 'fluid',
        title: `${title} — Yoğunluk ve Denge`,
        instruction: 'Cisim ve sıvı yoğunluğunu değiştirerek yüzme, askıda kalma ve batma şartlarını görün.',
      };
    }
    if (t.includes('atom') || t.includes('modern') || t.includes('kuantum') || t.includes('radyo')) {
      return {
        type: 'atom',
        title: `${title} — Atom ve Enerji Katmanları`,
        instruction: 'Atom numarasını değiştirerek enerji katmanlarını ve elektron yerleşimini inceleyin.',
      };
    }
    return {
      type: 'projectile',
      title: `${title} — Hareket ve Yörünge`,
      instruction: 'İlk hız ve açıyı değiştirip animasyonu başlatarak hareket yörüngesini analiz edin.',
    };
  }

  if (subjectId.includes('kim')) {
    if (t.includes('asit') || t.includes('baz') || t.includes('çözelti') || t.includes('karışım') || t.includes('ph') || t.includes('denge') || t.includes('organik') || t.includes('kimya her')) {
      return {
        type: 'ph',
        title: `${title} — Çözelti ve pH Ölçeği`,
        instruction: 'pH sürgüsünü veya örnek maddeleri seçerek asitlik-bazlık dengesini gözlemleyin.',
      };
    }
    if (t.includes('gaz') || t.includes('ısı') || t.includes('hâl') || t.includes('hal') || t.includes('enerji')) {
      return {
        type: 'states',
        title: `${title} — Tanecik Davranışı`,
        instruction: 'Sıcaklık değişimine göre tanecik düzeni ve enerji ilişkisini inceleyin.',
      };
    }
    return {
      type: 'atom',
      title: `${title} — Periyodik ve Katman Modeli`,
      instruction: 'Proton sayısını değiştirerek atomun elektron dizilimini ve grup bilgisini karşılaştırın.',
    };
  }

  if (subjectId.includes('biy')) {
    if (t.includes('dna') || t.includes('gen') || t.includes('kalıtım') || t.includes('protein')) {
      return {
        type: 'dna',
        title: `${title} — DNA Baz Eşleyici`,
        instruction: 'Üstteki bazlara tıklayarak tamamlayıcı zinciri ve hidrojen bağı sayılarını hesaplayın.',
      };
    }
    return {
      type: 'cell',
      title: `${title} — Canlı Yapısı ve Organeller`,
      instruction: 'Bitki ve hayvan hücresi arasında geçiş yapıp organellere tıklayarak görevlerini okuyun.',
    };
  }

  if (subjectId.includes('fen')) {
    if (t.includes('güneş') || t.includes('uzay') || t.includes('gezegen') || t.includes('gökyüzü') || t.includes('tutulma')) {
      return {
        type: 'orbit',
        title: `${title} — Gök Cisimleri Atlası`,
        instruction: 'Gezegenlere tıklayarak Güneş’e uzaklıklarını, yıl sürelerini ve sıcaklıklarını karşılaştırın.',
      };
    }
    if (t.includes('elektrik') || t.includes('devre')) {
      return {
        type: 'ohm',
        title: `${title} — Elektrik Devresi`,
        instruction: 'Gerilim ve direnç değerlerini değiştirerek güvenli akım davranışını gözlemleyin.',
      };
    }
    if (t.includes('hücre') || t.includes('sistem') || t.includes('besin') || t.includes('duyu') || t.includes('canlı')) {
      return {
        type: 'cell',
        title: `${title} — Hücre ve Yaşam Kesiti`,
        instruction: 'Yapıların üzerine tıklayarak canlılık faaliyetlerindeki görevlerini inceleyin.',
      };
    }
    if (t.includes('basınç') || t.includes('yoğunluk') || t.includes('yüz')) {
      return {
        type: 'fluid',
        title: `${title} — Yoğunluk Deneyi`,
        instruction: 'Cisim ve sıvı yoğunluğunu kaydırarak denge durumunu gözlemleyin.',
      };
    }
    if (t.includes('mevsim') || t.includes('iklim') || t.includes('sürdürülebilir') || t.includes('doğa') || t.includes('ses') || t.includes('ışık')) {
      return {
        type: 'atmosphere',
        title: `${title} — Dünya ve Çevre Kesiti`,
        instruction: 'Atmosfer katmanlarına tıklayarak hava olayları ve doğal korumayı inceleyin.',
      };
    }
    return {
      type: 'states',
      title: `${title} — Maddenin Tanecikli Yapısı`,
      instruction: 'Sıcaklık sürgüsünü hareket ettirerek katı, sıvı ve gaz hâllerini karşılaştırın.',
    };
  }

  if (subjectId.includes('cog')) {
    return {
      type: 'atmosphere',
      title: `${title} — Dikey Katman Modeli`,
      instruction: 'Atmosfer katmanlarına tıklayarak yükselti, sıcaklık ve doğa olaylarını karşılaştırın.',
    };
  }

  if (subjectId.includes('bil')) {
    return {
      type: 'algorithm',
      title: `${title} — Algoritmik Adım İzleyici`,
      instruction: 'Girdi değerini değiştirin ve adımlara tıklayarak karar akışını izleyin.',
    };
  }

  if (subjectId.includes('ing')) {
    return {
      type: 'tense',
      title: `${title} — Zaman ve Yapı Karşılaştırma`,
      instruction: 'Zaman sekmeleri arasında geçiş yaparak fiil ve anlam değişimini gözlemleyin.',
    };
  }

  if (subjectId.includes('tar') || subjectId.includes('ink') || subjectId.includes('sos') || subjectId.includes('fel')) {
    return {
      type: 'timeline',
      title: `${title} — Kavramsal ve Tarihsel Eksen`,
      instruction: 'Aşamalara tıklayarak neden-sonuç bağlantılarını ve günümüze yansımalarını inceleyin.',
    };
  }

  return {
    type: 'sentence',
    title: `${title} — Metin ve Kavram Çözümleme`,
    instruction: 'Cümle parçalarına tıklayarak anlam, dil işlevi ve temel ögeleri inceleyin.',
  };
}

function getSkillsForSubject(subjectId: string): string[] {
  if (subjectId.includes('mat')) return ['Matematiksel Modelleme', 'Problem Çözme', 'Nicel Muhakeme'];
  if (subjectId.includes('fiz') || subjectId.includes('kim') || subjectId.includes('biy') || subjectId.includes('fen')) {
    return ['Bilimsel Gözlem', 'Kanıt Kullanma', 'Sorgulama'];
  }
  if (subjectId.includes('tar') || subjectId.includes('ink') || subjectId.includes('sos')) {
    return ['Kronolojik Düşünme', 'Tarihsel Empati', 'Kaynak Yorumlama'];
  }
  if (subjectId.includes('cog')) return ['Mekânsal Düşünme', 'Çevre Okuryazarlığı', 'Harita Yorumlama'];
  if (subjectId.includes('bil')) return ['Bilgi İşlemsel Düşünme', 'Algoritma Geliştirme', 'Dijital Etik'];
  if (subjectId.includes('fel')) return ['Eleştirel Düşünme', 'Argümantasyon', 'Kavramsal Analiz'];
  if (subjectId.includes('ing')) return ['İletişimsel Dil Becerisi', 'Bağlam Anlama', 'Karşılaştırma'];
  return ['Anlam Kurma', 'Eleştirel Okuma', 'Etkili İfade'];
}

function getValueFocus(levelId: LevelId, subjectId: string): string {
  if (subjectId.includes('tar') || subjectId.includes('ink') || subjectId.includes('sos')) {
    return 'Saygı ve Sorumluluk · Kültürel mirası ve ortak değerleri koruma';
  }
  if (subjectId.includes('fen') || subjectId.includes('cog') || subjectId.includes('biy')) {
    return 'Duyarlılık ve Tasarruf · Doğaya ve canlı yaşamına saygı';
  }
  if (subjectId.includes('mat') || subjectId.includes('fiz') || subjectId.includes('kim') || subjectId.includes('bil')) {
    return 'Doğruluk ve Sabır · Kanıta dayalı düzenli düşünme';
  }
  if (levelId === 'ilkokul') {
    return 'Adalet, Saygı ve Sorumluluk · Günlük yaşamda erdemli davranış';
  }
  return 'Hikmet ve Saygı · Dilin ve düşüncenin özenli kullanımı';
}

function getSubjectFamily(subjectId: string): string {
  if (subjectId.includes('mat')) return 'mat';
  if (subjectId.includes('fiz')) return 'fiz';
  if (subjectId.includes('kim')) return 'kim';
  if (subjectId.includes('biy')) return 'biy';
  if (subjectId.includes('fen')) return 'fen';
  if (subjectId.includes('tar') || subjectId.includes('ink')) return 'tar';
  if (subjectId.includes('sos') || subjectId.includes('hb')) return 'sos';
  if (subjectId.includes('cog')) return 'cog';
  if (subjectId.includes('bil')) return 'bil';
  if (subjectId.includes('fel')) return 'fel';
  if (subjectId.includes('din')) return 'din';
  if (subjectId.includes('ing')) return 'ing';
  return 'tur';
}

function buildDomainConcepts(family: string, title: string, focus: string) {
  switch (family) {
    case 'mat':
      return [
        { term: 'Temel Tanım ve Gösterim', definition: focus },
        { term: 'Temsil Dönüşümü', definition: `“${title}” başlığında sözel ifade, tablo, grafik ve cebirsel yazım arasında geçiş yapılır.` },
        { term: 'Gerçek Yaşam Modellemesi', definition: 'Sayısal veya geometrik verileri günlük problem durumlarına uygulayarak doğrulama yapılır.' },
      ];
    case 'fiz':
      return [
        { term: 'Fiziksel İlke', definition: focus },
        { term: 'Değişkenler ve Birimler', definition: 'SI birim sistemiyle ölçülen nicelikler arasındaki doğru ve ters orantılar incelenir.' },
        { term: 'Gözlem ve Model', definition: 'Teorik yasa, grafik ve şematik modelleme ile somutlaştırılır.' },
      ];
    case 'kim':
      return [
        { term: 'Kimyasal Özellik', definition: focus },
        { term: 'Mikro ve Makro Düzey', definition: 'Tanecik/iyon düzeyindeki etkileşimler gözlemlenebilir madde özelliklerini belirler.' },
        { term: 'Güvenli Uygulama', definition: 'Çözelti, madde ve enerji değişimlerinde laboratuvar ve çevre güvenliği gözetilir.' },
      ];
    case 'biy':
    case 'fen':
      return [
        { term: 'Canlılık ve Doğa İlkesi', definition: focus },
        { term: 'Gözlem ve Deney', definition: 'Hipotez kurma, değişken kontrolü ve veri kaydıyla bilimsel çıkarım yapılır.' },
        { term: 'Sürdürülebilirlik', definition: 'Doğal denge, insan sağlığı ve çevre koruma ilişkisi birlikte değerlendirilir.' },
      ];
    case 'tar':
      return [
        { term: 'Tarihsel Bağlam', definition: focus },
        { term: 'Neden ve Sonuç', definition: 'Siyasi, ekonomik ve kültürel gelişmeler kronolojik bütünlük içinde ele alınır.' },
        { term: 'Kaynak ve Kanıt', definition: 'Birincil belgeler, haritalar ve kronikler üzerinden nesnel yorum yapılır.' },
      ];
    case 'cog':
      return [
        { term: 'Mekânsal İlişki', definition: focus },
        { term: 'İnsan ve Doğa Etkileşimi', definition: 'Doğal sistemlerin beşerî faaliyetleri nasıl etkilediği ve değiştirdiği incelenir.' },
        { term: 'Harita ve Veri', definition: 'Coğrafi dağılış harita, grafik ve CBS göstergeleriyle yorumlanır.' },
      ];
    case 'din':
      return [
        { term: 'Temel Kavram ve Anlam', definition: focus },
        { term: 'Ahlaki Yansıma', definition: 'İnanç ve değer ilkelerinin bireysel sorumluluk ile toplumsal dayanışmaya katkısı incelenir.' },
        { term: 'Kültürel Miras', definition: 'Ortak tarih, edebiyat, mimari ve nezaket kültüründeki izleri değerlendirilir.' },
      ];
    case 'ing':
      return [
        { term: 'İletişimsel Hedef', definition: focus },
        { term: 'Dil Yapısı ve Bağlam', definition: 'Sözcük dağarcığı ile zaman/kip kalıpları günlük diyalog ve metin içinde kullanılır.' },
        { term: 'Karşılaştırmalı Kavrayış', definition: 'İngilizce ifadelerin Türkçe doğal karşılıklarıyla bağlam farkları incelenir.' },
      ];
    case 'fel':
      return [
        { term: 'Temel Soru', definition: focus },
        { term: 'Argüman ve Gerekçe', definition: 'Öne sürülen görüşlerin mantıksal tutarlılığı ve kanıt dayanakları sorgulanır.' },
        { term: 'Farklı Yaklaşımlar', definition: 'Aynı probleme farklı çağlarda verilen yanıtlar karşılaştırılır.' },
      ];
    case 'bil':
      return [
        { term: 'Bilişimsel İlke', definition: focus },
        { term: 'Adım Adım Çözüm', definition: 'Problem küçük parçalara ayrılır, girdi-işlem-çıktı mantığıyla modellenir.' },
        { term: 'Dijital Güvenlik', definition: 'Doğru bilgi kullanımı, gizlilik ve etik sorumluluk gözetilir.' },
      ];
    case 'sos':
      return [
        { term: 'Toplumsal Bağlam', definition: focus },
        { term: 'Hak ve Sorumluluk', definition: 'Bireyin aile, okul, çevre ve ülke yaşamındaki rolleri değerlendirilir.' },
        { term: 'Ortak Değer', definition: 'Dayanışma, adalet, saygı ve kültürel miras bilinci güçlendirilir.' },
      ];
    default:
      return [
        { term: 'Dil ve Anlam Odağı', definition: focus },
        { term: 'Metin Çözümleme', definition: 'Ana düşünce, yardımcı düşünce, söz varlığı ve anlatım özellikleri birlikte incelenir.' },
        { term: 'İfade Becerisi', definition: 'Doğru yazım, noktalama ve etkili sözlü/yazılı aktarım geliştirilir.' },
      ];
  }
}

function buildDomainFact(family: string, grade: number): string {
  const facts: Record<string, string> = {
    mat: 'Matematiksel kavramlar birbirine zincir gibi bağlıdır; önceki yıldaki temel sezgiyi sağlamlaştırmak bir sonraki kademeyi belirgin biçimde kolaylaştırır.',
    fiz: 'Fizik yasaları laboratuvardan uzay teleskoplarına kadar aynı temel ölçüm birimleri (SI) üzerinden doğrulanır.',
    kim: 'Günlük yaşamda gözlemlediğimiz renk, koku, sıcaklık ve çözünme değişimlerinin tamamı atom ve molekül düzeyindeki etkileşimlerin sonucudur.',
    biy: 'Canlılar dünyasında yapı ile görev birbirinden ayrılmaz; mikroskobik düzen ekosistem ölçeğindeki dengeyi belirler.',
    fen: 'Bilimsel süreçte gözlem yapmak kadar ölçümü kaydetmek ve sonuçları karşılaştırmak da yeni sorular doğurur.',
    tar: 'Tarih yalnızca geçmiş tarihleri sıralamak değil, bugünkü kurumları ve toplumsal dönüşümleri neden–sonuç zinciriyle okuyabilmektir.',
    cog: 'Bir bölgenin iklimi ve yer şekilleri; tarım ürünlerinden yerleşme dokusuna, ulaşım yollarından mimariye kadar pek çok unsuru şekillendirir.',
    din: 'Kültürümüzdeki yardımlaşma, misafirperverlik, vakıf geleneği ve güzel söz alışkanlıkları tarih boyunca değerler eğitimiyle beslenmiştir.',
    ing: 'Bir dili kalıcı öğrenmenin en etkili yolu sözcükleri tek başına ezberlemek değil, kısa ve anlamlı bağlam cümleleri içinde tekrar etmektir.',
    fel: 'Felsefi sorgulama kesin cevapları ezberlemekten çok, “Neden böyle düşünüyoruz?” sorusunu tutarlı gerekçelerle tartışabilmektir.',
    bil: 'Günlük yaşamda kullandığımız her akıllı sistem; girdi alma, koşul kontrol etme, işlem yapma ve çıktı üretme döngüsüne dayanır.',
    sos: 'Yaşadığımız mahalleden ülkemize uzanan ortak yaşam alanları, karşılıklı saygı ve sorumluluk bilinciyle düzenli işler.',
    tur: 'Söz varlığını genişleten her yeni kavram, okuduğunu anlama hızını ve düşüncesini açıkça ifade etme gücünü artırır.',
  };
  return `${grade}. sınıf notu: ${facts[family] ?? facts.tur}`;
}

function buildDomainDistractors(family: string): string[] {
  const map: Record<string, string[]> = {
    mat: [
      'Geometrik cisimlerin hacmini ölçmeden yalnızca renge göre gruplandırmak',
      'İstatistiksel verileri hiç düzenlemeden rastgele tahmin yürütmek',
      'Cebirsel ve sayısal temsiller arasındaki ilişkiyi tamamen yok saymak',
    ],
    fiz: [
      'Maddelerin kimyasal bağ yapısını ve renk değişimlerini sınıflandırmak',
      'Tarihsel belgeleri kronolojik sıraya göre karşılaştırmak',
      'Cümle içindeki sözcük türlerini ve noktalama işaretlerini belirlemek',
    ],
    kim: [
      'Eğik atış yörüngesinde yatay menzil ve uçuş süresini hesaplamak',
      'Anadolu’daki ilk uygarlıkların mimari eserlerini karşılaştırmak',
      'İngilizce fiil çekimlerinde geçmiş zaman eklerini kullanmak',
    ],
    biy: [
      'Elektrik devresinde gerilim, direnç ve akım şiddetini ölçmek',
      'Sayısal verileri sütun ve çizgi grafiklerinde karşılaştırmak',
      'Osmanlı diplomasi belgelerini dönemlerine göre sınıflandırmak',
    ],
    fen: [
      'Cumhuriyet dönemi şiir akımlarını ve ölçü biçimlerini incelemek',
      'İkinci dereceden denklemlerin diskriminantını hesaplamak',
      'Tarihsel antlaşmaların maddelerini alfabetik sıralamak',
    ],
    tar: [
      'Sulu çözeltilerde hidrojen iyonu derişimini ve pH değerini ölçmek',
      'Birim çemberde trigonometrik özdeşlikleri doğrulamak',
      'Basit elektrik devrelerinde dirençlerin paralel bağlantısını kurmak',
    ],
    cog: [
      'Atom çekirdeğindeki proton ve nötron sayılarını hesaplamak',
      'Şiirdeki teşbih, istiare ve kişileştirme sanatlarını bulmak',
      'Programlamada koşullu dallanma döngülerini yazmak',
    ],
    din: [
      'Koordinat düzleminde parabolün tepe noktasını hesaplamak',
      'Fiziksel deneyde kaldırma kuvveti grafiğini çizmek',
      'Biyolojik sınıflandırmada hücre duvarı yapısını incelemek',
    ],
    ing: [
      'Sıvıların yoğunluğunu ve kaldırma kuvvetini ölçmek',
      'Türkiye’nin bölgesel kalkınma projelerini haritada işaretlemek',
      'Asit-baz tepkimelerinde turnusol renk değişimini gözlemlemek',
    ],
    fel: [
      'Gezegenlerin Güneş’e olan uzaklıklarını astronomik birimle hesaplamak',
      'Çarpma ve bölme işlemlerinde zihinden tahmin yürütmek',
      'DNA zincirindeki hidrojen bağı sayısını bulmak',
    ],
    bil: [
      'Bitki hücresinde kloroplastın fotosentez görevini incelemek',
      'İlk Çağ uygarlıklarında ticaret yollarını haritada göstermek',
      'Şiirde ölçü, kafiye ve redif düzenini belirlemek',
    ],
    sos: [
      'Elektron katman dizilimini ve değerlik elektron sayısını bulmak',
      'Dik üçgende Pisagor bağıntısıyla hipotenüs hesaplamak',
      'İngilizce karşılaştırma sıfatlarını cümlede kullanmak',
    ],
    tur: [
      'Maddelerin erime ve kaynama noktalarını grafikten okumak',
      'İstatistiksel dağılımda aritmetik ortalama ve açıklığı bulmak',
      'Ohm yasasıyla devre gücünü hesaplamak',
    ],
  };
  return map[family] ?? map.tur;
}

export function slugifyTopicId(prefix: string, order: number): string {
  return `meb-${prefix}-${order}`;
}

export function buildMissingTopicsFromCatalog(
  entries: MaarifThemeEntry[],
  existingTopicsById: Map<string, Topic>,
): { topics: Topic[]; enrichedEntries: MaarifThemeEntry[] } {
  const generated: Topic[] = [];
  const usedIds = new Set<string>(existingTopicsById.keys());

  const enrichedEntries: MaarifThemeEntry[] = entries.map((entry) => ({
    ...entry,
    themes: entry.themes.map((item) => {
      const existing = item.linkedTopicId ? existingTopicsById.get(item.linkedTopicId) : undefined;
      if (existing && existing.grade === entry.grade && existing.subjectId === entry.subjectId) {
        return item;
      }

      const id = slugifyTopicId(entry.id, item.order);
      if (!usedIds.has(id)) {
        usedIds.add(id);
        const family = getSubjectFamily(entry.subjectId);
        const lab = pickLabForTheme(entry.subjectId, item.title, entry.grade);
        const concepts = buildDomainConcepts(family, item.title, item.focus);
        const distractors = buildDomainDistractors(family);
        const baseTopic: Topic = {
          id,
          subjectId: entry.subjectId,
          levelId: entry.levelId,
          grade: entry.grade,
          unit: `${item.order}. Tema / Ünite · ${entry.subjectName}`,
          theme: item.title,
          skills: getSkillsForSubject(entry.subjectId),
          valueFocus: getValueFocus(entry.levelId, entry.subjectId),
          title: item.title,
          durationMinutes: entry.levelId === 'ilkokul' ? 7 : entry.levelId === 'ortaokul' ? 9 : 11,
          summary: item.focus,
          overview: [
            `${entry.grade}. sınıf ${entry.subjectName} programında yer alan “${item.title}” bölümü doğrudan şu kazanıma odaklanır: ${item.focus}`,
            `Konuyu kalıcı hâle getirmek için önce anahtar kavramları okuyun, ardından aşağıdaki etkileşimli çalışma alanında ilişkileri değiştirerek gözlemleyin ve bilgi kartlarıyla kendinizi yoklayın.`,
          ],
          dailyLifeExample: `${entry.grade}. sınıf düzeyinde “${item.title}” kazanımları; okul yaşamında, karşılaştığımız günlük problemlerde, okuduğumuz metinlerde ve çevresel kararlarımızda doğrudan karşılık bulur.`,
          curiousFact: buildDomainFact(family, entry.grade),
          keyConcepts: concepts,
          flashcards: [
            {
              front: `“${item.title}” başlığının temel kapsamı nedir?`,
              back: item.focus,
            },
            {
              front: concepts[1].term,
              back: concepts[1].definition,
            },
            {
              front: concepts[2].term,
              back: concepts[2].definition,
            },
          ],
          quiz: [
            {
              question: `${entry.grade}. sınıf ${entry.subjectName} dersi “${item.title}” ünitesi aşağıdaki içeriklerden hangisini kapsar?`,
              options: [
                item.focus,
                distractors[0],
                distractors[1],
                distractors[2],
              ],
              correctIndex: 0,
              explanation: `Doğru kapsam: ${item.focus}`,
            },
            {
              question: `“${item.title}” konusuyla ilişkili temel becerilerden hangisi bu dersin merkezindedir?`,
              options: [
                getSkillsForSubject(entry.subjectId)[0],
                'Yalnızca sayfa numarası ezberleme',
                'Kaynak göstermeden tahmin yürütme',
                'Kavramlar arası bağı kurmadan tekrarlama',
              ],
              correctIndex: 0,
              explanation: `Bu derste öne çıkan beceriler: ${getSkillsForSubject(entry.subjectId).join(', ')}.`,
            },
            {
              question: `Bu ünitenin Erdem–Değer–Eylem çerçevesindeki odak noktası hangisidir?`,
              options: [
                getValueFocus(entry.levelId, entry.subjectId),
                'Kuralsız ve bireysel rekabet',
                'Sorumluluklardan kaçınma',
                'Doğrulama yapmadan aktarma',
              ],
              correctIndex: 0,
              explanation: `İlgili değer odağı: ${getValueFocus(entry.levelId, entry.subjectId)}.`,
            },
          ],
          lab: {
            ...lab,
            ...(lab.type === 'timeline'
              ? {
                  timelineEvents: [
                    {
                      year: '01 · Bağlam',
                      title: 'Başlangıç ve Ön Bilgiler',
                      place: `${entry.grade}. Sınıf ${entry.subjectName}`,
                      summary: `“${item.title}” başlığının temel çerçevesi ve ilişkili olduğu kavramlar belirlenir.`,
                      impact: item.focus,
                    },
                    {
                      year: '02 · İnceleme',
                      title: 'Süreç ve Kanıtlar',
                      place: 'Kaynak Değerlendirme',
                      summary: concepts[1].definition,
                      impact: 'Kavramlar arasındaki neden–sonuç ilişkileri netleşir.',
                    },
                    {
                      year: '03 · Karşılaştırma',
                      title: 'Farklı Yaklaşımlar',
                      place: 'Eleştirel Analiz',
                      summary: 'Dönemler, olaylar veya görüşler benzerlik ve farklılıklarıyla karşılaştırılır.',
                      impact: 'Tek yönlü ezber yerine bütüncül anlayış kazanılır.',
                    },
                    {
                      year: '04 · Sonuç',
                      title: 'Günümüze Yansımaları',
                      place: 'Ortak Bilinç ve Değer',
                      summary: concepts[2].definition,
                      impact: getValueFocus(entry.levelId, entry.subjectId),
                    },
                  ],
                }
              : {}),
            ...(lab.type === 'sentence'
              ? {
                  sentenceExamples: [
                    {
                      label: `${entry.grade}. Sınıf · Kavram ve Anlam`,
                      parts: [
                        {
                          text: `${entry.grade}. sınıf öğrencisi`,
                          role: 'Özne',
                          explanation: 'Metin ve iletişim etkinliğinde eylemi gerçekleştiren kişiyi belirtir.',
                          highlight: true,
                        },
                        {
                          text: `“${item.title}” başlığında`,
                          role: 'Konu Bağlamı',
                          explanation: item.focus,
                        },
                        {
                          text: 'temel kavram ve mesajları',
                          role: 'Belirtili Nesne',
                          explanation: 'Çözümleme ve okuma sürecinde üzerinde durulan ögedir.',
                        },
                        {
                          text: 'açık biçimde yorumladı.',
                          role: 'Yüklem',
                          explanation: 'Anlama ve ifade etme becerisinin sonucunu bildirir.',
                          highlight: true,
                        },
                      ],
                      note: `“${item.title}” konusu: ${item.focus}`,
                    },
                  ],
                }
              : {}),
            ...(lab.type === 'tense'
              ? {
                  tenseScenarios: [
                    {
                      tenseName: 'Past Simple',
                      trLabel: 'Geçmiş',
                      formula: 'S + V2',
                      sentence: `We studied ${item.title} in class yesterday.`,
                      highlightedWord: 'studied',
                      turkish: `Dün derste ${item.title} konusunu çalıştık.`,
                      usage: 'Geçmişte belirli bir zamanda tamamlanmış eylemleri anlatır.',
                    },
                    {
                      tenseName: 'Present Simple',
                      trLabel: 'Geniş',
                      formula: 'S + V1 / V(s)',
                      sentence: `We practice ${item.title} in English every week.`,
                      highlightedWord: 'practice',
                      turkish: `Her hafta İngilizce dersinde ${item.title} pratiği yaparız.`,
                      usage: 'Düzenli rutinleri ve genel doğruları ifade eder.',
                    },
                    {
                      tenseName: 'Present Continuous',
                      trLabel: 'Şimdiki',
                      formula: 'S + am/is/are + V-ing',
                      sentence: `We are exploring ${item.title} right now.`,
                      highlightedWord: 'are exploring',
                      turkish: `Şu anda ${item.title} konusunu inceliyoruz.`,
                      usage: 'Konuşma anında devam eden eylemleri aktarır.',
                    },
                  ],
                }
              : {}),
          },
        };
        generated.push(baseTopic);
      }

      return { ...item, linkedTopicId: id };
    }),
  }));

  return { topics: generated, enrichedEntries };
}
