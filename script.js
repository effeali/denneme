/* ==========================================================================
   YARINKENT — İnteraktif Davranışlar & Veri Modelleri
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollSpy();
  initPillarTabs();
  initResilienceSimulator();
  initProjectFilters();
  initModalSystem();
  initContactForm();
  initNewsletterForm();
});

/* 1. Mobile Drawer Navigation */
function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const closeDrawer = () => {
    drawer.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = !drawer.hidden;
    drawer.hidden = isOpen;
    toggle.setAttribute("aria-expanded", String(!isOpen));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });
}

/* 2. Active Nav Link on Scroll */
function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* 3. Content Pillars Tab Switcher */
const PILLAR_DATA = {
  sponge: {
    badge: "HİDROLOJİK UYUM",
    title: "Sünger Şehir ve Yağmur Suyu Yönetimi",
    desc: "Beton ve asfaltın suyu kanalizasyona iten yaklaşımı yerine; suyu düştüğü yerde yavaşlatan, süzen ve yeraltı su kaynaklarına geri kazandıran bir kentsel metabolizma kuruyoruz.",
    bullets: [
      "<strong>Biyolojik Hendekler (Bioswales):</strong> Yol kenarlarında taşkın suyunu filtreleyen bitkilendirilmiş kanallar.",
      "<strong>Geçirgen Kaldırımlar:</strong> Yağmur suyunu doğrudan toprağa sızdıran gözenekli taş ve mineral kaplamalar.",
      "<strong>Yağmur Sarnıçları:</strong> Kurak yaz aylarında park sulaması için depolanan arıtılmış yağmur suyu."
    ],
    metrics: [
      { value: "%60–80", label: "Yüzeysel akış yükünde azalma" },
      { value: "3.2x", label: "Yeraltı akifer besleme hızı" },
      { value: "%45", label: "Yaz dönemi şebeke suyu tasarrufu" }
    ]
  },
  cooling: {
    badge: "MİKROKLİMA TASARIMI",
    title: "Kentsel Isı Adası Azaltımı ve Gölgeleme",
    desc: "Yoğun yapılaşma ve koyu renkli asfalt yüzeyler şehir merkezlerini çevre kırsaldan 5–7°C daha sıcak hale getiriyor. Rüzgar koridorları ve gölge ağlarıyla kentleri serinletiyoruz.",
    bullets: [
      "<strong>Kesintisiz Taç Örtüsü:</strong> Yaya ve bisiklet akslarında yüksek gölgeleme sağlayan yerel yapraklı ağaç türleri.",
      "<strong>Yüksek Albedolu Yüzeyler:</strong> Güneş ışınımını absorbe etmek yerine yansıtan açık mineral kaplamalar.",
      "<strong>Buharlaşmalı Soğutma:</strong> Meydanlarda sığ su aynaları ve gölgelik pergolalarla hissedilen sıcaklık düşüşü."
    ],
    metrics: [
      { value: "-4.2°C", label: "Hissedilen sokak sıcaklığı farkı" },
      { value: "%28", label: "Çevre binalarda klima enerji tasarrufu" },
      { value: "+35%", label: "Yaz aylarında açık alan kullanım süresi" }
    ]
  },
  coastal: {
    badge: "EKOLOJİK TAMPON",
    title: "Kıyı Direnci ve Yaşayan Ekosistemler",
    desc: "Deniz seviyesi yükselmesi ve şiddetli kıyı fırtınalarına karşı kırılgan beton duvarlar yerine, dalga enerjisini doğal olarak sönümleyen kademeli kıyı parkları tasarlıyoruz.",
    bullets: [
      "<strong>Tuzlu Sulak Alan Restorasyonu:</strong> Dalga hızını düşüren ve kıyı erozyonunu durduran yerel sazlık kuşaklar.",
      "<strong>Basamaklı Taşkın Terasları:</strong> Normal günlerde sosyal park, fırtına anında güvenli su tutma havzası olan kıyılar.",
      "<strong>Biyolojik Çeşitlilik Koridorları:</strong> Kentsel dokuyu bölmeyen, kuş ve polinatör geçişine açık yeşil bağlantılar."
    ],
    metrics: [
      { value: "%70", label: "Kıyı dalga enerjisi sönümlemesi" },
      { value: "+140", label: "Geri kazanılan yerel flora & fauna türü" },
      { value: "50 yıl", label: "İklim projeksiyonlarına uyumlu kıyı kotu" }
    ]
  },
  energy: {
    badge: "KRİTİK ALTYAPI ÖZERKLİĞİ",
    title: "Dağıtık Mikro Şebekeler ve İklim Verisi",
    desc: "Aşırı sıcaklar ve fırtınalar merkezi enerji hatlarını devre dışı bıraktığında, mahalle ölçeğindeki güneş ve batarya mikro şebekeleri hayati hizmetleri ayakta tutar.",
    bullets: [
      "<strong>Ada Modu (Island Mode):</strong> Şebeke arızasında sağlık ocağı ve serinleme merkezlerini kesintisiz besleyen sistem.",
      "<strong>Akıllı Nem & Isı Sensörleri:</strong> Toprak nemini ve yüzey sıcaklığını anlık izleyen mahalle erken uyarı ağı.",
      "<strong>Paylaşımlı Çatı Güneşi:</strong> Kamu binaları ve konutlar arasında adil enerji paylaşımı sağlayan kooperatif model."
    ],
    metrics: [
      { value: "72 saat", label: "Afet anında kesintisiz ada-modu gücü" },
      { value: "%52", label: "Mahalle ölçeğinde karbon emisyonu düşüşü" },
      { value: "15 dk", label: "Taşkın ve aşırı ısı erken uyarı süresi" }
    ]
  }
};

