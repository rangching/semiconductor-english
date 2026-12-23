// 《半導體英文：從沙粒到晶片》由 _site_src/build.py 合併產生；請改 _site_src/ 下的來源檔，不要直接改 content.js
const R = String.raw;

window.SERIES = {
  title: "半導體英文：從沙粒到晶片",
  short: "半導體英文",
  brand: "Semi<b>English</b><span class=\"long\"> 半導體英文</span>",
  storeKey: "semi-english-v1",
  heroTitle: "看懂晶片，<span class=\"hl\">說出英文</span>",
  lead: "入門級 12 集、288 個術語，從一粒沙走到外商面試桌前。",
  license: "© 2026 半導體英文製作團隊。內容以 CC BY-NC-SA 4.0 授權",
  contact: "https://github.com/rangching/semiconductor-english/issues",
  symLabel: "音標",
  heroLabel: "可旋轉的 300 mm 晶圓：表面顏色由薄膜干涉計算得到，點晶粒會出現一個英文關鍵字",
  description: "半導體英文學習網站：入門級 12 集網頁課程，讀懂半導體物理、元件、製程、封測與外商職場，背下 288 個英文術語。",
  footer: "公司名稱與商標屬各權利人所有；本站為個人製作的學習教材，與任何公司無關。",
  routeIntro: "建議一週兩集：第一天先試答前測三題、讀講義，隔天做背誦卡，第三天做聽寫與對話跟讀，週末做測驗。沒學過物理也可以從第 1 集開始。",
  before: [
    { h: "每天 15 分鐘", b: "一集拆成三次：讀講義、背 12 個必背字、跟讀對話。間隔複習比一次背完更牢。" },
    { h: "一定要開口", b: "每個術語、例句和對話都能按 <b>▶</b> 聽發音；先聽一次，再跟著唸兩次。" },
    { h: "先懂再背", b: "講義先說明現象和原因，再給英文字。遇到不懂的詞，回到講義那一段重讀。" }
  ],
  phases: [
    { id: 1, name: "A 看懂產業", range: "EP1", desc: "一顆晶片從沙粒到出貨，經過誰的手？" },
    { id: 2, name: "B 半導體物理", range: "EP2–EP3", desc: "能帶、摻雜、PN 接面：電子為什麼聽話？" },
    { id: 3, name: "C 半導體元件", range: "EP4–EP5", desc: "MOSFET、FinFET、GAA 與記憶體。" },
    { id: 4, name: "D 半導體製程", range: "EP6–EP9", desc: "無塵室、微影、沉積、蝕刻、佈植與導線。" },
    { id: 5, name: "E 品質與封測", range: "EP10–EP11", desc: "良率、可靠度、先進封裝與測試。" },
    { id: 6, name: "F 外商職場", range: "EP12", desc: "交班、會議、信件與面試。" }
  ]
};

window.UNITS = [
// ---------------------------------------------------------- u01
{
  no: 1, id: "u01", phase: 1, tier: "產業｜從沙粒到出貨",
  title: "從沙粒到晶片：晶片廠的第一堂英文課",
  hook: "面試官問「What's the difference between a wafer and a die?」，你答得出來嗎？",
  goals: [
    "能依順序說出沙粒變成晶片的五個階段：silicon、ingot、wafer、die、package",
    "能用切割數公式與 Poisson 良率模型，估算一片 300 mm 晶圓有幾顆好晶粒",
    "能用英文說出 fabless、foundry、IDM、OSAT 各自負責什麼，並各舉一家公司"
  ],
  tags: "矽、晶圓、晶粒、良率、晶圓代工、封測、供應鏈",
  status: "planned", estDur: "約 9 分鐘", segWord: "小節",
  sections: [
    { t: 0, title: "面試第一題" },
    { t: 45, title: "從沙粒到矽晶錠：silicon、ingot" },
    { t: 106, title: "晶圓、晶粒與良率：wafer、die、yield" },
    { t: 196, title: "晶粒怎麼變成晶片：chip、package" },
    { t: 245, title: "誰設計，誰製造：fabless、foundry、IDM、OSAT" },
    { t: 322, title: "一顆晶片的世界地圖：supply chain" },
    { t: 372, title: "讀懂一句職缺英文" },
    { t: 432, title: "看圖說英文，再考一次" }
  ],
  formula: R`\mathrm{DPW}=\frac{\pi (d/2)^2}{S}-\frac{\pi d}{\sqrt{2S}},\qquad Y=e^{-A D_0}`,
  pre: [
    { q: "晶圓（wafer）和晶粒（die）差在哪裡？", a: "wafer 是一整片圓形的矽薄片；die 是晶圓上重複排列的一個個小方塊，切下來就是一顆裸晶。" },
    { q: "同一片晶圓上，晶粒做得越大，良率通常會變高還是變低？為什麼？", a: "變低。面積越大，越容易碰到至少一個致命缺陷；用 Poisson 模型寫成 $Y=e^{-A D_0}$。" },
    { q: "只設計晶片、自己沒有工廠的公司，英文怎麼說？", a: "a fabless company。fab 是晶圓廠，-less 是「沒有」，合起來就是「沒有晶圓廠的公司」。" }
  ],
  terms: [
    { en: "silicon", m: "/ˈsɪlɪkən/", zh: "矽", d: "原子序 14 的元素，目前最主要的晶片材料。", col: "a silicon wafer／high-purity silicon", ex: "Silicon is the second most abundant element in the Earth's crust.", exZh: "矽是地殼中含量第二多的元素。", core: true },
    { en: "ingot", m: "/ˈɪŋɡət/", zh: "晶錠（也叫晶棒）", d: "從熔融矽拉出來的圓柱形單晶。", col: "grow an ingot／slice an ingot", ex: "It takes days to grow a single-crystal ingot from molten silicon.", exZh: "從熔融的矽長出一根單晶晶錠，需要好幾天。", core: true },
    { en: "wafer", m: "/ˈweɪfɚ/", zh: "晶圓", d: "由晶錠切下並拋光的圓形薄片，晶片就做在上面。", col: "a 300 mm wafer／process a wafer", ex: "Please hold the wafer by its edge and never touch the surface.", exZh: "請拿晶圓的邊緣，不要碰到表面。", core: true },
    { en: "die", m: "/daɪ/", zh: "晶粒、裸晶", d: "晶圓上的一個電路單位，切割後就是一顆裸晶。", col: "die size／a bad die", ex: "A larger die means fewer chips on each wafer.", exZh: "晶粒越大，每片晶圓能做的晶片就越少。", core: true },
    { en: "yield", m: "/jiːld/", zh: "良率", d: "好晶粒占全部晶粒的比例。", col: "improve yield／yield loss", ex: "Our yield went up three points after we cleaned the chamber.", exZh: "我們清潔腔體之後，良率上升了三個百分點。", core: true },
    { en: "chip", m: "/tʃɪp/", zh: "晶片", d: "做在一小塊半導體上的積體電路，也泛指封裝後的成品。", col: "design a chip／a memory chip", ex: "This chip controls the camera in your phone.", exZh: "這顆晶片負責控制你手機裡的相機。", core: true },
    { en: "package", m: "/ˈpækɪdʒ/", zh: "封裝", d: "保護裸晶，並把訊號與電源接到電路板的外殼。", col: "a plastic package／package a die", ex: "The package protects the die and connects it to the board.", exZh: "封裝保護晶粒，也把它連接到電路板。", core: true },
    { en: "fabless", m: "/ˈfæbləs/", zh: "無晶圓廠的", d: "只做設計與銷售，把製造交給代工廠的模式。", col: "a fabless company／go fabless", ex: "She works for a fabless company that designs networking chips.", exZh: "她在一家設計網通晶片的無晶圓廠公司上班。", core: true },
    { en: "foundry", m: "/ˈfaʊndri/", zh: "晶圓代工廠", d: "替其他公司製造晶片的晶圓廠。", col: "a pure-play foundry／foundry service", ex: "A foundry makes chips that other companies design.", exZh: "晶圓代工廠製造其他公司設計的晶片。", core: true },
    { en: "IDM", m: "/ˌaɪ diː ˈɛm/", zh: "整合元件製造商", d: "integrated device manufacturer，自行設計與製造。", col: "work for an IDM", ex: "An IDM designs, makes, and sells its own chips.", exZh: "IDM 自己設計、製造並銷售自家的晶片。", core: true },
    { en: "OSAT", m: "/ˈoʊsæt/", zh: "委外封測廠", d: "替其他公司做晶片封裝與測試的工廠。", col: "an OSAT partner／outsourced semiconductor assembly and test（全名）", ex: "We ship finished wafers to an OSAT for packaging and final test.", exZh: "我們把做好的晶圓送到封測廠，做封裝與最終測試。", core: true },
    { en: "supply chain", m: "/səˈplaɪ ˌtʃeɪn/", zh: "供應鏈", d: "從原料、設備、製造到出貨，所有環節串起來的網路。", col: "a global supply chain／supply chain risk", ex: "One late shipment can slow down the whole supply chain.", exZh: "一批貨晚到，就可能拖慢整條供應鏈。", core: true },
    { en: "semiconductor", m: "/ˌsɛmikənˈdʌktɚ/", zh: "半導體", d: "導電能力介於導體與絕緣體之間，且能用摻雜與電壓控制的材料。", col: "the semiconductor industry", ex: "He has worked in the semiconductor industry for over ten years.", exZh: "他在半導體產業工作超過十年了。" },
    { en: "integrated circuit (IC)", m: "/ˈɪntəˌɡreɪtɪd ˈsɝːkɪt/", zh: "積體電路", d: "把許多電晶體與連線做在同一塊半導體上的電路。", col: "design an integrated circuit／IC design", ex: "An integrated circuit puts many transistors on one piece of silicon.", exZh: "積體電路把許多電晶體放在同一塊矽上。" },
    { en: "fab", m: "/fæb/", zh: "晶圓廠", d: "fabrication plant 的簡稱，製造晶圓的工廠。", col: "work in a fab／a new fab", ex: "The new fab will run twenty-four hours a day.", exZh: "新的晶圓廠會二十四小時運轉。" },
    { en: "transistor", m: "/trænˈzɪstɚ/", zh: "電晶體", d: "用電訊號控制電流的元件，晶片的基本開關。", col: "transistor density／billions of transistors", ex: "A modern phone processor contains billions of tiny transistors.", exZh: "一顆現代手機處理器裡有數十億個微小的電晶體。" },
    { en: "Czochralski process", m: "/tʃəˈkrɑːlski ˈprɑːsɛs/", zh: "柴可拉斯基法（柴氏長晶法）", d: "把晶種浸入熔融矽，再邊轉邊往上拉出單晶的方法。", col: "CZ silicon／the CZ method", ex: "Most silicon ingots are grown by the Czochralski process.", exZh: "多數矽晶錠是用柴氏長晶法長成的。" },
    { en: "seed crystal", m: "/ˈsiːd ˌkrɪstəl/", zh: "晶種", d: "決定晶錠結晶方向的一小塊單晶。", col: "dip a seed crystal", ex: "The seed crystal sets the orientation of the whole ingot.", exZh: "晶種決定了整根晶錠的結晶方向。" },
    { en: "scribe line", m: "/ˈskraɪb laɪn/", zh: "切割道", d: "晶粒與晶粒之間留給切割刀的窄通道。", col: "scribe line width", ex: "Test structures are often placed in the scribe line.", exZh: "測試結構常常放在切割道裡。" },
    { en: "edge exclusion", m: "/ˈɛdʒ ɪkˌskluːʒən/", zh: "邊緣排除區", d: "晶圓最外圈不計入良率的窄環。", col: "a 3 mm edge exclusion", ex: "Dies inside the edge exclusion zone are not counted in the yield.", exZh: "落在邊緣排除區裡的晶粒不計入良率。" },
    { en: "wafer start", m: "/ˈweɪfɚ stɑːrt/", zh: "投片（量）", d: "投入生產線的晶圓數，常用來表示產能。", col: "wafer starts per month", ex: "The line is planned for forty thousand wafer starts per month.", exZh: "這條產線規劃每月投片四萬片。" },
    { en: "tape-out", m: "/ˈteɪp aʊt/", zh: "設計定案（下線）", d: "設計完成，把光罩資料交給代工廠的時間點。", col: "reach tape-out／a tape-out date", ex: "The design team is working late to meet the tape-out date.", exZh: "設計團隊正在加班，要趕上下線日期。" },
    { en: "lead time", m: "/ˈliːd taɪm/", zh: "交期、前置時間", d: "從下單到收到貨的時間；lead 唸 /liːd/。", col: "a long lead time／shorten the lead time", ex: "The lead time for this spare part is twelve weeks.", exZh: "這個備品的交期是十二週。" },
    { en: "equipment vendor", m: "/ɪˈkwɪpmənt ˌvɛndɚ/", zh: "設備商", d: "提供製程或量測機台，並負責裝機與維護的公司。", col: "an equipment vendor engineer", ex: "Call the equipment vendor if the alarm comes back.", exZh: "如果警報又出現，請打電話給設備商。" }
  ],
  parse: {
    src: "Job posting｜製程工程師職缺",
    en: "We are looking for a process engineer who can work closely with our foundry and OSAT partners to improve yield and keep the supply chain running on schedule.",
    chunks: [
      { en: "We ", zh: "我們", role: "subject" },
      { en: "are looking for ", zh: "正在找", role: "verb" },
      { en: "a process engineer ", zh: "一位製程工程師", role: "object" },
      { en: "who can work closely with our foundry and OSAT partners ", zh: "能與我們的代工廠、封測廠夥伴密切合作的", role: "modifier" },
      { en: "to improve yield ", zh: "目的是提升良率", role: "modifier" },
      { en: "and ", zh: "並且", role: "connector" },
      { en: "keep the supply chain running on schedule.", zh: "讓供應鏈如期運作", role: "modifier" }
    ],
    zh: "我們正在找一位製程工程師，能與代工廠及封測廠夥伴密切合作，以提升良率，並讓供應鏈如期運作。",
    tip: "先抓主句「We are looking for a process engineer」，後面全是補充：who 說明是什麼樣的人，to 說明工作目的，and 連接兩個目的（improve 和 keep）。"
  },
  dialog: [
    { who: "Leo", en: "So, Mia, do you know how a grain of sand becomes a chip?", zh: "Mia，你知道一粒沙怎麼變成一顆晶片嗎？" },
    { who: "Mia", en: "I think it starts with silicon, right?", zh: "我想是從矽開始的，對嗎？" },
    { who: "Leo", en: "Right. We purify it, melt it, and pull it into an ingot.", zh: "沒錯。我們先把它純化、熔化，再拉成一根晶錠。" },
    { who: "Mia", en: "And then you cut the ingot into thin wafers?", zh: "然後把晶錠切成薄薄的晶圓？" },
    { who: "Leo", en: "Exactly. Each wafer holds hundreds of dies, and yield tells us how many of them work.", zh: "正是。一片晶圓上有幾百顆晶粒，良率告訴我們其中有多少是好的。" },
    { who: "Mia", en: "What's the difference between a foundry and a fabless company?", zh: "晶圓代工廠和無晶圓廠公司差在哪裡？" },
    { who: "Leo", en: "A fabless company designs the chip. A foundry builds it for them.", zh: "無晶圓廠公司設計晶片，代工廠替他們製造。" },
    { who: "Mia", en: "So where does the OSAT come in?", zh: "那封測廠是在哪一段加入的？" },
    { who: "Leo", en: "At the end. They put each die in a package and test it before shipping.", zh: "在最後。他們把每顆晶粒封裝起來，測試之後才出貨。" },
    { who: "Mia", en: "Got it. Now I can explain the supply chain in my interview!", zh: "懂了。這樣面試時我就能說明整條供應鏈了！" }
  ],
  drill: [
    { s: "We ____ the ingot into thin wafers.", a: ["slice", "cut", "saw"], zh: "我們把晶錠切成薄薄的晶圓。", hint: "切片，s 開頭" },
    { s: "Most chips are made from ____.", a: ["silicon"], zh: "多數晶片是用矽做的。", hint: "地殼中第二多的元素" },
    { s: "There are over six hundred dies on this ____.", a: ["wafer"], zh: "這片晶圓上有超過六百顆晶粒。", hint: "圓形薄片" },
    { s: "Every bad ____ costs us money.", a: ["die", "chip"], zh: "每一顆壞掉的晶粒都要花我們的錢。", hint: "晶圓上的小方塊，三個字母" },
    { s: "The team is trying to improve ____ this quarter.", a: ["yield", "yields", "the yield"], zh: "團隊這一季正努力提升良率。", hint: "好晶粒的比例" },
    { s: "NVIDIA is a ____ company, so it does not run its own wafer fabs.", a: ["fabless"], zh: "NVIDIA 是無晶圓廠公司，所以自己不經營晶圓廠。", hint: "fab＋沒有" },
    { s: "TSMC is a ____ based in Hsinchu, Taiwan.", a: ["foundry", "pure-play foundry"], zh: "台積電是總部位於臺灣新竹的晶圓代工廠。", hint: "替別人製造晶片，f 開頭" },
    { s: "Texas Instruments designs and makes its own chips, so we call it an ____.", a: ["IDM", "integrated device manufacturer"], zh: "德州儀器自己設計也自己製造晶片，所以我們稱它為 IDM。", hint: "三個字母的縮寫" },
    { s: "The ____ will finish packaging and test by Friday.", a: ["OSAT"], zh: "封測廠會在星期五前完成封裝與測試。", hint: "唸成一個字的縮寫" },
    { s: "The earthquake disrupted the global supply ____.", a: ["chain", "chains"], zh: "那場地震打亂了全球供應鏈。", hint: "鏈條" }
  ],
  practice: {
    intro: "你是新人，主管丟來一個新產品：晶粒面積 100 mm²（10 mm × 10 mm），做在 300 mm 晶圓上，缺陷密度 $D_0=0.1\\ \\mathrm{cm^{-2}}$。請估算產出（題目不計切割道與邊緣排除區，顆數無條件捨去）。",
    items: [
      { q: R`用 $\mathrm{DPW}=\dfrac{\pi(d/2)^2}{S}-\dfrac{\pi d}{\sqrt{2S}}$，一片 300 mm 晶圓約可切幾顆 100 mm² 的晶粒？`, a: 640, tol: 1, hint: "d 用 300、S 用 100，單位都是 mm。第一項是面積相除，第二項扣掉圓邊的不完整晶粒。", explain: R`$\pi(150)^2/100=706.9$，$\pi\cdot300/\sqrt{200}=66.6$，相減得 640.2，約 640 顆。公式估算 640；扣掉邊緣 3 mm 與 0.1 mm 切割道後，實際排得下 616 顆。` },
      { q: R`用 $Y=e^{-A D_0}$，這個產品的良率是多少？（單位 %）`, a: 90.48, tol: 0.1, hint: "先把面積換成 cm²：100 mm² 等於 1 cm²。", explain: R`$A D_0=1\times0.1=0.1$，$Y=e^{-0.1}=0.9048$，約 90.5%。` },
      { q: "承上兩題，一片晶圓平均約有幾顆好晶粒？", a: 579, tol: 1, hint: "好晶粒數＝切割數 × 良率。", explain: R`$640\times0.9048=579.1$，約 579 顆。` },
      { q: "如果晶粒面積加倍成 200 mm²，其他條件不變，一片晶圓約有幾顆好晶粒？", a: 250, tol: 1, hint: "切割數和良率都要重算，面積是 2 cm²。", explain: R`切割數 $353.4-47.1=306.3$，取 306 顆；良率 $e^{-0.2}=0.8187$；$306\times0.8187=250.5$，約 250 顆。面積變 2 倍，好晶粒從 579 降到 250，減少超過一半。` }
    ]
  },
  notes: [
    { h: "五個字走完一顆晶片的一生", b: "<p><b>silicon → ingot → wafer → die → package</b>。石英砂還原、純化成高純度的矽（電子級多晶矽的純度要到 99.999999999%，也就是 11 個 9，以摻雜型雜質計；有些資料寫 9 個 9，是較寬鬆的說法），熔化後拉成晶錠，切片並拋光成晶圓，在表面做出數百顆晶粒，最後切開、封裝、測試。</p><p>矽約占大陸地殼質量的 28%，僅次於氧（<a href=\"https://en.wikipedia.org/wiki/Abundance_of_elements_in_Earth%27s_crust\" target=\"_blank\" rel=\"noopener\">資料</a>）。貴的不是原料，是把它變純、變平、刻上電路的過程。</p>" },
    { h: "把晶圓想成一大片切片蛋糕", b: "<p>晶錠像一條吐司，晶圓是切下來的一片，晶粒是在那一片上劃出的方格。圓形的吐司切成方格，邊緣一定有缺角的格子，這就是切割數公式第二項要扣掉的部分。</p><p>晶粒越小，方格越多，邊緣浪費的比例也越低。300 mm 晶圓的面積是 200 mm 晶圓的 2.25 倍，但 100 mm² 晶粒的切割數從 269 增加到 640，是 2.38 倍，多出來的就是邊緣效率。</p><p>公式估算是 640 顆。如果逐格排列，再扣掉邊緣 3 mm 與 0.1 mm 的切割道，10 mm 見方的晶粒實際排得下 616 顆。</p>" },
    { h: "良率：為什麼晶粒越大越難做", b: "<p>把缺陷想成隨機落下的灰塵。晶粒像攤在地上的方巾，方巾越大，越容易接到至少一粒灰塵。假設缺陷隨機且彼此獨立，沒接到任何灰塵的機率就是 $Y=e^{-A D_0}$。</p><p>這是最簡單的模型。真實缺陷常常聚成一群，Poisson 模型因此容易低估良率，業界會改用負二項等模型。這裡的 0.1 cm⁻² 是練習用數字，不代表任何公司的實際值。</p>" },
    { h: "四種公司怎麼分", b: "<table><tr><th>英文</th><th>做什麼</th><th>例子（總部，2026 年查閱）</th></tr><tr><td>fabless</td><td>設計、銷售</td><td><a href=\"https://en.wikipedia.org/wiki/Nvidia\" target=\"_blank\" rel=\"noopener\">NVIDIA</a>（美國加州 Santa Clara）、<a href=\"https://en.wikipedia.org/wiki/MediaTek\" target=\"_blank\" rel=\"noopener\">聯發科</a>（臺灣新竹）</td></tr><tr><td>foundry</td><td>替別人製造</td><td>台積電（臺灣新竹）</td></tr><tr><td>IDM</td><td>設計＋製造＋銷售</td><td><a href=\"https://en.wikipedia.org/wiki/Texas_Instruments\" target=\"_blank\" rel=\"noopener\">德州儀器</a>（美國德州 Dallas）</td></tr><tr><td>OSAT</td><td>替別人封裝、測試</td><td><a href=\"https://en.wikipedia.org/wiki/ASE_Group\" target=\"_blank\" rel=\"noopener\">日月光</a>（臺灣高雄）</td></tr></table><p>設備商是另一種角色：例如 <a href=\"https://en.wikipedia.org/wiki/ASML_Holding\" target=\"_blank\" rel=\"noopener\">ASML</a>（荷蘭 Veldhoven）賣的是微影機台，不是晶片。這些分類描述的是商業角色，同一家公司可能兼具：IDM 也會把部分產品交給代工廠。</p>" },
    { h: "常見誤解：代工廠不等於組裝廠", b: "<p>中文的「代工」容易讓人想到把零件鎖在一起。foundry 做的是在晶圓上一層層製作電路，依產品與算法不同，要經過數百到上千道製程步驟（<a href=\"https://www.asml.com/en/company/stories/2021/semiconductor-manufacturing-process-steps\" target=\"_blank\" rel=\"noopener\">ASML 的說法是 thousands of steps</a>）；組裝是 assembly。跟外國人介紹時，說「We make wafers for other companies」比「We assemble chips」準確。</p>" },
    { h: "英文用法：die 的複數與 yield 的搭配", b: "<p><b>die</b> 的複數，工程師會說 <i>dies</i>、<i>dice</i>，也有人單複數都用 <i>die</i>，看公司習慣；本站用 dies。</p><p><b>yield</b> 可以當名詞，也可以當動詞：<i>Yield is 90%.</i>／<i>This lot yielded 90%.</i> 口語說「良率上升三個百分點」是 <i>up three points</i>，不要說成 <i>three percent</i>，兩者意思不同。</p>" },
    { h: "易混淆字對照", b: "<ul><li><b>silicon</b>（矽，/ˈsɪlɪkən/）與 <b>silicone</b>（矽膠，/ˈsɪlɪkoʊn/）：差一個 e，一個是晶片，一個是烤盤。</li><li><b>die</b>（裸晶）與 <b>chip</b>（晶片）：強調切割或面積用 die，強調產品用 chip。</li><li><b>fab</b>（晶圓廠）與 <b>foundry</b>（代工廠）：fab 是廠房，foundry 是商業模式；IDM 也有 fab。</li></ul>" }
  ],
  quiz: [
    { q: "Which sequence is correct?", o: ["wafer → ingot → die → package", "ingot → die → wafer → package", "ingot → wafer → die → package", "die → wafer → package → ingot"], a: 2, w: "晶錠（ingot）切成晶圓（wafer），晶圓切成晶粒（die），最後才封裝（package）。" },
    { q: "A company designs its own chips but has no factory. It is ____.", o: ["fabless", "a foundry", "an OSAT", "an equipment vendor"], a: 0, w: "fabless＝fab＋less，沒有晶圓廠，只做設計與銷售。" },
    { q: "缺陷密度不變，晶粒面積加倍，依 Poisson 模型良率會怎麼變？", o: ["不變", "剛好減半", "變成原本的四分之一", "變成原本良率的平方"], a: 3, w: "$e^{-2A D_0}=(e^{-A D_0})^2$。例如 90.5% 會變成 81.9%，不是減半。" },
    { q: "“Our yield dropped two points last week.” 這句話的意思是？", o: ["上週少了兩片晶圓", "上週良率下降兩個百分點", "上週有兩台機台當機", "上週成本降低 2%"], a: 1, w: "drop two points 是下降兩個百分點，例如從 90% 變成 88%。" },
    { q: "What does an OSAT mainly do?", o: ["Grows silicon ingots", "Packages and tests chips for other companies", "Designs chips for phones", "Sells lithography tools"], a: 1, w: "OSAT 是 outsourced semiconductor assembly and test，替其他公司封裝與測試。" },
    { q: "“An IDM ____ its own chips.” 哪個選項最完整？", o: ["only designs", "only packages", "only tests", "designs and manufactures"], a: 3, w: "IDM 是 integrated device manufacturer，integrated 指把設計和製造整合在同一家公司。" },
    { q: "切割數公式中，$\\dfrac{\\pi d}{\\sqrt{2S}}$ 這一項代表什麼？", o: ["圓形邊緣切不出完整晶粒的損失", "缺陷造成的壞晶粒", "封裝時損壞的晶粒", "切割刀的厚度"], a: 0, w: "圓周長除以晶粒對角線長，估計落在圓邊、不完整的晶粒數。缺陷造成的損失由良率另外計算。" },
    { q: "Which sentence uses “silicon” correctly?", o: ["This baking mat is made of silicon rubber.", "The silicon keeps water out of the bathroom.", "The wafer is made of high-purity silicon.", "She bought a silicon phone case."], a: 2, w: "晶圓是 silicon（矽）。烤墊、防水膠、手機殼的矽膠都是 silicone，字尾多一個 e。" }
  ],
  next: "矽為什麼能當開關？下一集走進晶體內部，看電子被什麼擋住，再學會 band gap、donor 和 Fermi level。",
  refs: [
    { t: "Wikipedia: Wafer (electronics)（切割數公式、晶圓尺寸與純度）", url: "https://en.wikipedia.org/wiki/Wafer_(electronics)" },
    { t: "IEEE Technology Navigator: Integrated circuit yield（Poisson 良率模型與限制）", url: "https://technav.ieee.org/topic/integrated-circuit-yield/" },
    { t: "Wikipedia: Foundry model（IDM、fabless、pure-play foundry 的區分）", url: "https://en.wikipedia.org/wiki/Foundry_model" },
    { t: "Wikipedia: TSMC（總部與商業模式）", url: "https://en.wikipedia.org/wiki/TSMC" }
  ]
},
// ---------------------------------------------------------- u02
{
  no: 2, id: "u02", phase: 2, tier: "基礎｜固態物理直覺",
  title: "能帶：電子為什麼過不去？",
  hook: "同樣是固體，為什麼銅會導電、玻璃不會，而矽可以由我們決定？",
  goals: [
    "能用能帶圖分辨導體、半導體與絕緣體",
    "能用質量作用定律與費米分布，算出摻雜後的載子濃度與費米能階位置",
    "能用英文說出 donor 和 acceptor 的差別，以及摻雜後費米能階往哪裡移動"
  ],
  tags: "能帶、能隙、電子、電洞、摻雜、施體、受體、費米能階",
  status: "planned", estDur: "約 9 分鐘", segWord: "小節",
  sections: [
    { t: 12, title: "情境考題" },
    { t: 52, title: "三種材料，差在哪裡？" },
    { t: 120, title: "兩層樓的停車場" },
    { t: 187, title: "跳上去的與留下的空位" },
    { t: 257, title: "不到百萬分之一的改變" },
    { t: 337, title: "電子的水位線" },
    { t: 393, title: "讀懂真英文" },
    { t: 456, title: "回想測驗與重聽" }
  ],
  formula: R`f(E)=\frac{1}{1+e^{(E-E_F)/kT}},\qquad n\,p=n_i^2,\qquad E_F-E_i=kT\ln\frac{N_D}{n_i}`,
  pre: [
    { q: "玻璃不導電，是因為裡面沒有電子嗎？", a: "不是。電子很多，但價帶全滿、能隙又很大，電子沒有空的能階可以移動過去。" },
    { q: "電洞（hole）是一種真的粒子嗎？", a: "它是價帶裡少了一個電子的空位。鄰近電子補進來，空位就往反方向移動，整體行為像一個帶正電的粒子。" },
    { q: "在矽裡加入磷，會多出電子還是電洞？", a: "多出電子。磷有 5 個價電子，4 個拿去鍵結，剩下 1 個很容易進入導帶，所以磷是 donor。" }
  ],
  terms: [
    { en: "conductor", m: "/kənˈdʌktɚ/", zh: "導體", d: "能帶重疊或只填一部分，電子可自由移動的材料。", col: "a good conductor of electricity", ex: "Copper is a good conductor, so we use it for wiring.", exZh: "銅是良好的導體，所以我們拿它做導線。", core: true },
    { en: "insulator", m: "/ˈɪnsəˌleɪtɚ/", zh: "絕緣體", d: "能隙很大，室溫下幾乎沒有可移動載子的材料。", col: "an electrical insulator", ex: "Silicon dioxide is an excellent insulator between metal lines.", exZh: "二氧化矽是金屬線之間很好的絕緣體。", core: true },
    { en: "band gap", m: "/ˈbænd ˌɡæp/", zh: "能隙", d: "價帶頂與導帶底之間，電子不能停留的能量範圍。", col: "a wide band gap／band gap energy", ex: "Silicon has a band gap of about 1.12 electron volts.", exZh: "矽的能隙約為 1.12 電子伏特。", core: true },
    { en: "valence band", m: "/ˈveɪləns ˌbænd/", zh: "價帶", d: "絕對零度時被電子填滿的最高能帶。", col: "the top of the valence band", ex: "At absolute zero, the valence band is completely full.", exZh: "在絕對零度時，價帶是完全填滿的。", core: true },
    { en: "conduction band", m: "/kənˈdʌkʃən ˌbænd/", zh: "導帶", d: "價帶上方的能帶，電子進入後就能在晶體中移動。", col: "the bottom of the conduction band", ex: "Electrons in the conduction band can move through the crystal.", exZh: "導帶裡的電子可以在晶體中移動。", core: true },
    { en: "electron", m: "/ɪˈlɛktrɑːn/", zh: "電子", d: "帶一個負電荷的粒子，是 n 型材料的主要載子。", col: "a free electron／electron flow", ex: "An electron carries one unit of negative charge.", exZh: "一個電子帶有一單位的負電荷。", core: true },
    { en: "hole", m: "/hoʊl/", zh: "電洞", d: "價帶中少一個電子的空位，行為像帶正電的粒子。", col: "electrons and holes／hole current", ex: "When an electron leaves, it leaves a hole behind.", exZh: "電子離開時，會在原地留下一個電洞。", core: true },
    { en: "intrinsic", m: "/ɪnˈtrɪnzɪk/", zh: "本質的（未摻雜）", d: "沒有刻意摻雜，電子與電洞數量相等的狀態。", col: "intrinsic silicon／intrinsic carrier concentration", ex: "Intrinsic silicon is a poor conductor at room temperature.", exZh: "本質矽在室溫下導電能力很差。", core: true },
    { en: "dopant", m: "/ˈdoʊpənt/", zh: "摻雜物、摻質", d: "刻意加入半導體、用來改變導電性的雜質原子。", col: "dopant atoms／add a dopant", ex: "Boron is the most common p-type dopant in silicon.", exZh: "硼是矽裡最常用的 p 型摻質。", core: true },
    { en: "donor", m: "/ˈdoʊnɚ/", zh: "施體", d: "提供一個電子給導帶的摻質，例如磷、砷。", col: "a donor atom／donor concentration", ex: "Phosphorus is a donor because it gives away an electron.", exZh: "磷是施體，因為它會給出一個電子。", core: true },
    { en: "acceptor", m: "/əkˈsɛptɚ/", zh: "受體", d: "從價帶接受一個電子、留下電洞的摻質，例如硼。", col: "an acceptor atom／acceptor level", ex: "An acceptor takes an electron and creates a hole.", exZh: "受體拿走一個電子，因此產生一個電洞。", core: true },
    { en: "Fermi level", m: "/ˈfɛrmi ˌlɛvəl/", zh: "費米能階", d: "熱平衡時，被電子占據的機率剛好是二分之一的能量。", col: "raise the Fermi level／align the Fermi levels", ex: "The Fermi level tells us how likely an energy state is to be filled.", exZh: "費米能階告訴我們一個能態被填滿的可能性有多大。", core: true },
    { en: "crystal lattice", m: "/ˈkrɪstəl ˌlætɪs/", zh: "晶格", d: "原子在空間中規則重複的排列。", col: "a silicon lattice／lattice constant", ex: "Each dopant atom replaces one silicon atom in the crystal lattice.", exZh: "每個摻質原子取代晶格裡的一個矽原子。" },
    { en: "covalent bond", m: "/koʊˌveɪlənt ˈbɑːnd/", zh: "共價鍵", d: "相鄰原子共用一對電子形成的鍵結。", col: "form a covalent bond", ex: "Each silicon atom forms four covalent bonds with its neighbors.", exZh: "每個矽原子和鄰近原子形成四個共價鍵。" },
    { en: "valence electron", m: "/ˈveɪləns ɪˌlɛktrɑːn/", zh: "價電子", d: "原子最外層、參與鍵結的電子；矽有 4 個。", col: "four valence electrons", ex: "Phosphorus has five valence electrons, one more than silicon.", exZh: "磷有五個價電子，比矽多一個。" },
    { en: "free electron", m: "/ˌfriː ɪˈlɛktrɑːn/", zh: "自由電子", d: "不被單一原子束縛、可在晶體中移動的電子。", col: "free electron density", ex: "Heat can break a bond and release a free electron.", exZh: "熱可以打斷鍵結，釋放出一個自由電子。" },
    { en: "n-type", m: "/ˈɛn taɪp/", zh: "n 型", d: "以電子為多數載子的半導體；n 代表 negative。", col: "n-type silicon／an n-type region", ex: "Adding arsenic turns this layer into n-type silicon.", exZh: "加入砷會讓這一層變成 n 型矽。" },
    { en: "p-type", m: "/ˈpiː taɪp/", zh: "p 型", d: "以電洞為多數載子的半導體；p 代表 positive。", col: "a p-type wafer／p-type doping", ex: "We start with a lightly doped p-type wafer.", exZh: "我們從一片輕摻雜的 p 型晶圓開始。" },
    { en: "majority carrier", m: "/məˈdʒɔːrəti ˌkæriɚ/", zh: "多數載子", d: "數量較多的那一種載子；n 型是電子，p 型是電洞。", col: "majority carrier concentration", ex: "Holes are the majority carriers in p-type material.", exZh: "在 p 型材料中，電洞是多數載子。" },
    { en: "minority carrier", m: "/maɪˈnɔːrəti ˌkæriɚ/", zh: "少數載子", d: "數量較少的那一種載子，決定許多元件的漏電。", col: "minority carrier lifetime", ex: "Metal contamination shortens the minority carrier lifetime in silicon.", exZh: "金屬汙染會縮短矽中少數載子的生命期。" },
    { en: "doping concentration", m: "/ˈdoʊpɪŋ ˌkɑːnsənˈtreɪʃən/", zh: "摻雜濃度", d: "每立方公分的摻質原子數，單位 cm⁻³。", col: "a high doping concentration", ex: "Higher doping concentration means lower resistivity in the layer.", exZh: "摻雜濃度越高，這一層的電阻率就越低。" },
    { en: "thermal energy", m: "/ˌθɝːməl ˈɛnɚdʒi/", zh: "熱能", d: "約為 kT，在 300 K 時約 0.026 eV。", col: "gain thermal energy", ex: "At room temperature, thermal energy is only about 26 millielectron volts.", exZh: "室溫下的熱能只有大約 26 毫電子伏特。" },
    { en: "electron volt (eV)", m: "/ɪˈlɛktrɑːn voʊlt/", zh: "電子伏特", d: "一個電子通過 1 V 電位差得到的能量。", col: "1.12 electron volts", ex: "We measure band energies in electron volts, not in joules.", exZh: "我們用電子伏特描述能帶能量，不用焦耳。" },
    { en: "extrinsic", m: "/ɛkˈstrɪnzɪk/", zh: "外質的（已摻雜）", d: "導電性由摻質決定的狀態，與 intrinsic 相對。", col: "an extrinsic semiconductor", ex: "After doping, silicon is called an extrinsic semiconductor.", exZh: "摻雜之後，矽就稱為外質半導體。" }
  ],
  parse: {
    src: "Training slide｜新人訓練投影片",
    en: "When a silicon wafer is doped with phosphorus, each donor atom gives up one electron to the conduction band, which moves the Fermi level closer to that band.",
    chunks: [
      { en: "When a silicon wafer is doped with phosphorus, ", zh: "當矽晶圓摻入磷時，", role: "modifier" },
      { en: "each donor atom ", zh: "每個施體原子", role: "subject" },
      { en: "gives up ", zh: "釋出", role: "verb" },
      { en: "one electron ", zh: "一個電子", role: "object" },
      { en: "to the conduction band, ", zh: "到導帶，", role: "modifier" },
      { en: "which ", zh: "這件事", role: "connector" },
      { en: "moves the Fermi level closer to that band.", zh: "使費米能階更靠近導帶", role: "modifier" }
    ],
    zh: "當矽晶圓摻入磷時，每個施體原子會釋出一個電子到導帶，使費米能階更靠近導帶。",
    tip: "逗號後的 which 代表前面整件事（釋出電子），不是指 conduction band。give up 在這裡是「交出、釋出」，不是「放棄」。"
  },
  dialog: [
    { who: "Mia", en: "Leo, why does copper conduct but glass doesn't?", zh: "Leo，為什麼銅會導電，玻璃卻不會？" },
    { who: "Leo", en: "It comes down to the band gap. Glass has a huge one, and copper has none.", zh: "關鍵在能隙。玻璃的能隙很大，銅則沒有能隙。" },
    { who: "Mia", en: "So silicon is somewhere in between?", zh: "所以矽介於兩者之間？" },
    { who: "Leo", en: "Yes. A few electrons can jump from the valence band to the conduction band.", zh: "對。少數電子可以從價帶跳到導帶。" },
    { who: "Mia", en: "And each one leaves a hole, right?", zh: "而且每跳走一個就留下一個電洞，對吧？" },
    { who: "Leo", en: "Right. But pure silicon still isn't very useful, so we add a dopant.", zh: "對。但純矽還是不太好用，所以我們會加入摻質。" },
    { who: "Mia", en: "Phosphorus is a donor and boron is an acceptor. Did I get that right?", zh: "磷是施體，硼是受體。我說對了嗎？" },
    { who: "Leo", en: "Perfect. Remember: donors donate, acceptors accept.", zh: "完全正確。記住：donor 給出，acceptor 接受。" },
    { who: "Mia", en: "What happens to the Fermi level if we add more donors?", zh: "如果加入更多施體，費米能階會怎樣？" },
    { who: "Leo", en: "It moves up, toward the conduction band.", zh: "它會往上移，靠近導帶。" }
  ],
  drill: [
    { s: "Metals are good ____ of electricity.", a: ["conductors"], zh: "金屬是良好的導電體。", hint: "導體，複數" },
    { s: "Glass is an ____, so no current flows.", a: ["insulator"], zh: "玻璃是絕緣體，所以沒有電流流過。", hint: "絕緣體，i 開頭" },
    { s: "Gallium nitride has a much wider band ____ than silicon.", a: ["gap"], zh: "氮化鎵的能隙比矽大得多。", hint: "空隙" },
    { s: "The electron jumped into the ____ band.", a: ["conduction"], zh: "電子跳進了導帶。", hint: "上面那一層" },
    { s: "The ____ band is full at very low temperature.", a: ["valence"], zh: "在極低溫時，價帶是滿的。", hint: "下面那一層，v 開頭" },
    { s: "A missing electron acts like a positive ____.", a: ["hole"], zh: "少了一個電子的空位，就像一個帶正電的電洞。", hint: "空位、洞" },
    { s: "Undoped silicon is also called ____ silicon.", a: ["intrinsic"], zh: "未摻雜的矽也叫做本質矽。", hint: "本質的，i 開頭" },
    { s: "Arsenic is a ____ because it has one extra electron.", a: ["donor"], zh: "砷是施體，因為它多一個電子。", hint: "給予者" },
    { s: "Boron is an ____ because it is missing one electron.", a: ["acceptor"], zh: "硼是受體，因為它少一個電子。", hint: "接受者" },
    { s: "In n-type silicon, the ____ level sits near the conduction band.", a: ["Fermi"], zh: "在 n 型矽裡，費米能階靠近導帶。", hint: "義大利物理學家的姓" }
  ],
  practice: {
    intro: "材料是 300 K 的矽：$E_g=1.12$ eV、$n_i=10^{10}\\ \\mathrm{cm^{-3}}$、$kT=0.02585$ eV。假設摻質完全解離。",
    items: [
      { q: R`光子能量要大於能隙才會被矽明顯吸收。用 $\lambda(\mathrm{nm})=1239.84/E_g(\mathrm{eV})$，矽的吸收截止波長是多少 nm？`, a: 1107, tol: 2, hint: "直接相除，波長比這個值長的紅外光會穿過矽。", explain: R`$1239.84/1.12=1107$ nm，屬於近紅外光。所以可見光照不透晶圓，紅外光相機卻能看穿它。` },
      { q: R`摻入施體 $N_D=10^{16}\ \mathrm{cm^{-3}}$，電子濃度約等於 $N_D$。電洞濃度 $p$ 是多少 cm⁻³？`, a: 10000, tol: 100, hint: R`用質量作用定律 $np=n_i^2$：熱平衡時，電子濃度乘以電洞濃度是固定值。`, explain: R`$p=n_i^2/n=10^{20}/10^{16}=10^4\ \mathrm{cm^{-3}}$。電子變成 100 萬倍，電洞就變成 100 萬分之一。` },
      { q: R`承上題，費米能階比本質能階 $E_i$ 高多少 eV？`, a: 0.357, tol: 0.003, hint: R`$E_F-E_i=kT\ln(N_D/n_i)$，ln 是自然對數。`, explain: R`$0.02585\times\ln(10^{6})=0.02585\times13.816=0.357$ eV。` },
      { q: R`比費米能階高 0.1 eV 的能態，在 300 K 時被電子占據的機率是多少？（單位 %）`, a: 2.05, tol: 0.05, hint: R`代入 $f(E)=1/(1+e^{(E-E_F)/kT})$，$E-E_F=0.1$ eV。`, explain: R`$0.1/0.02585=3.868$，$e^{3.868}=47.9$，$f=1/48.9=0.0205$，約 2.05%。` }
    ]
  },
  notes: [
    { h: "能帶像兩層樓的停車場", b: "<p>一樓是價帶，停滿了車，誰都動不了；二樓是導帶，空蕩蕩的，車一上去就能到處開。兩層之間沒有車位，高度差就是能隙。</p><p>一輛車開上二樓，二樓多一輛可動的車（electron），一樓也空出一格（hole），旁邊的車可以補進來。兩邊都開始流動。</p>" },
    { h: "導體、半導體、絕緣體只差在能隙", b: "<ul><li><b>conductor</b>：能帶重疊或只填一部分，不需要跳。</li><li><b>semiconductor</b>：能隙不大，矽約 1.12 eV，室溫下有少數電子跳得過去，還能用摻雜調整。</li><li><b>insulator</b>：能隙很大，二氧化矽約 9 eV，室溫下幾乎跳不過去。</li></ul><p>室溫的 $kT$ 只有 0.026 eV，遠小於 1.12 eV。電子不是「平均」跳過去，而是靠極少數高能量的電子。</p>" },
    { h: "不到百萬分之一的雜質，百萬倍的電子", b: "<p>矽晶體每立方公分約有 $5\\times10^{22}$ 個原子。摻入 $10^{16}$ 個磷，等於每 500 萬個矽原子才換掉一個，電子濃度卻從 $10^{10}$ 變成 $10^{16}$，增加 100 萬倍。</p><p>這也說明為什麼晶圓要先純化到 11 個 9：底子不乾淨，就無法控制摻進去的量。</p>" },
    { h: "費米能階：電子的水位線", b: "<p>把能階想成一排高低不同的杯架，費米能階像水位線：線以下幾乎都裝滿，線以上幾乎都是空的，剛好在線上的裝滿機率是 1/2。溫度越高，水面晃得越厲害，邊界越模糊。</p><p>加 donor，水位往導帶升；加 acceptor，水位往價帶降。看一眼 $E_F$ 的位置，就知道材料是 n 型還是 p 型。</p>" },
    { h: "常見誤解：n 型矽不帶負電", b: "<p>n 型矽的可移動電子比較多，但每個磷原子的原子核也多一個正電荷，整塊材料仍是電中性。n 指的是「主要由負電荷來導電」，不是「帶負電」。</p><p>另一個誤解是溫度。金屬變熱時電阻上升；本質矽變熱時，載子大量增加，導電反而變好。由 300 K 升到 310 K，矽的 $n_i$ 約變成 2.1 倍。</p>" },
    { h: "英文用法：dope、doped、dopant、doping", b: "<p><b>dope</b> 是動詞（<i>We dope silicon with boron.</i>），介系詞用 <b>with</b>。<b>doped</b> 是形容詞：<i>heavily doped</i>（重摻雜）、<i>lightly doped</i>（輕摻雜）。<b>dopant</b> 是摻進去的原子，<b>doping</b> 是這個動作。</p><p>濃度 $10^{16}$ 的唸法是 <i>ten to the sixteenth per cubic centimeter</i>，會議上常簡稱 <i>one E sixteen</i>。</p>" },
    { h: "易混淆字對照", b: "<ul><li><b>donor</b>（給電子，n 型）與 <b>acceptor</b>（收電子，p 型）：donate 是捐出，accept 是接受。</li><li><b>valence</b>（價帶）與 <b>conduction</b>（導帶）：V 在下，C 在上，圖上常寫 $E_V$、$E_C$。</li><li><b>intrinsic</b>（未摻雜）與 <b>extrinsic</b>（已摻雜）：in 是內在，ex 是外來。</li><li><b>hole</b>（電洞）與 <b>whole</b>（整個）：發音完全相同，靠上下文分辨。</li></ul>" }
  ],
  quiz: [
    { q: "In a perfect crystal, the band gap is the energy range where ____.", o: ["electrons move fastest", "no electron states exist", "the crystal starts to melt", "holes are created by light only"], a: 1, w: "理想晶體的能隙中沒有允許的能態，電子不能停在那裡，只能整個跨過去。" },
    { q: "在矽中加入硼（boron），會得到哪一種材料？", o: ["n 型，電子是多數載子", "本質半導體", "絕緣體", "p 型，電洞是多數載子"], a: 3, w: "硼只有 3 個價電子，會從價帶接受一個電子，留下電洞，所以是 acceptor，形成 p 型。" },
    { q: "“Phosphorus is a donor in silicon.” 這裡的 donor 是什麼意思？", o: ["提供電子的摻質", "捐款的公司", "接受電子的原子", "破壞晶格的雜質"], a: 0, w: "donor 是施體，把多出來的一個電子交給導帶。" },
    { q: "When we add donors, the Fermi level moves ____.", o: ["down toward the valence band", "to exactly the middle of the gap", "up toward the conduction band", "outside the crystal"], a: 2, w: "加入施體使電子變多，費米能階往上靠近導帶；加入受體則往下靠近價帶。" },
    { q: "矽中 $n=10^{17}\\ \\mathrm{cm^{-3}}$、$n_i=10^{10}\\ \\mathrm{cm^{-3}}$，熱平衡時電洞濃度是多少？", o: ["$10^{17}\\ \\mathrm{cm^{-3}}$", "$10^{10}\\ \\mathrm{cm^{-3}}$", "$10^{3}\\ \\mathrm{cm^{-3}}$", "$10^{7}\\ \\mathrm{cm^{-3}}$"], a: 2, w: "$p=n_i^2/n=10^{20}/10^{17}=10^{3}\\ \\mathrm{cm^{-3}}$。" },
    { q: "Which statement about a hole is correct?", o: ["It is an empty state in the valence band.", "It is a gap between two wafers.", "It is a proton moving in the crystal.", "It is a defect made by etching."], a: 0, w: "電洞是價帶中少了一個電子的空能態，行為像帶正電的載子，但不是質子。" },
    { q: "“Intrinsic silicon” means silicon that is ____.", o: ["heavily doped", "melted", "covered with oxide", "not doped on purpose"], a: 3, w: "intrinsic 是本質的，指沒有刻意摻雜，電子與電洞濃度相等。" },
    { q: "關於 n 型矽的電性，下列何者正確？", o: ["整塊材料帶負電", "整塊材料是電中性", "整塊材料帶正電", "完全沒有電洞"], a: 1, w: "多出的電子和離子化施體的正電荷互相抵消，整體是電中性；電洞仍然存在，只是很少。" }
  ],
  next: "把 n 型和 p 型貼在一起，電流就只肯走一個方向。下一集看空乏區怎麼蓋出一條單行道。",
  refs: [
    { t: "Ioffe Institute: Si band structure and carrier concentration（Eg、Nc、Nv、ni，300 K）", url: "https://www.ioffe.ru/SVA/NSM/Semicond/Si/bandstr.html" },
    { t: "PVEducation: Intrinsic Carrier Concentration（ni 的較新數值 9.65×10⁹ cm⁻³）", url: "https://www.pveducation.org/pvcdrom/pn-junctions/intrinsic-carrier-concentration" },
    { t: "PVEducation: Doping（n 型、p 型與多數載子）", url: "https://www.pveducation.org/pvcdrom/pn-junctions/doping" },
    { t: "Stanford EE311: Gate Dielectric（SiO₂ 能隙約 9 eV）", url: "https://web.stanford.edu/class/ee311/NOTES/Gate_Dielectric_Slides_Part1.pdf" }
  ]
},
// ---------------------------------------------------------- u03
{
  no: 3, id: "u03", phase: 2, tier: "基礎｜第一個元件",
  title: "PN 接面：單行道是怎麼蓋的",
  hook: "把兩塊都會導電的矽接在一起，為什麼電流只肯往一個方向走？",
  goals: [
    "能分辨 drift 與 diffusion 兩種電流的成因",
    "能算出 PN 接面的內建電位、空乏區寬度與理想二極體電流",
    "能用英文說出順向偏壓與逆向偏壓下，空乏區和電流各自怎麼變"
  ],
  tags: "載子、遷移率、漂移、擴散、空乏區、偏壓、漏電、崩潰、二極體",
  status: "planned", estDur: "約 9 分鐘", segWord: "小節",
  sections: [
    { t: 0, title: "情境考題：Why is the leakage so high?" },
    { t: 45, title: "載子跑多快：carrier、mobility" },
    { t: 110, title: "被推著走與自己散開：drift、diffusion" },
    { t: 180, title: "接起來的瞬間：junction、depletion region、built-in potential" },
    { t: 265, title: "開門與關門：forward bias、reverse bias、diode" },
    { t: 345, title: "關不緊與撐不住：leakage、breakdown" },
    { t: 415, title: "讀懂真英文：一句二極體規格" },
    { t: 475, title: "回想測驗與重聽" }
  ],
  formula: R`V_{bi}=\frac{kT}{q}\ln\frac{N_A N_D}{n_i^2},\qquad W=\sqrt{\frac{2\varepsilon_s}{q}\left(\frac{1}{N_A}+\frac{1}{N_D}\right)(V_{bi}-V)},\qquad I=I_0\left(e^{qV/kT}-1\right)`,
  pre: [
    { q: "沒有外加電壓時，載子也會移動嗎？", a: "會。只要濃度不均勻，載子就會從多的地方往少的地方散開，這叫 diffusion（擴散）。" },
    { q: "空乏區（depletion region）裡面是空的嗎？", a: "不是。可移動的電子與電洞幾乎沒有，但固定在晶格上的離子化摻質還在，所以帶有電荷和電場。" },
    { q: "二極體加逆向偏壓時，電流是零嗎？", a: "不是零，仍有很小的漏電流（leakage）；電壓再加大到某個值，還會發生崩潰（breakdown）。" }
  ],
  terms: [
    { en: "carrier", m: "/ˈkæriɚ/", zh: "載子", d: "帶著電荷移動的粒子，在半導體中是電子與電洞。", col: "charge carrier／carrier concentration", ex: "Electrons and holes are the two types of carriers in silicon.", exZh: "電子與電洞是矽中的兩種載子。", core: true },
    { en: "mobility", m: "/moʊˈbɪləti/", zh: "遷移率", d: "單位電場能讓載子跑多快，單位 cm²/V·s。", col: "electron mobility／high mobility", ex: "Electron mobility in silicon is about three times the hole mobility.", exZh: "矽的電子遷移率大約是電洞遷移率的三倍。", core: true },
    { en: "drift", m: "/drɪft/", zh: "漂移", d: "載子受電場推動而產生的移動。", col: "drift current／drift velocity", ex: "Drift happens when an electric field pushes the carriers.", exZh: "電場推動載子時，就會發生漂移。", core: true },
    { en: "diffusion", m: "/dɪˈfjuːʒən/", zh: "擴散", d: "載子由濃度高處往濃度低處散開。", col: "diffusion current／by diffusion", ex: "Diffusion moves carriers from high concentration to low concentration.", exZh: "擴散讓載子從高濃度處往低濃度處移動。", core: true },
    { en: "junction", m: "/ˈdʒʌŋkʃən/", zh: "接面", d: "p 型與 n 型半導體相接的介面。", col: "a p-n junction／junction depth", ex: "The junction is where the p-type and n-type regions meet.", exZh: "接面就是 p 型區和 n 型區相接的地方。", core: true },
    { en: "depletion region", m: "/dɪˈpliːʃən ˌriːdʒən/", zh: "空乏區", d: "接面附近幾乎沒有可移動載子、只剩固定離子的區域。", col: "a wide depletion region／depletion width", ex: "The depletion region gets wider when we apply a reverse voltage.", exZh: "施加逆向電壓時，空乏區會變寬。", core: true },
    { en: "built-in potential", m: "/ˌbɪlt ˈɪn pəˈtɛnʃəl/", zh: "內建電位", d: "熱平衡時，接面兩側自然形成的電位差。", col: "the built-in potential of a junction", ex: "The built-in potential stops more carriers from crossing the junction.", exZh: "內建電位阻止更多載子越過接面。", core: true },
    { en: "forward bias", m: "/ˌfɔːrwɚd ˈbaɪəs/", zh: "順向偏壓", d: "p 側接正、n 側接負，使能障降低、電流變大。", col: "under forward bias／forward-bias a diode", ex: "Under forward bias, the barrier drops and current flows easily.", exZh: "順向偏壓下，能障降低，電流很容易通過。", core: true },
    { en: "reverse bias", m: "/rɪˌvɝːs ˈbaɪəs/", zh: "逆向偏壓", d: "p 側接負、n 側接正，使能障升高、電流很小。", col: "under reverse bias／a reverse bias of 5 V", ex: "Apply a reverse bias of three volts and record the current.", exZh: "施加三伏特的逆向偏壓，並記錄電流。", core: true },
    { en: "leakage", m: "/ˈliːkɪdʒ/", zh: "漏電（流）", d: "元件應該關閉時，仍然流過的微小電流。", col: "leakage current／high leakage", ex: "High leakage drains the battery even when the phone is idle.", exZh: "漏電太高，手機待機時電池也會一直耗電。", core: true },
    { en: "breakdown", m: "/ˈbreɪkdaʊn/", zh: "崩潰", d: "逆向電場過大，使電流突然大幅上升的現象。", col: "breakdown voltage／avalanche breakdown", ex: "The current rises sharply once the device reaches breakdown.", exZh: "元件一到崩潰點，電流就急遽上升。", core: true },
    { en: "diode", m: "/ˈdaɪoʊd/", zh: "二極體", d: "由一個 PN 接面構成、只容易單向導通的元件。", col: "a p-n diode／a light-emitting diode", ex: "A diode lets current flow easily in only one direction.", exZh: "二極體只讓電流容易地往一個方向流。", core: true },
    { en: "drift velocity", m: "/ˈdrɪft vəˌlɑːsəti/", zh: "漂移速度", d: "載子在電場中的平均速度，低電場時等於 μE。", col: "saturated drift velocity", ex: "Drift velocity stops increasing when the field gets very strong.", exZh: "電場很強時，漂移速度就不再增加。" },
    { en: "concentration gradient", m: "/ˌkɑːnsənˈtreɪʃən ˌɡreɪdiənt/", zh: "濃度梯度", d: "濃度隨位置變化的程度，是擴散的驅動力。", col: "a steep concentration gradient", ex: "A steeper concentration gradient gives a larger diffusion current.", exZh: "濃度梯度越陡，擴散電流就越大。" },
    { en: "scattering", m: "/ˈskætərɪŋ/", zh: "散射", d: "載子撞上晶格振動或雜質而改變方向。", col: "phonon scattering／impurity scattering", ex: "More impurity scattering lowers the mobility of the carriers.", exZh: "雜質散射越多，載子遷移率就越低。" },
    { en: "electric field", m: "/ɪˌlɛktrɪk ˈfiːld/", zh: "電場", d: "每單位電荷受到的力，常用單位 V/cm。", col: "a strong electric field／peak electric field", ex: "The electric field is strongest right at the junction.", exZh: "電場在接面處最強。" },
    { en: "recombination", m: "/ˌriːkɑːmbəˈneɪʃən/", zh: "複合", d: "電子掉回價帶、和電洞一起消失的過程。", col: "recombination rate／recombination center", ex: "In an LED, recombination of electrons and holes produces light.", exZh: "在 LED 裡，電子與電洞複合時會發光。" },
    { en: "generation", m: "/ˌdʒɛnəˈreɪʃən/", zh: "產生（電子電洞對）", d: "熱或光使電子跳到導帶，同時留下電洞的過程。", col: "thermal generation／generation current", ex: "Thermal generation increases quickly as the temperature goes up.", exZh: "溫度上升時，熱產生會快速增加。" },
    { en: "space charge", m: "/ˈspeɪs tʃɑːrdʒ/", zh: "空間電荷", d: "空乏區內不能移動的離子化摻質所帶的電荷。", col: "the space charge region", ex: "Some textbooks call the depletion region the space charge region.", exZh: "有些教科書把空乏區稱為空間電荷區。" },
    { en: "anode", m: "/ˈænoʊd/", zh: "陽極", d: "二極體的 p 側端點，順向偏壓時接正電壓。", col: "connect the anode to", ex: "Connect the anode to the positive side of the supply.", exZh: "把陽極接到電源的正端。" },
    { en: "cathode", m: "/ˈkæθoʊd/", zh: "陰極", d: "二極體的 n 側端點，外觀上常以一條線標示。", col: "the cathode mark", ex: "The stripe on the package marks the cathode.", exZh: "封裝上的那條線標示陰極。" },
    { en: "rectifier", m: "/ˈrɛktəˌfaɪɚ/", zh: "整流器", d: "利用二極體把交流電變成單向電流的電路或元件。", col: "a bridge rectifier", ex: "A phone charger uses a rectifier to turn AC into DC.", exZh: "手機充電器用整流器把交流電變成直流電。" },
    { en: "avalanche breakdown", m: "/ˈævəˌlæntʃ ˌbreɪkdaʊn/", zh: "雪崩崩潰", d: "高速載子撞出新的電子電洞對，數量連鎖倍增。", col: "avalanche multiplication", ex: "In avalanche breakdown, each fast carrier creates more carriers.", exZh: "雪崩崩潰時，每個高速載子會再撞出更多載子。" },
    { en: "turn-on voltage", m: "/ˈtɝːn ɑːn ˌvoʊltɪdʒ/", zh: "導通電壓", d: "電流開始明顯上升的順向電壓，矽二極體約 0.6–0.7 V。", col: "a low turn-on voltage", ex: "The turn-on voltage of this silicon diode is around 0.7 volts.", exZh: "這顆矽二極體的導通電壓約為 0.7 伏特。" }
  ],
  parse: {
    src: "Datasheet｜二極體規格書",
    en: "The diode must keep its leakage below 10 microamps at a reverse bias of 5 volts, even when the junction temperature rises to 125 degrees Celsius.",
    chunks: [
      { en: "The diode ", zh: "這顆二極體", role: "subject" },
      { en: "must keep ", zh: "必須維持", role: "verb" },
      { en: "its leakage below 10 microamps ", zh: "漏電流低於 10 微安培", role: "object" },
      { en: "at a reverse bias of 5 volts, ", zh: "在 5 伏特逆向偏壓下，", role: "modifier" },
      { en: "even when ", zh: "即使當", role: "connector" },
      { en: "the junction temperature rises to 125 degrees Celsius.", zh: "接面溫度升到攝氏 125 度", role: "modifier" }
    ],
    zh: "即使接面溫度升到攝氏 125 度，這顆二極體在 5 伏特逆向偏壓下的漏電流，仍必須低於 10 微安培。",
    tip: "規格句的讀法：先找 must 後面的動作與上限（below 10 microamps），再找測試條件（at…）和最嚴苛的情況（even when…）。"
  },
  dialog: [
    { who: "Leo", en: "We have a problem. The leakage on this lot is ten times higher than normal.", zh: "我們有個問題。這批貨的漏電比平常高十倍。" },
    { who: "Mia", en: "Is that under forward bias or reverse bias?", zh: "是在順向偏壓還是逆向偏壓下？" },
    { who: "Leo", en: "Reverse bias, at five volts. The diode should be almost off.", zh: "逆向偏壓，五伏特。二極體應該幾乎是關閉的。" },
    { who: "Mia", en: "So the depletion region is wide, but carriers still get through?", zh: "所以空乏區很寬，但還是有載子跑過去？" },
    { who: "Leo", en: "Yes. Metal contamination near the junction can generate extra carriers.", zh: "對。接面附近的金屬汙染會產生額外的載子。" },
    { who: "Mia", en: "And the electric field sweeps them across. That's drift, right?", zh: "然後電場把它們掃過去。那是漂移，對吧？" },
    { who: "Leo", en: "Exactly. Diffusion pushes carriers one way, and drift pulls them back.", zh: "沒錯。擴散把載子推向一邊，漂移又把它們拉回來。" },
    { who: "Mia", en: "Did you also check the breakdown voltage?", zh: "你也檢查過崩潰電壓了嗎？" },
    { who: "Leo", en: "It looks fine, so the junction itself is probably okay. Let's check the cleaning step first.", zh: "看起來正常，所以接面本身大概沒問題。我們先查清洗那一步。" }
  ],
  drill: [
    { s: "Electrons are the majority ____ in n-type silicon.", a: ["carriers", "carrier"], zh: "在 n 型矽中，電子是多數載子。", hint: "搬運的人，複數" },
    { s: "Higher ____ means the electrons move faster in the same field.", a: ["mobility"], zh: "遷移率越高，電子在同樣的電場中跑得越快。", hint: "mobile 的名詞" },
    { s: "The electric field causes a ____ current.", a: ["drift"], zh: "電場會造成漂移電流。", hint: "被推著走，d 開頭" },
    { s: "Perfume spreads across a room by ____.", a: ["diffusion"], zh: "香水味靠擴散傳遍整個房間。", hint: "從濃的地方散到淡的地方" },
    { s: "There are almost no mobile carriers in the ____ region.", a: ["depletion"], zh: "空乏區裡幾乎沒有可移動的載子。", hint: "動詞是 deplete（耗盡）" },
    { s: "The LED turns on under ____ bias.", a: ["forward"], zh: "LED 在順向偏壓下點亮。", hint: "向前" },
    { s: "Under ____ bias, only a tiny current flows.", a: ["reverse"], zh: "在逆向偏壓下，只有極小的電流流過。", hint: "相反的" },
    { s: "The ____ current roughly doubles for every ten-degree rise in temperature.", a: ["leakage", "leak"], zh: "溫度每升高約攝氏十度，漏電流大約就會加倍。", hint: "漏水的漏" },
    { s: "Do not exceed the ____ voltage, or you may damage the part.", a: ["breakdown"], zh: "不要超過崩潰電壓，否則可能損壞零件。", hint: "break＋down" },
    { s: "A solar cell is basically a large p-n ____.", a: ["junction", "diode"], zh: "太陽能電池基本上就是一個大面積的 PN 接面。", hint: "交會處，j 開頭" }
  ],
  practice: {
    intro: "矽 PN 突陡接面，300 K：$N_A=10^{17}$、$N_D=10^{16}\\ \\mathrm{cm^{-3}}$，$n_i=10^{10}\\ \\mathrm{cm^{-3}}$，$\\varepsilon_r=11.7$，$\\varepsilon_0=8.854\\times10^{-14}$ F/cm，$kT/q=0.02585$ V，$q=1.602\\times10^{-19}$ C。",
    items: [
      { q: R`內建電位 $V_{bi}$ 是多少 V？`, a: 0.774, tol: 0.005, hint: R`$V_{bi}=\dfrac{kT}{q}\ln\dfrac{N_A N_D}{n_i^2}$，括號裡是 $10^{33}/10^{20}=10^{13}$。`, explain: R`$0.02585\times\ln(10^{13})=0.02585\times29.93=0.774$ V。` },
      { q: R`沒有外加電壓時，空乏區總寬度 $W$ 是多少 µm？`, a: 0.332, tol: 0.005, hint: R`先算 $2\varepsilon_s/q=1.293\times10^{7}$，再乘 $(1/N_A+1/N_D)=1.1\times10^{-16}$。結果是 cm，乘 $10^4$ 換成 µm。`, explain: R`$W=\sqrt{1.293\times10^{7}\times1.1\times10^{-16}\times0.774}=3.32\times10^{-5}$ cm $=0.332$ µm。` },
      { q: "加上 5 V 逆向偏壓後，空乏區寬度變成多少 µm？", a: 0.906, tol: 0.01, hint: R`把 $V_{bi}$ 換成 $V_{bi}+5=5.774$ V。`, explain: R`$W=\sqrt{1.293\times10^{7}\times1.1\times10^{-16}\times5.774}=9.06\times10^{-5}$ cm $=0.906$ µm，是零偏壓的 2.7 倍。` },
      { q: R`另一顆理想二極體的 $I_0=10^{-14}$ A，順向偏壓 0.6 V 時電流是多少 mA？`, a: 0.12, tol: 0.003, hint: R`$I=I_0(e^{V/0.02585}-1)$，最後把 A 換成 mA。`, explain: R`$0.6/0.02585=23.21$，$e^{23.21}=1.20\times10^{10}$，$I=1.20\times10^{-4}$ A $=0.120$ mA。電壓每多約 60 mV，電流就變 10 倍。` }
    ]
  },
  notes: [
    { h: "單行道怎麼蓋：一推一拉，剛好打平", b: "<p>把 p 型和 n 型相接，n 側的電子往 p 側擴散，p 側的電洞往 n 側擴散，相遇後複合消失。接面兩側只剩不能動的離子：n 側帶正、p 側帶負，形成一道電場。</p><p>這道電場產生的漂移，方向和擴散相反。當兩者打平，空乏區就不再變寬，兩側的電位差就是 <b>built-in potential</b>。</p>" },
    { h: "把空乏區想成一道斜坡", b: "<p><b>forward bias</b> 把斜坡壓低，載子容易翻過去，電流以指數增加：理想二極體每多約 60 mV，電流變 10 倍。</p><p><b>reverse bias</b> 把斜坡墊高，多數載子翻不過去，只剩少數載子順坡滑下，電流很小。同時空乏區變寬：以練習題的條件，5 V 逆向偏壓會讓寬度從 0.33 µm 變成 0.91 µm。</p><p>漏電對溫度很敏感：經驗法則是每升高約 10 °C 就加倍，實際依元件約落在 8–11 °C，所以規格書常會另外列出高溫時的漏電上限。</p>" },
    { h: "空乏區往淡的那一側長", b: "<p>兩側的離子電荷必須相等：$N_A x_p=N_D x_n$。練習題中 n 側摻得淡 10 倍，所以空乏區有 0.30 µm 在 n 側，只有 0.03 µm 在 p 側。</p><p>設計高耐壓元件時，工程師會特地留一段輕摻雜區，讓空乏區有空間展開，把峰值電場壓低。</p>" },
    { h: "drift 與 diffusion：兩個字決定你聽不聽得懂", b: "<p><b>drift</b> 是被電場推著走，像河水帶著樹葉；大小看 mobility 和電場。<b>diffusion</b> 是自己散開，像香水味飄滿房間；大小看濃度梯度。</p><p>純矽在 300 K 的電子遷移率約 1400 cm²/V·s，電洞約 450 cm²/V·s。摻雜越重，雜質散射越多，遷移率會下降。</p>" },
    { h: "常見誤解：崩潰等於燒毀嗎？", b: "<p><b>breakdown</b> 指電流突然大增，不一定代表元件壞掉。如果外部電路限制住電流，元件可以恢復；真正造成損壞的通常是隨之而來的高熱。有些二極體就是刻意工作在崩潰區，用來穩壓。</p><p>但閘極氧化層的 breakdown 通常是永久性損壞，看到這個字要先確認講的是接面還是氧化層。</p>" },
    { h: "英文用法：bias 的介系詞與動詞", b: "<p>狀態用 <b>under</b>：<i>under reverse bias</i>。數值用 <b>at</b> 或 <b>of</b>：<i>at a reverse bias of 5 V</i>。</p><p>bias 也能當動詞：<i>Bias the diode at 5 volts.</i>；形容詞寫成 <i>a reverse-biased junction</i>。</p>" },
    { h: "易混淆字對照", b: "<ul><li><b>leakage</b>（不可數，漏電現象）與 <b>leak</b>（可數，漏點，例如 a gas leak）。</li><li><b>junction</b>（接面）與 <b>interface</b>（介面）：junction 多指 p、n 相接處，interface 多指不同材料的交界，例如 Si/SiO₂ interface。</li><li><b>breakdown</b>（名詞，一個字）與 <b>break down</b>（動詞，兩個字）：<i>The oxide breaks down at 10 volts.</i></li><li><b>anode</b>（p 側）與 <b>cathode</b>（n 側）。</li></ul>" }
  ],
  quiz: [
    { q: "What creates the drift current in a semiconductor?", o: ["A difference in concentration", "A difference in color", "Mechanical stress only", "An electric field"], a: 3, w: "drift 由電場推動；由濃度差造成的是 diffusion。" },
    { q: "空乏區裡主要剩下什麼？", o: ["大量自由電子", "不能移動的離子化摻質", "大量電洞", "空氣"], a: 1, w: "可移動載子幾乎被耗盡，只剩固定在晶格上的離子化摻質，因此有空間電荷與電場。" },
    { q: "Under reverse bias, the depletion region becomes ____.", o: ["wider", "narrower", "neutral", "hotter only"], a: 0, w: "逆向偏壓使 $V_{bi}-V$ 變大，寬度與它的平方根成正比，所以變寬。" },
    { q: "“The diode is forward biased.” 這時應該怎麼接？", o: ["p 側接負、n 側接正", "兩側都接地", "p 側接正、n 側接負", "兩側都接正電壓"], a: 2, w: "順向偏壓是 p 側（anode）電壓高於 n 側（cathode），能障降低、電流變大。" },
    { q: "Which word means “a small current that flows when the device should be off”?", o: ["mobility", "breakdown", "leakage", "junction"], a: 2, w: "leakage 是漏電流，元件應該關閉時仍然存在。" },
    { q: "接面一側摻雜濃、一側摻雜淡，空乏區主要延伸到哪一側？", o: ["摻雜較濃的一側", "兩側一定一樣寬", "只出現在表面", "摻雜較淡的一側"], a: 3, w: "兩側電荷必須相等（$N_A x_p=N_D x_n$），摻得淡就要延伸得更寬。" },
    { q: "理想二極體在 300 K，順向電流要增加 10 倍，電壓約需增加多少？", o: ["約 60 mV", "約 6 mV", "約 0.6 V", "約 6 V"], a: 0, w: "$\\dfrac{kT}{q}\\ln 10=59.5$ mV，約 60 mV。下一集會在 MOSFET 的次臨界擺幅再見到它。" },
    { q: "“Mobility drops when we increase the doping.” The main reason is ____.", o: ["the wafer gets thicker", "more impurity scattering", "a lower temperature", "fewer silicon atoms are left in the lattice"], a: 1, w: "摻質變多，載子更常被離子化雜質散射，平均下來跑得比較慢。" }
  ],
  next: "兩個接面背對背，中間蓋上一個閘極，就成了全世界製造數量最多的電晶體。下一集：MOSFET，一個電壓控制的水龍頭。",
  refs: [
    { t: "Wikipedia: Depletion region（空乏區寬度與內建電位）", url: "https://en.wikipedia.org/wiki/Depletion_region" },
    { t: "PVEducation: Diode Equation（理想二極體方程式）", url: "https://www.pveducation.org/pvcdrom/pn-junctions/diode-equation" },
    { t: "Ioffe Institute: Si electrical properties（遷移率、崩潰電場）", url: "https://www.ioffe.ru/SVA/NSM/Semicond/Si/electric.html" },
    { t: "Texas Instruments: Temperature effects on input bias current（逆向漏電約每 10 °C 加倍）", url: "https://e2e.ti.com/blogs_/archives/b/thesignal/posts/temperature-effects-on-input-bias-current-plus-a-random-quiz" }
  ]
},
// ---------------------------------------------------------- u04
{
  no: 4, id: "u04", phase: 3, tier: "核心｜電晶體原理",
  title: "MOSFET：一個電壓控制的水龍頭",
  hook: "手機晶片裡有上百億個開關，它們沒有任何會動的零件，是靠什麼打開的？",
  goals: [
    "能在 MOSFET 剖面圖上指出 gate、source、drain、channel 與 gate oxide",
    "能算出氧化層電容、飽和電流與次臨界擺幅，並說明漏電為什麼難降低",
    "能用英文說出電晶體從關到開的過程，並用到 threshold voltage 和 inversion"
  ],
  tags: "閘極、源極、汲極、通道、臨界電壓、反轉層、飽和、次臨界擺幅、開關",
  status: "planned", estDur: "約 9 分鐘", segWord: "小節",
  sections: [
    { t: 0, title: "情境考題：Tell me how a MOSFET works." },
    { t: 45, title: "水龍頭的構造：source、drain、gate、gate oxide" },
    { t: 120, title: "電場吸出一條河：inversion、channel" },
    { t: 195, title: "轉到多少才出水：threshold voltage、switch" },
    { t: 265, title: "開到最大也有上限：on-state current、saturation" },
    { t: 340, title: "關不緊的水龍頭：off-state current、subthreshold swing" },
    { t: 415, title: "讀懂真英文：一句失效會議紀錄" },
    { t: 475, title: "回想測驗與重聽" }
  ],
  formula: R`I_{D,\mathrm{sat}}=\frac{1}{2}\,\mu_n C_{ox}\frac{W}{L}\,(V_{GS}-V_T)^2,\qquad SS=\ln(10)\,\frac{kT}{q}\left(1+\frac{C_d}{C_{ox}}\right)`,
  pre: [
    { q: "MOSFET 的閘極和通道之間隔著絕緣層，閘極怎麼控制電流？", a: "靠電場。閘極電壓隔著氧化層，把電子吸引到矽的表面，形成可以導電的通道，不需要電流穿過氧化層。" },
    { q: "閘極電壓低於臨界電壓時，汲極電流會剛好是零嗎？", a: "不會。電流會隨閘極電壓以指數下降，但不會突然變成零，這段叫 subthreshold（次臨界）。" },
    { q: "MOSFET 的 saturation（飽和）是指電流一直上升嗎？", a: "相反。汲極電壓夠大之後，電流幾乎不再隨汲極電壓增加，曲線變平，這就是飽和。" }
  ],
  terms: [
    { en: "gate", m: "/ɡeɪt/", zh: "閘極", d: "隔著氧化層，用電壓控制通道的電極。", col: "gate voltage／a metal gate", ex: "The gate controls the current without touching the channel.", exZh: "閘極不接觸通道，就能控制電流。", core: true },
    { en: "source", m: "/sɔːrs/", zh: "源極", d: "載子流入通道的起點。", col: "source and drain／ground the source", ex: "In an NMOS transistor, electrons enter the channel from the source.", exZh: "在 NMOS 電晶體裡，電子從源極進入通道。", core: true },
    { en: "drain", m: "/dreɪn/", zh: "汲極", d: "載子離開通道的終點。", col: "drain voltage／drain current", ex: "Electrons leave the channel at the drain and flow into the circuit.", exZh: "電子在汲極離開通道，流進外部電路。", core: true },
    { en: "channel", m: "/ˈtʃænəl/", zh: "通道", d: "源極與汲極之間、位於氧化層下方的導電路徑。", col: "channel length／form a channel", ex: "A shorter channel usually lets the transistor switch faster.", exZh: "通道越短，電晶體通常切換得越快。", core: true },
    { en: "gate oxide", m: "/ˈɡeɪt ˌɑːksaɪd/", zh: "閘極氧化層", d: "閘極與通道之間的薄絕緣層。", col: "a thin gate oxide／gate oxide thickness", ex: "The gate oxide keeps the gate and the channel apart.", exZh: "閘極氧化層把閘極和通道隔開。", core: true },
    { en: "threshold voltage", m: "/ˈθrɛʃhoʊld ˌvoʊltɪdʒ/", zh: "臨界電壓", d: "讓通道形成、電晶體開始導通所需的閘極電壓。", col: "a low threshold voltage／threshold voltage shift", ex: "We measure the threshold voltage on five sites per wafer.", exZh: "我們在每片晶圓上量五個點的臨界電壓。", core: true },
    { en: "inversion", m: "/ɪnˈvɝːʒən/", zh: "反轉", d: "閘極電壓使表面的少數載子變多，p 型表面變得像 n 型。", col: "an inversion layer／strong inversion", ex: "In strong inversion, a thin layer of electrons forms at the surface.", exZh: "在強反轉時，表面會形成一層薄薄的電子。", core: true },
    { en: "on-state current", m: "/ˈɑːn steɪt ˌkɝːənt/", zh: "導通電流", d: "電晶體完全打開時的汲極電流，記作 I_on。", col: "increase the on-state current", ex: "A higher on-state current charges the next stage faster.", exZh: "導通電流越高，下一級充電就越快。", core: true },
    { en: "off-state current", m: "/ˈɔːf steɪt ˌkɝːənt/", zh: "關閉電流", d: "閘極電壓為零時仍流過的汲極電流，記作 I_off。", col: "a low off-state current", ex: "Mobile chips need a very low off-state current to save battery.", exZh: "行動裝置晶片需要很低的關閉電流來省電。", core: true },
    { en: "saturation", m: "/ˌsætʃəˈreɪʃən/", zh: "飽和（區）", d: "汲極電壓夠大後，電流幾乎不再隨它增加。", col: "in saturation／saturation current", ex: "In saturation, the drain current barely changes with drain voltage.", exZh: "在飽和區，汲極電流幾乎不隨汲極電壓改變。", core: true },
    { en: "subthreshold swing", m: "/sʌbˈθrɛʃhoʊld swɪŋ/", zh: "次臨界擺幅", d: "汲極電流變 10 倍所需的閘極電壓，單位 mV/dec。", col: "a steep subthreshold swing／SS", ex: "A smaller subthreshold swing means the transistor turns off more sharply.", exZh: "次臨界擺幅越小，電晶體關得越乾脆。", core: true },
    { en: "switch", m: "/swɪtʃ/", zh: "開關", d: "在導通與關閉兩種狀態間切換的元件。", col: "switch on／switch off／switching speed", ex: "In digital circuits, we use each transistor as a switch.", exZh: "在數位電路中，我們把每個電晶體當成開關。", core: true },
    { en: "body", m: "/ˈbɑːdi/", zh: "基體", d: "通道下方的半導體本體，NMOS 用 p 型。", col: "body bias／body contact", ex: "The body is usually tied to the source in simple circuits.", exZh: "在簡單電路裡，基體通常和源極接在一起。" },
    { en: "NMOS", m: "/ˈɛn mɔːs/", zh: "N 型金氧半電晶體", d: "以電子形成通道、閘極加正電壓導通的 MOSFET。", col: "an NMOS transistor", ex: "An NMOS transistor turns on when the gate voltage is high.", exZh: "閘極電壓為高電位時，NMOS 電晶體導通。" },
    { en: "PMOS", m: "/ˈpiː mɔːs/", zh: "P 型金氧半電晶體", d: "以電洞形成通道、閘極電壓低時導通的 MOSFET。", col: "a PMOS transistor", ex: "A PMOS transistor turns on when the gate voltage is low.", exZh: "閘極電壓為低電位時，PMOS 電晶體導通。" },
    { en: "CMOS", m: "/ˈsiː mɔːs/", zh: "互補式金氧半", d: "把 NMOS 與 PMOS 成對使用的技術，待機時很省電。", col: "CMOS technology／a CMOS process", ex: "CMOS uses pairs of NMOS and PMOS transistors to save power.", exZh: "CMOS 使用成對的 NMOS 與 PMOS 電晶體來省電。" },
    { en: "overdrive voltage", m: "/ˈoʊvɚdraɪv ˌvoʊltɪdʒ/", zh: "過驅動電壓", d: "閘極電壓超過臨界電壓的部分，即 V_GS − V_T。", col: "increase the overdrive voltage", ex: "In a long-channel device, doubling the overdrive voltage gives four times the current.", exZh: "在長通道元件中，過驅動電壓加倍，電流會變成四倍。" },
    { en: "linear region", m: "/ˈlɪniɚ ˌriːdʒən/", zh: "線性區", d: "汲極電壓小、電流大致與它成正比的區域。", col: "operate in the linear region", ex: "At low drain voltage, the device works in the linear region.", exZh: "汲極電壓低時，元件工作在線性區。" },
    { en: "transconductance", m: "/ˌtrænzkənˈdʌktəns/", zh: "轉導", d: "閘極電壓每變化一點，汲極電流跟著變化多少。", col: "peak transconductance／high transconductance", ex: "High transconductance is important for analog and RF circuits.", exZh: "高轉導對類比與射頻電路很重要。" },
    { en: "on/off ratio", m: "/ˌɑːn ˈɔːf ˌreɪʃioʊ/", zh: "開關電流比", d: "導通電流除以關閉電流，越大代表開關越分明。", col: "a high on/off ratio", ex: "This device shows an on/off ratio of ten to the seventh.", exZh: "這個元件的開關電流比是十的七次方。" },
    { en: "oxide capacitance", m: "/ˈɑːksaɪd kəˌpæsətəns/", zh: "氧化層電容", d: "單位面積的閘極電容，等於介電常數除以厚度。", col: "oxide capacitance per unit area", ex: "A thinner oxide gives a larger oxide capacitance per unit area.", exZh: "氧化層越薄，單位面積的氧化層電容越大。" },
    { en: "high-k dielectric", m: "/ˌhaɪ ˈkeɪ ˌdaɪəˈlɛktrɪk/", zh: "高介電常數材料", d: "介電常數比 SiO₂ 高的絕緣材料，例如 HfO₂。", col: "a high-k metal gate", ex: "High-k dielectrics let us use a thicker film with less leakage.", exZh: "高介電常數材料讓我們能用較厚的膜，漏電也較少。" },
    { en: "transfer curve", m: "/ˈtrænsfɝː kɝːv/", zh: "轉移曲線", d: "汲極電流對閘極電壓的關係圖（I_D–V_G）。", col: "plot the transfer curve", ex: "Please plot the transfer curve on a log scale.", exZh: "請用對數刻度畫出轉移曲線。" },
    { en: "inverter", m: "/ɪnˈvɝːtɚ/", zh: "反相器", d: "輸入高就輸出低、輸入低就輸出高的基本邏輯電路。", col: "a CMOS inverter", ex: "The simplest CMOS circuit is an inverter with two transistors.", exZh: "最簡單的 CMOS 電路是由兩個電晶體組成的反相器。" }
  ],
  parse: {
    src: "Failure review meeting｜失效檢討會議紀錄",
    en: "If the threshold voltage drifts too low, the transistor cannot fully turn off, so the off-state current rises and the chip wastes power even when it is idle.",
    chunks: [
      { en: "If the threshold voltage drifts too low, ", zh: "如果臨界電壓漂移到太低，", role: "modifier" },
      { en: "the transistor ", zh: "電晶體", role: "subject" },
      { en: "cannot fully turn off, ", zh: "就無法完全關閉，", role: "verb" },
      { en: "so ", zh: "因此", role: "connector" },
      { en: "the off-state current ", zh: "關閉電流", role: "subject" },
      { en: "rises ", zh: "上升", role: "verb" },
      { en: "and ", zh: "而且", role: "connector" },
      { en: "the chip ", zh: "晶片", role: "subject" },
      { en: "wastes ", zh: "浪費", role: "verb" },
      { en: "power ", zh: "電力", role: "object" },
      { en: "even when it is idle.", zh: "即使在閒置時", role: "modifier" }
    ],
    zh: "如果臨界電壓漂移到太低，電晶體就無法完全關閉，因此關閉電流上升，晶片即使閒置也會浪費電力。",
    tip: "這是一條因果鏈：If（原因）→ cannot turn off（機制）→ so（結果）。報告問題時照這個順序說，聽的人最容易跟上。這裡的 drift 是「慢慢偏移」，不是上一集的漂移電流。"
  },
  dialog: [
    { who: "Leo", en: "Let's practice a common interview question. How does a MOSFET work?", zh: "我們來練一題常見的面試題。MOSFET 是怎麼運作的？" },
    { who: "Mia", en: "It's a switch. The gate voltage controls the current between the source and the drain.", zh: "它是一個開關。閘極電壓控制源極和汲極之間的電流。" },
    { who: "Leo", en: "Good start. What happens under the gate oxide?", zh: "開頭不錯。閘極氧化層底下發生了什麼事？" },
    { who: "Mia", en: "When the gate voltage goes above the threshold voltage, electrons gather at the surface and form a channel.", zh: "當閘極電壓超過臨界電壓，電子會聚集在表面，形成通道。" },
    { who: "Leo", en: "And what do we call that condition?", zh: "這種狀態叫什麼？" },
    { who: "Mia", en: "Inversion, because the p-type surface now acts like n-type.", zh: "反轉，因為原本 p 型的表面現在表現得像 n 型。" },
    { who: "Leo", en: "Excellent. Now, why can't we just keep lowering the threshold voltage?", zh: "很好。那麼，為什麼不能一直降低臨界電壓？" },
    { who: "Mia", en: "Because the off-state current would go up. The transistor wouldn't turn off completely.", zh: "因為關閉電流會上升，電晶體就關不緊了。" },
    { who: "Leo", en: "Right. The subthreshold swing can't go below about sixty millivolts per decade at room temperature.", zh: "對。室溫下次臨界擺幅沒辦法低於每十倍約 60 毫伏特。" },
    { who: "Mia", en: "So it's always a trade-off between speed and power.", zh: "所以永遠是在速度和功耗之間取捨。" }
  ],
  drill: [
    { s: "The voltage on the ____ turns the transistor on and off.", a: ["gate"], zh: "閘極上的電壓讓電晶體打開和關閉。", hint: "閘門" },
    { s: "Current flows between the source and the ____.", a: ["drain"], zh: "電流在源極和汲極之間流動。", hint: "排水口" },
    { s: "Electrons travel through the ____ under the gate.", a: ["channel"], zh: "電子穿過閘極下方的通道。", hint: "海峽、頻道也是這個字" },
    { s: "The gate ____ is only a few nanometers thick.", a: ["oxide", "dielectric"], zh: "閘極氧化層只有幾奈米厚。", hint: "氧化物" },
    { s: "The transistor turns on above the ____ voltage.", a: ["threshold"], zh: "超過臨界電壓，電晶體就會導通。", hint: "原意是門檻" },
    { s: "An ____ layer forms when the gate voltage is high enough.", a: ["inversion"], zh: "閘極電壓夠高時，會形成反轉層。", hint: "動詞是 invert" },
    { s: "We want a high on-state current and a low ____ current.", a: ["off-state", "off state"], zh: "我們希望導通電流高、關閉電流低。", hint: "on-state 的相反" },
    { s: "The drain current goes flat in the ____ region.", a: ["saturation"], zh: "在飽和區，汲極電流曲線變平。", hint: "動詞是 saturate" },
    { s: "The subthreshold ____ is seventy millivolts per decade.", a: ["swing", "slope"], zh: "次臨界擺幅是每十倍 70 毫伏特。", hint: "鞦韆、擺動" },
    { s: "A light ____ works by hand, but a transistor works by voltage.", a: ["switch"], zh: "電燈開關用手操作，電晶體用電壓操作。", hint: "開關" }
  ],
  practice: {
    intro: "用長通道（平方律）模型估算一顆 NMOS，300 K：$\\varepsilon_0=8.854\\times10^{-14}$ F/cm，SiO₂ 的 $\\varepsilon_r=3.9$，$kT/q=0.02585$ V。短通道元件會因速度飽和等效應偏離這個模型，數字用來練手感。",
    items: [
      { q: R`閘極氧化層是 2 nm 的 SiO₂，單位面積電容 $C_{ox}$ 是多少 µF/cm²？`, a: 1.727, tol: 0.01, hint: R`$C_{ox}=\varepsilon_r\varepsilon_0/t_{ox}$，2 nm $=2\times10^{-7}$ cm。`, explain: R`$3.9\times8.854\times10^{-14}/(2\times10^{-7})=1.727\times10^{-6}$ F/cm²，即 1.727 µF/cm²。` },
      { q: R`承上題，$\mu_n=300\ \mathrm{cm^2/V\cdot s}$、$W/L=10$、$V_T=0.5$ V。當 $V_{GS}=V_{DS}=1.0$ V，汲極電流是多少 mA？`, a: 0.647, tol: 0.01, hint: R`$V_{DS}\ge V_{GS}-V_T$，元件在飽和區，用 $I_D=\frac12\mu_nC_{ox}\frac{W}{L}(V_{GS}-V_T)^2$。`, explain: R`$0.5\times300\times1.727\times10^{-6}\times10\times0.5^2=6.47\times10^{-4}$ A $=0.647$ mA。` },
      { q: R`某元件的 $C_d/C_{ox}=0.3$，300 K 時次臨界擺幅是多少 mV/dec？`, a: 77.4, tol: 0.5, hint: R`先算 $\ln(10)\times25.85$ mV，再乘 $(1+0.3)$。`, explain: R`$2.3026\times25.85=59.5$ mV/dec，$59.5\times1.3=77.4$ mV/dec。59.5 是傳統 MOSFET 在室溫的下限。` },
      { q: R`一顆電晶體 $V_T=0.40$ V，在 $V_{GS}=V_T$ 時 $I_D=1$ µA，擺幅 80 mV/dec。$V_{GS}=0$ 時的關閉電流是多少 pA？`, a: 10, tol: 0.5, hint: "0.40 V 除以 80 mV，就知道電流下降幾個十倍。", explain: R`$400/80=5$，下降 5 個數量級：$1\ \mathrm{\mu A}\times10^{-5}=10$ pA。如果 $V_T$ 降到 0.32 V，只剩 4 個數量級，關閉電流變成 100 pA。` }
    ]
  },
  notes: [
    { h: "把 MOSFET 想成水龍頭", b: "<p><b>source</b> 是水源，<b>drain</b> 是排水口，<b>gate</b> 是把手，<b>channel</b> 是水流過的管子。轉動把手不需要把水喝掉；閘極也一樣，隔著氧化層用電場控制，穩定時幾乎不耗電流。</p><p>這個比喻有一個地方不準：水管本來就在，通道卻是閘極電壓「吸」出來的，沒有電壓就沒有通道。</p>" },
    { h: "從關到開的三步", b: "<ol><li><b>電壓很低</b>：p 型表面的電洞被推開，形成空乏區（depletion）。</li><li><b>接近臨界電壓</b>：電子開始聚集到表面。</li><li><b>超過臨界電壓</b>：表面電子濃度超過原本的電洞濃度，p 型表面變得像 n 型，這就是 <b>inversion</b>，源極與汲極接通。</li></ol><p>面試回答用這三步，加上 <i>first</i>、<i>then</i>、<i>finally</i>，條理就很清楚。</p>" },
    { h: "飽和：為什麼水量不再增加", b: "<p>汲極電壓低時，電流隨它上升，稱為 linear region。當 $V_{DS}$ 達到 $V_{GS}-V_T$，汲極端的通道被夾止（pinch-off），再加電壓，多出的電壓大多落在夾止區，電流幾乎不變。</p><p>想要更大的電流，要把閘極電壓調高：平方律模型中，overdrive voltage 加倍，電流變 4 倍。</p>" },
    { h: "60 mV/dec：室溫下繞不開的牆", b: "<p>臨界電壓以下，電流靠擴散，隨閘極電壓指數變化。室溫下最多每 59.5 mV 變 10 倍，這和上一集二極體的 60 mV 是同一個 $kT/q\\cdot\\ln10$。</p><p>後果很實際：臨界電壓每降低一個擺幅，關閉電流就變 10 倍。供應電壓不能無限下降，這是主要原因之一。下一集的 FinFET 與 GAA，就是要讓擺幅更接近這道牆。</p>" },
    { h: "常見誤解：兩種 saturation 意思相反", b: "<p>MOSFET 的 <b>saturation</b> 指電流變平、可當電流源的區域；雙極性電晶體（BJT）的 saturation 卻是完全導通、電壓很低的狀態，比較接近 MOSFET 的 linear region。</p><p>另一個誤解是電流方向。NMOS 的電子由 source 走到 drain，但慣用電流方向是由 drain 到 source，兩者相反。</p>" },
    { h: "英文用法：turn on、switch、drive", b: "<p><b>turn on／turn off</b> 是最常用的說法：<i>The transistor turns on at 0.4 volts.</i> 形容關得好不好，用 <i>turn off completely／sharply</i>。</p><p>$V_{GS}$ 唸 <i>V-G-S</i>，<b>mV/dec</b> 唸 <i>millivolts per decade</i>，這裡的 decade 是「十倍」，不是「十年」。口語中 threshold voltage 常簡稱 <i>V-T</i> 或 <i>V-T-H</i>。</p>" },
    { h: "易混淆字對照", b: "<ul><li><b>source</b>（源極）與 <b>drain</b>（汲極）：source 是來源，drain 是排水口，按「載子」的流向記，不按電流方向。</li><li><b>channel</b>（通道）與 <b>junction</b>（接面）：前者是電流的路，後者是 p、n 的交界。</li><li><b>inversion</b>（反轉）與 <b>inverter</b>（反相器）：一個是物理狀態，一個是電路。</li><li><b>gate</b>（閘極）與 <b>logic gate</b>（邏輯閘）：後者由好幾個電晶體組成。</li></ul>" }
  ],
  quiz: [
    { q: "Which part controls the current in a MOSFET?", o: ["The source", "The gate", "The drain", "The package"], a: 1, w: "閘極（gate）的電壓控制通道是否形成，以及通道裡有多少載子。" },
    { q: "NMOS 的通道裡，負責導電的主要是什麼？", o: ["電洞", "磷離子", "質子", "電子"], a: 3, w: "NMOS 的基體是 p 型，反轉後表面聚集電子形成通道。PMOS 才是電洞。" },
    { q: "“The threshold voltage is 0.4 volts.” 這句話的意思是？", o: ["閘極電壓約到 0.4 V，電晶體才開始導通", "汲極電壓最多只能加到 0.4 V", "氧化層在 0.4 V 會崩潰", "晶片的供應電壓是 0.4 V"], a: 0, w: "threshold 是門檻，threshold voltage 是通道形成所需的閘極電壓。" },
    { q: "In saturation, if we increase the drain voltage a little, the drain current ____.", o: ["drops to zero", "doubles", "stays almost the same", "changes direction"], a: 2, w: "飽和區的電流主要由閘極電壓決定，幾乎不隨汲極電壓改變。" },
    { q: "次臨界擺幅 80 mV/dec 的電晶體，閘極電壓降低 240 mV，次臨界電流會變成原來的多少？", o: ["1/3", "1/80", "1/240", "1/1000"], a: 3, w: "240/80＝3，下降 3 個數量級，也就是千分之一。" },
    { q: "Why do phone makers care about off-state current?", o: ["It makes the screen brighter.", "It increases the wafer size.", "It drains the battery when the phone is idle.", "It speeds up the camera."], a: 2, w: "關閉電流在待機時仍持續耗電。drain the battery 是「耗盡電池」，和汲極是同一個字。" },
    { q: "閘極氧化層變薄（其他條件不變），下列何者正確？", o: ["氧化層電容變大，閘極控制力變強", "氧化層電容變小，閘極控制力變弱", "氧化層電容不變", "通道會自動變長"], a: 0, w: "$C_{ox}=\\varepsilon_{ox}/t_{ox}$，越薄電容越大。但太薄會有穿隧漏電，所以業界改用 high-k 材料。" },
    { q: "“Inversion” in a p-type MOSFET body means that ____.", o: ["the wafer is turned upside down", "the surface behaves like n-type", "the source and drain are swapped", "the oxide becomes a metal"], a: 1, w: "p 型表面被吸引來的電子占多數，表現得像 n 型，因此稱為反轉。" }
  ],
  next: "通道越縮越短，閘極開始管不住電流。下一集把通道立起來、再包起來：FinFET、GAA，以及會記東西的 DRAM 與 NAND flash。",
  refs: [
    { t: "Wikipedia: MOSFET（操作區、電流公式、氧化層與 high-k）", url: "https://en.wikipedia.org/wiki/MOSFET" },
    { t: "Wikipedia: Threshold voltage（臨界電壓與反轉層）", url: "https://en.wikipedia.org/wiki/Threshold_voltage" },
    { t: "Wikipedia: Subthreshold slope（次臨界擺幅公式與室溫下限）", url: "https://en.wikipedia.org/wiki/Subthreshold_slope" }
  ]
},
// ---------------------------------------------------------- u05
{
  no: 5, id: "u05", phase: 3, tier: "元件｜從平面電晶體到立體結構與記憶體",
  title: "FinFET、GAA 與記憶體：往上長的電晶體",
  hook: "面試官問「Why did we move from FinFET to gate-all-around?」，你能用三句話回答嗎？",
  goals: [
    "能畫出平面、FinFET、GAA 三種結構，指出閘極各包住通道幾個面",
    "能分辨 SRAM、DRAM、NAND flash 用什麼存一個位元、斷電後資料還在不在",
    "能用英文說出為什麼 node 名稱不是實際尺寸，以及 gate-all-around 解決了什麼問題"
  ],
  tags: "微縮、短通道效應、FinFET、奈米片、GAA、SRAM、DRAM、NAND",
  status: "planned", estDur: "約 9 分鐘", segWord: "小節",
  sections: [
    { t: 0, title: "情境考題：Why gate-all-around?" },
    { t: 45, title: "越做越小，名字卻不是尺寸：scaling、node" },
    { t: 115, title: "閘極管不住通道了：short-channel effect" },
    { t: 185, title: "把通道立起來，再整圈包住：FinFET、nanosheet、gate-all-around" },
    { t: 270, title: "六個電晶體互相拉住一個位元：SRAM、bit cell" },
    { t: 335, title: "水桶與陷阱：DRAM、capacitor、NAND flash、charge trap" },
    { t: 415, title: "讀懂真英文：一句先進製程職缺" },
    { t: 475, title: "回想測驗與重聽" }
  ],
  formula: R`\lambda=\sqrt{\frac{\varepsilon_{\mathrm{Si}}}{N\,\varepsilon_{\mathrm{ox}}}\;t_{\mathrm{Si}}\,t_{\mathrm{ox}}}`,
  pre: [
    { q: "「3 奈米製程」的電晶體上，找得到剛好 3 nm 的閘極長度嗎？", a: "不能這樣推論。3 nm 是製程世代的名稱，和閘極長度、金屬間距都沒有直接對應。早在 2011 年的 22 nm 世代，FinFET 的閘極長度就是 26 nm。" },
    { q: "為什麼要把電晶體的通道立起來，做成一片鰭？", a: "閘極可以從左、右、上三面控制通道，比只從上方控制更能關緊電流，漏電較小。" },
    { q: "手機關機之後照片還在，但開到一半的程式不見了。兩種資料各存在哪種記憶體？", a: "照片存在 NAND flash（非揮發性，斷電仍保留）；執行中的程式存在 DRAM（揮發性，斷電就消失）。" }
  ],
  terms: [
    { en: "scaling", m: "/ˈskeɪlɪŋ/", zh: "微縮", d: "把元件尺寸縮小，讓同樣面積放進更多電晶體。", col: "device scaling／the limits of scaling", ex: "Scaling lets us put more transistors on the same area.", exZh: "微縮讓我們在同樣的面積上放進更多電晶體。", core: true },
    { en: "node", m: "/noʊd/", zh: "製程節點、製程世代", d: "製程世代的名稱；數字越小越新，但不是實際尺寸。", col: "an advanced node／the 3 nm node", ex: "The number in a node name is no longer a real dimension.", exZh: "節點名稱裡的數字，早就不是真正的尺寸了。", core: true },
    { en: "short-channel effect", m: "/ˌʃɔːrt ˈtʃænəl ɪˌfɛkt/", zh: "短通道效應", d: "通道太短，汲極電場干擾通道，閘極關不緊。", col: "suppress short-channel effects", ex: "Short-channel effects make it harder to turn the transistor off.", exZh: "短通道效應讓電晶體更難關斷。", core: true },
    { en: "FinFET", m: "/ˈfɪnˌfɛt/", zh: "鰭式場效電晶體", d: "通道像魚鰭立起，閘極從三面控制的電晶體。", col: "a FinFET process／FinFET technology", ex: "In a FinFET, the gate controls the channel from three sides.", exZh: "在 FinFET 裡，閘極從三個面控制通道。", core: true },
    { en: "nanosheet", m: "/ˈnænoʊˌʃiːt/", zh: "奈米片", d: "厚度只有幾奈米、水平堆疊的薄片狀通道。", col: "stacked nanosheets／nanosheet width", ex: "Designers can choose a wider nanosheet to get more current.", exZh: "設計者可以選用較寬的奈米片，得到更大的電流。", core: true },
    { en: "gate-all-around", m: "/ˌɡeɪt ɔːl əˈraʊnd/", zh: "環繞式閘極（GAA）", d: "閘極把通道四面完全包住的結構，縮寫 GAA。", col: "gate-all-around (GAA) transistors", ex: "A gate-all-around transistor wraps the gate around every side of the channel.", exZh: "環繞式閘極電晶體把通道的每一面都用閘極包住。", core: true },
    { en: "SRAM", m: "/ˈɛsˌræm/", zh: "靜態隨機存取記憶體", d: "用六個電晶體鎖住一個位元，快但占面積，不用刷新。", col: "on-chip SRAM／an SRAM cache", ex: "The processor keeps its most-used data in on-chip SRAM.", exZh: "處理器把最常用的資料放在晶片內的 SRAM。", core: true },
    { en: "DRAM", m: "/ˈdiːˌræm/", zh: "動態隨機存取記憶體", d: "一個電晶體加一個電容存一個位元，要定期刷新。", col: "a DRAM module／DRAM refresh", ex: "This laptop comes with thirty-two gigabytes of DRAM.", exZh: "這台筆電有 32 GB 的 DRAM。", core: true },
    { en: "NAND flash", m: "/ˌnænd ˈflæʃ/", zh: "NAND 型快閃記憶體", d: "把電荷關在絕緣層之間，斷電後資料仍在的記憶體。", col: "3D NAND flash／a NAND flash chip", ex: "Your photos stay in NAND flash even when the phone is off.", exZh: "手機關機時，你的照片仍然留在 NAND 快閃記憶體裡。", core: true },
    { en: "capacitor", m: "/kəˈpæsɪtɚ/", zh: "電容、電容器", d: "由兩個電極夾著絕緣層，用來儲存電荷的元件。", col: "charge a capacitor／a storage capacitor", ex: "The charge in the capacitor slowly leaks away.", exZh: "電容裡的電荷會慢慢漏掉。", core: true },
    { en: "charge trap", m: "/ˈtʃɑːrdʒ ˌtræp/", zh: "電荷捕捉（層）", d: "用氮化矽等絕緣膜抓住電子來存資料的方式。", col: "a charge trap layer", ex: "The charge trap layer is usually made of silicon nitride.", exZh: "電荷捕捉層通常用氮化矽製成。", core: true },
    { en: "bit cell", m: "/ˈbɪt ˌsɛl/", zh: "位元單元、記憶單元", d: "記憶體陣列中，負責存放資料的最小重複單元。", col: "bit cell area／a 6T bit cell", ex: "Shrinking the bit cell gives us more memory per chip.", exZh: "把位元單元縮小，每顆晶片就有更多記憶體。", core: true },
    { en: "fin", m: "/fɪn/", zh: "鰭（片）", d: "FinFET 中直立的薄矽片，電流沿著它流動。", col: "fin height／a two-fin device", ex: "Each fin is only a few nanometers wide.", exZh: "每一片鰭只有幾奈米寬。" },
    { en: "planar transistor", m: "/ˈpleɪnɚ trænˈzɪstɚ/", zh: "平面電晶體", d: "通道在矽表面，閘極只從上方控制的傳統結構。", col: "a planar MOSFET", ex: "Many chips on mature nodes still use planar transistors.", exZh: "許多成熟製程的晶片仍然使用平面電晶體。" },
    { en: "electrostatic control", m: "/ɪˌlɛktroʊˈstætɪk kənˈtroʊl/", zh: "靜電控制能力", d: "閘極主導通道電位、讓電晶體確實關斷的能力。", col: "improve electrostatic control", ex: "Wrapping the gate around the channel improves electrostatic control.", exZh: "用閘極包住通道，可以提升靜電控制能力。" },
    { en: "drain-induced barrier lowering", m: "/ˈdreɪn ɪnˌduːst ˈbæriɚ ˌloʊɚɪŋ/", zh: "汲極引發能障降低（DIBL）", d: "汲極電壓壓低源極端能障，使臨界電壓下降。", col: "measure DIBL／high DIBL", ex: "High drain-induced barrier lowering means the gate is losing control.", exZh: "DIBL 偏高，表示閘極正在失去控制力。" },
    { en: "effective width", m: "/ɪˈfɛktɪv ˈwɪdθ/", zh: "有效寬度", d: "閘極實際控制、能讓電流通過的通道總寬度。", col: "effective channel width", ex: "A taller fin gives a larger effective width.", exZh: "鰭越高，有效寬度就越大。" },
    { en: "refresh", m: "/rɪˈfrɛʃ/", zh: "刷新", d: "定期讀出並寫回 DRAM 的資料，補回漏掉的電荷。", col: "a refresh cycle／refresh the rows", ex: "The controller must refresh every row within 64 milliseconds.", exZh: "控制器必須在 64 毫秒內把每一列都刷新一次。" },
    { en: "word line", m: "/ˈwɝːd laɪn/", zh: "字元線", d: "選取一整列記憶單元、打開存取電晶體的控制線。", col: "turn on a word line", ex: "Turning on a word line connects the cells to the bit lines.", exZh: "打開字元線，記憶單元就會接到位元線。" },
    { en: "bit line", m: "/ˈbɪt laɪn/", zh: "位元線", d: "與字元線交叉、讀寫時傳送資料訊號的走線。", col: "precharge the bit line", ex: "The sense amplifier detects a small voltage change on the bit line.", exZh: "感測放大器偵測位元線上微小的電壓變化。" },
    { en: "volatile", m: "/ˈvɑːlətəl/", zh: "揮發性的", d: "斷電後資料就消失的；SRAM 與 DRAM 都是。", col: "volatile memory", ex: "Volatile memory loses its data when the power goes off.", exZh: "揮發性記憶體在斷電時會失去資料。" },
    { en: "non-volatile", m: "/ˌnɑːn ˈvɑːlətəl/", zh: "非揮發性的", d: "斷電後資料仍然保留的；NAND flash 是代表。", col: "non-volatile storage", ex: "We store the tool's firmware in non-volatile memory.", exZh: "我們把機台的韌體存放在非揮發性記憶體裡。" },
    { en: "floating gate", m: "/ˈfloʊtɪŋ ˌɡeɪt/", zh: "浮動閘極", d: "被絕緣層包住、用來存電子的多晶矽導體閘極。", col: "a floating-gate cell", ex: "Older flash cells store electrons on a floating gate.", exZh: "較早期的快閃記憶單元把電子存在浮動閘極上。" },
    { en: "3D NAND", m: "/ˌθriː ˈdiː ˈnænd/", zh: "三維 NAND", d: "把記憶單元垂直堆疊成上百層的 NAND flash。", col: "a 3D NAND stack／layer count", ex: "3D NAND adds capacity by stacking cells vertically.", exZh: "3D NAND 靠垂直堆疊記憶單元來增加容量。" }
  ],
  parse: {
    src: "Job posting｜先進製程整合工程師職缺",
    en: "The successful candidate will optimize the nanosheet channel release process and work closely with the device team to reduce leakage and improve short-channel control at advanced nodes.",
    chunks: [
      { en: "The successful candidate ", zh: "錄取者", role: "subject" },
      { en: "will optimize ", zh: "將最佳化", role: "verb" },
      { en: "the nanosheet channel release process ", zh: "奈米片通道釋放製程", role: "object" },
      { en: "and ", zh: "並且", role: "connector" },
      { en: "work closely ", zh: "密切合作", role: "verb" },
      { en: "with the device team ", zh: "與元件團隊", role: "modifier" },
      { en: "to reduce leakage and improve short-channel control ", zh: "目的是降低漏電、改善短通道控制", role: "modifier" },
      { en: "at advanced nodes.", zh: "在先進製程節點", role: "modifier" }
    ],
    zh: "錄取者將負責最佳化奈米片的通道釋放製程，並與元件團隊密切合作，以降低先進製程節點的漏電、改善短通道控制。",
    tip: "一個主詞帶兩個動詞：will optimize 和（will）work。第二個動詞省略了 will，看到 and 後面接原形動詞，就往前找它的主詞。channel release 是把奈米片之間的犧牲層移除，讓通道懸空，閘極材料才能填進去包住它。"
  },
  dialog: [
    { who: "Leo", en: "Quick question, Mia. Is anything in a 3-nanometer transistor exactly three nanometers long?", zh: "Mia，快問快答。3 奈米電晶體裡，有哪個長度剛好就是 3 奈米嗎？" },
    { who: "Mia", en: "Not necessarily. The node is a generation name, not a measurement.", zh: "不一定。節點是世代的名稱，不是量測尺寸。" },
    { who: "Leo", en: "Good. So what goes wrong when scaling makes the channel too short?", zh: "很好。那微縮讓通道變得太短時，會出什麼問題？" },
    { who: "Mia", en: "You get short-channel effects. The drain starts to compete with the gate.", zh: "會出現短通道效應，汲極開始跟閘極搶控制權。" },
    { who: "Leo", en: "Right. A FinFET fixes part of that by putting the gate on three sides.", zh: "對。FinFET 讓閘極管住三個面，解決了一部分問題。" },
    { who: "Mia", en: "And gate-all-around goes one step further with stacked nanosheets?", zh: "環繞式閘極再進一步，用堆疊的奈米片，對嗎？" },
    { who: "Leo", en: "Exactly. Now, why does DRAM need to be refreshed, but SRAM doesn't?", zh: "正是。那為什麼 DRAM 需要刷新，SRAM 卻不用？" },
    { who: "Mia", en: "DRAM keeps each bit in a tiny capacitor, and the charge leaks out over time.", zh: "DRAM 把每個位元存在一個小電容裡，電荷會隨時間漏掉。" },
    { who: "Leo", en: "And SRAM holds the bit with six transistors that keep pushing each other back into place.", zh: "SRAM 則用六個電晶體互相拉住，讓位元維持原狀。" },
    { who: "Mia", en: "So for long-term storage, I'd pick NAND flash. It keeps data without power.", zh: "所以要長期保存，我會選 NAND flash，沒電也能保留資料。" }
  ],
  drill: [
    { s: "The industry moved from planar devices to the ____ around 2011.", a: ["FinFET", "FinFETs"], zh: "業界大約在 2011 年從平面元件轉向 FinFET。", hint: "像魚鰭的電晶體" },
    { s: "Three stacked ____ form the channel of this device.", a: ["nanosheets", "nanosheet"], zh: "三片堆疊的奈米片構成這個元件的通道。", hint: "nano＋薄片" },
    { s: "A 6T ____ cell needs six transistors for one bit.", a: ["SRAM"], zh: "一個 6T SRAM 單元用六個電晶體存一個位元。", hint: "靜態記憶體的縮寫" },
    { s: "A ____ cell has one transistor and one capacitor.", a: ["DRAM"], zh: "一個 DRAM 單元有一個電晶體和一個電容。", hint: "動態記憶體的縮寫" },
    { s: "The data is stored as charge in a tiny ____.", a: ["capacitor"], zh: "資料以電荷的形式存在一個微小的電容裡。", hint: "存電荷的元件，c 開頭" },
    { s: "Are you working on a mature ____ or an advanced one?", a: ["node", "process node"], zh: "你做的是成熟製程還是先進製程？", hint: "製程世代，四個字母" },
    { s: "Device ____ has slowed down, so packaging matters more now.", a: ["scaling"], zh: "元件微縮變慢了，所以封裝變得更重要。", hint: "scale 的名詞" },
    { s: "The electrons are held in a silicon nitride charge ____ layer.", a: ["trap", "trapping"], zh: "電子被抓在氮化矽的電荷捕捉層裡。", hint: "陷阱" },
    { s: "Gate-____-around transistors have the gate on all four sides.", a: ["all"], zh: "環繞式閘極電晶體的四個面都有閘極。", hint: "全部" },
    { s: "Leakage is rising because of ____-channel effects.", a: ["short"], zh: "漏電因為短通道效應而增加。", hint: "long 的相反" }
  ],
  practice: {
    intro: "你在準備元件工程師的面試，主管丟來四題手算題。尺寸與電容值都是為了計算方便設定的示範數字，不代表任何公司的產品。",
    items: [
      { q: "一塊 32 KB 的快取用 6T SRAM 製作（1 KB＝1024 byte，1 byte＝8 bit），只算記憶單元，需要多少萬個電晶體？", a: 157.3, scale: 1e4, tol: 0.2, hint: "先算出有幾個 bit，再乘以 6。答案以「萬個」為單位。", explain: R`$32\times1024\times8=262{,}144$ bit，乘以 6 得 1,572,864 個，約 157.3 萬個。周邊的解碼器與感測放大器還沒算進去。` },
      { q: R`FinFET 的鰭高 50 nm、鰭寬 7 nm，閘極包住左、右、上三面。單一鰭的有效寬度是多少 nm？`, a: 107, tol: 0.5, hint: "左邊高度＋右邊高度＋上方寬度。", explain: R`$W=2H+W_{\mathrm{fin}}=2\times50+7=107$ nm。一片鰭在平面上只占 7 nm 寬，卻有 107 nm 的導電寬度，這就是往上長的好處。` },
      { q: "GAA 電晶體有 3 層奈米片，每片寬 40 nm、厚 5 nm，閘極四面包住。總有效寬度是多少 nm？", a: 270, tol: 0.5, hint: "先算一片的周長，再乘以層數。", explain: R`一片的周長是 $2\times(40+5)=90$ nm，三片共 $3\times90=270$ nm。片寬可以由設計者調整，FinFET 則只能增減鰭的數目。` },
      { q: R`一個 DRAM 電容是 10 fF，充電到 1.1 V。電容裡約有多少萬個電子的電荷？（$q=1.602\times10^{-19}$ C）`, a: 6.87, scale: 1e4, tol: 0.05, hint: R`先用 $Q=CV$，再除以一個電子的電量。1 fF 是 $10^{-15}$ F。`, explain: R`$Q=10\times10^{-15}\times1.1=1.1\times10^{-14}$ C，除以 $1.602\times10^{-19}$ C 約 68,700 個，也就是 6.87 萬個。電子這麼少，漏掉一部分就可能判讀錯誤，所以要刷新。` }
    ]
  },
  notes: [
    { h: "node 是名字，不是尺寸", b: "<p>1990 年代中期以前，節點數字大致等於閘極長度；之後兩者就分開了。IEEE Spectrum 整理過實例：130 nm 世代的閘極長度約 70 nm，比名字小；2011 年 Intel 22 nm 世代的 FinFET 閘極長度約 26 nm，比名字大。</p><p>所以「3 nm」是一個<b>世代名稱</b>，不能拿來跨公司比較大小。英文可以這樣說：<i>The node name is a label for a technology generation, not a physical dimension.</i></p>" },
    { h: "閘極像用手握水管", b: R`<p>平面電晶體像用一根手指從上面壓水管，壓不緊，水從底下漏過去；FinFET 像用三根手指夾住；GAA 像整隻手握住，最容易關緊。</p><p>公式裡的自然長度 $\lambda$ 描述汲極電場能滲進通道多遠，越小越耐得住微縮；$N$ 是等效閘極數。用 $t_{\mathrm{Si}}=6$ nm、$t_{\mathrm{ox}}=1$ nm 的矽與二氧化矽估算，$N=1$、3、4 時 $\lambda$ 約為 4.24、2.45、2.12 nm。這是方便比較的簡化模型，省略了修正項（<a href="https://briefs.techconnect.org/wp-content/volumes/Nanotech2008v1/pdf/1118.pdf" target="_blank" rel="noopener">完整式與等效閘極數</a>），實際設計要靠三維模擬。</p>` },
    { h: "三種記憶體，三種留住位元的方法", b: "<table><tr><th>種類</th><th>一個位元怎麼存</th><th>斷電後</th><th>常見位置</th></tr><tr><td>SRAM</td><td>6 個電晶體：4 個組成兩個交叉耦合反相器，2 個負責存取</td><td>消失</td><td>處理器快取</td></tr><tr><td>DRAM</td><td>1 個電晶體＋1 個電容（1T1C）</td><td>消失</td><td>主記憶體</td></tr><tr><td>NAND flash</td><td>電荷被關在電晶體閘極堆疊的絕緣層之間，改變臨界電壓</td><td>保留</td><td>固態硬碟、手機儲存</td></tr></table><p>NAND 的一個單元還可以存超過一個位元：把臨界電壓分成更多階即可，例如 TLC 是三個位元、八個階。</p>" },
    { h: "常見誤解：static 不代表斷電還在", b: "<p>SRAM 的 static 指的是「通電時不需要刷新」，不是「永久保存」。拔掉電源，SRAM 和 DRAM 的資料都會消失，兩者都是 volatile memory。</p><p>DRAM 的 dynamic 則是指電荷一直在漏，每一列都要在 64 毫秒內刷新一次；高溫時會要求更頻繁。而且讀取會破壞原本的電荷，讀完必須寫回去。</p>" },
    { h: "charge trap 和 floating gate 差在哪", b: "<p>兩者都把電子關起來。floating gate 是一塊多晶矽導體，電子可以在裡面自由移動，只要絕緣層有一個漏洞，整塊的電子都可能流失。charge trap 是氮化矽絕緣膜，電子卡在各自的位置，一個漏洞只會漏掉附近的電子。</p><p>比喻：floating gate 像一個水桶，charge trap 像一塊海綿。目前多數 3D NAND 採用 charge trap。</p>" },
    { h: "英文用法：move from A to B", b: "<p>談技術轉換，最好用的句型是 <b>move from A to B</b>：<i>The industry is moving from FinFET to gate-all-around.</i></p><p>回答面試題可以用三句話：<br>1. <i>As the channel gets shorter, the gate loses control.</i>（問題）<br>2. <i>Gate-all-around wraps the gate around the whole channel.</i>（做法）<br>3. <i>That gives better control and lower leakage.</i>（結果）</p>" },
    { h: "易混淆字對照", b: "<ul><li><b>scaling</b>（把尺寸縮小）與 <b>scale up</b>（把產量放大）：同一個字根，方向相反。</li><li><b>SRAM</b> 與 <b>DRAM</b>：第一個字母唸字母名，後面唸 ram，也就是 S-ram、D-ram。</li><li><b>nanosheet</b>（奈米片，扁而寬）與 <b>nanowire</b>（奈米線，截面接近圓形或方形）：都能做成 GAA，差在通道形狀。</li><li><b>memory</b> 在工作對話中多指 DRAM；要講長期保存，說 <b>storage</b>。</li></ul>" }
  ],
  quiz: [
    { q: "What does “3 nm” in “the 3 nm node” mainly refer to?", o: ["The exact gate length", "A technology generation name", "The wafer thickness", "The width of every metal line"], a: 1, w: "節點名稱是世代標籤，和閘極長度、金屬間距沒有直接對應。" },
    { q: "In a FinFET, the gate controls the channel from ____ sides.", o: ["one", "two", "three", "four"], a: 2, w: "FinFET 的閘極包住鰭的左、右、上三面；四面全包的是 gate-all-around。" },
    { q: "短通道效應最直接的後果是什麼？", o: ["晶圓變薄", "光阻脫落", "電容變大", "電晶體關不緊，漏電增加"], a: 3, w: "通道太短時，汲極電場會影響通道電位，閘極失去部分控制力，關態漏電上升。" },
    { q: "標準的 6T SRAM 單元怎麼組成？", o: ["兩個交叉耦合反相器加兩個存取電晶體", "一個電晶體加一個電容", "六個電容加一個電晶體", "六層氮化矽"], a: 0, w: "4 個電晶體組成兩個反相器互相鎖住，2 個存取電晶體由字元線控制，接到位元線。" },
    { q: "Why does DRAM need to be refreshed?", o: ["Its transistors wear out every second", "Its data is stored in magnets", "It has no word lines", "The charge in its capacitors leaks away"], a: 3, w: "1T1C 單元的電荷會漏掉，每一列必須定期讀出再寫回。" },
    { q: "Which memory keeps its data when the power is off?", o: ["NAND flash", "SRAM", "DRAM", "All of them"], a: 0, w: "NAND flash 把電子關在絕緣層之間，是非揮發性記憶體。" },
    { q: "charge trap 型的 NAND，電子主要存在哪一層？", o: ["銅導線", "光阻", "氮化矽膜", "矽基板背面"], a: 2, w: "氮化矽是絕緣體，裡面的缺陷能階會抓住電子；浮動閘極型才是存在多晶矽導體裡。" },
    { q: "“A gate-all-around device offers better electrostatic control.” 這句話的重點是？", o: ["元件不會產生靜電", "閘極更能主導通道的開與關", "元件比較不怕摔", "閘極不需要電壓"], a: 1, w: "electrostatic control 是閘極控制通道電位的能力，和生活中的靜電放電是兩回事。" }
  ],
  next: "這麼小的結構，一顆灰塵就能毀掉。下一集換上無塵衣，走進晶圓廠，看空氣要乾淨到什麼程度，再學會 cleanroom、FOUP 和 lot。",
  refs: [
    { t: "IEEE Spectrum: A Better Way to Measure Progress in Semiconductors（節點名稱與實際尺寸）", url: "https://spectrum.ieee.org/a-better-way-to-measure-progress-in-semiconductors" },
    { t: "Samsung Newsroom: Samsung Begins Chip Production Using 3nm Process Technology With GAA Architecture（2022-06-30，奈米片 GAA 開始初期生產）", url: "https://news.samsung.com/global/samsung-begins-chip-production-using-3nm-process-technology-with-gaa-architecture" },
    { t: "Wikipedia: Dynamic random-access memory（1T1C、64 ms 刷新、破壞性讀取）", url: "https://en.wikipedia.org/wiki/Dynamic_random-access_memory" },
    { t: "Wikipedia: Charge trap flash（氮化矽儲存層與浮動閘極的比較）", url: "https://en.wikipedia.org/wiki/Charge_trap_flash" }
  ]
},
// ---------------------------------------------------------- u06
{
  no: 6, id: "u06", phase: 4, tier: "製程｜晶圓廠的環境與晶圓準備",
  title: "無塵室與晶圓：比手術室乾淨一萬倍？",
  hook: "主管交代「Gown up and bring the lot to the load port.」，你要先做什麼、再去哪裡？",
  goals: [
    "能說明 ISO 等級怎麼看，並用同一個粒徑比較無塵室、手術室與室外空氣",
    "能分辨 lot 與 batch、particle 與 defect，不在交班時用錯",
    "能用英文說出一批晶圓從 FOUP、load port 到機台執行 recipe 的流程"
  ],
  tags: "無塵室、微粒、汙染、無塵衣、晶圓傳送盒、配方、批次、拋光、磊晶",
  status: "planned", estDur: "約 9 分鐘", segWord: "小節",
  sections: [
    { t: 0, title: "情境考題：Gown up and bring the lot" },
    { t: 45, title: "空氣裡有幾顆灰塵：cleanroom、particle" },
    { t: 120, title: "人是最大的髒汙來源：contamination、gowning" },
    { t: 185, title: "晶圓搭天車：FOUP、load port" },
    { t: 255, title: "機台照食譜做菜：recipe、lot、batch" },
    { t: 325, title: "磨成鏡面，再長一層晶體：polishing、epitaxy、defect" },
    { t: 405, title: "讀懂真英文：一句無塵室 SOP" },
    { t: 470, title: "回想測驗與重聽" }
  ],
  formula: R`C_N=10^{N}\left(\frac{0.1\ \mu\mathrm{m}}{D}\right)^{2.08}\quad[\text{particles}/\mathrm{m}^3,\ \text{size}\ge D]`,
  pre: [
    { q: "無塵室是「完全沒有灰塵」的房間嗎？", a: "不是。無塵室是把空氣中的粒子數控制在規定上限以下的房間。最嚴格的 ISO 1 級，每立方公尺仍容許最多 10 顆 0.1 µm 以上的粒子。" },
    { q: "無塵衣主要是保護人，還是保護晶圓？", a: "保護晶圓。人會不斷掉落皮屑、毛髮和纖維，無塵衣把這些東西關在衣服裡。" },
    { q: "英文說 a lot of wafers 和 a lot of 25 wafers，lot 的意思一樣嗎？", a: "不一樣。前者是「很多」晶圓；後者的 lot 是生產批號單位，指一起追蹤的一批，常見是 25 片。" }
  ],
  terms: [
    { en: "cleanroom", m: "/ˈkliːnˌruːm/", zh: "無塵室、潔淨室", d: "控制空氣中粒子數量、溫度與濕度的房間。", col: "enter the cleanroom／an ISO 5 cleanroom", ex: "Food and drinks are never allowed in the cleanroom.", exZh: "無塵室裡絕對不可以帶食物和飲料。", core: true },
    { en: "particle", m: "/ˈpɑːrtɪkəl/", zh: "微粒、粒子", d: "空氣中或晶圓表面的微小顆粒。", col: "particle count／a particle monitor", ex: "One particle in the wrong place can kill a die.", exZh: "一顆微粒落在錯的地方，就能毀掉一顆晶粒。", core: true },
    { en: "contamination", m: "/kənˌtæməˈneɪʃən/", zh: "汙染", d: "不該出現的物質進入製程，包含微粒、金屬與有機物。", col: "metal contamination／a source of contamination", ex: "We traced the contamination back to a worn robot arm.", exZh: "我們追查到汙染來自一支磨損的機械手臂。", core: true },
    { en: "gowning", m: "/ˈɡaʊnɪŋ/", zh: "穿著無塵衣", d: "進無塵室前，依規定順序穿戴頭套、無塵衣與手套。", col: "a gowning room／the gowning procedure", ex: "Gowning takes about ten minutes when you are new.", exZh: "新人穿好整套無塵衣大約要十分鐘。", core: true },
    { en: "FOUP", m: "/fuːp/", zh: "晶圓傳送盒", d: "前開式密封盒，可裝 25 片 300 mm 晶圓。", col: "load a FOUP／an empty FOUP", ex: "Each FOUP holds up to twenty-five wafers, so handle it carefully.", exZh: "每個晶圓傳送盒最多裝 25 片晶圓，所以搬運時要小心。", core: true },
    { en: "load port", m: "/ˈloʊd ˌpɔːrt/", zh: "裝載埠", d: "機台前端放置並打開 FOUP 的平台。", col: "dock at the load port", ex: "The FOUP is sitting on load port two.", exZh: "那個晶圓傳送盒正放在二號裝載埠上。", core: true },
    { en: "recipe", m: "/ˈrɛsəpi/", zh: "製程配方", d: "機台依序執行的設定，例如溫度、壓力、氣體與時間。", col: "run a recipe／a process recipe", ex: "Do not change the recipe without approval from the process owner.", exZh: "沒有製程負責人同意，不要更改配方。", core: true },
    { en: "batch", m: "/bætʃ/", zh: "（同時處理的）批次", d: "在同一台機台裡同時一起處理的一群晶圓。", col: "a batch tool／batch size", ex: "The furnace processes one hundred wafers in a single batch.", exZh: "這座爐管一個批次處理一百片晶圓。", core: true },
    { en: "lot", m: "/lɑːt/", zh: "生產批、批號", d: "用同一批號一起追蹤的一組晶圓，常見是 25 片。", col: "a lot number／put a lot on hold", ex: "Please put this lot on hold until we review the data.", exZh: "在我們看完數據之前，請先把這批貨扣住。", core: true },
    { en: "polishing", m: "/ˈpɑːlɪʃɪŋ/", zh: "拋光", d: "把晶圓表面磨到像鏡面一樣平坦光滑的步驟。", col: "wafer polishing／a polishing pad", ex: "After polishing, the wafer surface looks like a mirror.", exZh: "拋光之後，晶圓表面看起來像一面鏡子。", core: true },
    { en: "epitaxy", m: "/ˈɛpɪˌtæksi/", zh: "磊晶", d: "順著基板晶格排列，往上長出一層單晶薄膜。", col: "grow by epitaxy／silicon epitaxy", ex: "Epitaxy grows a new crystal layer that follows the wafer below.", exZh: "磊晶會長出一層順著下方晶圓排列的新晶體。", core: true },
    { en: "defect", m: "/ˈdiːfɛkt/", zh: "缺陷", d: "使晶圓偏離預期結構的瑕疵，可能讓晶粒失效。", col: "a killer defect／defect inspection", ex: "This defect looks like a scratch, not a particle.", exZh: "這個缺陷看起來是刮痕，不是微粒。", core: true },
    { en: "HEPA filter", m: "/ˈhɛpə ˌfɪltɚ/", zh: "高效率微粒過濾網", d: "濾除空氣中絕大多數微粒的濾網，縮寫唸成一個字。", col: "replace a HEPA filter", ex: "Air enters the room through HEPA filters in the ceiling.", exZh: "空氣經由天花板上的高效率濾網進入室內。" },
    { en: "laminar flow", m: "/ˈlæmənɚ floʊ/", zh: "層流", d: "方向一致、不亂捲的氣流，把微粒往下帶走。", col: "vertical laminar flow", ex: "Laminar flow pushes particles down toward the floor.", exZh: "層流把微粒往地板的方向推。" },
    { en: "bunny suit", m: "/ˈbʌni suːt/", zh: "（連身）無塵衣", d: "連帽連身無塵衣的口語說法。", col: "put on a bunny suit", ex: "It is hard to recognize people in their bunny suits.", exZh: "大家穿著無塵衣時，很難認出誰是誰。" },
    { en: "air shower", m: "/ˈɛr ˌʃaʊɚ/", zh: "空氣浴塵室", d: "進無塵室前，用強風吹掉衣物表面微粒的小隔間。", col: "go through the air shower", ex: "Turn around slowly while you are in the air shower.", exZh: "在空氣浴塵室裡請慢慢轉身。" },
    { en: "minienvironment", m: "/ˌmɪniɪnˈvaɪrənmənt/", zh: "微環境", d: "機台內把晶圓與外界隔開的小型潔淨空間。", col: "a sealed minienvironment", ex: "Inside the minienvironment, the air is cleaner than in the room.", exZh: "微環境裡的空氣比外面的室內更乾淨。" },
    { en: "airborne molecular contamination", m: "/ˈɛrbɔːrn məˈlɛkjəlɚ kənˌtæməˈneɪʃən/", zh: "氣態分子汙染（AMC）", d: "空氣中的酸、鹼、有機分子，濾塵網擋不住。", col: "control AMC levels", ex: "Airborne molecular contamination can pass straight through a particle filter.", exZh: "氣態分子汙染可以直接穿過微粒濾網。" },
    { en: "overhead hoist transport", m: "/ˌoʊvɚˈhɛd hɔɪst ˈtrænspɔːrt/", zh: "天車（OHT）", d: "沿天花板軌道行走、吊運 FOUP 的自動搬運車。", col: "an OHT vehicle", ex: "The overhead hoist transport drops the FOUP onto the tool.", exZh: "天車把晶圓傳送盒放到機台上。" },
    { en: "stocker", m: "/ˈstɑːkɚ/", zh: "自動倉儲", d: "暫存 FOUP、等待下一站的自動化倉庫。", col: "send it to the stocker", ex: "The lot is waiting in the stocker near the etch bay.", exZh: "那批貨正在蝕刻區旁的自動倉儲裡等候。" },
    { en: "wet bench", m: "/ˈwɛt bɛntʃ/", zh: "濕式清洗台", d: "用化學藥液與純水清洗或蝕刻晶圓的機台。", col: "clean wafers on a wet bench", ex: "The wafers go to the wet bench before the furnace step.", exZh: "晶圓進爐管之前，要先到濕式清洗台。" },
    { en: "native oxide", m: "/ˈneɪtɪv ˈɑːksaɪd/", zh: "原生氧化層", d: "矽接觸空氣後，表面自然生成的極薄氧化層。", col: "remove the native oxide", ex: "We remove the native oxide right before the next step.", exZh: "我們在下一步之前才把原生氧化層去除。" },
    { en: "dummy wafer", m: "/ˈdʌmi ˌweɪfɚ/", zh: "擋片", d: "不做產品，用來填滿空位或穩定機台的晶圓。", col: "load dummy wafers", ex: "Please fill the empty slots with dummy wafers.", exZh: "請用擋片把空的槽位補滿。" },
    { en: "queue time", m: "/ˈkjuː taɪm/", zh: "等候時間（限制）", d: "兩道製程之間允許晶圓等候的時間。", col: "a queue time limit／exceed the queue time", ex: "This lot will exceed its queue time in twenty minutes.", exZh: "這批貨再過二十分鐘就會超過等候時間限制。" }
  ],
  parse: {
    src: "SOP｜無塵室進出標準作業程序",
    en: "Before entering the cleanroom, all personnel must follow the gowning procedure and wipe down any tools or notebooks that could carry particles into the wafer processing area.",
    chunks: [
      { en: "Before entering the cleanroom, ", zh: "進入無塵室之前，", role: "modifier" },
      { en: "all personnel ", zh: "所有人員", role: "subject" },
      { en: "must follow ", zh: "必須遵守", role: "verb" },
      { en: "the gowning procedure ", zh: "無塵衣穿著程序", role: "object" },
      { en: "and ", zh: "並且", role: "connector" },
      { en: "wipe down ", zh: "擦拭", role: "verb" },
      { en: "any tools or notebooks ", zh: "任何工具或筆記本", role: "object" },
      { en: "that could carry particles into the wafer processing area.", zh: "可能把微粒帶進晶圓製程區的", role: "modifier" }
    ],
    zh: "進入無塵室之前，所有人員都必須遵守無塵衣穿著程序，並擦拭任何可能把微粒帶進晶圓製程區的工具或筆記本。",
    tip: "SOP 的主句通常是「誰 must 做什麼」。先找 must，再看後面有幾個動詞：follow 和 wipe down。personnel（人員，重音在最後）是集合名詞，搭配複數動詞；別和 personal（個人的）看錯。"
  },
  dialog: [
    { who: "Leo", en: "Morning, Mia. Is this your first time in the cleanroom?", zh: "Mia 早安。這是你第一次進無塵室嗎？" },
    { who: "Mia", en: "Yes. The gowning took me forever. Did I put the hood on right?", zh: "對，穿無塵衣花了我好久。我的頭套有戴對嗎？" },
    { who: "Leo", en: "Looks good. People are a big source of particles, so we move slowly in here.", zh: "看起來沒問題。人是很大的微粒來源，所以在這裡動作要放慢。" },
    { who: "Mia", en: "What are those boxes running along the ceiling?", zh: "沿著天花板跑的那些盒子是什麼？" },
    { who: "Leo", en: "Those are FOUPs. Each one usually carries one lot, up to twenty-five wafers.", zh: "那是晶圓傳送盒。一盒通常裝一個批號，最多 25 片晶圓。" },
    { who: "Mia", en: "And that one just landed on the load port. What happens next?", zh: "剛剛那盒降到裝載埠上了，接下來呢？" },
    { who: "Leo", en: "The tool opens the door, checks the lot ID, and runs the right recipe.", zh: "機台會打開盒門、核對批號，再執行正確的配方。" },
    { who: "Mia", en: "So is a batch the same thing as a lot?", zh: "那 batch 和 lot 是同一件事嗎？" },
    { who: "Leo", en: "Not quite. A lot is what we track. A batch is what we process at the same time.", zh: "不太一樣。lot 是我們追蹤的單位，batch 是同一時間一起處理的單位。" },
    { who: "Mia", en: "Got it. So one batch in the furnace can include several lots.", zh: "懂了。所以爐管的一個 batch 可以包含好幾個 lot。" }
  ],
  drill: [
    { s: "Please finish ____ before you walk through the air shower.", a: ["gowning"], zh: "走過空氣浴塵室之前，請先穿好無塵衣。", hint: "穿無塵衣，g 開頭" },
    { s: "The ____ count went up after the filter change.", a: ["particle"], zh: "換完濾網之後，微粒數上升了。", hint: "微小顆粒" },
    { s: "Which ____ port is the FOUP on?", a: ["load"], zh: "晶圓傳送盒在哪一個裝載埠上？", hint: "裝載" },
    { s: "The operator selected the wrong ____ for this product.", a: ["recipe"], zh: "作業員替這個產品選錯了配方。", hint: "也是「食譜」" },
    { s: "This ____ has twenty-four wafers because one was scrapped.", a: ["lot"], zh: "這批只有 24 片，因為有一片報廢了。", hint: "用批號追蹤的單位，三個字母" },
    { s: "We can run four lots in one ____ to save time.", a: ["batch"], zh: "我們可以把四個 lot 併成一個批次一起跑，節省時間。", hint: "同時處理的一群" },
    { s: "Wear gloves to avoid ____ from your skin.", a: ["contamination"], zh: "請戴手套，避免皮膚造成汙染。", hint: "contaminate 的名詞" },
    { s: "Final ____ removes the damage left by slicing and grinding.", a: ["polishing", "polish"], zh: "最後的拋光會去除切片與研磨留下的損傷。", hint: "磨成鏡面" },
    { s: "A thin silicon layer is grown on the wafer by ____.", a: ["epitaxy", "epi", "epitaxial growth"], zh: "用磊晶在晶圓上長出一層薄薄的矽。", hint: "epi 開頭" },
    { s: "The inspection tool found a new ____ near the wafer edge.", a: ["defect"], zh: "檢測機台在晶圓邊緣附近發現一個新缺陷。", hint: "瑕疵，d 開頭" }
  ],
  practice: {
    intro: "你跟著主管巡線，要用 ISO 14644-1 的數字說明無塵室有多乾淨，並估算一批貨的產出。濃度單位都是「顆／立方公尺」，粒徑寫的是「大於等於」。",
    items: [
      { q: "粒徑 0.5 µm 以上，ISO 7 的上限是 352,000 顆/m³，ISO 3 的上限是 35 顆/m³。ISO 7 是 ISO 3 的幾倍？", a: 10057, tol: 60, hint: "兩個上限直接相除。", explain: R`$352000/35\approx10057$，約一萬倍，也就是同樣看 0.5 µm 以上的粒子，ISO 7 一般手術室和 ISO 3 晶圓廠區域的差距。如果拿 ISO 5 的超潔淨手術室（3,520 顆/m³）來比，就只有約 100 倍。` },
      { q: R`用 $C_N=10^N(0.1/D)^{2.08}$，估算 ISO 5 對粒徑 0.3 µm 以上的上限（顆/m³）。`, a: 10176, tol: 60, hint: "N＝5、D＝0.3。先算 0.1 除以 0.3，再取 2.08 次方。", explain: R`$10^5\times(1/3)^{2.08}\approx10176$，標準表取三位有效數字，列為 10,200。` },
      { q: "一座爐管一個 batch 可放 4 個 lot，每個 lot 25 片，一次要 5 小時。平均每小時處理幾片晶圓？", a: 20, tol: 0.1, hint: "先算一個 batch 有幾片，再除以時間。", explain: R`$4\times25=100$ 片，$100/5=20$ 片。這個數字的英文是 throughput，單位寫 wafers per hour（wph）。` },
      { q: "一片 300 mm 晶圓扣掉最外圈 3 mm 的邊緣排除區，檢測到 34 個缺陷。缺陷密度約多少個/cm²？", a: 0.05, tol: 0.002, hint: "有效半徑是 150 − 3 ＝ 147 mm，也就是 14.7 cm。", explain: R`面積 $\pi\times14.7^2=678.9\ \mathrm{cm^2}$，$34/678.9=0.050$ 個/cm²。` }
    ]
  },
  notes: [
    { h: "「乾淨一萬倍」要看跟誰比、比多大的粒子", b: "<p>先固定粒徑，再比上限。以下都是 ISO 14644-1 對 <b>0.5 µm 以上</b>粒子的上限（顆/m³）：</p><table><tr><th>環境</th><th>等級</th><th>上限</th></tr><tr><td>典型都市室外空氣</td><td>約 ISO 9</td><td>35,200,000</td></tr><tr><td>一般手術室</td><td>ISO 7</td><td>352,000</td></tr><tr><td>超潔淨手術室、常見的無塵室</td><td>ISO 5</td><td>3,520</td></tr><tr><td>高等級晶圓廠區域</td><td>ISO 3</td><td>35</td></tr></table><p>所以 ISO 3 比 ISO 7 手術室乾淨約一萬倍，比 ISO 5 手術室只乾淨約一百倍。常聽到的「一萬倍」還有另一個版本：ISO 5 無塵室對室外空氣，也是一萬倍。手術室等級引用荷蘭 2022 年的指引，各國規定不同。</p>" },
    { h: "ISO 數字越小越乾淨", b: "<p>最嚴格的 ISO 1，每立方公尺最多 10 顆 <b>0.1 µm 以上</b>的粒子。等級每加 1，同粒徑的上限就變成 10 倍。0.1 µm 有多小？頭髮直徑以 70 µm 計，是它的 700 倍。</p><p>報等級時一定要附粒徑，也要說明是空房、設備靜止，還是有人作業時量的。英文會寫 <i>as-built</i>、<i>at-rest</i>、<i>operational</i>。</p>" },
    { h: "不必整間都一樣乾淨", b: "<p>300 mm 晶圓廠把最乾淨的空氣留給晶圓：晶圓平常待在密封的 FOUP 裡，到了機台，門在 load port 上打開，直接進入機台的 minienvironment。晶圓幾乎不接觸走道上的空氣。</p><p>比喻：不用把整條街消毒，只要讓病人坐在密閉的救護車裡，直接開進醫院。</p>" },
    { h: "lot 和 batch 差在哪", b: "<p><b>lot</b> 是管理單位：同一個批號、同一套履歷。<b>batch</b> 是加工單位：同一時間在同一個腔體或槽裡處理。</p><ul><li>爐管：4 個 lot 併成 1 個 batch。</li><li>單片式機台：1 個 lot 的 25 片一片一片做，稱為 <b>single-wafer tool</b>，沒有 batch。</li></ul><p>中文都叫「批」，交班時用英文反而更清楚：<i>Lot 12 is in the second batch.</i></p>" },
    { h: "從鏡面到磊晶：晶圓開工前的準備", b: "<p>切片會留下刀痕和損傷，所以晶圓要經過研磨、蝕刻，最後 <b>polishing</b> 成鏡面。有些產品還會再做 <b>epitaxy</b>：讓新的原子順著底下的晶格排隊，長出一層純度與摻雜都可控制的單晶。</p><p>比喻：polishing 像把地板磨平，epitaxy 像照著原本地磚的花紋，再對齊鋪上一層新地磚。</p>" },
    { h: "常見誤解：particle 不等於 defect", b: "<p><b>particle</b> 是一顆多出來的東西；<b>contamination</b> 是汙染這件事，也包含看不見的金屬離子與氣體分子；<b>defect</b> 是結果，指晶圓上任何不該有的瑕疵，刮痕、圖案橋接、晶格錯位都算。</p><p>微粒可能造成缺陷，但缺陷不一定來自微粒。會讓晶粒失效的缺陷叫 <b>killer defect</b>。</p>" },
    { h: "英文用法與易混淆字", b: "<ul><li><b>gown up</b> 是動詞片語（穿好無塵衣），<b>gowning</b> 是名詞；脫下來是 <b>degown</b>。</li><li><b>recipe</b> 唸三個音節 /ˈrɛsəpi/；<b>receipt</b>（收據）唸 /rɪˈsiːt/，p 不發音。</li><li><b>FOUP</b> 是 front-opening unified pod 的縮寫，當成一個字唸 /fuːp/，複數是 FOUPs。</li><li><b>a lot of</b>（很多）與 <b>a lot</b>（一批）：看後面有沒有批號或片數。</li></ul>" }
  ],
  quiz: [
    { q: "ISO 1 和 ISO 5 的無塵室，哪一個比較乾淨？", o: ["ISO 1，數字越小越乾淨", "ISO 5，數字越大越乾淨", "一樣乾淨，只是面積不同", "要看溫度才能判斷"], a: 0, w: "ISO 14644-1 的等級數字越小，容許的粒子越少。0.1 µm 以上的上限，ISO 1 是 10 顆/m³，ISO 5 是 100,000 顆/m³。" },
    { q: "Why do engineers wear bunny suits in a cleanroom?", o: ["To keep warm", "To avoid electric shock from the tools", "To protect the wafers from people", "To show their job level"], a: 2, w: "無塵衣把人體的皮屑、毛髮、纖維關在裡面，主要是保護晶圓。" },
    { q: "What does a FOUP do?", o: ["It measures film thickness", "It filters the air in the ceiling", "It polishes the wafer edge", "It carries wafers in a sealed box"], a: 3, w: "FOUP 是前開式密封晶圓盒，標準容量 25 片，可由天車吊運到機台的裝載埠。" },
    { q: "爐管一次同時處理 4 個 lot，這 100 片晶圓合起來稱為一個什麼？", o: ["recipe", "batch", "FOUP", "die"], a: 1, w: "同一時間一起加工的一群是 batch；lot 是追蹤用的批號單位。" },
    { q: "Choose the best word: “The tool stopped because someone loaded the wrong ____.”", o: ["epitaxy", "gowning", "polishing", "recipe"], a: 3, w: "load a recipe 是載入製程配方。其他三個是動作或製程名稱，不能「載入」。" },
    { q: "同樣看 0.5 µm 以上的粒子，ISO 5 手術室的上限約是 ISO 3 的幾倍？", o: ["約 10 倍", "約 100 倍", "約 10,000 倍", "一樣"], a: 1, w: "3,520 除以 35 約 100。和 ISO 7 的一般手術室相比才是約一萬倍。" },
    { q: "Epitaxy means growing ____.", o: ["a crystal layer that follows the lattice below", "a random layer of dust", "a photoresist pattern", "a copper wire"], a: 0, w: "磊晶是順著基板晶格長出的單晶層，epi- 有「在……之上」的意思。" },
    { q: "“Lot A123 is on hold due to possible metal contamination.” 你應該怎麼做？", o: ["趕快把這批貨送到下一站", "把同機台的配方刪掉", "先不要讓這批貨往下走，等候判定", "把晶圓拿出來用手擦乾淨"], a: 2, w: "on hold 是「扣住、暫停流程」。懷疑有金屬汙染時，繼續往下走還可能汙染其他機台。" }
  ],
  next: "晶圓洗乾淨了，接下來要在上面畫出比病毒還小的圖案。下一集進黃光區，看光怎麼刻字，再學會 exposure、overlay 和 EUV。",
  refs: [
    { t: "Wikipedia: Cleanroom（ISO 14644-1 各等級粒子濃度上限、都市室外空氣）", url: "https://en.wikipedia.org/wiki/Cleanroom" },
    { t: "iAM 2023(3)：荷蘭 FMS 2022 手術室分級（ISO 5／ISO 7，Table 1）", url: "https://Escrs.org/media/wtxlyivg/iam202303_04_energiebesparing-op-de-operatiekamer-door-aanpassingen-aan-de-luchtbehandeling-en.pdf" },
    { t: "imec: Inside the cleanroom（ISO 1／ISO 5 說明、一萬倍的比較對象、更衣流程）", url: "https://www.imec-int.com/en/semiconductor-education-and-workforce-development/microchips/how-are-microchips-made/cleanroom" },
    { t: "Semiconductor Digest: 300mm theory and practice（ISO 3 晶圓廠、minienvironment 與 FOUP）", url: "https://sst.semiconductor-digest.com/?p=44212" }
  ]
},
// ---------------------------------------------------------- u07
{
  no: 7, id: "u07", phase: 4, tier: "製程｜把電路圖案印到晶圓上",
  title: "微影：用光刻字",
  hook: "開會時有人說「Overlay is out of spec on layer five.」，問題出在圖案太粗，還是沒對準？",
  goals: [
    "能依順序說出上光阻、曝光、顯影三個動作，各自改變了什麼",
    "能用瑞利準則算出 193 nm 浸潤式、EUV、High-NA EUV 的最小線寬",
    "能用英文說出 resolution、overlay、critical dimension 三者的差別"
  ],
  tags: "微影、光阻、光罩、曝光、顯影、數值孔徑、解析度、EUV、疊對、關鍵尺寸",
  status: "planned", estDur: "約 9 分鐘", segWord: "小節",
  sections: [
    { t: 0, title: "情境考題：Overlay is out of spec" },
    { t: 45, title: "像沖洗照片一樣：lithography、photoresist、mask" },
    { t: 120, title: "照光，再洗掉：exposure、develop" },
    { t: 190, title: "筆尖有多細：wavelength、numerical aperture、resolution" },
    { t: 280, title: "換一種光：EUV" },
    { t: 345, title: "一層一層對準：alignment、overlay、critical dimension" },
    { t: 420, title: "讀懂真英文：一句曝光機規格" },
    { t: 480, title: "回想測驗與重聽" }
  ],
  formula: R`\mathrm{CD}=k_1\,\frac{\lambda}{\mathrm{NA}}`,
  pre: [
    { q: "想用光畫出更細的線，波長要變長還是變短？", a: "變短。瑞利準則 $\\mathrm{CD}=k_1\\lambda/\\mathrm{NA}$ 指出，最小線寬和波長成正比。" },
    { q: "為什麼微影區的燈是黃色的？", a: "光阻對藍光與紫外光敏感，一般白光會讓它提早曝光。黃光去掉了短波長的成分，所以臺灣的工程師把微影區叫「黃光區」。" },
    { q: "每一條線都畫得很細，晶片就一定能動嗎？", a: "不一定。晶片有很多層圖案，層與層還要對準（overlay）。線再細，接點沒對到線，電路一樣不通。" }
  ],
  terms: [
    { en: "lithography", m: "/lɪˈθɑːɡrəfi/", zh: "微影", d: "用光把光罩上的圖案轉印到光阻上的製程。", col: "a lithography tool／the lithography bay", ex: "Lithography decides how small our patterns can be.", exZh: "微影決定了我們的圖案能做到多小。", core: true },
    { en: "photoresist", m: "/ˌfoʊtoʊrɪˈzɪst/", zh: "光阻", d: "照光後溶解度會改變的感光材料，口語簡稱 resist。", col: "coat photoresist／strip the photoresist", ex: "The track spins a thin layer of photoresist onto each wafer.", exZh: "塗佈顯影機在每片晶圓上旋塗一層薄薄的光阻。", core: true },
    { en: "mask", m: "/mæsk/", zh: "光罩", d: "帶有電路圖案的板子，決定哪裡有光、哪裡沒光。", col: "a mask set／mask inspection", ex: "A tiny defect on the mask will print on every die.", exZh: "光罩上一個微小的缺陷，會印到每一顆晶粒上。", core: true },
    { en: "exposure", m: "/ɪkˈspoʊʒɚ/", zh: "曝光", d: "讓光通過或反射自光罩，照到光阻上的步驟。", col: "exposure dose／a single exposure", ex: "Each exposure prints one field, and then the stage moves.", exZh: "每次曝光印出一個區域，接著載台就移動。", core: true },
    { en: "develop", m: "/dɪˈvɛləp/", zh: "顯影", d: "用顯影液洗掉可溶的光阻，讓圖案浮現。", col: "develop the resist／the develop step", ex: "We develop the wafer to wash away the soluble resist.", exZh: "我們替晶圓顯影，洗掉可溶解的光阻。", core: true },
    { en: "wavelength", m: "/ˈweɪvˌlɛŋθ/", zh: "波長", d: "光波一個週期的長度；波長越短，能畫的線越細。", col: "a shorter wavelength", ex: "A shorter wavelength lets us print finer lines.", exZh: "較短的波長讓我們印出更細的線。", core: true },
    { en: "numerical aperture", m: "/nuːˈmɛrɪkəl ˈæpɚtʃɚ/", zh: "數值孔徑（NA）", d: "鏡頭收集光線的角度能力，等於 n sin θ。", col: "a high numerical aperture", ex: "A larger numerical aperture collects light from wider angles.", exZh: "數值孔徑越大，就能收集角度越寬的光。", core: true },
    { en: "resolution", m: "/ˌrɛzəˈluːʃən/", zh: "解析度", d: "曝光系統能清楚分辨並印出的最小特徵尺寸。", col: "improve resolution／a resolution of 13 nm", ex: "We need better resolution to print this contact layer.", exZh: "我們需要更好的解析度才能印出這一層接觸孔。", core: true },
    { en: "EUV", m: "/ˌiː juː ˈviː/", zh: "極紫外光", d: "extreme ultraviolet，微影使用的波長是 13.5 nm。", col: "EUV lithography／an EUV scanner", ex: "EUV light is absorbed by air, so the system runs in vacuum.", exZh: "極紫外光會被空氣吸收，所以系統在真空中運作。", core: true },
    { en: "overlay", m: "/ˈoʊvɚˌleɪ/", zh: "疊對（誤差）", d: "這一層圖案與前一層圖案之間的位置偏差。", col: "overlay error／measure overlay", ex: "The overlay error on this lot is less than three nanometers.", exZh: "這批貨的疊對誤差小於三奈米。", core: true },
    { en: "alignment", m: "/əˈlaɪnmənt/", zh: "對準", d: "曝光前讀取對準標記，把晶圓與光罩對到正確位置。", col: "an alignment mark／wafer alignment", ex: "The scanner failed alignment because the marks were damaged.", exZh: "因為對準標記受損，曝光機對準失敗。", core: true },
    { en: "critical dimension", m: "/ˈkrɪtɪkəl dɪˈmɛnʃən/", zh: "關鍵尺寸（CD）", d: "必須嚴格控制的線寬或孔徑，通常是該層最小的尺寸。", col: "CD uniformity／measure the CD", ex: "The critical dimension is two nanometers larger than the target.", exZh: "關鍵尺寸比目標值大了兩奈米。", core: true },
    { en: "scanner", m: "/ˈskænɚ/", zh: "掃描式曝光機", d: "光罩與晶圓同步移動、逐條掃描曝光的機台。", col: "an immersion scanner", ex: "The scanner moves the mask and the wafer in opposite directions.", exZh: "掃描式曝光機讓光罩和晶圓往相反方向移動。" },
    { en: "stepper", m: "/ˈstɛpɚ/", zh: "步進式曝光機", d: "一次曝光一整個區域，再移到下一區的機台。", col: "an i-line stepper", ex: "Some mature production lines still run i-line steppers.", exZh: "有些成熟產線仍在使用 i-line 步進式曝光機。" },
    { en: "reticle", m: "/ˈrɛtɪkəl/", zh: "倍縮光罩", d: "圖案放大數倍的光罩，曝光時再縮小投影到晶圓。", col: "load a reticle", ex: "The reticle pattern is four times larger than the printed one.", exZh: "倍縮光罩上的圖案是印出來的四倍大。" },
    { en: "pellicle", m: "/ˈpɛlɪkəl/", zh: "光罩護膜", d: "罩在光罩前的透光薄膜，讓灰塵落在焦點之外。", col: "a pellicle on the mask", ex: "The pellicle keeps particles away from the mask surface.", exZh: "光罩護膜讓微粒碰不到光罩表面。" },
    { en: "spin coating", m: "/ˈspɪn ˌkoʊtɪŋ/", zh: "旋轉塗佈", d: "滴上光阻後高速旋轉，靠離心力甩成均勻薄膜。", col: "spin coating speed", ex: "In spin coating, a faster spin gives a thinner film.", exZh: "旋轉塗佈時，轉得越快，膜越薄。" },
    { en: "post-exposure bake", m: "/ˌpoʊst ɪkˈspoʊʒɚ beɪk/", zh: "曝光後烘烤（PEB）", d: "曝光後加熱晶圓，讓光阻內的化學反應完成。", col: "PEB temperature", ex: "The post-exposure bake temperature affects the final line width.", exZh: "曝光後烘烤的溫度會影響最後的線寬。" },
    { en: "positive resist", m: "/ˈpɑːzətɪv rɪˈzɪst/", zh: "正光阻", d: "照到光的地方會被顯影液洗掉的光阻。", col: "a positive-tone resist", ex: "With positive resist, the exposed areas wash away.", exZh: "使用正光阻時，照到光的區域會被洗掉。" },
    { en: "negative resist", m: "/ˈnɛɡətɪv rɪˈzɪst/", zh: "負光阻", d: "照到光的地方會留下來的光阻。", col: "a negative-tone resist", ex: "With negative resist, the exposed areas stay on the wafer.", exZh: "使用負光阻時，照到光的區域會留在晶圓上。" },
    { en: "depth of focus", m: "/ˌdɛpθ əv ˈfoʊkəs/", zh: "景深、焦深", d: "圖案仍然清楚的對焦高度範圍。", col: "a shallow depth of focus", ex: "A shallow depth of focus means the wafer must be very flat.", exZh: "焦深很淺，表示晶圓必須非常平。" },
    { en: "immersion lithography", m: "/ɪˈmɝːʒən lɪˈθɑːɡrəfi/", zh: "浸潤式微影", d: "在鏡頭與晶圓之間填入純水，提高數值孔徑。", col: "193 nm immersion lithography", ex: "Immersion lithography puts water between the lens and the wafer.", exZh: "浸潤式微影在鏡頭和晶圓之間放了水。" },
    { en: "multiple patterning", m: "/ˈmʌltəpəl ˈpætɚnɪŋ/", zh: "多重圖案化", d: "把一層密集圖案拆成多次製作，突破單次曝光極限。", col: "double patterning", ex: "Multiple patterning adds steps, so it also adds cost.", exZh: "多重圖案化增加了步驟，所以成本也增加。" },
    { en: "stochastic defect", m: "/stəˈkæstɪk ˈdiːfɛkt/", zh: "隨機性缺陷", d: "光子與光阻分子數量太少、隨機起伏造成的缺陷。", col: "stochastic defects in EUV", ex: "Raising the exposure dose can reduce stochastic defects.", exZh: "提高曝光劑量可以減少隨機性缺陷。" }
  ],
  parse: {
    src: "Datasheet｜曝光機規格摘要",
    en: "The scanner combines a 13.5 nm light source with a numerical aperture of 0.33, which enables a resolution of 13 nm in a single exposure without multiple patterning.",
    chunks: [
      { en: "The scanner ", zh: "這台曝光機", role: "subject" },
      { en: "combines ", zh: "結合了", role: "verb" },
      { en: "a 13.5 nm light source ", zh: "13.5 nm 光源", role: "object" },
      { en: "with a numerical aperture of 0.33, ", zh: "與 0.33 的數值孔徑，", role: "modifier" },
      { en: "which ", zh: "這樣的組合", role: "connector" },
      { en: "enables a resolution of 13 nm ", zh: "能達到 13 nm 的解析度", role: "modifier" },
      { en: "in a single exposure ", zh: "在單次曝光中", role: "modifier" },
      { en: "without multiple patterning.", zh: "不需要多重圖案化", role: "modifier" }
    ],
    zh: "這台曝光機結合 13.5 nm 光源與 0.33 的數值孔徑，單次曝光就能達到 13 nm 的解析度，不需要多重圖案化。",
    tip: "規格書愛用「combine A with B, which enables C」：前半句講規格，which 後面講好處。這裡的 which 指前面整個組合，不是只指 numerical aperture。數字唸法：13.5 nm 唸 thirteen point five nanometers。"
  },
  dialog: [
    { who: "Mia", en: "Why is everything yellow in the lithography bay?", zh: "為什麼微影區裡所有東西都是黃色的？" },
    { who: "Leo", en: "Photoresist reacts to blue and UV light, so we filter that light out.", zh: "光阻對藍光和紫外光有反應，所以我們把那部分的光濾掉。" },
    { who: "Mia", en: "So the light goes through the mask and draws the pattern on the resist?", zh: "所以光穿過光罩，把圖案畫在光阻上？" },
    { who: "Leo", en: "For deep UV, yes. EUV masks reflect the light instead of letting it through.", zh: "深紫外光是這樣。EUV 的光罩則是反射光，不讓光穿過。" },
    { who: "Mia", en: "And after exposure, we develop the wafer to see the pattern?", zh: "曝光之後，我們再顯影，圖案就出現了？" },
    { who: "Leo", en: "Right, after a quick bake. Then we measure two things: critical dimension and overlay.", zh: "對，中間會先烘烤一下。然後量兩件事：關鍵尺寸和疊對。" },
    { who: "Mia", en: "Critical dimension is how wide the line is. And overlay?", zh: "關鍵尺寸是線有多寬。那疊對呢？" },
    { who: "Leo", en: "Overlay is how well this layer lines up with the one below it.", zh: "疊對是這一層和下面那一層對得多準。" },
    { who: "Mia", en: "If overlay is out of spec, can we save the wafers?", zh: "如果疊對超出規格，晶圓還救得回來嗎？" },
    { who: "Leo", en: "Usually, yes. If we haven't etched yet, we strip the resist and do a rework.", zh: "通常可以。只要還沒蝕刻，就把光阻去除，重做一次。" }
  ],
  drill: [
    { s: "We coat the wafer with ____ before exposure.", a: ["photoresist", "resist"], zh: "曝光之前，我們先在晶圓上塗光阻。", hint: "感光材料，photo 開頭" },
    { s: "The pattern on the ____ is copied onto the wafer.", a: ["mask", "reticle"], zh: "光罩上的圖案被複製到晶圓上。", hint: "也是「面具、口罩」" },
    { s: "The ____ time is too short, so the lines are not clear.", a: ["exposure"], zh: "曝光時間太短，所以線條不清楚。", hint: "expose 的名詞" },
    { s: "Bake the wafer first, and then ____ it for one minute.", a: ["develop"], zh: "先烘烤晶圓，再顯影一分鐘。", hint: "也是「發展」" },
    { s: "The ____ of EUV light is 13.5 nanometers.", a: ["wavelength"], zh: "極紫外光的波長是 13.5 奈米。", hint: "wave＋length" },
    { s: "High-NA tools have a numerical ____ of 0.55.", a: ["aperture"], zh: "High-NA 機台的數值孔徑是 0.55。", hint: "也是相機的「光圈」" },
    { s: "The ____ limit of this tool is 38 nanometers.", a: ["resolution"], zh: "這台機台的解析度極限是 38 奈米。", hint: "分辨能力" },
    { s: "Layer five is shifted, so check the ____ data.", a: ["overlay"], zh: "第五層偏掉了，請檢查疊對數據。", hint: "over＋lay" },
    { s: "The scanner reads the ____ marks before it exposes the wafer.", a: ["alignment"], zh: "曝光機在曝光之前會先讀取對準標記。", hint: "align 的名詞" },
    { s: "CD stands for critical ____.", a: ["dimension"], zh: "CD 是關鍵尺寸的縮寫。", hint: "尺寸、維度" }
  ],
  practice: {
    intro: R`你要替主管準備一頁比較表，用瑞利準則 $\mathrm{CD}=k_1\lambda/\mathrm{NA}$ 估算三代曝光機的最小線寬。$k_1$ 反映製程難度，單次曝光的物理下限是 0.25。`,
    items: [
      { q: R`193 nm 浸潤式曝光機，NA＝1.35，取 $k_1=0.28$。最小線寬約多少 nm？`, a: 40.0, tol: 0.2, hint: "0.28 × 193，再除以 1.35。", explain: R`$0.28\times193/1.35=40.0$ nm。就算把 $k_1$ 壓到極限 0.25，也只能到 35.7 nm，所以更密的圖案要靠多重圖案化或換光源。` },
      { q: R`EUV 曝光機，波長 13.5 nm，NA＝0.33，取 $k_1=0.32$。最小線寬約多少 nm？`, a: 13.1, tol: 0.1, hint: "0.32 × 13.5，再除以 0.33。", explain: R`$0.32\times13.5/0.33=13.1$ nm，和公開規格的 13 nm 相符。` },
      { q: R`換成 High-NA EUV，NA 提高到 0.55，$k_1$ 同樣取 0.32。最小線寬約多少 nm？`, a: 7.85, tol: 0.1, hint: "只有分母改變，也可以用上一題的答案乘以 0.33/0.55。", explain: R`$0.32\times13.5/0.55=7.85$ nm，公開規格寫 8 nm。NA 變成 1.67 倍，線寬就縮成 1/1.67。` },
      { q: R`某台 193 nm 浸潤式機台（NA＝1.35）的規格寫解析度 38 nm。反推它的 $k_1$ 是多少？`, a: 0.266, tol: 0.003, hint: R`把公式移項：$k_1=\mathrm{CD}\times\mathrm{NA}/\lambda$。`, explain: R`$38\times1.35/193=0.266$，非常接近 0.25 的下限，表示這台機台已經把光學能力用到快見底。` }
    ]
  },
  notes: [
    { h: "微影像用模板噴漆，只是漆換成了光", b: "<p>流程依序是：<b>coat</b>（塗光阻）→ <b>bake</b>（烘烤）→ <b>align</b>（對準）→ <b>expose</b>（曝光）→ <b>bake</b>（再烘烤）→ <b>develop</b>（顯影）→ <b>measure</b>（量測）。</p><p>光阻只是暫時的圖案。真正把圖案留在晶圓上的是下一步的蝕刻或佈植，做完之後光阻會被去除。先進晶片有數十層以上的圖案，這套流程要重複很多次。</p>" },
    { h: "三個旋鈕：波長、NA、k1", b: R`<p>瑞利準則 $\mathrm{CD}=k_1\lambda/\mathrm{NA}$ 告訴你，想畫更細只有三條路：波長 $\lambda$ 變短、數值孔徑 NA 變大、$k_1$ 變小。</p><table><tr><th>系統</th><th>λ（nm）</th><th>NA</th><th>公開解析度</th></tr><tr><td>193 nm 浸潤式</td><td>193</td><td>1.35</td><td>38 nm</td></tr><tr><td>EUV</td><td>13.5</td><td>0.33</td><td>13 nm</td></tr><tr><td>High-NA EUV</td><td>13.5</td><td>0.55</td><td>8 nm</td></tr></table><p>比喻：$\lambda$ 是筆尖粗細，NA 是手有多穩，$k_1$ 是寫字的功力。</p>` },
    { h: "NA 為什麼可以大於 1", b: R`<p>$\mathrm{NA}=n\sin\theta$，$\sin\theta$ 最大是 1。空氣的折射率 $n$ 約等於 1，所以在空氣中 NA 不可能超過 1。</p><p>在鏡頭和晶圓之間加水，193 nm 光在水中的折射率約 1.44，NA 就能做到 1.35，此時光線的最大角度約 70 度。這就是浸潤式微影。</p><p>EUV 會被水和空氣吸收，只能在真空裡用反射鏡，所以 NA 目前是 0.33 與 0.55。</p>` },
    { h: "EUV 難在哪裡", b: R`<p>13.5 nm 的光子能量約 92 eV，是 193 nm 光子（約 6.4 eV）的 14 倍，幾乎所有物質都會吸收它。結果是：整條光路要抽真空、鏡片改成多層膜反射鏡、光罩也改成反射式。</p><p>還有一個代價：同樣的能量，EUV 的光子數只有 193 nm 的十四分之一。光子少，隨機起伏就明顯，會出現 <b>stochastic defects</b>。</p>` },
    { h: "解析度變好的代價：焦深變淺", b: R`<p>焦深大致和 $\lambda/\mathrm{NA}^2$ 成正比。NA 從 0.33 變成 0.55，焦深約剩 $(0.33/0.55)^2=0.36$ 倍。</p><p>對焦範圍變淺，晶圓只要有一點高低起伏就會模糊，所以先進製程很在意表面平坦度，這也是第 9 集會講 CMP 的原因。</p>` },
    { h: "常見誤解：overlay 和 alignment 不是同一件事", b: "<p><b>alignment</b> 是動作，發生在曝光之前：機台讀標記、算位置、移動晶圓。<b>overlay</b> 是結果，在曝光之後量：這一層和前一層差了幾奈米。</p><p>對準有做，疊對仍可能超規，例如晶圓因為受熱或應力而變形。英文會說 <i>Alignment passed, but overlay is out of spec.</i></p><p>而 <b>critical dimension</b> 量的是線寬，和位置無關。</p>" },
    { h: "英文用法與易混淆字", b: "<ul><li><b>lithography</b> 重音在第二音節 /lɪˈθɑːɡrəfi/，口語簡稱 <b>litho</b> /ˈlɪθoʊ/。</li><li><b>expose</b>（動詞）、<b>exposure</b>（名詞）：<i>expose the wafer</i>／<i>a single exposure</i>。</li><li><b>develop</b> 在這裡是「顯影」，不是「研發」；顯影液是 <b>developer</b>，剛好和「開發者」同字。</li><li><b>mask</b> 與 <b>reticle</b>：日常對話常混用；嚴格說 reticle 是圖案放大、縮小投影用的光罩。</li><li><b>out of spec</b>（超出規格）反義是 <b>within spec</b> 或 <b>in spec</b>。</li></ul>" }
  ],
  quiz: [
    { q: "Which change does NOT improve resolution, according to the Rayleigh criterion?", o: ["A shorter wavelength", "A larger numerical aperture", "A longer wavelength", "A smaller k1"], a: 2, w: "CD 和波長成正比，波長變長，最小線寬會變大，解析度變差。" },
    { q: "使用正光阻時，照到光的區域在顯影後會怎樣？", o: ["被洗掉", "留下來", "變成金屬", "變成氧化層"], a: 0, w: "正光阻受光後變得可溶，會被顯影液洗掉；負光阻剛好相反。" },
    { q: "“Overlay is out of spec on layer five.” 這句話表示？", o: ["第五層的線太粗", "第五層和前一層沒對準", "第五層的光阻太厚", "第五層的光罩遺失了"], a: 1, w: "overlay 是層與層之間的位置偏差；線的粗細要看 critical dimension。" },
    { q: "Why does an EUV system operate in vacuum?", o: ["To keep the operators safe from noise", "To cool the wafer", "To make the photoresist dry faster", "Because air absorbs EUV light"], a: 3, w: "13.5 nm 的光會被空氣吸收，從光源到晶圓的整條光路都必須在真空中。" },
    { q: "193 nm 浸潤式微影在鏡頭與晶圓之間填水，主要目的是什麼？", o: ["清洗晶圓", "提高數值孔徑", "讓波長變長", "降低光罩成本"], a: 1, w: "水的折射率約 1.44，讓 NA＝n sin θ 可以超過 1，目前做到 1.35。" },
    { q: "Put the steps in order.", o: ["develop → coat → expose", "expose → coat → develop", "coat → develop → expose", "coat → expose → develop"], a: 3, w: "先塗光阻（coat），再曝光（expose），最後顯影（develop）。" },
    { q: "其他條件相同，NA 由 0.33 提高到 0.55，最小線寬變成原本的幾倍？", o: ["約 0.6 倍", "約 1.67 倍", "約 0.36 倍", "不變"], a: 0, w: "線寬和 NA 成反比，0.33/0.55＝0.6。0.36 是焦深的縮小倍率。" },
    { q: "Choose the best word: “The line is too wide. Please check the ____.”", o: ["pellicle", "alignment mark", "critical dimension", "load port"], a: 2, w: "線寬就是 critical dimension（CD）。alignment mark 用來對準位置，和線寬無關。" }
  ],
  next: "圖案印好了，但它只存在光阻上。下一集把薄膜一層一層加上去，再精準地挖掉，學會 ALD、plasma 和 selectivity。",
  refs: [
    { t: "ASML: The Rayleigh criterion（CD＝k1 λ/NA、k1 物理下限 0.25）", url: "https://www.asml.com/en/technology/lithography-principles/rayleigh-criterion" },
    { t: "ASML: TWINSCAN NXT:2000i（193 nm 浸潤式、NA 1.35、解析度 38 nm）", url: "https://www.asml.com/en/products/duv-lithography-systems/twinscan-nxt2000i" },
    { t: "ASML: EUV lithography systems（13.5 nm、NA 0.33／0.55、13 nm／8 nm、真空與反射鏡）", url: "https://www.asml.com/en/products/euv-lithography-systems" },
    { t: "Wikipedia: Immersion lithography（浸潤式原理與單次曝光極限）", url: "https://en.wikipedia.org/wiki/Immersion_lithography" }
  ]
},
// ---------------------------------------------------------- u08
{
  no: 8, id: "u08", phase: 4, tier: "製程｜薄膜的加法與減法",
  title: "沉積與蝕刻：原子級的加法與減法",
  hook: "設備商問「What selectivity do you need for this etch?」，你知道對方在問哪兩個數字嗎？",
  goals: [
    "能分辨 CVD、PVD、ALD 怎麼長膜，並為深孔選出合適的方法",
    "能計算 ALD 循環數、選擇比造成的光阻損耗、非等向性與深寬比",
    "能用英文說出 selectivity、anisotropic、uniformity 的意思，並各造一句現場用得到的句子"
  ],
  tags: "沉積、薄膜、CVD、PVD、ALD、電漿、蝕刻、選擇比、非等向性、深寬比",
  status: "planned", estDur: "約 9 分鐘", segWord: "小節",
  sections: [
    { t: 0, title: "情境考題：What selectivity do you need?" },
    { t: 45, title: "先加一層：deposition、thin film、CVD、PVD" },
    { t: 125, title: "一次只長一點點：ALD" },
    { t: 200, title: "帶電的氣體來幫忙：plasma、chamber" },
    { t: 270, title: "挖得直、只挖該挖的：etch、anisotropic、selectivity" },
    { t: 350, title: "又深又均勻：aspect ratio、uniformity" },
    { t: 420, title: "讀懂真英文：一句蝕刻機台處置規範" },
    { t: 480, title: "回想測驗與重聽" }
  ],
  formula: R`A=1-\frac{r_{\mathrm{lateral}}}{r_{\mathrm{vertical}}},\qquad S=\frac{r_{\mathrm{target}}}{r_{\mathrm{mask}}}`,
  pre: [
    { q: "要在又深又窄的孔洞內壁鍍一層厚度一致的膜，用「噴漆」的方式做得到嗎？", a: "很難。像噴漆一樣直線飛行的沉積（PVD）會堆在洞口，洞底很薄。ALD 靠表面反應一層一層長，洞內各處的厚度才會接近。" },
    { q: "蝕刻時光阻也會被吃掉。怎麼確保底下的材料挖完之前，光阻還在？", a: "看選擇比（selectivity）：目標材料的蝕刻速率除以光阻的蝕刻速率。選擇比越高，光阻消耗越少。" },
    { q: "為什麼電漿可以挖出垂直的側壁，泡藥水卻常常挖成碗狀？", a: "藥水從各個方向一起反應（isotropic）；電漿裡的離子被電場加速，垂直往下撞，所以往下挖得比往旁邊快（anisotropic）。" }
  ],
  terms: [
    { en: "deposition", m: "/ˌdɛpəˈzɪʃən/", zh: "沉積", d: "在晶圓表面加上一層材料的製程。", col: "film deposition／deposition rate", ex: "The deposition step adds a thin layer of oxide.", exZh: "沉積步驟會加上一層薄薄的氧化層。", core: true },
    { en: "thin film", m: "/ˌθɪn ˈfɪlm/", zh: "薄膜", d: "厚度從不到一奈米到數微米的材料層。", col: "deposit a thin film／thin film stress", ex: "Every thin film on the wafer has its own job.", exZh: "晶圓上的每一層薄膜都有自己的任務。", core: true },
    { en: "CVD", m: "/ˌsiː viː ˈdiː/", zh: "化學氣相沉積", d: "chemical vapor deposition，讓氣體在表面反應成膜。", col: "plasma-enhanced CVD／a CVD chamber", ex: "In CVD, gases react on the hot wafer and form a film.", exZh: "在化學氣相沉積中，氣體在高溫晶圓上反應成膜。", core: true },
    { en: "PVD", m: "/ˌpiː viː ˈdiː/", zh: "物理氣相沉積", d: "physical vapor deposition，把靶材原子打出或蒸發成膜。", col: "a PVD target／deposit metal by PVD", ex: "We use PVD to put down a thin metal layer.", exZh: "我們用物理氣相沉積鋪上一層薄金屬。", core: true },
    { en: "ALD", m: "/ˌeɪ ɛl ˈdiː/", zh: "原子層沉積", d: "atomic layer deposition，交替通氣、逐循環長膜。", col: "an ALD cycle／thermal ALD", ex: "ALD is slow, but it covers deep trenches very evenly.", exZh: "原子層沉積很慢，但能很均勻地覆蓋深溝槽。", core: true },
    { en: "plasma", m: "/ˈplæzmə/", zh: "電漿", d: "含有離子、電子與自由基的部分游離氣體。", col: "strike a plasma／plasma power", ex: "The plasma did not strike, so the tool raised an alarm.", exZh: "電漿沒有點燃，所以機台發出警報。", core: true },
    { en: "etch", m: "/ɛtʃ/", zh: "蝕刻", d: "把沒被遮住的材料去除，留下想要的圖案。", col: "etch rate／a dry etch", ex: "We etch the oxide and stop on the silicon below.", exZh: "我們蝕刻氧化層，停在下方的矽上。", core: true },
    { en: "selectivity", m: "/sɪˌlɛkˈtɪvəti/", zh: "選擇比", d: "兩種材料蝕刻速率的比值，越大越不傷到另一種。", col: "high selectivity to resist", ex: "Higher selectivity means we lose less of the mask.", exZh: "選擇比越高，遮罩損失就越少。", core: true },
    { en: "anisotropic", m: "/ˌænˌaɪsəˈtrɑːpɪk/", zh: "非等向性的", d: "各方向蝕刻速率不同，往下比往旁邊快很多。", col: "an anisotropic etch", ex: "An anisotropic etch gives us straight vertical walls.", exZh: "非等向性蝕刻讓我們得到筆直的側壁。", core: true },
    { en: "aspect ratio", m: "/ˈæspɛkt ˌreɪʃioʊ/", zh: "深寬比", d: "孔或溝槽的深度除以開口寬度。", col: "a high aspect ratio／an aspect ratio of 60 to 1", ex: "It is hard to fill holes with a high aspect ratio.", exZh: "深寬比高的孔很難填滿。", core: true },
    { en: "uniformity", m: "/ˌjuːnəˈfɔːrməti/", zh: "均勻度", d: "整片晶圓各處厚度或速率的一致程度。", col: "within-wafer uniformity", ex: "Film uniformity got worse after we replaced the showerhead.", exZh: "換了噴淋頭之後，薄膜均勻度變差了。", core: true },
    { en: "chamber", m: "/ˈtʃeɪmbɚ/", zh: "腔體、反應室", d: "晶圓進行製程的密閉空間，通常抽成真空。", col: "clean the chamber／chamber pressure", ex: "Chamber B is down for cleaning until this afternoon.", exZh: "B 腔體停機清潔，要到今天下午才恢復。", core: true },
    { en: "precursor", m: "/priːˈkɝːsɚ/", zh: "前驅物", d: "送進腔體、反應後形成薄膜的化學原料。", col: "a precursor gas／precursor delivery", ex: "The precursor reacts only with the surface, not with itself.", exZh: "這種前驅物只和表面反應，不和自己反應。" },
    { en: "sputtering", m: "/ˈspʌtɚɪŋ/", zh: "濺鍍", d: "用離子撞擊靶材，打出原子來鍍膜的 PVD 方法。", col: "a sputtering target", ex: "Sputtering uses argon ions to knock atoms off the target.", exZh: "濺鍍用氬離子把靶材上的原子撞下來。" },
    { en: "step coverage", m: "/ˈstɛp ˌkʌvərɪdʒ/", zh: "階梯覆蓋率", d: "側壁或底部膜厚與頂部膜厚的比值。", col: "poor step coverage", ex: "Poor step coverage leaves the bottom of the hole too thin.", exZh: "階梯覆蓋率不佳，孔底的膜就會太薄。" },
    { en: "conformal", m: "/kənˈfɔːrməl/", zh: "保形的", d: "順著表面起伏、各處厚度都一樣的。", col: "a conformal film", ex: "We need a conformal liner inside the trench.", exZh: "我們需要在溝槽內鋪一層保形的襯墊層。" },
    { en: "self-limiting", m: "/ˌsɛlf ˈlɪmɪtɪŋ/", zh: "自我限制的", d: "表面位置用完就自動停止的反應特性，是 ALD 的關鍵。", col: "a self-limiting reaction", ex: "The reaction is self-limiting, so extra gas adds no extra thickness.", exZh: "這個反應會自我限制，多通氣體也不會變厚。" },
    { en: "purge", m: "/pɝːdʒ/", zh: "吹淨", d: "用惰性氣體把殘留的反應氣體帶出腔體。", col: "a nitrogen purge／purge the line", ex: "Purge the chamber before you send in the second gas.", exZh: "通入第二種氣體之前，先把腔體吹淨。" },
    { en: "isotropic", m: "/ˌaɪsəˈtrɑːpɪk/", zh: "等向性的", d: "各方向速率相同；蝕刻時會往側邊挖。", col: "an isotropic wet etch", ex: "Most wet etches of silicon oxide are isotropic.", exZh: "氧化矽的濕式蝕刻大多是等向性的。" },
    { en: "undercut", m: "/ˈʌndɚˌkʌt/", zh: "側向侵蝕、底切", d: "遮罩下方被往旁邊挖掉的部分。", col: "undercut below the mask", ex: "Too much undercut makes the line narrower than planned.", exZh: "底切太多，線就會比預期更窄。" },
    { en: "reactive ion etching", m: "/riˈæktɪv ˈaɪən ˌɛtʃɪŋ/", zh: "反應性離子蝕刻（RIE）", d: "結合化學反應與離子撞擊的電漿蝕刻。", col: "an RIE process", ex: "Reactive ion etching combines chemistry with ion energy.", exZh: "反應性離子蝕刻結合了化學反應與離子能量。" },
    { en: "ion bombardment", m: "/ˈaɪən bɑːmˈbɑːrdmənt/", zh: "離子轟擊", d: "離子被電場加速、垂直撞擊晶圓表面。", col: "ion bombardment energy", ex: "Ion bombardment speeds up etching at the bottom of the hole.", exZh: "離子轟擊會加快孔底的蝕刻。" },
    { en: "endpoint detection", m: "/ˈɛndˌpɔɪnt dɪˌtɛkʃən/", zh: "終點偵測", d: "監測光譜等訊號，判斷目標層是否已經挖完。", col: "an endpoint signal", ex: "Endpoint detection tells the tool when to stop.", exZh: "終點偵測會告訴機台什麼時候該停。" },
    { en: "hard mask", m: "/ˈhɑːrd mæsk/", zh: "硬遮罩", d: "比光阻耐蝕刻的薄膜遮罩，用於深孔或薄光阻製程。", col: "open the hard mask", ex: "The resist is too thin, so we transfer the pattern to a hard mask.", exZh: "光阻太薄，所以我們先把圖案轉移到硬遮罩上。" }
  ],
  parse: {
    src: "Process spec｜蝕刻機台異常處置",
    en: "If the etch rate drifts by more than five percent, hold the lot, run a chamber clean, and verify uniformity on a monitor wafer before releasing the tool.",
    chunks: [
      { en: "If ", zh: "如果", role: "connector" },
      { en: "the etch rate ", zh: "蝕刻速率", role: "subject" },
      { en: "drifts by more than five percent, ", zh: "漂移超過 5%，", role: "verb" },
      { en: "hold ", zh: "扣住", role: "verb" },
      { en: "the lot, ", zh: "這批貨，", role: "object" },
      { en: "run ", zh: "執行", role: "verb" },
      { en: "a chamber clean, ", zh: "腔體清潔，", role: "object" },
      { en: "and ", zh: "並且", role: "connector" },
      { en: "verify ", zh: "確認", role: "verb" },
      { en: "uniformity ", zh: "均勻度", role: "object" },
      { en: "on a monitor wafer ", zh: "用監控片", role: "modifier" },
      { en: "before releasing the tool.", zh: "在放行機台之前", role: "modifier" }
    ],
    zh: "如果蝕刻速率漂移超過 5%，請扣住這批貨、執行腔體清潔，並用監控片確認均勻度，之後才能放行機台。",
    tip: "處置規範常用「If 條件, 動作一, 動作二, and 動作三」。逗號後面直接是原形動詞，代表命令句，主詞是看文件的你。drift 在第 3 集是載子的「漂移」，這裡是機台數值慢慢偏掉。"
  },
  dialog: [
    { who: "Leo", en: "Mia, we have to coat the inside of a very deep hole. Which method would you choose?", zh: "Mia，我們要在一個很深的孔內壁鍍膜，你會選哪種方法？" },
    { who: "Mia", en: "Not PVD. The metal would pile up at the top and never reach the bottom.", zh: "不選 PVD，金屬會堆在洞口，到不了底部。" },
    { who: "Leo", en: "Good. What about CVD or ALD?", zh: "很好。那 CVD 或 ALD 呢？" },
    { who: "Mia", en: "With such a high aspect ratio, I'd go with ALD. It grows about one angstrom per cycle.", zh: "深寬比這麼高，我會選 ALD。它每個循環大約長 1 埃。" },
    { who: "Leo", en: "Right, slow but even. Now, how do we make the hole in the first place?", zh: "對，慢但是均勻。那這個孔一開始是怎麼挖出來的？" },
    { who: "Mia", en: "With a plasma etch. It has to be anisotropic, or the walls won't be straight.", zh: "用電漿蝕刻，而且必須是非等向性的，不然側壁不會直。" },
    { who: "Leo", en: "And what happens if the selectivity is too low?", zh: "如果選擇比太低會怎樣？" },
    { who: "Mia", en: "The mask disappears before we reach the bottom.", zh: "還沒挖到底，遮罩就不見了。" },
    { who: "Leo", en: "Exactly. By the way, chamber two is showing poor uniformity at the wafer edge.", zh: "正是。對了，二號腔體在晶圓邊緣的均勻度不太好。" },
    { who: "Mia", en: "I'll run a monitor wafer and send you the map before lunch.", zh: "我來跑一片監控片，午餐前把分布圖寄給你。" }
  ],
  drill: [
    { s: "The ____ rate is ten nanometers per minute, so we need five minutes.", a: ["deposition", "dep", "growth"], zh: "沉積速率是每分鐘 10 奈米，所以需要五分鐘。", hint: "deposit 的名詞" },
    { s: "We measured the thickness of the thin ____ at nine points.", a: ["film"], zh: "我們在九個點量測薄膜的厚度。", hint: "也是「底片、電影」" },
    { s: "Each ____ cycle has two gas pulses and two purges.", a: ["ALD"], zh: "每個原子層沉積循環有兩次通氣和兩次吹淨。", hint: "逐層生長的縮寫" },
    { s: "Sputtering is a common type of ____.", a: ["PVD", "physical vapor deposition"], zh: "濺鍍是一種常見的物理氣相沉積。", hint: "P 是 physical" },
    { s: "Wait until the ____ is stable before you start the timer.", a: ["plasma"], zh: "等電漿穩定之後再開始計時。", hint: "游離的氣體" },
    { s: "The ____ to photoresist is five to one.", a: ["selectivity", "etch selectivity"], zh: "對光阻的選擇比是五比一。", hint: "select 的名詞形" },
    { s: "This ____ removes nitride but leaves the oxide alone.", a: ["etch", "process"], zh: "這道蝕刻會去除氮化矽，但不傷到氧化層。", hint: "挖掉材料，四個字母" },
    { s: "The hole is 100 nm wide and 6 microns deep, so the aspect ____ is 60 to 1.", a: ["ratio"], zh: "孔寬 100 奈米、深 6 微米，所以深寬比是 60 比 1。", hint: "比值" },
    { s: "Please vent the ____ and check for flakes.", a: ["chamber"], zh: "請把腔體破真空，檢查有沒有剝落的碎屑。", hint: "密閉的反應空間" },
    { s: "The edge is thicker than the center, so ____ is poor.", a: ["uniformity", "the uniformity", "thickness uniformity", "film uniformity"], zh: "邊緣比中心厚，所以均勻度不好。", hint: "uniform 的名詞" }
  ],
  practice: {
    intro: "你要替一道深孔製程寫初步的條件表：先長膜，再蝕刻。以下數字是為了練習設定的，ALD 生長量取氧化鋁（TMA 加水）常見的每循環 0.11 nm。",
    items: [
      { q: "ALD 每個循環長 0.11 nm，要長到至少 5 nm，最少需要幾個完整循環？", a: 46, tol: 0.1, hint: "5 除以 0.11，不能只做半個循環，所以無條件進位。", explain: R`$5/0.11=45.5$，進位成 46 個循環。每循環還不到一個原子層的厚度，因為前驅物分子的體積會擋住旁邊的反應位置。` },
      { q: "要蝕刻 400 nm 的氧化層，另加 20% 的過蝕刻。氧化層對光阻的選擇比是 5:1，光阻會被吃掉幾 nm？", a: 96, tol: 0.5, hint: "先算等效的氧化層蝕刻量 400 × 1.2，再除以 5。", explain: R`$400\times1.2/5=96$ nm。光阻必須比這個厚度更厚，還要留安全餘裕。` },
      { q: R`某蝕刻的垂直速率是 120 nm/min，側向速率是 6 nm/min。用 $A=1-r_{\mathrm{lateral}}/r_{\mathrm{vertical}}$，非等向性 $A$ 是多少？`, a: 0.95, tol: 0.002, hint: "先算側向除以垂直。", explain: R`$1-6/120=0.95$。$A=1$ 是完全垂直，$A=0$ 是各方向一樣快的等向性蝕刻。` },
      { q: "一個孔的開口寬 100 nm、深 6 µm。深寬比是多少（幾比 1）？", a: 60, tol: 0.1, hint: "先統一單位：6 µm 等於 6000 nm。", explain: R`$6000/100=60$，寫成 60:1，唸 sixty to one。同比例放大：吸管直徑 6 mm，就要有 36 cm 長，而且整根都要一樣直。` }
    ]
  },
  notes: [
    { h: "三種長膜法：噴漆、結霜、排磁磚", b: "<table><tr><th>方法</th><th>怎麼長</th><th>比喻</th><th>強項與弱點</th></tr><tr><td>PVD</td><td>把靶材的原子打出來，飛到晶圓上</td><td>噴漆</td><td>適合金屬；深孔內壁鍍不均</td></tr><tr><td>CVD</td><td>氣體在表面起化學反應</td><td>玻璃上結霜</td><td>速度快、材料多；極深的孔仍會不均</td></tr><tr><td>ALD</td><td>兩種氣體輪流進來，每次只反應到表面滿為止</td><td>一次貼一層磁磚</td><td>厚度準、保形；速度慢</td></tr></table>" },
    { h: "ALD 為什麼能控制到 0.1 奈米", b: "<p>一個循環有四步：<b>dose A → purge → dose B → purge</b>。A 只會黏在表面空著的位置，位置滿了就停，這叫 <b>self-limiting</b>。多通幾秒也不會變厚，所以膜厚只看循環數。</p><p>以氧化鋁為例，每循環約 0.11 nm（1.1 埃）。想要 5 nm，做 46 個循環就到了。常見誤解是「一個循環剛好一層原子」，實際上通常不到一層。</p>" },
    { h: "電漿蝕刻：化學負責溶，離子負責指方向", b: "<p>電漿裡有兩種主角。<b>自由基</b>不帶電，四處亂飛，負責化學反應，天生是等向性的。<b>離子</b>帶電，被電場加速後垂直往下撞，讓底部反應得更快。</p><p>同時，側壁會蓋上一層薄薄的保護膜，離子撞不到側壁，保護膜就留著。底部快、側壁慢，挖出來就直。比喻：化學是水，離子是往下沖的水柱，側壁貼了防水膠帶。</p>" },
    { h: "蝕刻四個成績單數字", b: R`<ul><li><b>etch rate</b>：每分鐘挖幾奈米，決定產能。</li><li><b>selectivity</b>：$S=r_{\mathrm{target}}/r_{\mathrm{mask}}$，決定遮罩撐不撐得住。</li><li><b>anisotropy</b>：$A=1-r_{\mathrm{lateral}}/r_{\mathrm{vertical}}$，決定側壁直不直。</li><li><b>uniformity</b>：常用 $\dfrac{\max-\min}{\max+\min}$，越小越好。例如最快 103、最慢 97 nm/min，就是 3%。</li></ul><p>四個數字常互相拉扯：離子能量開大，側壁更直，但遮罩也掉得更快。</p>` },
    { h: "深寬比：3D NAND 的挑戰", b: "<p>3D NAND 要在堆疊上百層的薄膜中一次挖到底。128 層產品的孔約 100 nm 寬、5 到 6 µm 深，深寬比約 50 到 60。</p><p>孔越深，反應氣體越難進去、產物越難出來，蝕刻速率會跟著變慢，英文叫 <b>aspect-ratio-dependent etching</b>（ARDE）。所以深孔的配方常常要分段調整。</p>" },
    { h: "常見誤解：uniformity 3% 是好還是壞", b: "<p>數值本身是「不均勻的程度」，所以<b>越小越好</b>。但英文習慣說 <i>good uniformity</i> 或 <i>poor uniformity</i>，不說 high 或 low，以免誤會。</p><p>報數字時要說清楚範圍：<b>within-wafer</b>（同一片內）、<b>wafer-to-wafer</b>（片與片）、<b>lot-to-lot</b>（批與批）。例句：<i>Within-wafer uniformity is three percent.</i></p>" },
    { h: "英文用法與易混淆字", b: "<ul><li><b>selectivity to</b>：介系詞用 to，<i>oxide selectivity to resist</i> 是「蝕刻氧化層時，對光阻的選擇比」。</li><li><b>anisotropic</b> 與 <b>isotropic</b>：字首 an- 表示「不」。isotropic 是各方向相同，anisotropic 是各方向不同。</li><li><b>etch</b> 與 <b>strip</b>：etch 是挖出圖案，strip 是把整層（常指光阻）去掉。</li><li><b>deposit</b> 與 <b>deposition</b>：動詞重音在 pos /dɪˈpɑːzɪt/，名詞重音在 zi /ˌdɛpəˈzɪʃən/。</li><li><b>60:1</b> 唸 <i>sixty to one</i>，不唸 sixty colon one。</li></ul>" }
  ],
  quiz: [
    { q: "Which method grows a film one self-limiting cycle at a time?", o: ["PVD", "CMP", "Wet etch", "ALD"], a: 3, w: "ALD 交替通入兩種前驅物，表面位置用完反應就停，膜厚由循環數決定。" },
    { q: "蝕刻的側向速率等於垂直速率時，非等向性 A 等於多少？", o: ["1", "0", "0.5", "−1"], a: 1, w: "$A=1-1=0$，也就是等向性蝕刻，會在遮罩下方挖出底切。" },
    { q: "“The etch has high selectivity to resist.” 這句話的意思是？", o: ["光阻消耗得很少", "光阻很快就被吃掉", "只能蝕刻光阻", "光阻的解析度很高"], a: 0, w: "high selectivity to resist 表示目標材料挖得快、光阻挖得慢，光阻撐得住。" },
    { q: "Why does ion bombardment help make vertical walls?", o: ["Ions cool the wafer", "Ions remove the vacuum", "Ions hit the bottom much more than the sidewalls", "Ions make the film thicker"], a: 2, w: "離子被電場加速，幾乎垂直往下撞，底部反應變快，側壁受影響較小。" },
    { q: "A hole is 50 nm wide and 2 µm deep. What is its aspect ratio?", o: ["4:1", "25:1", "40:1", "100:1"], a: 2, w: "2 µm＝2000 nm，2000/50＝40。先統一單位再相除。" },
    { q: "Choose the best word: “We cleaned the ____ because particles were falling on the wafers.”", o: ["chamber", "aspect ratio", "selectivity", "uniformity"], a: 0, w: "chamber 是製程腔體，內壁的膜累積太厚會剝落成微粒。其他三個是數值，不能清潔。" },
    { q: "要在深寬比很高的孔內鍍一層厚度一致的薄膜，最合適的方法是？", o: ["濺鍍（PVD）", "旋轉塗佈", "蒸鍍", "ALD"], a: 3, w: "ALD 靠表面自我限制的反應成膜，保形性最好。濺鍍和蒸鍍的原子直線飛行，容易堆在洞口。" },
    { q: "“Within-wafer uniformity is three percent.” 它描述的是？", o: ["整批貨有 3% 報廢", "同一片晶圓上各點的差異程度", "這週機台停機 3%", "晶圓面積縮小了 3%"], a: 1, w: "within-wafer 指同一片之內；片與片之間的差異叫 wafer-to-wafer。" }
  ],
  next: "圖案挖好了，還要改變矽的導電性、拉上金屬線。下一集看離子怎麼射進矽裡、銅線怎麼鑲進溝槽，再學會 anneal、CMP 和 damascene。",
  refs: [
    { t: "Wikipedia: Atomic layer deposition（每循環生長量、自我限制反應）", url: "https://en.wikipedia.org/wiki/Atomic_layer_deposition" },
    { t: "KTH IH2655 Lecture 7: Etching（選擇比、非等向性、均勻度定義）", url: "https://www.kth.se/social/upload/510f795cf276544e1ddda13f/Lecture%207%20Etching.pdf" },
    { t: "Semiconductor Digest（3D NAND 記憶孔約 100 nm 寬、5–6 µm 深，深寬比 50–60:1）", url: "https://semiconductor-digest.com/?p=27455" },
    { t: "Semiconductor Engineering: Cryogenic Etch, A Key Enabler Of 3D NAND", url: "https://semiengineering.com/cryogenic-etch-a-key-enabler-of-3d-nand/" }
  ]
},
// ---------------------------------------------------------- EP9
  {
    no: 9, id: "u09", phase: 4, tier: "D 半導體製程｜摻雜與導線",
    title: "佈植、退火與銅導線：讓電流有路可走",
    hook: "把硼離子以 100 keV 打進矽晶圓，它會停在多深的地方？打完之後，晶圓為什麼還要再加熱一次？",
    goals: [
      "能用投影射程 Rp 與 ΔRp 估算佈植的峰值濃度與接面深度",
      "能算出一條銅導線的電阻，並說明阻障層為什麼會讓電阻變大",
      "能用英文說出從佈植、退火到銅鑲嵌與 CMP 的流程"
    ],
    tags: "離子佈植、退火、熱預算、CMP、銅導線、鑲嵌",
    status: "planned", estDur: "約 9 分鐘", segWord: "小節",
    sections: [
      { t: 0, title: "情境考題：Did the wafers get annealed?" },
      { t: 55, title: "離子佈植：用電壓決定深度、用劑量決定數量" },
      { t: 130, title: "退火：修好晶格，讓摻質上工" },
      { t: 200, title: "熱預算：每一次加熱都在花額度" },
      { t: 265, title: "銅鑲嵌：先挖溝，再填銅" },
      { t: 340, title: "CMP：把多餘的銅磨平" },
      { t: 410, title: "讀懂真英文：一句製程說明" },
      { t: 475, title: "回想測驗與重聽" }
    ],
    formula: R`N(x)=\frac{Q}{\sqrt{2\pi}\,\Delta R_p}\exp\!\left[-\frac{(x-R_p)^2}{2\,\Delta R_p^{2}}\right],\qquad R=\rho\,\frac{L}{A}`,
    pre: [
      { q: "佈植時想讓離子停得更深，要調哪一個參數？", a: "加速能量（單位 keV）。能量越高，投影射程越深；劑量只決定打進去的離子有幾顆。" },
      { q: "剛佈植完的晶圓，摻質為什麼幾乎還不能提供載子？", a: "多數摻質原子卡在晶格的縫隙裡，晶格也被撞亂。退火後摻質坐進矽原子的位置，才會貢獻電子或電洞。" },
      { q: "晶片裡的銅線是像鋁線那樣「蝕刻」出來的嗎？", a: "不是。銅很難用電漿蝕刻，所以先在介電層挖出溝槽，填滿銅，再用 CMP 把表面多餘的銅磨掉，這就是鑲嵌製程。" }
    ],
    terms: [
      { en: "ion implantation", m: "/ˈaɪən ˌɪmplænˈteɪʃən/", zh: "離子佈植", d: "把摻質離子加速後打進晶圓，控制摻雜的深度與數量。", col: "perform ion implantation", ex: "Ion implantation lets us control both the depth and the amount of dopant.", exZh: "離子佈植讓我們同時控制摻質的深度與數量。", core: true },
      { en: "dose", m: "/doʊs/", zh: "劑量", d: "每平方公分打進幾顆離子，單位是 ions/cm²。", col: "a dose of 1E15 per square centimeter", ex: "Please double-check the implant dose before you release this lot.", exZh: "放行這批貨之前，請再確認一次佈植劑量。", core: true },
      { en: "anneal", m: "/əˈniːl/", zh: "退火", d: "加熱晶圓以修復晶格，並讓摻質進入晶格位置。", col: "anneal the wafer", ex: "The spike anneal lasts only a few seconds, but it matters a lot.", exZh: "尖峰退火只有幾秒鐘，影響卻很大。", core: true },
      { en: "activation", m: "/ˌæktɪˈveɪʃən/", zh: "活化", d: "摻質坐進矽的晶格位置，開始提供電子或電洞。", col: "dopant activation", ex: "Low activation shows up as high sheet resistance in our monitor wafers.", exZh: "活化不足時，監控片會量到偏高的片電阻。", core: true },
      { en: "thermal budget", m: "/ˈθɝːməl ˈbʌdʒɪt/", zh: "熱預算", d: "製程能容許的總受熱量，由溫度與時間共同決定。", col: "stay within the thermal budget", ex: "We cannot add another furnace step without exceeding the thermal budget.", exZh: "再加一道爐管步驟，就會超過熱預算。", core: true },
      { en: "CMP", m: "唸字母 C-M-P（chemical mechanical planarization）", zh: "化學機械研磨", d: "用研磨液的化學作用加上機械摩擦，把表面磨平。", col: "run a copper CMP step", ex: "After CMP, the wafer surface should be flat enough for the next exposure.", exZh: "CMP 之後，晶圓表面要平到可以做下一次曝光。", core: true },
      { en: "slurry", m: "/ˈslɝːi/", zh: "研磨液", d: "含有奈米磨粒與化學藥劑的液體，供 CMP 使用。", col: "slurry flow rate", ex: "The removal rate dropped because the slurry flow was too low.", exZh: "研磨液流量太低，所以移除速率下降了。", core: true },
      { en: "planarization", m: "/ˌpleɪnərəˈzeɪʃən/", zh: "平坦化", d: "把高低起伏的表面變平，讓下一層能準確對焦。", col: "global planarization", ex: "Good planarization keeps the whole exposure field within the depth of focus.", exZh: "平坦化做得好，整個曝光區才會落在焦深之內。", core: true },
      { en: "interconnect", m: "/ˈɪntɚkəˌnɛkt/", zh: "金屬導線；內連線", d: "把電晶體彼此連起來的多層金屬線路。", col: "copper interconnect", ex: "At small dimensions, interconnect delay can limit the speed of the chip.", exZh: "尺寸很小時，導線延遲可能會限制晶片速度。", core: true },
      { en: "via", m: "/ˈvaɪə/", zh: "導通孔", d: "連接上下兩層金屬線的垂直金屬孔。", col: "a via between metal layers", ex: "One open via can kill the entire circuit block.", exZh: "只要一個導通孔斷路，整個電路區塊就壞了。", core: true },
      { en: "damascene", m: "/ˌdæməˈsiːn/", zh: "鑲嵌製程", d: "先在介電層刻出溝槽，再填金屬並磨平的做法。", col: "dual damascene process", ex: "The dual damascene flow fills the trench and the via in one step.", exZh: "雙鑲嵌流程一次填滿溝槽與導通孔。", core: true },
      { en: "barrier layer", m: "/ˈbæriɚ ˈleɪɚ/", zh: "阻障層", d: "包住銅的薄層，擋住銅原子擴散到周圍材料。", col: "deposit a barrier layer", ex: "A thinner barrier layer leaves more room for copper in the trench.", exZh: "阻障層越薄，溝槽裡留給銅的空間就越多。", core: true },
      { en: "beam current", m: "/biːm ˈkɝːənt/", zh: "離子束電流", d: "每秒打到晶圓的電荷量，越大則佈植越快。", col: "raise the beam current", ex: "A higher beam current shortens the implant time for high-dose steps.", exZh: "離子束電流越大，高劑量步驟的佈植時間越短。" },
      { en: "projected range", m: "/prəˈdʒɛktɪd reɪndʒ/", zh: "投影射程", d: "離子停下來的平均垂直深度，記作 Rp。", col: "projected range of boron", ex: "The projected range increases as we raise the implant energy.", exZh: "佈植能量提高，投影射程就變深。" },
      { en: "straggle", m: "/ˈstræɡəl/", zh: "射程離散", d: "離子深度分布的標準差，記作 ΔRp。", col: "projected straggle", ex: "Boron has a larger straggle than arsenic at the same energy.", exZh: "能量相同時，硼的射程離散比砷大。" },
      { en: "channeling", m: "/ˈtʃænəlɪŋ/", zh: "通道效應", d: "離子沿著晶格的空隙前進，跑得比預期深。", col: "suppress channeling", ex: "We tilt the wafer by a few degrees to suppress channeling.", exZh: "我們把晶圓傾斜幾度來抑制通道效應。" },
      { en: "lattice damage", m: "/ˈlætɪs ˈdæmɪdʒ/", zh: "晶格損傷", d: "離子撞開矽原子，造成晶體排列混亂。", col: "repair lattice damage", ex: "Heavy ions cause more lattice damage than light ions do.", exZh: "重離子造成的晶格損傷比輕離子多。" },
      { en: "rapid thermal anneal", m: "/ˈræpɪd ˈθɝːməl əˈniːl/，縮寫 RTA 唸字母", zh: "快速熱退火", d: "以秒為單位快速升降溫的退火，減少摻質擴散。", col: "run a rapid thermal anneal", ex: "A rapid thermal anneal activates dopants while limiting how far they spread.", exZh: "快速熱退火能活化摻質，又限制擴散的距離。" },
      { en: "seed layer", m: "/siːd ˈleɪɚ/", zh: "晶種層", d: "電鍍前先鋪上的薄銅，讓電流能均勻導通。", col: "copper seed layer", ex: "A gap in the seed layer leads to voids after plating.", exZh: "晶種層有缺口，電鍍後就會出現孔洞。" },
      { en: "electroplating", m: "/ɪˈlɛktroʊˌpleɪtɪŋ/", zh: "電鍍", d: "通電讓溶液中的銅離子沉積，填滿溝槽。", col: "copper electroplating", ex: "Copper electroplating fills narrow trenches from the bottom up.", exZh: "銅電鍍會由下往上填滿狹窄的溝槽。" },
      { en: "overburden", m: "/ˈoʊvɚˌbɝːdən/", zh: "表面多餘的銅", d: "填滿溝槽後留在表面、要靠 CMP 移除的金屬。", col: "remove the copper overburden", ex: "The first platen removes most of the copper overburden quickly.", exZh: "第一個研磨盤會快速移除大部分多餘的銅。" },
      { en: "dishing", m: "/ˈdɪʃɪŋ/", zh: "碟形凹陷", d: "寬銅線被磨過頭，中央凹下去像碟子。", col: "minimize dishing", ex: "Wide copper lines suffer more dishing than narrow ones.", exZh: "寬銅線的碟形凹陷比窄線嚴重。" },
      { en: "low-k dielectric", m: "/loʊ keɪ ˌdaɪəˈlɛktrɪk/", zh: "低介電常數材料", d: "介電常數比二氧化矽低的絕緣層，可減少線間電容。", col: "a porous low-k dielectric", ex: "Porous low-k dielectrics are fragile, so we polish them gently.", exZh: "多孔的低介電材料很脆弱，所以研磨力道要輕。" },
      { en: "RC delay", m: "/ˌɑːr ˈsiː dɪˈleɪ/", zh: "RC 延遲", d: "導線電阻與電容相乘造成的訊號延遲。", col: "reduce RC delay", ex: "Switching from aluminum to copper helped reduce RC delay.", exZh: "從鋁換成銅，有助於降低 RC 延遲。" }
    ],
    practice: {
      intro: "硼以 100 keV 打進矽：查表得 Rp = 0.2887 µm、ΔRp = 0.0669 µm（BYU 無塵室射程表）。銅的電阻率用塊材值 1.68×10⁻⁸ Ω·m。深度分布一律用高斯近似。",
      items: [
        { q: "硼、100 keV、劑量 1×10¹⁵ cm⁻²。峰值濃度是多少？以 10¹⁹ cm⁻³ 為單位作答。", a: 5.96, tol: 0.06, scale: 1e19, hint: R`峰值在 $x=R_p$：$N_p=\dfrac{Q}{\sqrt{2\pi}\,\Delta R_p}$，記得把 µm 換成 cm。`, explain: R`$N_p=\dfrac{10^{15}}{2.507\times 6.69\times10^{-6}}\approx 5.96\times10^{19}\ \text{cm}^{-3}$。` },
        { q: "同樣的硼與能量，劑量改成 1×10¹³ cm⁻²，打進濃度 1×10¹⁵ cm⁻³ 的 n 型矽。退火前，較深那一側的接面在幾 µm？", a: 0.528, tol: 0.005, hint: R`接面處佈植濃度等於基板濃度：$x_j=R_p+\Delta R_p\sqrt{2\ln(N_p/N_B)}$。`, explain: R`$N_p\approx5.96\times10^{17}$，$\ln(596)\approx6.39$，$x_j=0.2887+0.0669\times\sqrt{12.78}\approx0.528$ µm。實際退火後還會再擴散得更深。` },
        { q: "一條銅線長 100 µm、寬 50 nm、厚 100 nm，電阻是多少 Ω？", a: 336, tol: 3, hint: R`$R=\rho L/A$，$A=50\ \text{nm}\times100\ \text{nm}=5\times10^{-15}\ \text{m}^2$。`, explain: R`$R=\dfrac{1.68\times10^{-8}\times 100\times10^{-6}}{5\times10^{-15}}=336\ \Omega$。真實窄線的電阻率比塊材高，電阻會更大。` },
        { q: "溝槽寬 30 nm、深 60 nm，兩側與底部各鋪 3 nm 阻障層，剩下的空間填銅。假設阻障層不導電，電阻比「整個溝槽都是銅」增加幾 %？", a: 31.6, tol: 0.3, hint: "先算銅剩下的截面積：寬少 6 nm，深少 3 nm。電阻與面積成反比。", explain: R`銅面積 $24\times57=1368\ \text{nm}^2$，原本 $1800\ \text{nm}^2$。$1800/1368-1\approx31.6\%$。` }
      ]
    },
    notes: [
      { h: "佈植像射箭：能量管深度，劑量管箭數", b: R`離子進入矽之後不斷碰撞，停下來的深度有快有慢，大致是一個鐘形分布。中心叫 projected range（$R_p$），寬度叫 straggle（$\Delta R_p$）。同樣是 100 keV，硼約停在 0.289 µm，磷約 0.123 µm，砷約 0.058 µm：<b>越重的離子停得越淺</b>。劑量除以電流就是時間：300 mm 晶圓、1×10¹⁵ cm⁻²、10 mA 的單電荷離子束，理想狀況只要約 11 秒。` },
      { h: "常見誤解：打進去就算摻雜完成", b: R`剛佈植完，摻質多半卡在晶格縫隙，晶格也被撞壞。退火（anneal）做兩件事：<b>修復晶格損傷</b>與<b>活化摻質</b>。但加熱也會讓摻質擴散，擴散距離大約正比於 $\sqrt{Dt}$，而擴散係數 $D$ 隨溫度急遽上升。所以先進製程偏好「高溫、極短時間」的退火。` },
      { h: "熱預算是一本共用的帳", b: "thermal budget 說的是整個流程能承受多少「溫度 × 時間」。每一道高溫步驟都在花同一本帳：前面做好的淺接面、後面的銅導線與低介電材料，都怕太熱。這也是高溫的佈植退火排在前段（front end of line），銅導線排在後段（back end of line）的原因。" },
      { h: "銅線為什麼用「鑲嵌」", b: "銅的蝕刻產物不容易揮發，很難像鋁那樣用電漿蝕刻，所以流程反過來：<b>挖溝 → 鋪阻障層 → 鋪晶種層 → 電鍍填銅 → CMP 磨平</b>。阻障層不能省，因為銅擴散到矽裡會形成深能階陷阱，讓元件變差。dual damascene 則是溝槽與導通孔一起填。銅導線在 1997 年由 IBM 率先發表。" },
      { h: "線越細，阻障層越貴", b: R`導線的寬與厚都減半，截面積剩四分之一，同樣長度的電阻變成 4 倍。阻障層又占掉固定厚度：30 nm 寬、60 nm 深的溝槽，鋪 3 nm 阻障層後，銅只剩 76% 的面積。當線寬接近電子在銅裡的平均自由程（室溫約 39 nm，<a href="https://link.aps.org/accepted/10.1103/PhysRevB.84.235423" target="_blank" rel="noopener">資料</a>），表面與晶界散射還會再把電阻率往上推。` },
      { h: "英文用法：dose、energy、anneal 怎麼搭", b: "<b>at</b> 接能量，<b>to / with a dose of</b> 接劑量：<i>We implant boron at 100 keV with a dose of 1E15.</i> 現場把 1×10¹⁵ 唸成 “one E fifteen”。anneal 可以當動詞（<i>anneal the wafers</i>），也可以當名詞（<i>a ten-second anneal</i>）。via 有兩種唸法，/ˈvaɪə/ 與 /ˈviːə/ 都聽得到。" },
      { h: "易混淆字對照", b: "<b>dose</b>（每單位面積的顆數，cm⁻²）≠ <b>concentration</b>（每單位體積的顆數，cm⁻³）。<b>via</b>（連接金屬層與金屬層）≠ <b>contact</b>（連接電晶體與第一層金屬）。<b>polishing</b> 是動作，<b>planarization</b> 是目的；CMP 的 P 兩種說法都有人用。" }
    ],
    parse: {
      src: "Process description（製程說明）",
      en: "After the trench is etched, a thin barrier layer is deposited to keep copper from diffusing into the dielectric, and the excess metal is then removed by CMP to planarize the surface.",
      chunks: [
        { en: "After the trench is etched, ", zh: "溝槽蝕刻完成之後，", role: "modifier" },
        { en: "a thin barrier layer ", zh: "一層薄薄的阻障層", role: "subject" },
        { en: "is deposited ", zh: "會被沉積上去", role: "verb" },
        { en: "to keep copper from diffusing into the dielectric, ", zh: "用來阻止銅擴散到介電層，", role: "modifier" },
        { en: "and ", zh: "接著", role: "connector" },
        { en: "the excess metal ", zh: "多餘的金屬", role: "subject" },
        { en: "is then removed ", zh: "會被移除", role: "verb" },
        { en: "by CMP ", zh: "用 CMP", role: "modifier" },
        { en: "to planarize the surface.", zh: "把表面磨平。", role: "modifier" }
      ],
      zh: "溝槽蝕刻完成之後，會沉積一層薄薄的阻障層，防止銅擴散到介電層；接著用 CMP 移除多餘的金屬，把表面磨平。",
      tip: "製程文件大量使用被動語態，因為重點是「晶圓發生了什麼事」。先抓 is deposited、is removed 兩個動詞，再看 to 後面的目的。keep A from doing B 是「不讓 A 做 B」。"
    },
    dialog: [
      { who: "Leo", en: "Morning, Mia. Lot 27 just came out of ion implantation. What's next?", zh: "早安，Mia。27 號批剛做完離子佈植，下一步是什麼？" },
      { who: "Mia", en: "It needs an anneal, right? The dopants aren't active yet.", zh: "要做退火對吧？摻質還沒活化。" },
      { who: "Leo", en: "Exactly. So why don't we just leave it in the furnace for an hour?", zh: "沒錯。那為什麼不乾脆在爐管裡放一個小時？" },
      { who: "Mia", en: "Because that would blow the thermal budget, and the junction would get too deep.", zh: "因為那樣會超出熱預算，接面也會變得太深。" },
      { who: "Leo", en: "Nice. Now, the copper lots. The line resistance is running high today.", zh: "很好。再來看銅導線那幾批，今天的線電阻偏高。" },
      { who: "Mia", en: "Could the barrier layer be too thick? That leaves less copper in the trench.", zh: "會不會是阻障層太厚？這樣溝槽裡的銅就變少了。" },
      { who: "Leo", en: "Maybe. Or CMP polished away too much. Check the slurry flow first.", zh: "有可能。也可能是 CMP 磨掉太多。先查研磨液流量。" },
      { who: "Mia", en: "Got it. I'll also ask for cross-sections of the vias.", zh: "了解。我也會申請導通孔的剖面照片。" },
      { who: "Leo", en: "Good call. Send me what you find before lunch.", zh: "想得很周到。午餐前把結果傳給我。" }
    ],
    drill: [
      { s: "The implant ____ is one E fifteen per square centimeter.", a: ["dose"], zh: "佈植劑量是每平方公分 1×10¹⁵。", hint: "也有「一次服用的藥量」的意思" },
      { s: "We ____ the wafers to repair the crystal.", a: ["anneal", "annealed"], zh: "我們將晶圓退火來修復晶體。", hint: "a 開頭的動詞" },
      { s: "Dopant ____ improves when the temperature goes up.", a: ["activation"], zh: "溫度升高時，摻質活化會改善。", hint: "activate 的名詞" },
      { s: "Every hot step uses up part of the thermal ____.", a: ["budget"], zh: "每道高溫步驟都會用掉一部分熱預算。", hint: "平常指「預算」" },
      { s: "The ____ contains tiny abrasive particles and chemicals.", a: ["slurry"], zh: "研磨液含有微小磨粒與化學藥劑。", hint: "CMP 用的液體" },
      { s: "This ____ connects metal two to metal three.", a: ["via"], zh: "這個導通孔連接第二層與第三層金屬。", hint: "三個字母" },
      { s: "Without a ____ layer, copper would diffuse into the silicon.", a: ["barrier"], zh: "沒有阻障層，銅就會擴散到矽裡。", hint: "「障礙」" },
      { s: "In a dual ____ process, we etch first and fill later.", a: ["damascene"], zh: "在雙鑲嵌製程中，先蝕刻、後填充。", hint: "字源是大馬士革" },
      { s: "Copper ____ carry signals between billions of transistors.", a: ["interconnects", "interconnect"], zh: "銅導線在數十億個電晶體之間傳遞訊號。", hint: "inter- 開頭，複數" },
      { s: "Poor ____ makes it hard to focus the next layer.", a: ["planarization"], zh: "平坦化不佳，下一層就很難對焦。", hint: "plan- 開頭的長名詞" }
    ],
    quiz: [
      { q: "Which parameter mainly controls how deep the ions go?", o: ["Dose", "Energy", "Beam current", "Wafer diameter"], a: 1, w: "能量（keV）決定深度；劑量決定顆數，離子束電流只影響時間。" },
      { q: "What are the two main jobs of an anneal after implantation?", o: ["Clean particles and remove photoresist", "Grow oxide and etch silicon", "Repair the lattice and activate dopants", "Deposit copper and polish it"], a: 2, w: "退火修復晶格損傷，並讓摻質坐進晶格位置（activation）。" },
      { q: "能量同為 100 keV，下列哪個離子在矽中的投影射程最深？", o: ["砷", "磷", "三者相同", "硼"], a: 3, w: "越輕的離子走得越深：硼約 0.289 µm、磷約 0.123 µm、砷約 0.058 µm。" },
      { q: "“We need to stay within the thermal budget.” 這句話最接近什麼意思？", o: ["整個流程的受熱總量不能超標", "這個月的電費不能超支", "爐管的維修經費不夠", "晶圓一定要在室溫下加工"], a: 0, w: "thermal budget 是溫度與時間合起來的受熱總量，超過就會讓接面擴散或傷害材料。" },
      { q: "Why is copper patterned with a damascene process?", o: ["Copper is an insulator", "Copper cannot be electroplated", "Copper is difficult to plasma etch", "Copper melts at room temperature"], a: 2, w: "銅的蝕刻產物不易揮發，因此改成先挖溝、再填銅、最後磨平。" },
      { q: "銅導線的長度不變，寬度與厚度都縮成一半，電阻變成幾倍（電阻率不變）？", o: ["4 倍", "2 倍", "一半", "不變"], a: 0, w: R`$R=\rho L/A$，截面積剩四分之一，電阻變 4 倍。` },
      { q: "A via connects ____.", o: ["the wafer and the chuck", "two metal layers", "two neighboring dies", "the mask and the lens"], a: 1, w: "via 是上下兩層金屬之間的垂直連接；連到電晶體的那一種叫 contact。" },
      { q: "阻障層太厚，會造成什麼問題？", o: ["矽晶圓變重", "離子打不進矽", "光罩無法對準", "銅的截面積變小，電阻上升"], a: 3, w: "溝槽大小固定，阻障層占得越多，留給銅的面積越少。" }
    ],
    next: "下一集走進品質部門：一顆灰塵怎麼變成一筆損失？工程師又怎麼用管制圖與加速測試，提早抓出問題。",
    refs: [
      { t: "BYU Cleanroom：Ion Implantation Projected Range & Straggle Calculator", url: "https://cleanroom.byu.edu/rangestraggle" },
      { t: "HyperPhysics：Resistivity and Temperature Coefficient at 20 °C", url: "https://hyperphysics.gsu.edu/hbase/Tables/rstiv.html" },
      { t: "TU Wien（R. L. de Orio 博士論文）：Dual-damascene 銅製程", url: "https://www.iue.tuwien.ac.at/phd/orio/node10.html" },
      { t: "Wikipedia：Copper interconnects", url: "https://en.wikipedia.org/wiki/Copper_interconnects" }
    ]
  },
  // ---------------------------------------------------------- EP10
  {
    no: 10, id: "u10", phase: 5, tier: "E 品質與封測｜良率與可靠度",
    title: "良率與可靠度：一顆灰塵值多少錢",
    hook: "每平方公分只多 0.1 個致命缺陷，一片有 600 顆晶粒的晶圓就少掉五十多顆好晶粒。工廠怎麼在損失擴大之前發現？",
    goals: [
      "能用缺陷密度與晶粒面積估算良率，並換算成少掉幾顆好晶粒",
      "能分辨管制界限與規格界限，並用 ±3σ 判斷製程是否失控",
      "能用英文說出一起異常事件：發現了什麼、影響多大、根本原因是什麼"
    ],
    tags: "良率、缺陷密度、管制圖、可靠度、電遷移、失效分析",
    status: "planned", estDur: "約 9 分鐘", segWord: "小節",
    sections: [
      { t: 0, title: "情境考題：We have an excursion." },
      { t: 55, title: "量測與檢查：一個看數字，一個找異物" },
      { t: 125, title: "缺陷密度：晶粒越大越容易中獎" },
      { t: 200, title: "管制圖：±3σ 的警戒線" },
      { t: 275, title: "從離群點追到根本原因" },
      { t: 345, title: "可靠度與電遷移：把十年壓縮成幾天" },
      { t: 420, title: "讀懂真英文：一封異常通報" },
      { t: 480, title: "回想測驗與重聽" }
    ],
    formula: R`Y=e^{-D_0A},\qquad \mathrm{MTTF}=A_0\,J^{-n}\,e^{E_a/k_BT}`,
    pre: [
      { q: "同樣的缺陷密度，大晶粒和小晶粒哪一種良率比較低？", a: "大晶粒。面積越大，越容易剛好蓋到缺陷，一個致命缺陷就讓整顆報廢。" },
      { q: "量測值超出管制界限，但還在規格內，要不要處理？", a: "要。這代表製程行為已經改變，趁產品還合格時找出原因，比等到超出規格再處理便宜。" },
      { q: "晶片要能用十年，難道工廠要測十年嗎？", a: "不用。工程師用高溫、高電流加速老化，再用模型換算回正常使用條件的壽命。" }
    ],
    terms: [
      { en: "metrology", m: "/məˈtrɑːlədʒi/", zh: "量測", d: "用儀器量出厚度、線寬、疊對等數值。", col: "inline metrology", ex: "Metrology shows the film is two nanometers thicker than the target.", exZh: "量測顯示薄膜比目標厚了兩奈米。", core: true },
      { en: "inspection", m: "/ɪnˈspɛkʃən/", zh: "檢查", d: "掃描晶圓表面，找出微粒、刮傷與圖形缺陷。", col: "optical inspection", ex: "Optical inspection caught a long scratch near the wafer edge.", exZh: "光學檢查抓到晶圓邊緣附近的一道長刮傷。", core: true },
      { en: "defect density", m: "/ˈdiːfɛkt ˈdɛnsəti/", zh: "缺陷密度", d: "每平方公分平均有幾個致命缺陷，記作 D₀。", col: "lower the defect density", ex: "Our goal this quarter is to cut the defect density in half.", exZh: "我們這一季的目標是把缺陷密度降到一半。", core: true },
      { en: "excursion", m: "/ɪkˈskɝːʒən/", zh: "製程異常事件", d: "製程突然偏離正常範圍，可能波及多批晶圓。", col: "contain an excursion", ex: "The excursion affected twelve lots before we stopped the tool.", exZh: "在停機之前，這次異常已經波及十二批貨。", core: true },
      { en: "root cause", m: "/ruːt kɔːz/", zh: "根本原因", d: "造成問題的真正源頭，修正後問題就不再發生。", col: "identify the root cause", ex: "A worn seal turned out to be the root cause of the leak.", exZh: "結果發現，磨損的密封圈就是漏氣的根本原因。", core: true },
      { en: "control chart", m: "/kənˈtroʊl tʃɑːrt/", zh: "管制圖", d: "把量測值依時間畫出來，加上中心線與 ±3σ 界限。", col: "plot data on a control chart", ex: "Seven points in a row are drifting upward on the control chart.", exZh: "管制圖上連續七個點都在往上飄。", core: true },
      { en: "specification", m: "/ˌspɛsəfəˈkeɪʃən/", zh: "規格", d: "產品必須符合的數值範圍，口語常簡稱 spec。", col: "meet the specification", ex: "The line width is still within specification, but the trend worries me.", exZh: "線寬還在規格內，但這個趨勢讓我擔心。", core: true },
      { en: "outlier", m: "/ˈaʊtˌlaɪɚ/", zh: "離群值", d: "明顯偏離其他資料的點，要先查證再決定是否剔除。", col: "flag an outlier", ex: "Don't delete the outlier until we know where it came from.", exZh: "還沒弄清楚離群值的來源之前，不要刪掉它。", core: true },
      { en: "reliability", m: "/rɪˌlaɪəˈbɪləti/", zh: "可靠度", d: "產品在規定條件下，能正常運作多久的能力。", col: "pass reliability testing", ex: "The chip passed every electrical test but failed reliability testing.", exZh: "這顆晶片通過所有電性測試，卻沒通過可靠度測試。", core: true },
      { en: "electromigration", m: "/ɪˌlɛktroʊmaɪˈɡreɪʃən/", zh: "電遷移", d: "電子流推動金屬原子移動，久了造成斷線或短路。", col: "electromigration failure", ex: "High current density speeds up electromigration in narrow copper lines.", exZh: "高電流密度會加速窄銅線的電遷移。", core: true },
      { en: "lifetime", m: "/ˈlaɪfˌtaɪm/", zh: "壽命", d: "元件從開始使用到失效的時間。", col: "extrapolate the lifetime", ex: "We extrapolate the lifetime from data taken at high temperature.", exZh: "我們用高溫下取得的資料外插出壽命。", core: true },
      { en: "failure analysis", m: "/ˈfeɪljɚ əˈnæləsɪs/，縮寫 FA 唸字母", zh: "失效分析", d: "把壞掉的晶片切開或成像，找出失效位置與原因。", col: "send it to failure analysis", ex: "Failure analysis found a void under one of the vias.", exZh: "失效分析在其中一個導通孔下方找到孔洞。", core: true },
      { en: "SPC", m: "唸字母 S-P-C（statistical process control）", zh: "統計製程管制", d: "用統計方法持續監看製程是否穩定。", col: "an SPC alarm", ex: "The SPC system put the tool on hold automatically.", exZh: "SPC 系統自動把機台暫停了。" },
      { en: "control limit", m: "/kənˈtroʊl ˈlɪmɪt/", zh: "管制界限", d: "由製程自身的變異算出，通常是平均值 ±3σ。", col: "upper control limit（UCL）", ex: "One point fell just above the upper control limit last night.", exZh: "昨晚有一個點剛好超過管制上限。" },
      { en: "Cpk", m: "唸字母 C-P-K", zh: "製程能力指數", d: "平均值到較近規格界限的距離，除以 3σ。", col: "a Cpk of 1.33", ex: "The customer asks for a Cpk of at least one point three three.", exZh: "客戶要求 Cpk 至少要有 1.33。" },
      { en: "killer defect", m: "/ˈkɪlɚ ˈdiːfɛkt/", zh: "致命缺陷", d: "會讓整顆晶粒失效的缺陷。", col: "a killer defect", ex: "Not every particle is a killer defect; location matters.", exZh: "不是每顆微粒都是致命缺陷，位置才是關鍵。" },
      { en: "wafer map", m: "/ˈweɪfɚ mæp/", zh: "晶圓圖", d: "用顏色標出每顆晶粒好壞或量測值的分布圖。", col: "read a wafer map", ex: "The wafer map shows a ring of bad dies at the edge.", exZh: "晶圓圖顯示邊緣有一圈壞晶粒。" },
      { en: "FMEA", m: "/ˈfiːmə/ 或唸字母（failure mode and effects analysis）", zh: "失效模式與影響分析", d: "事先列出可能怎麼壞、多嚴重，排出處理順序。", col: "update the FMEA", ex: "Let's update the FMEA before we release the new recipe.", exZh: "新配方上線之前，我們先更新 FMEA。" },
      { en: "8D report", m: "/ˌeɪt ˈdiː rɪˈpɔːrt/（eight disciplines）", zh: "8D 報告", d: "依八個步驟回覆客訴：圍堵、找真因、防止再發等。", col: "submit an 8D report", ex: "The customer expects the full 8D report within ten business days.", exZh: "客戶希望在十個工作天內收到完整的 8D 報告。" },
      { en: "corrective action", m: "/kəˈrɛktɪv ˈækʃən/", zh: "矯正措施", d: "針對根本原因所做的修正，讓問題不再發生。", col: "implement a corrective action", ex: "The corrective action is to replace the seal every three months.", exZh: "矯正措施是每三個月更換一次密封圈。" },
      { en: "MTTF", m: "唸字母 M-T-T-F（mean time to failure）", zh: "平均失效時間", d: "一群元件平均用多久才失效。", col: "estimate the MTTF", ex: "Doubling the current density cuts the MTTF dramatically.", exZh: "電流密度加倍，平均失效時間會大幅縮短。" },
      { en: "acceleration factor", m: "/əkˌsɛləˈreɪʃən ˈfæktɚ/", zh: "加速因子", d: "使用條件的壽命除以加速測試條件的壽命。", col: "calculate the acceleration factor", ex: "The acceleration factor depends strongly on the activation energy.", exZh: "加速因子對活化能非常敏感。" },
      { en: "baseline", m: "/ˈbeɪsˌlaɪn/", zh: "基準值", d: "正常狀態下的參考值，用來判斷有沒有變差。", col: "compare against the baseline", ex: "Particle counts are back to baseline after the chamber clean.", exZh: "清完腔體後，微粒數回到基準值了。" },
      { en: "scrap", m: "/skræp/", zh: "報廢", d: "無法補救而丟棄；也指報廢的晶圓。", col: "scrap a wafer", ex: "We had to scrap three wafers because of deep scratches.", exZh: "因為刮傷太深，我們只好報廢三片晶圓。" }
    ],
    practice: {
      intro: "良率用 Poisson 模型（缺陷隨機分布、每個缺陷都致命）。電遷移用 Black 方程式，波茲曼常數 kB = 8.617×10⁻⁵ eV/K，攝氏加 273.15 換成 K；1 MA/cm² 是每平方公分一百萬安培。Ea 是活化能，數值越大，壽命對溫度越敏感；n 是電流密度的指數。",
      items: [
        { q: "缺陷密度 0.2 個/cm²，晶粒面積 1.5 cm²。良率是幾 %？", a: 74.1, tol: 0.3, hint: R`$Y=e^{-D_0A}$，先算 $D_0A$。`, explain: R`$D_0A=0.3$，$e^{-0.3}\approx0.741$，也就是 74.1%。` },
        { q: "薄膜厚度的平均值 100.0 nm，標準差 0.8 nm。管制上限（UCL）是多少 nm？", a: 102.4, tol: 0.05, hint: "UCL = 平均值 + 3σ。", explain: "100.0 + 3 × 0.8 = 102.4 nm。這條線由製程自己的變異決定，和客戶規格無關。" },
        { q: "一片晶圓有 600 顆 1 cm² 的晶粒。缺陷密度從 0.1 升到 0.2 個/cm²，每片平均少掉幾顆好晶粒？", a: 51.7, tol: 0.8, hint: R`分別算 $600\,e^{-0.1}$ 與 $600\,e^{-0.2}$，再相減。`, explain: R`$600\times(0.9048-0.8187)\approx51.7$ 顆。` },
        { q: "電遷移測試條件是 250 °C、2 MA/cm²，使用條件是 105 °C、1 MA/cm²。取 n = 2、Ea = 0.9 eV，加速因子約是多少？", a: 8450, tol: 170, hint: R`$AF=\left(\dfrac{J_s}{J_u}\right)^{n}\exp\!\left[\dfrac{E_a}{k_B}\left(\dfrac1{T_u}-\dfrac1{T_s}\right)\right]$，溫度用 K。`, explain: R`電流項 $2^2=4$；溫度項 $\exp[10444\times(1/378.15-1/523.15)]\approx2110$；相乘約 8,450。` }
      ]
    },
    notes: [
      { h: "良率像在雨中鋪磁磚", b: R`把缺陷想成隨機落下的雨滴，晶粒是磁磚：磁磚越大，全乾的機會越小。Poisson 模型寫成 $Y=e^{-D_0A}$。真實的缺陷常常成群出現，所以這個模型通常偏悲觀，工廠會改用考慮群聚的模型；但拿來抓直覺與做粗估很好用。` },
      { h: "管制界限不是規格界限", b: R`<b>control limit</b> 是製程自己說話：平均值 ±3σ。<b>specification limit</b> 是客戶或設計說話。常態分布下，正常製程也有約 0.27% 的點會落在 ±3σ 外，平均每 370 點左右會有一次假警報。Cpk 則把兩者連起來：規格 97–103 nm、平均 100.5、σ 0.8，$C_{pk}=\dfrac{103-100.5}{3\times0.8}\approx1.04$，代表餘裕不多。` },
      { h: "常見誤解：在規格內就沒事", b: "點還在規格內、卻連續往同一個方向飄，就是警訊。英文分兩種說法：<b>out of control</b>（OOC，超出管制界限，製程變了）和 <b>out of spec</b>（OOS，超出規格，產品可能不合格）。OOC 要查原因，OOS 還要決定晶圓的去留。" },
      { h: "處理異常的順序", b: "先止血，再找病因：<b>contain</b>（停機、扣住受影響的批次）→ <b>assess</b>（影響幾批、幾片）→ <b>find the root cause</b>（比對機台、時間、配方）→ <b>corrective action</b> → <b>prevent recurrence</b>。8D 報告就是把這個順序寫成八個欄位。找真因時可以連問五次 why，但每一步都要有資料支持。" },
      { h: "把十年壓縮成幾天", b: R`電遷移像河水沖走河床的砂石：電子流把銅原子往一個方向推，留下空洞，最後斷線。Black 方程式說，電流越大、溫度越高，壽命越短。照練習第 4 題的條件，測試中 50 小時的壽命，相當於使用條件下約 48 年。但活化能很關鍵：只把 $E_a$ 從 0.9 改成 0.8 eV，加速因子就從約 8,450 掉到約 3,600，所以 $E_a$ 一定要由實驗求出。` },
      { h: "英文用法：報告異常的三句話", b: "照「現象 → 範圍 → 下一步」說：<i>We saw a particle spike on Tool 5 at 2 a.m. Four lots may be affected. We've put them on hold and will update you by noon.</i> 數量不確定時用 <b>may be affected</b>，不要直接說 are bad。put … on hold 是「扣住、暫停放行」。" },
      { h: "易混淆字對照", b: "<b>metrology</b>（量數值）≠ <b>meteorology</b>（氣象學）。<b>defect</b>（晶圓上的缺陷）≠ <b>failure</b>（功能失效）；有 defect 不一定會 fail。<b>yield</b>（出廠時有多少是好的）≠ <b>reliability</b>（好的能用多久）。<b>excursion</b> 平常指短途旅行，在晶圓廠卻是壞消息。" }
    ],
    parse: {
      src: "Excursion notice（異常通報信）",
      en: "Because the particle count on Tool 5 exceeded the control limit last night, all lots processed after midnight are on hold until the team identifies the root cause and confirms the fix.",
      chunks: [
        { en: "Because ", zh: "因為", role: "connector" },
        { en: "the particle count on Tool 5 ", zh: "5 號機台的微粒數", role: "subject" },
        { en: "exceeded ", zh: "超過了", role: "verb" },
        { en: "the control limit ", zh: "管制界限", role: "object" },
        { en: "last night, ", zh: "昨天晚上，", role: "modifier" },
        { en: "all lots ", zh: "所有批次", role: "subject" },
        { en: "processed after midnight ", zh: "（午夜後加工的）", role: "modifier" },
        { en: "are on hold ", zh: "都暫停放行", role: "verb" },
        { en: "until ", zh: "直到", role: "connector" },
        { en: "the team ", zh: "團隊", role: "subject" },
        { en: "identifies the root cause and confirms the fix.", zh: "找出根本原因並確認修復有效。", role: "verb" }
      ],
      zh: "由於 5 號機台昨晚的微粒數超過管制界限，午夜後加工的所有批次都暫停放行，直到團隊找出根本原因並確認修復有效。",
      tip: "主句是 all lots … are on hold。processed after midnight 是過去分詞片語，修飾 lots，不是主要動詞；前面 Because 說原因，後面 until 說解除條件。"
    },
    dialog: [
      { who: "Leo", en: "Mia, look at this control chart. What do you see?", zh: "Mia，看這張管制圖，你看到什麼？" },
      { who: "Mia", en: "One point is above the upper limit. Is it just an outlier?", zh: "有一點超過上限。它只是離群值嗎？" },
      { who: "Leo", en: "Maybe, but never assume. What would you check first?", zh: "也許是，但千萬別先假設。你會先查什麼？" },
      { who: "Mia", en: "I'd repeat the metrology, then ask for an inspection of the same wafer.", zh: "我會重做一次量測，再請人檢查同一片晶圓。" },
      { who: "Leo", en: "Good. Inspection just came back: the defect density has doubled.", zh: "很好。檢查結果剛回來：缺陷密度變成兩倍。" },
      { who: "Mia", en: "So it's a real excursion. Should we stop the tool?", zh: "所以是真的異常。我們要停機嗎？" },
      { who: "Leo", en: "Yes. Stop the tool, hold the lots, then look for the root cause.", zh: "對。先停機、扣住批次，再找根本原因。" },
      { who: "Mia", en: "Could this hurt reliability, even if the chips pass today?", zh: "就算晶片今天通過測試，這會影響可靠度嗎？" },
      { who: "Leo", en: "Great question. That's why two samples are going to failure analysis.", zh: "問得好，所以我們會送兩個樣品去做失效分析。" }
    ],
    drill: [
      { s: "We use ____ tools to measure film thickness.", a: ["metrology"], zh: "我們用量測機台量薄膜厚度。", hint: "metro- 開頭，和氣象無關" },
      { s: "The ____ step found particles on the wafer.", a: ["inspection"], zh: "檢查步驟在晶圓上發現微粒。", hint: "inspect 的名詞" },
      { s: "Yield goes up when defect ____ goes down.", a: ["density"], zh: "缺陷密度下降，良率就上升。", hint: "dense 的名詞" },
      { s: "Let's find the root ____, not just the symptom.", a: ["cause"], zh: "我們要找根本原因，不只看症狀。", hint: "「原因」" },
      { s: "The new reading is out of ____, so we can't ship it.", a: ["specification", "spec"], zh: "新的讀數超出規格，所以不能出貨。", hint: "口語常只說四個字母" },
      { s: "That single high point looks like an ____.", a: ["outlier"], zh: "那個特別高的點看起來是離群值。", hint: "out 開頭" },
      { s: "An ____ can affect many lots within a few hours.", a: ["excursion"], zh: "一次製程異常幾小時內就能波及很多批貨。", hint: "平常指短途旅行" },
      { s: "In ____, electrons slowly push metal atoms along the wire.", a: ["electromigration"], zh: "電遷移時，電子慢慢把金屬原子沿導線推走。", hint: "electro ＋ 遷移" },
      { s: "Heat shortens the ____ of a device.", a: ["lifetime", "life", "lifespan"], zh: "熱會縮短元件的壽命。", hint: "life ＋ 時間" },
      { s: "Please send the broken chip to failure ____.", a: ["analysis"], zh: "請把壞掉的晶片送去做失效分析。", hint: "「分析」" }
    ],
    quiz: [
      { q: "A control limit is calculated from ____.", o: ["the variation of the process itself", "the customer's contract", "the price of the wafer", "the size of the cleanroom"], a: 0, w: "管制界限由製程自己的平均值與標準差算出；客戶要求的是 specification limit。" },
      { q: "缺陷密度相同時，晶粒面積變成兩倍，Poisson 良率會怎麼變？", o: ["不變", "變成原本的兩倍", "剛好變成一半", "變成原本良率的平方"], a: 3, w: R`$e^{-D_0(2A)}=(e^{-D_0A})^2$，例如 90% 會變成 81%。` },
      { q: "“The tool is out of control, but the wafers are still in spec.” What should you do?", o: ["Ignore it", "Investigate why the process changed", "Ship faster", "Change the specification"], a: 1, w: "製程行為已經改變，要趁產品還合格時查原因。" },
      { q: "Which word means a sudden process problem that may affect many lots?", o: ["Baseline", "Lifetime", "Excursion", "Metrology"], a: 2, w: "excursion 在晶圓廠指製程突然偏離正常範圍的事件。" },
      { q: "常態分布的穩定製程，只用 ±3σ 判斷，平均約多少點會有一次假警報？", o: ["約 20 點", "約 370 點", "約 3,700 點", "永遠不會"], a: 1, w: "落在 ±3σ 外的機率約 0.27%，倒數約 370。" },
      { q: "Electromigration gets worse when ____.", o: ["the temperature and current density are high", "the chip is turned off", "the wafer is larger", "the wire is made wider at the same current"], a: 0, w: "Black 方程式：電流密度與溫度越高，壽命越短。同電流下把線加寬，會降低電流密度而改善。" },
      { q: "做電遷移加速測試的主要目的是什麼？", o: ["提高晶片的運算速度", "減少光罩數量", "清除晶圓上的微粒", "在短時間內推估正常使用的壽命"], a: 3, w: "用高溫高電流縮短失效時間，再用加速因子換算回使用條件。" },
      { q: "晶片出廠時全部合格，半年後卻大量故障。這主要是哪一方面的問題？", o: ["良率", "疊對", "可靠度", "晶圓直徑"], a: 2, w: "yield 看出廠時有多少是好的，reliability 看好的能用多久。" }
    ],
    next: "下一集離開晶圓廠：好晶粒怎麼被切下來、測過、疊起來，再拼成一顆 AI 加速器。",
    refs: [
      { t: "NIST/SEMATECH e-Handbook：What are Variables Control Charts?", url: "https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm" },
      { t: "NIST/SEMATECH e-Handbook：What is Process Capability?", url: "https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm" },
      { t: "NIST/SEMATECH e-Handbook：電遷移加速模型", url: "https://www.itl.nist.gov/div898/handbook/apr/section1/apr153.htm" },
      { t: "TU Wien（R. L. de Orio 博士論文）：銅導線電遷移路徑與活化能", url: "https://www.iue.tuwien.ac.at/phd/orio/node13.html" }
    ]
  },
  // ---------------------------------------------------------- EP11
  {
    no: 11, id: "u11", phase: 5, tier: "E 品質與封測｜封裝與測試",
    title: "封裝與測試：把小晶片拼成大晶片",
    hook: "一疊 HBM3 記憶體每秒能搬 819 GB，靠的是 1,024 條資料線。這麼多線，怎麼接到隔壁的處理器？",
    goals: [
      "能依序說出晶圓從測試、切割、黏晶到最終測試的流程",
      "能用「匯流排寬度 × 每腳速率 ÷ 8」算出記憶體頻寬",
      "能用英文說出 interposer、TSV、chiplet、HBM 各自的角色"
    ],
    tags: "晶圓測試、覆晶、TSV、中介層、小晶片、HBM、預燒",
    status: "planned", estDur: "約 9 分鐘", segWord: "小節",
    sections: [
      { t: 0, title: "情境考題：Is this a known good die?" },
      { t: 55, title: "先測再切：晶圓測試與切割" },
      { t: 125, title: "打線與覆晶：兩種接電的方法" },
      { t: 200, title: "中介層與 TSV：晶片之間的高速道路" },
      { t: 275, title: "HBM：把記憶體疊成高樓" },
      { t: 345, title: "小晶片與預燒：拼得起來，還要活得久" },
      { t: 420, title: "讀懂真英文：一句規格說明" },
      { t: 480, title: "回想測驗與重聽" }
    ],
    formula: R`\text{頻寬 (GB/s)}=\frac{\text{匯流排寬度 (bit)}\times\text{每腳速率 (Gb/s)}}{8}`,
    pre: [
      { q: "為什麼要在切割之前先測試晶圓？", a: "先找出壞晶粒並記在晶圓圖上，就不必花錢封裝它們。" },
      { q: "HBM 的頻寬高，是因為每條線跑得特別快嗎？", a: "主要是因為線特別多。一疊 HBM3 有 1,024 條資料線，每條的速率和一般 DDR5 差不多。" },
      { q: "把大晶片拆成幾顆小晶片，為什麼可能比較划算？", a: "小晶粒的良率較高，而且可以先測好壞，只把好的拼在一起，壞掉一小塊不必整顆報廢。" }
    ],
    terms: [
      { en: "wafer probing", m: "/ˈweɪfɚ ˌproʊbɪŋ/", zh: "晶圓測試；針測", d: "切割前用探針接觸每顆晶粒，測出好壞。", col: "wafer probing results", ex: "Wafer probing takes longer now because we added two more tests.", exZh: "我們多加了兩項測試，所以晶圓測試時間變長了。", core: true },
      { en: "dicing", m: "/ˈdaɪsɪŋ/", zh: "切割", d: "沿著切割道，把晶圓切成一顆顆晶粒。", col: "dicing saw", ex: "Dicing can chip the die edges if the blade is worn.", exZh: "刀片磨損時，切割可能會讓晶粒邊緣崩裂。", core: true },
      { en: "die attach", m: "/ˈdaɪ əˌtætʃ/", zh: "黏晶", d: "把晶粒固定到導線架或基板上。", col: "die attach film", ex: "Voids in the die attach layer make it harder to remove heat.", exZh: "黏晶層裡有氣泡，散熱就會變差。", core: true },
      { en: "wire bonding", m: "/ˈwaɪɚ ˌbɑːndɪŋ/", zh: "打線接合", d: "用細金屬線把晶粒的銲墊接到封裝接點。", col: "gold wire bonding", ex: "Wire bonding is mature, flexible, and still widely used today.", exZh: "打線接合成熟又有彈性，至今仍被廣泛使用。", core: true },
      { en: "flip chip", m: "/ˈflɪp ˌtʃɪp/", zh: "覆晶", d: "晶片正面朝下，用凸塊直接接到基板。", col: "flip chip package", ex: "A flip chip package shortens the path between the die and the board.", exZh: "覆晶封裝縮短了晶粒到電路板的路徑。", core: true },
      { en: "bump", m: "/bʌmp/", zh: "凸塊", d: "晶片表面的小金屬球或金屬柱，負責接合與導電。", col: "solder bump", ex: "Two missing bumps were found on the corner of the die.", exZh: "晶粒角落發現少了兩顆凸塊。", core: true },
      { en: "interposer", m: "/ˌɪntɚˈpoʊzɚ/", zh: "中介層", d: "夾在晶片與基板之間的布線層，讓多顆晶片高密度互連。", col: "silicon interposer", ex: "The processor and memory sit side by side on a silicon interposer.", exZh: "處理器和記憶體並排放在矽中介層上。", core: true },
      { en: "TSV", m: "唸字母 T-S-V（through-silicon via）", zh: "矽穿孔", d: "垂直貫穿矽晶片或中介層的導電通道。", col: "etch and fill TSVs", ex: "Each TSV runs straight through the silicon from top to bottom.", exZh: "每個 TSV 都從上到下直直穿過矽晶片。", core: true },
      { en: "chiplet", m: "/ˈtʃɪplət/", zh: "小晶片", d: "功能獨立的小晶粒，在同一個封裝裡組成完整系統。", col: "chiplet-based design", ex: "The chiplet approach lets us mix dies made on different nodes.", exZh: "小晶片做法讓我們混用不同製程世代的晶粒。", core: true },
      { en: "HBM", m: "唸字母 H-B-M（high bandwidth memory）", zh: "高頻寬記憶體", d: "把多層 DRAM 垂直堆疊，用很寬的匯流排傳資料。", col: "an HBM stack", ex: "Every HBM stack must pass a thermal test before assembly.", exZh: "每一疊 HBM 在組裝前都要通過熱測試。", core: true },
      { en: "substrate", m: "/ˈsʌbstreɪt/", zh: "封裝基板", d: "承載晶片、把訊號接到電路板的多層板；也指矽基底。", col: "package substrate", ex: "The substrate warped during reflow, so several joints stayed open.", exZh: "基板在回銲時翹曲，所以有幾個接點沒接上。", core: true },
      { en: "burn-in", m: "/ˈbɝːnˌɪn/", zh: "預燒測試", d: "用高溫與偏高電壓運轉一段時間，提早篩出早夭品。", col: "a 48-hour burn-in", ex: "Burn-in removes weak parts before they reach the customer.", exZh: "預燒能在產品交到客戶手上之前，篩掉體質弱的零件。", core: true },
      { en: "probe card", m: "/proʊb kɑːrd/", zh: "探針卡", d: "裝滿細探針的介面板，連接測試機與晶粒銲墊。", col: "clean the probe card", ex: "A dirty probe card can make good dies look bad.", exZh: "探針卡髒了，好晶粒看起來也會像壞的。" },
      { en: "known good die", m: "/noʊn ɡʊd daɪ/，縮寫 KGD 唸字母", zh: "已知良品晶粒", d: "組裝前已經測試確認合格的晶粒。", col: "start with known good dies", ex: "Multi-die packages depend on having known good dies at the start.", exZh: "多晶粒封裝一開始就要用已知良品晶粒。" },
      { en: "final test", m: "/ˈfaɪnəl tɛst/，縮寫 FT 唸字母", zh: "最終測試", d: "封裝完成後，出貨前的完整電性測試。", col: "pass final test", ex: "About one percent of the packaged parts failed final test.", exZh: "封裝好的產品大約有 1% 沒通過最終測試。" },
      { en: "ATE", m: "唸字母 A-T-E（automated test equipment）", zh: "自動測試設備", d: "自動送出訊號並判斷晶片好壞的測試機。", col: "an ATE program", ex: "Test time on the ATE directly affects the cost per chip.", exZh: "在自動測試設備上花的時間，直接影響每顆晶片的成本。" },
      { en: "lead frame", m: "/ˈliːd freɪm/", zh: "導線架", d: "承載晶粒並伸出接腳的金屬框；lead 唸長音 /iː/。", col: "copper lead frame", ex: "Low-cost packages often use a copper lead frame.", exZh: "低成本的封裝常用銅導線架。" },
      { en: "underfill", m: "/ˈʌndɚˌfɪl/", zh: "底部填充膠", d: "填進晶片與基板間隙的樹脂，分散熱應力保護凸塊。", col: "dispense underfill", ex: "Underfill protects the joints from stress during temperature cycling.", exZh: "底部填充膠在溫度循環時保護接點不受應力破壞。" },
      { en: "microbump", m: "/ˈmaɪkroʊˌbʌmp/", zh: "微凸塊", d: "間距約數十微米的細小凸塊，用於晶片堆疊與中介層。", col: "microbump pitch", ex: "Microbumps allow far more connections than standard solder bumps.", exZh: "微凸塊能提供比一般銲錫凸塊多很多的接點。" },
      { en: "redistribution layer", m: "/ˌriːdɪstrəˈbjuːʃən ˈleɪɚ/，縮寫 RDL 唸字母", zh: "重分布層", d: "把晶片接點重新拉到其他位置的金屬布線層。", col: "add a redistribution layer", ex: "The redistribution layer moves signals from the edge to the center.", exZh: "重分布層把訊號從邊緣拉到中央。" },
      { en: "hybrid bonding", m: "/ˈhaɪbrɪd ˈbɑːndɪŋ/", zh: "混合鍵合", d: "銅對銅、介電層對介電層直接接合，不用凸塊。", col: "copper hybrid bonding", ex: "Hybrid bonding needs extremely clean and flat surfaces.", exZh: "混合鍵合需要極度乾淨又平坦的表面。" },
      { en: "bandwidth", m: "/ˈbændˌwɪdθ/", zh: "頻寬", d: "每秒能傳輸的資料量，常用 GB/s 表示。", col: "memory bandwidth", ex: "Memory bandwidth often limits how fast AI models can run.", exZh: "記憶體頻寬常常限制 AI 模型的執行速度。" },
      { en: "warpage", m: "/ˈwɔːrpɪdʒ/", zh: "翹曲", d: "材料熱膨脹不同，造成封裝或晶圓彎曲。", col: "control warpage", ex: "Large packages are more sensitive to warpage than small ones.", exZh: "大型封裝比小型封裝更容易受翹曲影響。" },
      { en: "thermal interface material", m: "/ˈθɝːməl ˈɪntɚˌfeɪs məˈtɪriəl/，縮寫 TIM 唸 /tɪm/", zh: "導熱介面材料", d: "填在晶片與散熱蓋之間，幫助熱傳出去的材料。", col: "apply thermal interface material", ex: "We changed the thermal interface material to lower the chip temperature.", exZh: "我們換了導熱介面材料來降低晶片溫度。" }
    ],
    practice: {
      intro: "頻寬用公開規格計算：HBM3 每疊 1,024 bit、每腳最高 6.4 Gb/s；HBM4 每疊 2,048 bit、每腳最高 8 Gb/s；一條 DDR5-6400 模組 64 bit、每腳 6.4 Gb/s。算出來的都是理論峰值。",
      items: [
        { q: "一疊 HBM3 的頻寬是多少 GB/s？", a: 819.2, tol: 1, hint: "寬度 × 每腳速率 ÷ 8。除以 8 是把 bit 換成 byte。", explain: "1024 × 6.4 ÷ 8 = 819.2 GB/s，和公開規格的 819 GB/s 一致。" },
        { q: "一疊 HBM4 的頻寬是一條 DDR5-6400 模組的幾倍？", a: 40, tol: 0.3, hint: "兩邊都先算出 GB/s 再相除。", explain: "HBM4：2048 × 8 ÷ 8 = 2048 GB/s；DDR5-6400：64 × 6.4 ÷ 8 = 51.2 GB/s；相除為 40 倍。" },
        { q: "缺陷密度 0.1 個/cm²。一顆 200 mm² 的小晶片，Poisson 良率是幾 %？", a: 81.9, tol: 0.3, hint: R`先把 200 mm² 換成 2 cm²，再算 $e^{-D_0A}$。`, explain: R`$e^{-0.1\times2}\approx0.819$。同樣條件下，800 mm² 的大晶片只有 $e^{-0.8}\approx44.9\%$。` },
        { q: "預燒在 125 °C、使用時是 55 °C，取 Ea = 0.7 eV、只考慮溫度。預燒的加速因子約是多少？", a: 77.7, tol: 1.5, hint: R`$AF=\exp\!\left[\dfrac{E_a}{k_B}\left(\dfrac1{T_u}-\dfrac1{T_s}\right)\right]$，$k_B=8.617\times10^{-5}$ eV/K，溫度用 K。`, explain: R`$\dfrac{0.7}{8.617\times10^{-5}}\times\left(\dfrac1{328.15}-\dfrac1{398.15}\right)\approx4.35$，$e^{4.35}\approx77.7$。預燒 48 小時約等於使用 155 天。` }
      ]
    },
    notes: [
      { h: "封裝流程一口氣說完", b: "傳統流程：<b>wafer probing</b>（測）→ <b>dicing</b>（切）→ <b>die attach</b>（黏）→ <b>wire bonding</b> 或 <b>flip chip</b>（接電）→ 封膠 → <b>burn-in</b>（需要時才做）→ <b>final test</b>（出貨前再測）。先測再切的理由很實際：不花錢封裝壞晶粒。" },
      { h: "打線像在四周拉電線，覆晶像整面都是插座", b: "wire bonding 的接點通常排在晶粒周圍；flip chip 把晶片翻過來，整個面都能放凸塊，路徑也更短。間距縮小的威力很大：10 mm × 10 mm 的面積，凸塊間距 100 µm 可以放 10,000 顆，縮到 40 µm 可以放 62,500 顆，是 6.25 倍。" },
      { h: "interposer、TSV、substrate 誰是誰", b: "由上往下看一個 2.5D 封裝：晶片 → 微凸塊 → <b>interposer</b>（負責晶片之間的密集布線）→ 較大的凸塊 → <b>substrate</b>（把線路放大間距）→ 錫球 → 電路板。<b>TSV</b> 不是一層，而是<b>垂直穿過矽的通道</b>：它在矽中介層裡把訊號往下送，也在 HBM 裡連接一層層的 DRAM。" },
      { h: "HBM 贏在路多，不是車快", b: "HBM3 每腳最高 6.4 Gb/s，和 DDR5-6400 一樣；差別在 1,024 條對 64 條。路這麼寬，普通電路板排不下，所以 HBM 要緊鄰處理器，放在中介層這類高密度布線上。HBM4 再把寬度加倍到 2,048 bit、每腳最高 8 Gb/s，一疊約 2 TB/s。" },
      { h: "常見誤解：拆成小晶片，良率自動變好", b: R`缺陷密度 0.1 時，800 mm² 大晶片的良率約 44.9%，200 mm² 小晶片約 81.9%。但如果不先測，直接拿四顆來拼，全部都好的機率是 $0.819^4\approx44.9\%$，和大晶片一樣。省錢的關鍵是<b>先測出 known good die，只拼好的</b>；接合本身的良率與測試成本也要算進去。` },
      { h: "預燒為什麼有效", b: "產品的故障率隨時間畫出來像浴缸：一開始高（早夭期）、中間低而平、最後因老化再升高。預燒用高溫和偏高的電壓，讓體質弱的零件在工廠裡就壞掉。時間不是越長越好，燒太久會消耗正常品的壽命，也增加成本。練習題的 0.7 eV 是業界常用的假設值（<a href=\"https://en.wikipedia.org/wiki/High-temperature_operating_life\" target=\"_blank\" rel=\"noopener\">資料</a>），實際數值依失效機制而定。" },
      { h: "英文用法與易混淆字", b: "<b>die</b> 單數、<b>dies</b> 或 <b>dice</b> 複數，兩種都有人用。<b>bit</b>（小寫 b）≠ <b>byte</b>（大寫 B）：Gb/s 要除以 8 才是 GB/s。<b>via</b> 是金屬層之間的小孔，<b>TSV</b> 穿過整片矽。<b>burn-in</b> 有連字號時是名詞；動詞寫成 <i>burn in the parts</i>。<b>lead frame</b> 的 lead 唸 /liːd/，不是鉛 /led/。" }
    ],
    parse: {
      src: "Product overview（產品規格說明）",
      en: "Each HBM stack is connected to the processor through a silicon interposer, which provides thousands of short, dense wires that an ordinary circuit board could not support at this pitch.",
      chunks: [
        { en: "Each HBM stack ", zh: "每一疊 HBM", role: "subject" },
        { en: "is connected ", zh: "被連接", role: "verb" },
        { en: "to the processor through a silicon interposer, ", zh: "透過矽中介層接到處理器，", role: "modifier" },
        { en: "which ", zh: "而它（中介層）", role: "connector" },
        { en: "provides ", zh: "提供", role: "verb" },
        { en: "thousands of short, dense wires ", zh: "數千條又短又密的導線", role: "object" },
        { en: "that an ordinary circuit board could not support at this pitch.", zh: "這種間距是一般電路板做不到的。", role: "modifier" }
      ],
      zh: "每一疊 HBM 都透過矽中介層連接到處理器；中介層提供數千條又短又密的導線，這種間距是一般電路板做不到的。",
      tip: "句子裡有兩個補充說明：逗號加 which 補充說明 interposer；沒有逗號的 that 修飾 wires。先讀到第一個逗號就有完整主句，後面都是加分資訊。"
    },
    dialog: [
      { who: "Mia", en: "Leo, I'm lost. Is HBM a chip or a package?", zh: "Leo，我搞混了。HBM 是晶片還是封裝？" },
      { who: "Leo", en: "Think of it as a small tower. Several DRAM dies are stacked and connected by TSVs.", zh: "把它想成一座小塔。好幾顆 DRAM 晶粒疊在一起，用 TSV 連接。" },
      { who: "Mia", en: "And the tower sits right next to the processor?", zh: "那座塔就放在處理器旁邊？" },
      { who: "Leo", en: "Right, on the interposer. The interposer then sits on the substrate.", zh: "對，放在中介層上，中介層再放在基板上。" },
      { who: "Mia", en: "What if one chiplet turns out to be bad after assembly?", zh: "如果組裝完才發現有一顆小晶片是壞的呢？" },
      { who: "Leo", en: "Then you may lose the whole package. That's why wafer probing matters so much.", zh: "那整個封裝可能都報廢，所以晶圓測試才這麼重要。" },
      { who: "Mia", en: "So we test before dicing, and then test again after packaging?", zh: "所以切割前先測，封裝後再測一次？" },
      { who: "Leo", en: "Yes. And for critical products, we add burn-in to catch early failures.", zh: "沒錯。關鍵產品還會加做預燒，抓出早期故障。" },
      { who: "Mia", en: "Okay, now I can draw the whole flow from memory.", zh: "好，現在我可以憑記憶畫出整個流程了。" }
    ],
    drill: [
      { s: "Wafer ____ finds bad dies before we cut the wafer.", a: ["probing", "probe"], zh: "晶圓測試在切割前找出壞晶粒。", hint: "probe 的動名詞" },
      { s: "After ____, each die is picked up one by one.", a: ["dicing"], zh: "切割之後，晶粒會一顆顆被取起。", hint: "切成小方塊；和骰子同源" },
      { s: "In a ____ chip package, the active side faces down.", a: ["flip"], zh: "覆晶封裝中，晶片的主動面朝下。", hint: "「翻轉」" },
      { s: "Each solder ____ carries power or a signal.", a: ["bump"], zh: "每顆銲錫凸塊都負責送電或傳訊號。", hint: "路面突起也用這個字" },
      { s: "The silicon ____ links the memory to the processor.", a: ["interposer"], zh: "矽中介層把記憶體和處理器連起來。", hint: "inter ＋ 放置的人" },
      { s: "TSV stands for through-silicon ____.", a: ["via"], zh: "TSV 是 through-silicon via 的縮寫。", hint: "第 9 集學過，三個字母" },
      { s: "A ____ is a small die designed to work with other dies.", a: ["chiplet"], zh: "小晶片是設計來和其他晶粒合作的小晶粒。", hint: "chip ＋ 表示「小」的字尾" },
      { s: "Wire ____ uses thin metal wires to connect the die.", a: ["bonding"], zh: "打線接合用細金屬線連接晶粒。", hint: "bond 的動名詞" },
      { s: "The package ____ spreads the signals out to the board.", a: ["substrate"], zh: "封裝基板把訊號展開後接到電路板。", hint: "sub ＋ 地層" },
      { s: "We run ____ at high temperature to catch early failures.", a: ["burn-in", "burn in"], zh: "我們在高溫下做預燒，抓出早期故障。", hint: "有連字號的名詞" }
    ],
    quiz: [
      { q: "What is a TSV?", o: ["A wire on the surface of a circuit board", "A type of test program", "A vertical connection through the silicon", "A plastic cover for the chip"], a: 2, w: "through-silicon via 是垂直貫穿矽的導電通道。" },
      { q: "Why do we probe the wafer before dicing?", o: ["To avoid packaging bad dies", "To make the wafer thinner", "To print the circuit", "To cool the wafer"], a: 0, w: "先找出壞晶粒，就不必花錢封裝它們。" },
      { q: "匯流排 1,024 bit、每腳 6.4 Gb/s，頻寬是多少？", o: ["約 160 GB/s", "約 6,554 GB/s", "約 1,024 GB/s", "約 819 GB/s"], a: 3, w: "1024 × 6.4 ÷ 8 = 819.2 GB/s。忘了除以 8 會得到 6,553.6 Gb/s。" },
      { q: "In a flip chip package, the die is connected mainly by ____.", o: ["long gold wires", "bumps", "glue", "light"], a: 1, w: "覆晶把晶片正面朝下，用 bump 直接接到基板。" },
      { q: "HBM 的頻寬比一條 DDR5 模組高很多，最主要的原因是什麼？", o: ["使用光傳輸", "工作溫度比較低", "容量比較小", "匯流排寬很多"], a: 3, w: "HBM3 有 1,024 條資料線，DDR5 模組是 64 條；每腳速率相近。" },
      { q: "What is the main purpose of burn-in?", o: ["To remove photoresist", "To screen out parts that would fail early", "To bond two wafers", "To increase the clock speed"], a: 1, w: "預燒用高溫與偏高電壓，讓體質弱的零件提早在工廠裡失效。" },
      { q: "小晶片策略要真正省錢，哪一個條件最重要？", o: ["組裝前先確認每顆小晶片都是好的", "所有小晶片一定要用同一個製程世代", "完全不使用中介層", "把小晶片做得越厚越好"], a: 0, w: "沒測就拼，全好的機率和一顆大晶片差不多；先挑出 known good die 才有好處。" },
      { q: "由上到下，2.5D 封裝的正確順序是哪一個？", o: ["基板 → 晶片 → 中介層 → 電路板", "中介層 → 晶片 → 電路板 → 基板", "晶片 → 中介層 → 基板 → 電路板", "晶片 → 電路板 → 中介層 → 基板"], a: 2, w: "晶片放在 interposer 上，interposer 放在 substrate 上，最後才接到電路板。" }
    ],
    next: "最後一集換你開口：交班、會議、信件到 STAR 面試，把前面學的字全部用上。",
    refs: [
      { t: "ServeTheHome：JEDEC Publishes JESD238 HBM3 Spec", url: "https://www.servethehome.com/jedec-publishes-jesd238-hbm3-spec-for-next-gen-accelerators/" },
      { t: "Wikipedia：High Bandwidth Memory（HBM3／HBM4 介面寬度與速率）", url: "https://en.wikipedia.org/wiki/High_Bandwidth_Memory" },
      { t: "Wikipedia：DDR5 SDRAM（模組寬度與頻寬）", url: "https://en.wikipedia.org/wiki/DDR5_SDRAM" },
      { t: "Semiconductor Engineering：Scaling Bump Pitches In Advanced Packaging", url: "https://semiengineering.com/scaling-bump-pitches-in-advanced-packaging" }
    ]
  },
  // ---------------------------------------------------------- EP12
  {
    no: 12, id: "u12", phase: 6, tier: "F 外商職場｜交班、會議、信件與面試",
    title: "進外商：交班、開會、面試全英文",
    hook: "面試官說：“Tell me about a time you solved a difficult problem.” 你有兩分鐘，第一句話要說什麼？",
    goals: [
      "能用英文在一分鐘內完成交班：狀態、影響、下一步",
      "能用英文說出會議中的請求、延期與升級通報，並寫一封清楚的追蹤信",
      "能用 STAR 結構，把自己的經驗整理成兩分鐘的面試回答"
    ],
    tags: "交班、會議英文、英文信件、面試、STAR",
    status: "planned", estDur: "約 9 分鐘", segWord: "小節",
    sections: [
      { t: 12, title: "凌晨兩點的紅燈" },
      { t: 38, title: "早上七點，把事情說清楚" },
      { t: 104, title: "為什麼這台最急" },
      { t: 182, title: "會議：誰、做什麼、何時" },
      { t: 244, title: "卡住了，找誰幫忙？" },
      { t: 313, title: "面試：故事在哪裡？" },
      { t: 378, title: "讀懂真英文" },
      { t: 416, title: "回想、重聽、看回第一集" }
    ],
    formula: "",
    pre: [
      { q: "交班時只說 “Tool 5 is down.” 夠不夠？", a: "不夠。接班的人還需要知道：什麼時候停的、影響哪些貨、做過什麼、下一步由誰負責、預計何時恢復。" },
      { q: "你今天做不完，英文信要怎麼寫才不失禮又負責？", a: "盡早說，並給新的時間：“I won't be able to finish this today. I can send it by 10 a.m. tomorrow. Does that work for you?”" },
      { q: "STAR 四個字母代表什麼？哪一段要說最多？", a: "Situation、Task、Action、Result。Action 要說最多，而且主詞用 I，講清楚你自己做了什麼。" }
    ],
    terms: [
      { en: "shift handover", m: "/ˈʃɪft ˌhændoʊvɚ/", zh: "交班", d: "換班時把機台狀態與待辦事項交代給下一班。", col: "during shift handover", ex: "Please be on time; shift handover starts at seven sharp.", exZh: "請準時到，交班七點整開始。", core: true },
      { en: "downtime", m: "/ˈdaʊnˌtaɪm/", zh: "停機時間", d: "機台無法生產的時間，分計畫內與計畫外。", col: "unplanned downtime", ex: "Unplanned downtime cost us almost six hours last week.", exZh: "上週計畫外的停機花掉我們將近六小時。", core: true },
      { en: "tool down", m: "/ˈtuːl ˌdaʊn/", zh: "機台停機", d: "機台故障或暫停的狀態；句子裡常說 the tool is down。", col: "report a tool down", ex: "We had a tool down at midnight because of a vacuum leak.", exZh: "半夜因為真空洩漏，有一台機台停機。", core: true },
      { en: "action item", m: "/ˈækʃən ˌaɪtəm/", zh: "待辦事項", d: "會議決定的具體工作，要有負責人與完成日。", col: "assign an action item", ex: "Each action item needs one owner and one due date.", exZh: "每個待辦事項都要有一位負責人和一個完成日。", core: true },
      { en: "follow up", m: "/ˌfɑːloʊ ˈʌp/", zh: "後續追蹤", d: "事後再聯絡或確認進度；名詞寫成 follow-up。", col: "follow up with the vendor", ex: "I'll follow up with the vendor and let you know tomorrow.", exZh: "我會再追廠商的進度，明天告訴你。", core: true },
      { en: "escalate", m: "/ˈɛskəˌleɪt/", zh: "往上通報；升級處理", d: "把自己層級解決不了的問題，交給更高層級協助。", col: "escalate the issue to the manager", ex: "If the part doesn't arrive by noon, please escalate to the site manager.", exZh: "零件如果中午前沒到，請往上通報給廠區主管。", core: true },
      { en: "workaround", m: "/ˈwɝːkəˌraʊnd/", zh: "暫時替代方案", d: "還沒根治前，先讓工作能繼續的繞道做法。", col: "find a workaround", ex: "The workaround keeps us running, but it is not a permanent fix.", exZh: "這個替代方案能讓我們繼續生產，但不是根本解法。", core: true },
      { en: "deadline", m: "/ˈdɛdˌlaɪn/", zh: "截止期限", d: "工作必須完成的最後時間。", col: "meet the deadline", ex: "Can we push the deadline back to next Wednesday?", exZh: "截止日可以延到下週三嗎？", core: true },
      { en: "bottleneck", m: "/ˈbɑːtəlˌnɛk/", zh: "瓶頸", d: "產能最小、決定整條線速度的那一站。", col: "the bottleneck tool", ex: "Right now the scanner is the bottleneck, so protect its uptime.", exZh: "目前曝光機是瓶頸，所以要確保它的可用時間。", core: true },
      { en: "cross-functional", m: "/ˌkrɔːsˈfʌŋkʃənəl/", zh: "跨部門的", d: "由製程、設備、品質等不同專業一起合作。", col: "a cross-functional team", ex: "She leads a cross-functional team of twelve engineers.", exZh: "她帶領一個十二位工程師的跨部門團隊。", core: true },
      { en: "hands-on experience", m: "/ˌhændzˈɑːn ɪkˈspɪriəns/", zh: "實作經驗", d: "親手操作過，而不只是讀過；experience 在此不可數。", col: "hands-on experience with etch tools", ex: "I gained hands-on experience with vacuum systems in graduate school.", exZh: "我在研究所累積了真空系統的實作經驗。", core: true },
      { en: "STAR method", m: "/ˈstɑːr ˌmɛθəd/", zh: "STAR 回答法", d: "依情境、任務、行動、結果的順序說經驗。", col: "use the STAR method", ex: "The STAR method stopped me from rambling in interviews.", exZh: "STAR 回答法讓我面試時不再東拉西扯。", core: true },
      { en: "uptime", m: "/ˈʌpˌtaɪm/", zh: "可用時間", d: "機台能正常工作的時間，常用百分比表示。", col: "improve tool uptime", ex: "Uptime was ninety-two percent, slightly below our target.", exZh: "可用時間是 92%，略低於目標。" },
      { en: "preventive maintenance", m: "/prɪˈvɛntɪv ˈmeɪntənəns/，縮寫 PM 唸字母", zh: "預防保養", d: "機台故障前就依計畫做的保養。", col: "schedule preventive maintenance", ex: "Preventive maintenance on Tool 3 is scheduled for Tuesday morning.", exZh: "3 號機台的預防保養排在星期二早上。" },
      { en: "ETA", m: "唸字母 E-T-A（estimated time of arrival）", zh: "預計到達或完成時間", d: "預估人、零件或結果何時會到。", col: "give me an ETA", ex: "Do you have an ETA for the replacement pump?", exZh: "替換的幫浦預計什麼時候到？" },
      { en: "turnaround time", m: "/ˈtɝːnəˌraʊnd taɪm/，縮寫 TAT 唸字母", zh: "處理時間", d: "從提出需求到拿到結果所花的時間。", col: "a 24-hour turnaround time", ex: "The lab promised a turnaround time of two days for our samples.", exZh: "實驗室答應兩天內交出我們樣品的結果。" },
      { en: "agenda", m: "/əˈdʒɛndə/", zh: "議程", d: "會議要討論的項目與順序。", col: "send out the agenda", ex: "There are three topics on the agenda this morning.", exZh: "今天早上的議程有三個主題。" },
      { en: "meeting minutes", m: "/ˈmiːtɪŋ ˈmɪnɪts/", zh: "會議紀錄", d: "記下決議與待辦事項的文件；這裡一律用複數。", col: "take meeting minutes", ex: "I'll send the meeting minutes to everyone this afternoon.", exZh: "我今天下午會把會議紀錄寄給大家。" },
      { en: "heads-up", m: "/ˈhɛdz ʌp/", zh: "事先提醒", d: "提前告知即將發生的事，讓對方有準備。", col: "give someone a heads-up", ex: "Thanks for the heads-up about tomorrow's power test.", exZh: "謝謝你先提醒明天的電力測試。" },
      { en: "on the same page", m: "/ɑːn ðə seɪm peɪdʒ/", zh: "有共識", d: "大家對狀況或做法的理解一致。", col: "make sure we're on the same page", ex: "Before we start, let's make sure we're on the same page.", exZh: "開始之前，先確認大家的理解一致。" },
      { en: "take ownership", m: "/teɪk ˈoʊnɚˌʃɪp/", zh: "主動負責到底", d: "把事情當成自己的責任，追到完成為止。", col: "take ownership of a project", ex: "He took ownership of the problem and solved it in two days.", exZh: "他主動扛下這個問題，兩天就解決了。" },
      { en: "stakeholder", m: "/ˈsteɪkˌhoʊldɚ/", zh: "利害關係人", d: "會受專案影響或需要參與決定的人。", col: "update the stakeholders", ex: "All stakeholders should approve the change before Friday.", exZh: "所有利害關係人都要在星期五前核准這項變更。" },
      { en: "trade-off", m: "/ˈtreɪd ɔːf/", zh: "取捨", d: "得到一項好處時，必須犧牲另一項。", col: "a trade-off between speed and quality", ex: "There is a trade-off between throughput and film quality.", exZh: "產出速度與薄膜品質之間需要取捨。" },
      { en: "behavioral question", m: "/bɪˈheɪvjərəl ˈkwɛstʃən/", zh: "行為面試題", d: "請你用過去的真實經驗，說明怎麼處理某種狀況。", col: "answer a behavioral question", ex: "Behavioral questions usually begin with \"Tell me about a time.\"", exZh: "行為面試題通常以「說說你曾經……」開頭。" }
    ],
    practice: {
      intro: "外商工作常要換算時區、回報機台數字、推算交期。美國亞利桑那州鳳凰城全年都是 UTC−7（不實施日光節約時間），臺灣是 UTC+8。",
      items: [
        { q: "臺灣時間星期四早上 8:00 開會，鳳凰城的同事是星期三幾點？用 24 小時制的整點作答。", a: 17, tol: 0.01, hint: "兩地相差 8 −（−7）= 15 小時，鳳凰城比較晚天亮。", explain: "星期四 08:00 往前推 15 小時，是星期三 17:00（5 p.m.）。" },
        { q: "一週 168 小時，計畫保養 8 小時，故障停機 5.5 小時。這台機台這週的可用時間（uptime）是幾 %？", a: 91.96, tol: 0.1, hint: "把兩種停機時間都從 168 小時扣掉，再除以 168。", explain: "(168 − 8 − 5.5) ÷ 168 = 154.5 ÷ 168 ≈ 91.96%。" },
        { q: "機台的可用率 90%、效能 85%、良品率 98%。整體設備效率（OEE）是幾 %？", a: 74.97, tol: 0.1, hint: "OEE = availability × performance × quality。", explain: "0.90 × 0.85 × 0.98 = 0.7497，約 75%。三項看起來都不差，乘起來卻只剩四分之三。" },
        { q: "廠商說 “The lead time is 12 business days.”（交期 12 個工作天）。你在 2027 年 3 月 5 日星期五下單，從下一個工作天開始算、期間沒有國定假日。零件會在 3 月幾日到？", a: 23, tol: 0.01, month: 3, hint: "3 月 8 日星期一是第 1 天；每週只算 5 天。", explain: "第 5 天是 3/12、第 10 天是 3/19、第 12 天是 3/23 星期二。12 個工作天等於 18 個日曆天。" }
      ]
    },
    notes: [
      { h: "一分鐘交班範本", b: "照「狀態 → 影響 → 已做 → 下一步」說：<br><i>Tool 5 went down at 2:15 a.m. with a pressure alarm. Lot 31 is on hold; no other lots are affected. We replaced the valve, and the leak check is running now. Next step: if it passes, run two monitor wafers before release. The ETA is 9 a.m.</i><br>時間、批號、負責人都要講具體數字，不要只說 soon 或 some lots。" },
      { h: "會議裡最好用的六句話", b: "聽不清楚：<i>Sorry, could you say that again?</i><br>確認理解：<i>Just to make sure I understand, you want the data by Friday, right?</i><br>表達不同意見：<i>I see your point. My concern is the particle count.</i><br>爭取時間：<i>Let me check and get back to you by 3 p.m.</i><br>確認分工：<i>Who's taking this action item?</i><br>收尾：<i>So, to recap, we have two action items.</i>" },
      { h: "追蹤信：主旨寫出要什麼", b: "<b>Subject: Tool 5 leak check: data needed by Thu, March 4</b><br><i>Hi Leo,<br>Following up on this morning's meeting: could you send me the leak check data by Thursday noon? I need it to finish the report before Friday's deadline.<br>If the timing doesn't work, please let me know today and I'll adjust the plan.<br>Thanks,<br>Mia</i><br>一封信只講一件事；第一句就說你需要什麼、什麼時候要。" },
      { h: "往上通報不是告狀", b: "escalate 的重點是「需要更高層級的資源或決定」，不是抱怨某個人。說法是：事實＋試過什麼＋需要什麼。<i>The part is two days late, and the vendor hasn't replied since Monday. We have a workaround until Friday. Could you help us contact their manager?</i> 附上 workaround，主管才知道還有多少時間。" },
      { h: "STAR 回答範例", b: "<b>Situation</b>：<i>In my lab, our etch results changed from day to day.</i><br><b>Task</b>：<i>I was responsible for making the process repeatable before a project review.</i><br><b>Action</b>：<i>I logged every run for two weeks, compared the data, and found that the chamber temperature was drifting. I added a warm-up step and wrote a checklist for the team.</i><br><b>Result</b>：<i>The variation dropped by half, and the team still uses the checklist today.</i><br>Action 占一半以上的時間；Result 盡量有數字，而且一定要是真的。" },
      { h: "常見誤解：英文要完美才敢開口", b: "交班和會議要的是<b>清楚、準確</b>，短句就是好句子。真正會出事的是沒聽懂卻說 yes。把數字與日期複誦一次：<i>Fifteen or fifty? One-five or five-zero?</i> 日期也要小心，03/05 在美國是 3 月 5 日，在很多歐洲國家是 5 月 3 日，信裡寫成 <b>March 5</b> 最安全。" },
      { h: "易混淆字對照", b: "<b>follow up</b>（動詞，分開寫）／<b>follow-up</b>（名詞、形容詞）。<b>by Friday</b>（最晚星期五完成）≠ <b>until Friday</b>（一直持續到星期五）。<b>experience</b> 指經驗時不可數，不說 <i>many experiences in etching</i>，改說 <i>a lot of experience</i>。<b>minutes</b> 在會議裡是「紀錄」，不是分鐘。" }
    ],
    parse: {
      src: "Job posting（職缺要求）",
      en: "The ideal candidate has hands-on experience with vacuum equipment, works well in cross-functional teams, and can clearly explain technical problems to customers who do not have an engineering background.",
      chunks: [
        { en: "The ideal candidate ", zh: "理想的應徵者", role: "subject" },
        { en: "has ", zh: "具備", role: "verb" },
        { en: "hands-on experience with vacuum equipment, ", zh: "真空設備的實作經驗，", role: "object" },
        { en: "works well ", zh: "能順利合作", role: "verb" },
        { en: "in cross-functional teams, ", zh: "在跨部門團隊中，", role: "modifier" },
        { en: "and ", zh: "並且", role: "connector" },
        { en: "can clearly explain ", zh: "能清楚說明", role: "verb" },
        { en: "technical problems ", zh: "技術問題", role: "object" },
        { en: "to customers who do not have an engineering background.", zh: "給沒有工程背景的客戶聽。", role: "modifier" }
      ],
      zh: "理想的應徵者具備真空設備的實作經驗，能在跨部門團隊中順利合作，並且能向沒有工程背景的客戶清楚說明技術問題。",
      tip: "一個主詞帶三個平行動詞：has、works、can explain。讀職缺時把動詞圈起來，每個動詞就是一題面試題，各準備一個 STAR 故事。"
    },
    dialog: [
      { who: "Mia", en: "Morning, Leo. Ready for the shift handover?", zh: "早安，Leo。可以交班了嗎？" },
      { who: "Leo", en: "Go ahead. What happened overnight?", zh: "請說，昨晚發生什麼事？" },
      { who: "Mia", en: "Tool 5 went down at 2 a.m. Total downtime so far is five hours.", zh: "5 號機台凌晨兩點停機，到目前為止停了五個小時。" },
      { who: "Leo", en: "That's our bottleneck. Do we have a workaround?", zh: "那台是我們的瓶頸。有替代方案嗎？" },
      { who: "Mia", en: "Yes. We moved the urgent lots to Tool 8, so we can still meet the deadline.", zh: "有。急件已經移到 8 號機台，所以還趕得上期限。" },
      { who: "Leo", en: "Good thinking. Did you call the vendor?", zh: "想得很周到。你有打電話給廠商嗎？" },
      { who: "Mia", en: "I did. They'll be on site at ten. Could you follow up with them after that?", zh: "有。他們十點會到現場，之後可以請你追進度嗎？" },
      { who: "Leo", en: "Of course. Put that down as an action item with my name on it.", zh: "當然。把這件事列為待辦事項，負責人寫我。" },
      { who: "Mia", en: "Will do. And Leo, I have an interview question to practice with you later.", zh: "沒問題。對了 Leo，晚點想跟你練習一題面試題。" },
      { who: "Leo", en: "Sure. Use the STAR method, and start with the situation.", zh: "好啊。用 STAR 回答法，從情境開始說。" }
    ],
    drill: [
      { s: "Let's go over the open issues during shift ____.", a: ["handover", "handoff"], zh: "交班時我們來看一下未解決的問題。", hint: "hand ＋ over" },
      { s: "We need to reduce unplanned ____ on this tool.", a: ["downtime"], zh: "我們要減少這台機台的計畫外停機時間。", hint: "uptime 的相反" },
      { s: "The tool is ____, so please don't send any wafers.", a: ["down"], zh: "機台停機了，請不要送晶圓過來。", hint: "up 的相反" },
      { s: "Who owns this ____ item?", a: ["action"], zh: "這個待辦事項由誰負責？", hint: "「行動」" },
      { s: "I'm writing to ____ up on my last email.", a: ["follow"], zh: "我寫這封信是想追蹤上一封信的事。", hint: "「跟隨」" },
      { s: "If we can't fix it today, we should ____ it to management.", a: ["escalate"], zh: "今天修不好的話，就該往上通報給管理層。", hint: "和電扶梯 escalator 同源" },
      { s: "This is only a ____, not a permanent solution.", a: ["workaround"], zh: "這只是暫時替代方案，不是永久解法。", hint: "work ＋ 繞過" },
      { s: "We worked all weekend to meet the ____.", a: ["deadline"], zh: "我們整個週末都在趕截止期限。", hint: "dead 開頭" },
      { s: "The slowest step is the ____ of the whole line.", a: ["bottleneck"], zh: "最慢的一站就是整條線的瓶頸。", hint: "瓶子的脖子" },
      { s: "Do you have any hands-on ____ with this equipment?", a: ["experience"], zh: "你有這種設備的實作經驗嗎？", hint: "不可數名詞" }
    ],
    quiz: [
      { q: "Which handover message is the most useful?", o: ["Tool 5 has some problems.", "Tool 5 went down at 2 a.m.; Lot 31 is on hold; the vendor arrives at 10.", "Everything is fine, I think.", "Ask the last shift about Tool 5."], a: 1, w: "好的交班有時間、影響範圍和下一步，接班的人不用再猜。" },
      { q: "“Please send me the data by Friday.” 這句話的意思是什麼？", o: ["從星期五開始每天寄", "星期五以後再寄", "一直寄到星期五", "最晚星期五要寄到"], a: 3, w: "by 表示最晚期限；until 才是持續到某個時間。" },
      { q: "You cannot fix a problem at your level and need your manager's help. You should ____ it.", o: ["escalate", "ignore", "dice", "anneal"], a: 0, w: "escalate 是把問題交給更高層級，請求資源或決定。" },
      { q: "In the STAR method, which part should be the longest?", o: ["Situation", "Task", "Action", "Result"], a: 2, w: "面試官最想知道你自己做了什麼，所以 Action 要說得最具體。" },
      { q: "What is a workaround?", o: ["A temporary way to keep working", "A final report", "A meeting room", "A type of vacuum pump"], a: 0, w: "workaround 讓工作先繼續，但問題還沒根治。" },
      { q: "哪一句最適合用來婉轉地表達不同意見？", o: ["You are wrong.", "Whatever.", "No way.", "I see your point. My concern is the timeline."], a: 3, w: "先承認對方的觀點，再具體說出你擔心的事，討論才能繼續。" },
      { q: "寫履歷或面試時，哪一種說法正確？", o: ["I have many hands-on experiences in etching.", "I have three years of hands-on experience in etching.", "I have hand-on experience of three year.", "I am hands-on experience three years."], a: 1, w: "experience 指工作經驗時不可數，說 three years of hands-on experience。" },
      { q: "生產線有四站，每小時產能分別是 120、90、60、100 片。哪一站是 bottleneck？", o: ["120 片的那一站", "100 片的那一站", "60 片的那一站", "90 片的那一站"], a: 2, w: "整條線的產出受最慢的一站限制，也就是每小時 60 片。" }
    ],
    next: "12 集都看完了。回到第 1 集，把 144 個必背字的背誦卡再跑一輪，然後用 STAR 錄下自己的兩分鐘回答。",
    refs: [
      { t: "WGU Career Services：Using the STAR Interview Approach", url: "https://careers.wgu.edu/resources/using-the-star-interview-approach/" },
      { t: "Wikipedia：Overall equipment effectiveness（OEE）", url: "https://en.wikipedia.org/wiki/Overall_equipment_effectiveness" },
      { t: "timeanddate.com：Time Zone in Phoenix, Arizona", url: "https://www.timeanddate.com/time/zone/usa/phoenix" }
    ]
  },
];