function initPillarTabs() {
  const tabs = document.querySelectorAll(".pillar-tab");
  const container = document.getElementById("pillarDetail");
  if (!tabs.length || !container) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.pillar;
      const data = PILLAR_DATA[key];
      if (!data) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      container.innerHTML = `
        <div class="pillar-detail-copy">
          <span class="badge-soft">${data.badge}</span>
          <h3>${data.title}</h3>
          <p>${data.desc}</p>
          <ul class="pillar-bullets">
            ${data.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>
        <div class="pillar-metrics-box">
          ${data.metrics
            .map(
              (m) => `
            <div class="metric-tile">
              <span class="metric-value">${m.value}</span>
              <span class="metric-label">${m.label}</span>
            </div>`
            )
            .join("")}
        </div>
      `;
    });
  });
}

/* 4. Interactive Urban Resilience Impact Simulator */
function initResilienceSimulator() {
  const sGreen = document.getElementById("sliderGreenRoof");
  const sPerm = document.getElementById("sliderPermeable");
  const sCanopy = document.getElementById("sliderCanopy");

  if (!sGreen || !sPerm || !sCanopy) return;

  const outGreen = document.getElementById("valGreenRoof");
  const outPerm = document.getElementById("valPermeable");
  const outCanopy = document.getElementById("valCanopy");

  const outTemp = document.getElementById("outTempDrop");
  const outWater = document.getElementById("outWaterSaved");
  const outFlood = document.getElementById("outFloodCut");
  const outCarbon = document.getElementById("outCarbon");
  const gradePill = document.getElementById("simResilienceGrade");

  const barTemp = document.getElementById("barTemp");
  const barWater = document.getElementById("barWater");
  const barFlood = document.getElementById("barFlood");
  const barCarbon = document.getElementById("barCarbon");

  const updateSimulation = () => {
    const g = Number(sGreen.value);
    const p = Number(sPerm.value);
    const c = Number(sCanopy.value);

    outGreen.textContent = `%${g}`;
    outPerm.textContent = `%${p}`;
    outCanopy.textContent = `%${c}`;

    // Modeled neighborhood impact for a 10-hectare district
    const tempDrop = (0.025 * g + 0.018 * p + 0.045 * c).toFixed(1);
    const waterSaved = Math.round(g * 440 + p * 610 + c * 90);
    const floodCut = Math.min(86, Math.round(0.42 * g + 0.56 * p + 0.16 * c));
    const carbonTons = Math.round(g * 1.1 + p * 0.25 + c * 2.3);

    outTemp.textContent = `-${tempDrop}°C`;
    outWater.textContent = `${waterSaved.toLocaleString("tr-TR")} m³`;
    outFlood.textContent = `%${floodCut}`;
    outCarbon.textContent = `${carbonTons} ton CO₂`;

    barTemp.style.width = `${Math.min(100, Math.round((Number(tempDrop) / 5.5) * 100))}%`;
    barWater.style.width = `${Math.min(100, Math.round((waterSaved / 85000) * 100))}%`;
    barFlood.style.width = `${Math.min(100, floodCut)}%`;
    barCarbon.style.width = `${Math.min(100, Math.round((carbonTons / 260) * 100))}%`;

    const avgScore = (g + p + c) / 3;
    if (avgScore >= 52) {
      gradePill.textContent = "Örnek Sünger Kent";
    } else if (avgScore >= 32) {
      gradePill.textContent = "Yüksek Uyum";
    } else {
      gradePill.textContent = "Başlangıç Seviyesi";
    }
  };

  [sGreen, sPerm, sCanopy].forEach((input) =>
    input.addEventListener("input", updateSimulation)
  );
  updateSimulation();
}

/* 5. Project Category Filters */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));

      cards.forEach((card) => {
        const match = target === "all" || card.dataset.category === target;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* 6. Shared Modal for Articles & Project Technical Breakdown */
const ARTICLES_CONTENT = {
  "sponge-guide": {
    kicker: "SU YÖNETİMİ REHBERİ · 6 DK OKUMA",
    title: "Asfalttan Süngere: Türk Şehirlerinde Taşkın Önleyici Tasarım İlkeleri",
    metrics: [
      { value: "%70", label: "Geçirimsiz yüzey oranı (mevcut kentler)" },
      { value: "45 mm/sa", label: "Yeni tasarım yağış eşiği" },
      { value: "3 kat", label: "Bakım ömründe uzama" }
    ],
    paragraphs: [
      "Geleneksel kentsel altyapı, yağmur suyunu mümkün olan en kısa sürede borulara hapsedip kent dışına atmak üzerine kuruludur. Ancak iklim değişikliğiyle birlikte 1 saatte düşen ani yağış miktarları, mevcut yağmur suyu hatlarının kapasitesini kolayca aşmaktadır.",
      "Sünger şehir yaklaşımı ise yağışı bir 'atık' değil, korunması gereken bir 'kaynak' olarak görür. Refüjlerin yol kotundan aşağıda kurgulanması, kaldırımların su geçiren mineral derzlerle döşenmesi ve okul bahçelerinin yağmur tutma teraslarına dönüştürülmesi taşkın pik debisini ciddi biçimde düşürür."
    ],
    bullets: [
      "Her yeni sokak yenilemesinde en az %25 oranında geçirgen yüzey zorunluluğu getirilmelidir.",
      "Yerel toprak geçirgenlik testlerine göre yağmur bahçesi derinliği ve çakıl katmanı belirlenmelidir.",
      "Depolanan sular kurak dönemlerde park ve orta refüj sulamasında kullanılarak şebeke yükü azaltılmalıdır."
    ]
  },
  "heat-action": {
    kicker: "MİKROKLİMA EYLEM PLANI · 5 DK OKUMA",
    title: "45°C Yazlara Hazırlık: Mahalle Ölçeğinde Isı Adası Eylem Planı",
    metrics: [
      { value: "+5.8°C", label: "Kent merkezi - kırsal sıcaklık farkı" },
      { value: "300 m", label: "Her konutun serin alana max. mesafesi" },
      { value: "%30", label: "Hedef mahalle ağaç taç örtüsü" }
    ],
    paragraphs: [
      "Aşırı sıcak dalgaları artık yalnızca konfor sorunu değil, doğrudan bir halk sağlığı krizidir. Özellikle yaşlı nüfusun yoğun olduğu, ağaçsız ve dar sokaklı mahallelerde gece sıcaklıklarının düşmemesi ciddi sağlık riskleri doğurur.",
      "Uluslararası '3-30-300' kuralını yerel koşullara uyarlayarak; her evden en az 3 ağaç görülmesini, her mahallede %30 gölge örtüsü sağlanmasını ve herkesin en fazla 300 metre yürüyerek serin bir yeşil alana ulaşmasını hedefliyoruz."
    ],
    bullets: [
      "Okul ve toplu taşıma duraklarında biyo-iklimsel gölgelikler ve yüksek albedolu kaplamalar kullanılmalıdır.",
      "Kütüphaneler ve toplum merkezleri sıcak dalgası günlerinde kamusal 'serinleme istasyonu' olarak tanımlanmalıdır.",
      "Hava akışını kesen yüksek bloklar yerine hakim rüzgara açık yeşil koridorlar korunmalıdır."
    ]
  },
  "climate-finance": {
    kicker: "YEREL YÖNETİŞİM · 7 DK OKUMA",
    title: "Yerel Yönetimler İçin Yeşil Dönüşüm ve İklim Finansmanı Rehberi",
    metrics: [
      { value: "€1.2M+", label: "Ortalama pilot hibe büyüklüğü" },
      { value: "1:4.6", label: "Önlenen afet hasarı / yatırım oranı" },
      { value: "2030", label: "AB & Ulusal iklim uyum hedef yılı" }
    ],
    paragraphs: [
      "İklim uyum yatırımları genellikle ilk bakışta ek maliyet gibi algılansa da, Dünya Kaynakları Enstitüsü verileri önleyici her 1 birimlik dirençlilik yatırımının gelecekteki taşkın ve altyapı hasarlarından ortalama 4.6 birim tasarruf sağladığını göstermektedir.",
      "Belediyeler; Avrupa Birliği Horizon çağrıları, yeşil belediye tahvilleri ve uluslararası kalkınma bankalarının doğa temelli çözüm fonlarına başvururken ölçülebilir hidrolojik ve termal veri sunmak zorundadır."
    ],
    bullets: [
      "Proje başvurularından önce mutlaka baz yıl termal ve taşkın kırılganlık envanteri çıkarılmalıdır.",
      "Teknik ekipler, sivil toplum ve akademi ortaklı konsorsiyumlar hibe değerlendirmelerinde öne çıkar.",
      "Pilot mahallelerin açık veri panolarıyla izlenmesi, sonraki faz finansmanlarının önünü açar."
    ]
  }
};

const PROJECTS_DETAIL = {
  bostanli: {
    kicker: "PROJE DOSYASI · İZMİR / KARŞIYAKA",
    title: "Bostanlı Sünger Parkı ve Yağmur Bahçeleri",
    metrics: [
      { value: "84.000 m³", label: "Yıllık yağmur suyu tutumu" },
      { value: "12.4 Hektar", label: "Dönüştürülen alan" },
      { value: "-%68", label: "Komşu sokak taşkın riski" }
    ],
    paragraphs: [
      "Yoğun yağışlarda deniz kotuna yakınlığı nedeniyle sık sık su baskını yaşayan Bostanlı çevresinde, büyük bölümü geçirimsiz asfaltla kaplı eski otopark ve geçiş alanları kademeli bir sünger parka dönüştürüldü.",
      "Yükseltilmiş ahşap yürüyüş platformları sayesinde yağışlı günlerde havza suyla dolduğunda bile yaya ulaşımı kesintisiz devam ediyor; biriken su doğal sazlık filtrelerinden geçerek yeraltı su tablasını besliyor."
    ],
    bullets: [
      "4.200 m² geçirgen taş yürüyüş yolu ve bisiklet parkuru",
      "Akdeniz iklimine uyumlu 38 farklı yerli sulak alan ve kurakçıl bitki türü",
      "Güneş enerjili akıllı su seviye sensörleri ile anlık taşkın izleme"
    ]
  },
  seyhan: {
    kicker: "PROJE DOSYASI · ADANA / SEYHAN",
    title: "Seyhan Biyoklimatik Serinlik Koridoru",
    metrics: [
      { value: "-3.8°C", label: "Yaz pik yüzey sıcaklığı farkı" },
      { value: "4.8 km", label: "Kesintisiz gölgeli aks" },
      { value: "1.450", label: "Dikilen yeni gölge ağacı" }
    ],
    paragraphs: [
      "Yaz aylarında 43°C’yi aşan sıcaklıklara maruz kalan Seyhan merkez aksında, yaya hareketliliğini korumak amacıyla yüksek gölgeleme kapasiteli bir yeşil ulaşım koridoru tasarlandı.",
      "Koyu asfalt yerine yüksek güneş yansıtma değerine (SRI) sahip açık renkli traverten-bazalt karışımı kaplama kullanıldı; kamusal duraklarda pasif buharlaşmalı serinletme pergolaları yerleştirildi."
    ],
    bullets: [
      "Gölgeleme sürekliliğini bozmayan entegre bisiklet ve yaya şeritleri",
      "Geri dönüştürülmüş yağmur suyunu kullanan mikro sisleme gölgelikleri",
      "Okul ve hastane çevrelerinde öncelikli ısı adası tampon bölgeleri"
    ]
  },
  mezitli: {
    kicker: "PROJE DOSYASI · MERSİN / MEZİTLİ",
    title: "Mezitli Yaşayan Kıyı Terasları",
    metrics: [
      { value: "3.2 km", label: "Ekolojik kıyı şeridi" },
      { value: "%70", label: "Dalga enerjisi sönümlemesi" },
      { value: "+140 tür", label: "Kıyı biyoçeşitlilik artışı" }
    ],
    paragraphs: [
      "Fırtına kabarmaları ve kıyı erozyonuna karşı klasik kaya dolgu tahkimatının kıyı ekosistemini tahrip etmesini önlemek üzere, basamaklı doğal kıyı terasları modeli uygulandı.",
      "Kıyı çizgisi boyunca tuza dayanıklı yerel bitkilerle stabilize edilen kıyı bataklıkları, hem dalga gücünü kırıyor hem de kent sakinlerine doğayla iç içe bir yürüyüş ve gözlem alanı sunuyor."
    ],
    bullets: [
      "2050 ve 2080 deniz seviyesi yükselme senaryolarına göre kademelendirilmiş kotlar",
      "Deniz kaplumbağası yuvalama alanlarına saygılı düşük ışık kirlilikli aydınlatma",
      "Engelsiz erişime uygun yükseltilmiş ahşap kıyı yürüyüş iskelesi"
    ]
  },
  odunpazari: {
    kicker: "PROJE DOSYASI · ESKİŞEHİR / ODUNPAZARI",
    title: "Odunpazarı Güneş Mahallesi & Mikro Şebeke",
    metrics: [
      { value: "1.8 MWp", label: "Çatı güneş enerjisi kapasitesi" },
      { value: "420 Hane", label: "Enerji kooperatifi üyesi" },
      { value: "72 Saat", label: "Ada-modu kesintisiz yedekleme" }
    ],
    paragraphs: [
      "Aşırı hava olayları sırasında şebeke arızalarından etkilenmeyen dirençli bir mahalle oluşturmak için konut ve kamu binalarının çatıları ortak bir mikro şebekede birleştirildi.",
      "Merkezi bir LFP batarya depolama ünitesi sayesinde gündüz üretilen fazla enerji akşam saatlerinde paylaşılıyor ve afet anında mahalle sağlık merkezi ile acil toplanma noktası öncelikli besleniyor."
    ],
    bullets: [
      "Akıllı sayaç ve şeffaf mahalle enerji paylaşım arayüzü",
      "Kış aylarında elektrikli ısı pompası entegrasyonu ile düşük karbonlu ısınma",
      "Acil durumlarda elektrikli araçlardan şebekeye (V2G) destek altyapısı"
    ]
  },
  kadikoy: {
    kicker: "PROJE DOSYASI · İSTANBUL / KADIKÖY",
    title: "Kadıköy Geçirgen Sokak ve Yağmur Çukuru Ağı",
    metrics: [
      { value: "18 Sokak", label: "Dönüştürülen yoğun aks" },
      { value: "-%54", label: "Yağış sonrası göllenme oranı" },
      { value: "+%22", label: "Yaya kaldırım genişliği" }
    ],
    paragraphs: [
      "Yoğun yapılaşma nedeniyle geniş park alanı bulunmayan ara sokaklarda, yağmur suyunu doğrudan sokak kesiti içinde yönetmek üzere modüler bir dönüşüm rehberi uygulandı.",
      "Mevcut ağaç çukurları birbirine yeraltı kök kanallarıyla bağlanarak su tutan mini biyolojik hendeklere dönüştürüldü; kaldırımlarda geçirgen bazalt derz sistemine geçildi."
    ],
    bullets: [
      "Mevcut altyapı hatlarına zarar vermeyen modüler kaldırım detayı",
      "Mahalle esnafı ve sakinleriyle birlikte belirlenen cep parkları",
      "Diğer ilçe belediyeleri için açık kaynaklı teknik uygulama çizim seti"
    ]
  }
};

function initModalSystem() {
  const modal = document.getElementById("detailModal");
  const modalContent = document.getElementById("modalContent");
  const closeBtn = document.getElementById("modalClose");
  if (!modal || !modalContent || !closeBtn) return;

  const openModal = (entry) => {
    if (!entry) return;
    modalContent.innerHTML = `
      <span class="modal-kicker">${entry.kicker}</span>
      <h2 id="modalTitle">${entry.title}</h2>
      <div class="modal-metrics">
        ${entry.metrics
          .map(
            (m) => `
          <div class="modal-metric-box">
            <strong>${m.value}</strong>
            <span>${m.label}</span>
          </div>`
          )
          .join("")}
      </div>
      ${entry.paragraphs.map((p) => `<p>${p}</p>`).join("")}
      <h4>Temel Uygulama Bileşenleri</h4>
      <ul class="modal-list">
        ${entry.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    `;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".read-article-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(ARTICLES_CONTENT[btn.dataset.articleId]);
    });
  });

  document.querySelectorAll(".btn-card-detail").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(PROJECTS_DETAIL[btn.dataset.projectId]);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* 7. Contact Form Validation & Submission Feedback */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const feedback = document.getElementById("formFeedback");

  const setError = (id, msg) => {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const topic = form.topic.value;
    const message = form.message.value.trim();
    const consent = form.consent.checked;

    setError("errFullName", "");
    setError("errEmail", "");
    setError("errTopic", "");
    setError("errMessage", "");
    setError("errConsent", "");

    if (fullName.length < 2) {
      setError("errFullName", "Lütfen adınızı ve soyadınızı girin.");
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("errEmail", "Geçerli bir e-posta adresi girin.");
      valid = false;
    }

    if (!topic) {
      setError("errTopic", "Lütfen bir iş birliği türü seçin.");
      valid = false;
    }

    if (message.length < 15) {
      setError("errMessage", "Talebinizi en az 15 karakter ile kısaca açıklayın.");
      valid = false;
    }

    if (!consent) {
      setError("errConsent", "Devam etmek için bilgilendirme onayını işaretleyin.");
      valid = false;
    }

    if (!valid) return;

    feedback.hidden = false;
    feedback.innerHTML = `
      <strong>Teşekkürler, ${escapeHtml(fullName)}.</strong> "${escapeHtml(topic)}" konulu
      mesajınız kayda alındı. İlgili uzman ekibimiz <strong>${escapeHtml(email)}</strong>
      adresi üzerinden en geç 48 saat içinde sizinle iletişime geçecektir.
    `;
    form.reset();
  });
}

/* 8. Newsletter Subscription */
function initNewsletterForm() {
  const form = document.getElementById("newsletterForm");
  const msg = document.getElementById("newsletterMsg");
  if (!form || !msg) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletterEmail");
    const email = input.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.hidden = false;
      msg.textContent = "Lütfen geçerli bir e-posta adresi girin.";
      return;
    }

    msg.hidden = false;
    msg.textContent = `${email} adresi Aylık İklim Bülteni listesine eklendi.`;
    form.reset();
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