// 三級切換與跨級連結（build.py 產生）
window.LEVEL = "basic"; window.SITE_ROOT = "./";
window.LEVELS = [{"id": "basic", "name": "入門", "path": "", "ep": "EP", "who": "一般人、轉職者、大一大二。不必先學過物理。", "can": "聽懂產線上的關鍵字，答得出面試基本題。", "pick": "看到 yield、threshold voltage 還要查中文。", "key": "semi-english-v1"}, {"id": "advanced", "name": "進階", "path": "advanced/", "ep": "A", "who": "學過入門，或本科大三以上、準備或剛進外商的工程師。", "can": "看懂製程整合文件與數據圖，在會議上說明趨勢和原因。", "pick": "知道 inversion 是什麼，但還沒辦法用英文解釋一張 C–V 曲線。", "key": "semi-english-adv-v1"}, {"id": "pro", "name": "專業高階", "path": "pro/", "ep": "P", "who": "碩博士、在職工程師、技術主管。", "can": "讀懂會議論文與模型假設，寫報告、做技術辯護、對客戶說明。", "pick": "看得懂數據圖，想進一步讀論文、守住自己的論點。", "key": "semi-english-pro-v1"}];
window.XREF = {"u01": {"need": [], "more": []}, "u02": {"need": [], "more": [{"ep": "A01", "title": "能帶工程與載子統計", "href": "advanced/#a01"}, {"ep": "P08", "title": "TCAD 與模型校準", "href": "pro/#p08"}]}, "u03": {"need": [], "more": [{"ep": "A01", "title": "能帶工程與載子統計", "href": "advanced/#a01"}, {"ep": "P03", "title": "功率與化合物半導體", "href": "pro/#p03"}, {"ep": "P08", "title": "TCAD 與模型校準", "href": "pro/#p08"}]}, "u04": {"need": [], "more": [{"ep": "A02", "title": "MOS 電容與 C–V 曲線", "href": "advanced/#a02"}, {"ep": "A03", "title": "短通道電晶體與漏電", "href": "advanced/#a03"}, {"ep": "P01", "title": "量子傳輸與奈米尺度電晶體", "href": "pro/#p01"}, {"ep": "P03", "title": "功率與化合物半導體", "href": "pro/#p03"}]}, "u05": {"need": [], "more": [{"ep": "A03", "title": "短通道電晶體與漏電", "href": "advanced/#a03"}, {"ep": "A04", "title": "FinFET 與 GAA 製程整合", "href": "advanced/#a04"}, {"ep": "A05", "title": "記憶體怎麼讀寫、怎麼出錯", "href": "advanced/#a05"}, {"ep": "P02", "title": "微縮極限與新架構", "href": "pro/#p02"}, {"ep": "P04", "title": "新興記憶體與記憶體內運算", "href": "pro/#p04"}, {"ep": "P06", "title": "設計與製程協同最佳化", "href": "pro/#p06"}]}, "u06": {"need": [], "more": [{"ep": "A09", "title": "量測、實驗設計與統計", "href": "advanced/#a09"}]}, "u07": {"need": [], "more": [{"ep": "A06", "title": "微影的解析度與製程窗口", "href": "advanced/#a06"}, {"ep": "P05", "title": "High-NA EUV 與計算微影", "href": "pro/#p05"}]}, "u08": {"need": [], "more": [{"ep": "A07", "title": "電漿與蝕刻機制", "href": "advanced/#a07"}, {"ep": "A08", "title": "薄膜、研磨與導線整合", "href": "advanced/#a08"}]}, "u09": {"need": [], "more": [{"ep": "A04", "title": "FinFET 與 GAA 製程整合", "href": "advanced/#a04"}, {"ep": "A08", "title": "薄膜、研磨與導線整合", "href": "advanced/#a08"}]}, "u10": {"need": [], "more": [{"ep": "A09", "title": "量測、實驗設計與統計", "href": "advanced/#a09"}, {"ep": "A10", "title": "可靠度物理與壽命預測", "href": "advanced/#a10"}, {"ep": "P07", "title": "良率學習與智慧製造", "href": "pro/#p07"}]}, "u11": {"need": [], "more": [{"ep": "A11", "title": "先進封裝、散熱與測試工程", "href": "advanced/#a11"}, {"ep": "P09", "title": "AI 晶片與系統級封裝", "href": "pro/#p09"}]}, "u12": {"need": [], "more": [{"ep": "A12", "title": "用英文報告數據與推動決定", "href": "advanced/#a12"}, {"ep": "P10", "title": "讀懂與寫出會議論文", "href": "pro/#p10"}, {"ep": "P11", "title": "專利、合約與供應鏈法遵", "href": "pro/#p11"}, {"ep": "P12", "title": "外商技術領導與談判", "href": "pro/#p12"}]}};
