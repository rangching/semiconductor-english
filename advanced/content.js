// 《半導體英文》進階級，由 _site_src/build.py 合併產生；請改 _site_src/adv/ 下的來源檔
const R = String.raw;

window.SERIES = {
  title: "半導體英文：進階級", short: "半導體英文 進階",
  brand: "Semi<b>English</b><span class=\"long\"> 半導體英文</span>",
  storeKey: "semi-english-adv-v1", ep: "A", lot: "SA", side: true, numberNotes: true, zoom: 50, film: 250,
  heroTitle: "讀懂數據，<span class=\"hl\">說清楚原因</span>",
  lead: "進階級 12 集、288 個術語，從元件物理讀到會議簡報。",
  license: "© 2026 半導體英文製作團隊。內容以 CC BY-NC-SA 4.0 授權",
  contact: "https://github.com/rangching/semiconductor-english/issues",
  symLabel: "音標", cast: "Leo 是製程整合工程師，Mia 是到職約一年的工程師。",
  heroLabel: "可旋轉的 300 mm 晶圓：表面顏色由薄膜干涉計算得到，點晶粒會出現一個英文關鍵字",
  footer: "公司名稱與商標屬各權利人所有；本站為個人製作的學習教材，與任何公司無關。",
  description: "半導體英文進階級：12 集網頁課程，讀懂製程整合文件、設備規格與數據圖，背下 288 個進階術語。",
  routeIntro: "建議一週一到兩集：先答前測、讀 8 個小節的講義，再動手算練習題，隔天背卡，第三天做句子拆解與對話跟讀。每集開頭列出「建議先會」的入門集數，沒把握就先回去看。",
  before: [
    { h: "先看機制，再背字", b: "每集講義 8 個小節，從現象講到原因與數量級。能說出為什麼，字才記得住。" },
    { h: "練習要動手算", b: "每集 4 題數值題都能用紙筆或計算機算完，附逐步解答。" },
    { h: "練習說因果", b: "對話用會議、交班和除錯情境。跟讀時留意 because of、as a result、which suggests 這些連接方式。" }
  ],
  phases: [
    { id: 1, c: 2, name: "A 元件物理", range: "A01–A03", desc: "載子統計、MOS 電容與短通道效應。" },
    { id: 2, c: 3, name: "B 製程整合與記憶體", range: "A04–A05", desc: "GAA 流程怎麼串起來，記憶體怎麼讀寫。" },
    { id: 3, c: 4, name: "C 單元製程", range: "A06–A08", desc: "微影、蝕刻、薄膜與研磨的機制。" },
    { id: 4, c: 5, name: "D 量測與可靠度", range: "A09–A10", desc: "用實驗設計和統計判斷數據可不可信。" },
    { id: 5, c: 1, name: "E 封裝與測試", range: "A11", desc: "散熱、應力、訊號與測試覆蓋率。" },
    { id: 6, c: 6, name: "F 會議與簡報", range: "A12", desc: "用英文說清楚數據並推動決定。" }
  ]
};

window.UNITS = [
// ---------------------------------------------------------- a01
{
  no: 1, id: "a01", phase: 1, tier: "元件｜載子統計",
  title: "能帶工程與載子統計",
  hook: "摻雜加十倍，載子就一定多十倍嗎？什麼時候教科書上的指數公式會開始失準？",
  goals: [
    "能說明狀態密度與 Fermi–Dirac 分布怎麼合起來決定載子濃度，並指出 Boltzmann 近似的成立條件",
    "能比較輻射、缺陷與 Auger 三種復合，並估算合併後的載子壽命",
    "能用英文說出載子濃度、壽命隨溫度或摻雜變化的趨勢與原因"
  ],
  tags: "狀態密度、Fermi–Dirac、Boltzmann 近似、有效質量、準費米能階、載子壽命、復合、能隙窄化",
  formula: R`n_0=N_c\,e^{-(E_c-E_F)/kT},\qquad n_0\,p_0=n_i^2\qquad(E_c-E_F\gtrsim 3kT,\ E_F-E_v\gtrsim 3kT)`,
  pre: [
    { q: "費米能階升高、靠近導帶底，電子濃度會變多還是變少？", a: "變多。非簡併時，$E_c-E_F$ 每縮小 $kT\\ln 10$（室溫約 60 meV），電子濃度約增加十倍。" },
    { q: "矽和砷化鎵，哪一個比較會發光？為什麼？", a: "砷化鎵。它是直接能隙，電子和電洞可以直接復合並放出光子；矽是間接能隙，還需要聲子幫忙補足動量，機率低很多。" },
    { q: "“The carrier lifetime dropped by a factor of ten.” 壽命變成原來的多少？", a: "十分之一。by a factor of ten 是除以十，不是減少 10%。" }
  ],
  terms: [
    { en: "density of states", m: "/ˈdɛnsəti əv steɪts/", zh: "狀態密度", d: "單位體積、單位能量內可供電子占據的量子狀態數目。", col: "the conduction-band density of states／calculate the density of states", ex: "The density of states tells us how many seats are available, not how many of them are actually occupied by electrons.", exZh: "狀態密度告訴我們有多少座位可坐，不是告訴我們實際坐了多少電子。", core: true },
    { en: "Fermi-Dirac distribution", m: "/ˈfɝːmi dɪˈræk ˌdɪstrɪˈbjuːʃən/", zh: "費米–狄拉克分布", d: "熱平衡時，能量 E 的狀態被電子占據的機率。", col: "follow the Fermi-Dirac distribution／use Fermi-Dirac statistics", ex: "According to the Fermi-Dirac distribution, a state exactly at the Fermi level has a fifty percent chance of being occupied.", exZh: "依照費米–狄拉克分布，能量剛好在費米能階的狀態，被占據的機率是五成。", core: true },
    { en: "effective mass", m: "/ɪˈfɛktɪv mæs/", zh: "有效質量", d: "把晶格週期位能的影響併進去後，載子對外力表現出的等效質量。", col: "a light effective mass／extract the effective mass", ex: "Strain changes the curvature of the band, so the holes end up with a lighter effective mass along the channel.", exZh: "應變改變了能帶的曲率，所以電洞沿著通道方向的有效質量變輕了。", core: true },
    { en: "direct bandgap", m: "/dəˈrɛkt ˈbændˌɡæp/", zh: "直接能隙", d: "導帶最低點與價帶最高點落在同一個 k 值的能隙。", col: "a direct-bandgap material／have a direct bandgap", ex: "Gallium arsenide has a direct bandgap, which is why it emits light far more efficiently than silicon does.", exZh: "砷化鎵有直接能隙，所以它的發光效率遠高於矽。", core: true },
    { en: "indirect bandgap", m: "/ˌɪndəˈrɛkt ˈbændˌɡæp/", zh: "間接能隙", d: "導帶最低點與價帶最高點的 k 值不同，躍遷時需要聲子補足動量。", col: "an indirect-bandgap semiconductor", ex: "Because silicon has an indirect bandgap, it absorbs near-infrared light weakly, so image sensors need a thicker absorption layer.", exZh: "因為矽是間接能隙，對近紅外光吸收很弱，所以影像感測器需要較厚的吸收層。", core: true },
    { en: "phonon", m: "/ˈfoʊnɑːn/", zh: "聲子", d: "晶格振動的能量量子，會和電子交換能量與動量。", col: "phonon scattering／emit a phonon", ex: "As the temperature rises, phonon scattering becomes stronger, and as a result the carrier mobility goes down.", exZh: "溫度升高時，聲子散射變強，載子遷移率因此下降。", core: true },
    { en: "degenerate doping", m: "/dɪˈdʒɛnərət ˈdoʊpɪŋ/", zh: "簡併摻雜", d: "摻雜重到費米能階離帶邊不到約 3kT，甚至進入能帶。", col: "a degenerately doped region", ex: "Degenerate doping in the source and drain makes the silicon behave almost like a metal at the contact.", exZh: "源極與汲極的簡併摻雜，讓矽在接觸處的表現幾乎像金屬。", core: true },
    { en: "quasi-Fermi level", m: "/ˈkwɑːzi ˈfɝːmi ˈlɛvəl/", zh: "準費米能階", d: "非平衡時，分別描述電子與電洞濃度的兩條費米能階。", col: "the electron quasi-Fermi level／quasi-Fermi level splitting", ex: "Under forward bias, the electron quasi-Fermi level moves above the hole quasi-Fermi level near the junction.", exZh: "順向偏壓下，接面附近的電子準費米能階會高於電洞準費米能階。", core: true },
    { en: "carrier lifetime", m: "/ˈkæriɚ ˈlaɪftaɪm/", zh: "載子壽命", d: "多餘載子在復合之前平均存在的時間。", col: "measure the carrier lifetime／a long minority-carrier lifetime", ex: "We measure the carrier lifetime on monitor wafers every week because it is very sensitive to metal contamination.", exZh: "我們每週在監控片上量載子壽命，因為它對金屬汙染非常敏感。", core: true },
    { en: "trap state", m: "/træp steɪt/", zh: "陷阱態", d: "缺陷或雜質在能隙中形成、能抓住載子的能階。", col: "a deep trap state／passivate trap states", ex: "Hydrogen annealing passivates many of the trap states at the interface, so the leakage current drops noticeably afterward.", exZh: "氫氣退火會鈍化介面上的許多陷阱態，所以之後漏電流明顯下降。", core: true },
    { en: "electron affinity", m: "/ɪˈlɛktrɑːn əˈfɪnəti/", zh: "電子親和力", d: "把電子從導帶底移到真空能階所需的能量，是材料參數。", col: "the electron affinity of silicon／a low electron affinity", ex: "The difference in electron affinity between silicon and its oxide creates the barrier that keeps electrons in the channel.", exZh: "矽和氧化層之間的電子親和力差，形成了把電子留在通道裡的能障。", core: true },
    { en: "bandgap narrowing", m: "/ˈbændˌɡæp ˈnæroʊɪŋ/", zh: "能隙窄化", d: "重摻雜使有效能隙變小的現象。", col: "account for bandgap narrowing／a bandgap-narrowing model", ex: "If the model ignores bandgap narrowing, it will underestimate the minority carrier concentration in the heavily doped emitter.", exZh: "如果模型忽略能隙窄化，就會低估重摻雜射極中的少數載子濃度。", core: true },
    { en: "Brillouin zone", m: "/briːˈlwæn zoʊn/", say: "bree lwan zone", zh: "布里淵區", d: "倒空間中的基本單元，涵蓋所有不重複的 k 值。", col: "the first Brillouin zone／at the zone center", ex: "In silicon, the conduction band minimum lies close to the edge of the Brillouin zone rather than at its center.", exZh: "矽的導帶最低點靠近布里淵區的邊緣，不在中心。" },
    { en: "E-k diagram", m: "唸 E-K diagram /ˌiː ˈkeɪ ˈdaɪəɡræm/", say: "E K diagram", zh: "能量–波向量圖", d: "橫軸為波向量 k、縱軸為能量 E 的能帶圖。", col: "plot the E-k diagram／read an E-k diagram", ex: "Look at the E-k diagram first; a sharply curved band means that the carriers there respond quickly to a field.", exZh: "先看 E-k 圖；能帶彎得越急，表示那裡的載子對電場的反應越快。" },
    { en: "effective density of states", m: "/ɪˈfɛktɪv ˈdɛnsəti əv steɪts/", zh: "有效狀態密度", d: "把整個能帶的狀態折算到帶邊的等效濃度，記作 Nc、Nv。", col: "the effective density of states at 300 K", ex: "At room temperature, the effective density of states in the silicon conduction band is about three times ten to the nineteenth.", exZh: "室溫下，矽導帶的有效狀態密度大約是 3 乘 10 的 19 次方。" },
    { en: "Boltzmann approximation", m: "/ˈboʊltsmən əˌprɑːksəˈmeɪʃən/", zh: "波茲曼近似", d: "能量高於費米能階約 3kT 以上時，用指數代替完整分布。", col: "apply the Boltzmann approximation／the approximation breaks down", ex: "The Boltzmann approximation breaks down once the Fermi level comes within about three kT of the band edge.", exZh: "當費米能階離帶邊不到約 3kT，波茲曼近似就不成立了。" },
    { en: "mass action law", m: "/mæs ˈækʃən lɔː/", zh: "質量作用定律", d: "熱平衡且非簡併時，電子與電洞濃度的乘積等於本質濃度平方。", col: "apply the mass action law", ex: "At equilibrium, the mass action law says that raising the electron concentration must lower the hole concentration proportionally.", exZh: "在熱平衡下，質量作用定律說，電子濃度提高，電洞濃度就必須等比例降低。" },
    { en: "ionization energy", m: "/ˌaɪənəˈzeɪʃən ˈɛnɚdʒi/", zh: "游離能", d: "讓摻質釋出載子、變成離子所需的能量。", col: "a shallow ionization energy", ex: "Phosphorus has an ionization energy of about 45 meV in silicon, so almost every donor is ionized at room temperature.", exZh: "磷在矽中的游離能約 45 meV，所以室溫下幾乎每個施體都已游離。" },
    { en: "compensation", m: "/ˌkɑːmpənˈseɪʃən/", zh: "補償（摻雜互相抵消）", d: "施體與受體同時存在時互相抵消，只剩淨摻雜貢獻載子。", col: "compensation doping／a compensated region", ex: "Compensation lowers the free carrier concentration, but both dopant types still scatter carriers, so the mobility suffers as well.", exZh: "補償會降低自由載子濃度，但兩種摻質都還會散射載子，所以遷移率也跟著變差。" },
    { en: "freeze-out", m: "/ˈfriːz aʊt/", zh: "載子凍結", d: "低溫下摻質無法完全游離，載子濃度低於摻雜濃度。", col: "carrier freeze-out／the freeze-out regime", ex: "At liquid nitrogen temperature, freeze-out may leave a lightly doped region with far fewer carriers than dopant atoms.", exZh: "在液態氮溫度下，載子凍結可能讓輕摻雜區的載子遠少於摻質原子。" },
    { en: "recombination center", m: "/ˌriːkɑːmbəˈneɪʃən ˈsɛntɚ/", zh: "復合中心", d: "靠近能隙中央、能先後抓住電子與電洞而使其復合的能階。", col: "act as a recombination center", ex: "Iron atoms can act as a recombination center in silicon, and even a tiny amount will shorten the lifetime.", exZh: "鐵原子在矽中可以成為復合中心，即使極少量也會縮短壽命。" },
    { en: "radiative recombination", m: "/ˈreɪdiˌeɪtɪv ˌriːkɑːmbəˈneɪʃən/", zh: "輻射復合", d: "電子與電洞復合並放出光子的過程。", col: "dominated by radiative recombination", ex: "In a good laser diode, radiative recombination dominates, so most of the injected carriers turn into photons instead of heat.", exZh: "在好的雷射二極體中，輻射復合占主導，所以注入的載子大多變成光子，而不是熱。" },
    { en: "Auger recombination", m: "/oʊˈʒeɪ ˌriːkɑːmbəˈneɪʃən/", say: "oh zhay recombination", zh: "歐傑復合", d: "復合能量交給第三個載子的過程，在高載子濃度時變得重要。", col: "limited by Auger recombination", ex: "Auger recombination involves three carriers, so its rate climbs steeply when the doping level becomes very high.", exZh: "歐傑復合牽涉三個載子，所以摻雜很高時，它的速率會急遽上升。" },
    { en: "surface recombination velocity", m: "/ˈsɝːfəs ˌriːkɑːmbəˈneɪʃən vəˈlɑːsəti/", zh: "表面復合速度", d: "描述載子在表面復合快慢的參數，單位是 cm/s。", col: "reduce the surface recombination velocity", ex: "A clean thermal oxide keeps the surface recombination velocity low, which makes the bulk lifetime easier to extract.", exZh: "乾淨的熱氧化層讓表面復合速度維持很低，因此比較容易取出塊材壽命。" }
  ],
  parse: [
    { src: "Technical report（材料分析報告）", en: "Because the emitter is degenerately doped, the Boltzmann approximation overestimates the electron concentration, and Fermi-Dirac statistics must be used to calculate the junction current accurately.", chunks: [
      { en: "Because ", zh: "因為", role: "connector" },
      { en: "the emitter ", zh: "射極", role: "subject" },
      { en: "is degenerately doped, ", zh: "是簡併摻雜的，", role: "verb" },
      { en: "the Boltzmann approximation ", zh: "波茲曼近似", role: "subject" },
      { en: "overestimates ", zh: "會高估", role: "verb" },
      { en: "the electron concentration, ", zh: "電子濃度，", role: "object" },
      { en: "and ", zh: "而且", role: "connector" },
      { en: "Fermi-Dirac statistics ", zh: "費米–狄拉克統計", role: "subject" },
      { en: "must be used ", zh: "必須被採用", role: "verb" },
      { en: "to calculate the junction current accurately.", zh: "才能準確計算接面電流", role: "modifier" }
    ], zh: "因為射極是簡併摻雜，波茲曼近似會高估電子濃度，必須改用費米–狄拉克統計，才能準確計算接面電流。", tip: "先切成三段：Because 帶出原因，中間是結果，and 後面是對策。must be used 用被動，因為重點是「該用哪個方法」，不是誰去用；to calculate… 說明目的。" },
    { src: "Process monitor report（爐管監控報告）", en: "The minority carrier lifetime measured on the monitor wafers decreased by a factor of three after the furnace maintenance, which suggests that metal contamination was introduced during the repair.", chunks: [
      { en: "The minority carrier lifetime ", zh: "少數載子壽命", role: "subject" },
      { en: "measured on the monitor wafers ", zh: "在監控片上量到的", role: "modifier" },
      { en: "decreased ", zh: "下降了", role: "verb" },
      { en: "by a factor of three ", zh: "變成三分之一", role: "modifier" },
      { en: "after the furnace maintenance, ", zh: "在爐管保養之後，", role: "modifier" },
      { en: "which ", zh: "這件事", role: "connector" },
      { en: "suggests ", zh: "顯示可能", role: "verb" },
      { en: "that metal contamination was introduced during the repair.", zh: "維修過程帶進了金屬汙染", role: "object" }
    ], zh: "監控片上量到的少數載子壽命，在爐管保養後降為三分之一，顯示維修過程中可能帶進了金屬汙染。", tip: "主詞後面的 measured on… 是形容 lifetime 的過去分詞片語，真正的動詞是 decreased。逗號加 which 指的是前面整件事；suggests 表示「有跡象」，比 proves 保守。" }
  ],
  dialog: [
    { who: "Leo", en: "The carrier lifetime on yesterday's monitor wafers fell from 90 to 9 microseconds. Any ideas?", zh: "昨天監控片的載子壽命從 90 微秒掉到 9 微秒。你有什麼想法？" },
    { who: "Mia", en: "That's a factor of ten. The doping didn't change, so I don't think it's Auger recombination.", zh: "那是差十倍。摻雜沒變，所以我不認為是歐傑復合。" },
    { who: "Leo", en: "Good point. What's left, then?", zh: "有道理。那還剩下什麼？" },
    { who: "Mia", en: "A new trap state near midgap. Iron from the furnace parts would do that.", zh: "靠近能隙中央多了一個陷阱態。爐管零件帶來的鐵就會這樣。" },
    { who: "Leo", en: "Could it be the surface instead of the bulk?", zh: "會不會是表面，而不是塊材的問題？" },
    { who: "Mia", en: "Possibly. I can re-passivate two wafers and measure again. If the lifetime recovers, it was the surface.", zh: "有可能。我可以把兩片重新鈍化再量一次。如果壽命回來了，就是表面的問題。" },
    { who: "Leo", en: "Do that. By the way, why did the simulation miss the emitter current by 30 percent?", zh: "就這麼做。對了，為什麼模擬的射極電流差了 30%？" },
    { who: "Mia", en: "The deck used Boltzmann statistics. With degenerate doping, we need the full Fermi-Dirac distribution.", zh: "模擬設定用的是波茲曼統計。在簡併摻雜下，要用完整的費米–狄拉克分布。" },
    { who: "Leo", en: "And did you switch on bandgap narrowing?", zh: "那你有把能隙窄化打開嗎？" },
    { who: "Mia", en: "Not yet. I'll turn both on and send you the comparison by noon.", zh: "還沒。我會兩個都打開，中午前把比較結果寄給你。" }
  ],
  drill: [
    { s: "Silicon has an ____ bandgap, so it is a poor light emitter.", a: ["indirect"], zh: "矽是間接能隙，所以不擅長發光。", hint: "直接的相反，字首表示「不」" },
    { s: "The band is flat there, so the ____ mass of the holes is heavy.", a: ["effective"], zh: "那裡的能帶很平，所以電洞的有效質量很重。", hint: "「等效」的那個形容詞" },
    { s: "An electron needs a ____ to supply the missing momentum.", a: ["phonon"], zh: "電子需要一個聲子來補足缺少的動量。", hint: "晶格振動的量子，和 photon 只差一個字母" },
    { s: "We need Fermi-Dirac statistics because the region is ____ doped.", a: ["degenerately"], zh: "因為這個區域是簡併摻雜，我們需要用費米–狄拉克統計。", hint: "修飾 doped，要用副詞" },
    { s: "Under illumination, the two ____ levels split apart.", a: ["quasi-Fermi", "quasi Fermi"], zh: "照光時，兩條準費米能階會分開。", hint: "「準」的字首加上一位物理學家的姓" },
    { s: "The lifetime fell by a ____ of ten after the contamination.", a: ["factor"], zh: "汙染之後，壽命降為十分之一。", hint: "表示倍數的固定說法" },
    { s: "The electron ____ of silicon is about 4.05 eV.", a: ["affinity"], zh: "矽的電子親和力約是 4.05 eV。", hint: "親近、吸引力；a 開頭" },
    { s: "Heavy doping causes bandgap ____.", a: ["narrowing"], zh: "重摻雜會造成能隙窄化。", hint: "narrow 的名詞形式" },
    { s: "The ____ of states is zero right at the band edge and grows with energy above it.", a: ["density"], zh: "狀態密度在帶邊剛好是零，往上隨能量增加。", hint: "單位體積內的多寡" },
    { s: "A longer carrier ____ usually means a cleaner wafer.", a: ["lifetime"], zh: "載子壽命越長，通常代表晶圓越乾淨。", hint: "存活的時間" }
  ],
  practice: {
    intro: R`以下都取室溫 $T=300$ K，$kT=25.85$ meV。矽的 $N_c=3.2\times10^{19}\ \mathrm{cm^{-3}}$、$n_i=1\times10^{10}\ \mathrm{cm^{-3}}$；摻雜與壽命是練習用數字。`,
    items: [
      { q: R`能量比 $E_F$ 高 $3kT$ 的狀態，用 $e^{-3}$ 代替完整的 Fermi–Dirac 機率 $\dfrac{1}{1+e^{3}}$，會高估百分之幾？（單位 %）`, a: 4.98, tol: 0.15, hint: "兩個機率相除再減 1，式子會化簡成很漂亮的樣子。", explain: R`公式：高估比例 $=\dfrac{e^{-3}}{1/(1+e^{3})}-1=e^{-3}(1+e^{3})-1=e^{-3}$。代入：$e^{-3}=0.0498$。結果：約 5.0%。同理，只高 $1kT$ 時高估 $e^{-1}=37\%$，所以常用 $3kT$ 當界線。` },
      { q: R`n 型矽的 $n_0=1\times10^{17}\ \mathrm{cm^{-3}}$，$E_c-E_F$ 是多少 meV？`, a: 149, tol: 2, hint: "把濃度公式取自然對數，移項求能量差。", explain: R`公式：$E_c-E_F=kT\ln(N_c/n_0)$。代入：$25.85\times\ln(3.2\times10^{19}/10^{17})=25.85\times\ln 320=25.85\times5.768$。結果：約 149 meV，等於 $5.8kT$，大於 $3kT$，用 Boltzmann 近似沒有問題。` },
      { q: R`n 型矽 $n=1\times10^{18}\ \mathrm{cm^{-3}}$、低注入，Auger 係數 $C_n=1.1\times10^{-30}\ \mathrm{cm^6/s}$，缺陷造成的壽命是 10 µs。只考慮這兩種機制，總壽命是多少 µs？`, a: 0.833, tol: 0.01, hint: R`先算 $\tau_A=1/(C_n n^2)$，再用倒數相加。`, explain: R`公式：$\tau_A=\dfrac{1}{C_n n^2}$，$\dfrac1\tau=\dfrac1{\tau_A}+\dfrac1{\tau_{SRH}}$。代入：$\tau_A=1/(1.1\times10^{-30}\times10^{36})=9.09\times10^{-7}$ s $=0.909$ µs；$1/0.909+1/10=1.20\ \mathrm{\mu s^{-1}}$。結果：$\tau=0.833$ µs。較短的那一個決定總壽命。` },
      { q: R`照光後，n 型矽中 $n=1\times10^{17}$、$p=1\times10^{13}\ \mathrm{cm^{-3}}$。兩條準費米能階相差多少 meV？`, a: 595, tol: 5, hint: R`非平衡時 $np=n_i^2\,e^{\Delta E_F/kT}$。`, explain: R`公式：$\Delta E_F=kT\ln\dfrac{np}{n_i^2}$。代入：$np/n_i^2=10^{30}/10^{20}=10^{10}$，$\ln10^{10}=23.03$。結果：$25.85\times23.03\approx595$ meV。平衡時 $np=n_i^2$，相差為 0。` }
    ]
  },
  notes: [
    { h: "載子濃度＝座位數 × 入座率", b: R`<p>現象：矽每立方公分約有 $5\times10^{22}$ 個原子，室溫下本質載子卻只有約 $10^{10}$ 個。原因要分兩件事看。</p><p><b>density of states</b>（狀態密度）說明每個能量有多少「座位」；<b>Fermi-Dirac distribution</b> 說明每個座位有人坐的機率：$f(E)=\dfrac{1}{1+e^{(E-E_F)/kT}}$。$E$ 是狀態的能量，$E_F$ 是費米能階，$k$ 是波茲曼常數，$T$ 是絕對溫度；室溫時 $kT$ 約 25.9 meV。兩者相乘再對能量積分，就是載子濃度。</p><p>三維晶體中，狀態密度在帶邊是 0，往上隨 $\sqrt{E-E_c}$ 增加；入座率則往上快速下降。所以電子集中在導帶底往上幾個 $kT$ 的範圍內。</p><p>常見誤解：$f(E_F)=0.5$ 不代表費米能階上有一半的電子。能隙中沒有座位，機率再高也沒有載子。</p>` },
    { h: "Boltzmann 近似：什麼時候可以只用指數", b: R`<p>當 $E-E_F$ 大於約 $3kT$，分母裡的 1 可以忽略，$f(E)\approx e^{-(E-E_F)/kT}$，這就是 <b>Boltzmann approximation</b>。在 $3kT$ 處誤差約 5%，在 $1kT$ 處已達 37%。</p><p>積分後得到 $n_0=N_c\,e^{-(E_c-E_F)/kT}$。$N_c$ 是導帶的 effective density of states，單位 cm⁻³，意思是把整個導帶折算成「集中在帶邊的座位數」。300 K 的矽，$N_c$ 依資料來源約 2.8–3.2 × 10¹⁹ cm⁻³。</p><p>成立條件：費米能階離兩側帶邊都要大於約 $3kT$（室溫約 78 meV）。同樣條件下，$n_0p_0=n_i^2$，這就是 mass action law。它還多一個條件：熱平衡。照光或加偏壓後，乘積就不再等於 $n_i^2$。</p><p>英文會說 <i>The approximation holds as long as…</i>（只要……就成立）與 <i>The approximation breaks down when…</i>（在……時失效）。</p>` },
    { h: "有效質量：看能帶彎得多急", b: R`<p>電子在晶體裡不是在真空中跑，它一直受到週期排列的原子影響。把這些影響併進「質量」，就得到 <b>effective mass</b>。它由 E-k diagram 的曲率決定：$\dfrac{1}{m^*}=\dfrac{1}{\hbar^2}\dfrac{d^2E}{dk^2}$。$k$ 是波向量，$\hbar$ 是約化普朗克常數。能帶彎得越急，$m^*$ 越小，載子越容易加速。</p><p>數量級：矽電子的電導有效質量約 $0.26\,m_0$，砷化鎵只有約 $0.068\,m_0$（$m_0$ 是自由電子質量），這是砷化鎵電子遷移率較高的主因之一。</p><p>質量輕也有代價。$N_c$ 正比於 $(m^*)^{3/2}$，質量輕，座位就少。</p><p>易混淆：同一個材料會有好幾個有效質量。算遷移率用 conductivity effective mass，算載子濃度用 density-of-states effective mass，讀資料表時要先看清楚是哪一種。</p>` },
    { h: "直接與間接能隙：差一個聲子", b: R`<p>現象：LED 用砷化鎵、氮化鎵這類材料，不用矽。原因在 E-k 圖。<b>direct bandgap</b> 材料的導帶最低點和價帶最高點在同一個 $k$，電子可以直接落下並放出光子。<b>indirect bandgap</b> 材料（矽、鍺）的兩個點在不同的 $k$；矽的導帶最低點靠近 Brillouin zone 的邊緣，價帶最高點在中心。</p><p>光子的動量太小，補不了這個差距，必須同時吸收或放出一個 <b>phonon</b>（聲子，晶格振動的量子）。矽的光學聲子能量約 63 meV，遠小於 1.12 eV 的能隙，它主要提供動量，不是能量。</p><p>三個角色要同時湊在一起，機率就低。輻射復合係數的文獻值，矽約 $1.1\times10^{-14}$，砷化鎵約 $7.2\times10^{-10}\ \mathrm{cm^3/s}$，相差約 6.5 萬倍。</p><p>易混淆字：<b>phonon</b>（聲子）與 <b>photon</b>（光子），只差一個字母，簡報時要唸清楚。</p>` },
    { h: "重摻雜：簡併與能隙窄化", b: R`<p>磷在矽中的 ionization energy 約 45 meV，室溫下幾乎全部游離。降到 77 K 時，部分摻質會抓回電子，這叫 freeze-out。施體和受體同時存在時會互相抵消，叫 compensation，剩下的淨摻雜才決定載子濃度。</p><p>往另一端走，摻雜接近 $N_c$（約 $10^{19}\ \mathrm{cm^{-3}}$）時，費米能階離帶邊不到 $3kT$，甚至進入導帶，這就是 <b>degenerate doping</b>。此時 Boltzmann 公式會高估濃度，要改用完整的 Fermi–Dirac 積分。</p><p>重摻雜還會帶來 <b>bandgap narrowing</b>。原因是大量載子彼此的交互作用，加上摻質能階互相重疊，把帶邊推向能隙內。依 Yan 與 Cuevas（2013）對 n 型矽的經驗式，$10^{19}$ 時約 64 meV，$10^{20}\ \mathrm{cm^{-3}}$ 時約 111 meV。</p><p>常見誤解：能隙變小不會讓多數載子明顯變多，受影響最大的是<b>少數載子</b>。它的平衡濃度隨能隙縮小而指數上升，接面的復合電流也跟著變大。</p>` },
    { h: "離開平衡：兩條準費米能階", b: R`<p>加偏壓或照光後，電子和電洞的數量都偏離平衡，一條費米能階不夠用。做法是給電子一條 $E_{Fn}$、給電洞一條 $E_{Fp}$，這就是 <b>quasi-Fermi level</b>。此時（非簡併）$np=n_i^2\,e^{(E_{Fn}-E_{Fp})/kT}$。兩條線分得越開，多出來的載子越多；回到平衡，兩條線又合成一條。</p><p>這個概念成立的前提是：載子在各自的能帶內很快就達到熱平衡，但跨越能隙的復合慢得多。</p><p>多餘載子平均能活多久，就是 <b>carrier lifetime</b>。低注入時，復合速率約等於多餘的少數載子濃度除以壽命：$U=\Delta p/\tau$（n 型）。</p><p>英文可以說 <i>The quasi-Fermi levels split under illumination.</i>（照光時準費米能階會分開。）split 用現在式，表示這是一般規律。</p>` },
    { h: "載子怎麼消失：三種復合與表面", b: R`<table><tr><th>機制</th><th>能量去哪裡</th><th>什麼時候重要</th></tr><tr><td>radiative recombination</td><td>變成光子</td><td>直接能隙材料</td></tr><tr><td>經由 recombination center（SRH）</td><td>多半變成聲子（熱）</td><td>有金屬雜質或晶格缺陷</td></tr><tr><td>Auger recombination</td><td>交給第三個載子</td><td>重摻雜或高注入</td></tr></table><p><b>trap state</b> 是能隙中的能階。靠近帶邊的陷阱常常抓住載子後又放回去；靠近能隙中央的陷阱容易先後抓到電子和電洞，效果就是復合中心。所以每個復合中心都是陷阱，但不是每個陷阱都是有效的復合中心。</p><p>各機制的速率相加，所以壽命是倒數相加，最短的那個決定結果。Auger 壽命隨載子濃度平方下降：n 型矽在 $10^{18}\ \mathrm{cm^{-3}}$ 約 0.9 µs，$10^{19}$ 時約 9 ns。</p><p>表面有很多未接好的鍵，也會復合，用 surface recombination velocity（cm/s）表示。文獻中矽表面依處理方式約在 $10^2$ 到 $10^4$ 多，長好氧化層的介面可以低到 1 以下。</p>` },
    { h: "能帶接起來：電子親和力與描述趨勢的英文", b: R`<p>兩種材料接在一起時，誰的導帶高，要比 <b>electron affinity</b>（導帶底到真空能階的距離）。矽是 4.05 eV，SiO₂ 約 0.95 eV，相差約 3.1 eV，這就是電子從矽進入氧化層要面對的能障。電子親和力是材料參數；work function 量的是費米能階到真空能階，會隨摻雜改變。</p><p>描述趨勢常用的英文：</p><table><tr><th>想說的意思</th><th>英文句型</th></tr><tr><td>隨溫度指數上升</td><td><i>increases exponentially with temperature</i></td></tr><tr><td>和摻雜平方成反比</td><td><i>is inversely proportional to the square of the doping</i></td></tr><tr><td>降為十分之一</td><td><i>drops by a factor of ten</i></td></tr><tr><td>先持平再下降</td><td><i>stays flat up to 1e17 and then falls off</i></td></tr><tr><td>因此</td><td><i>As a result, …</i>／<i>…, which lowers the mobility</i></td></tr></table><p>常見錯誤：<i>decrease ten times</i> 語意不清，改用 <i>decrease by a factor of ten</i> 或 <i>to one tenth</i>。另外 by 後面接變化量，to 後面接最後的值。</p>` }
  ],
  quiz: [
    { q: "When is the Boltzmann approximation for electrons in the conduction band valid?", o: ["When the Fermi level lies inside the conduction band", "When the Fermi level is about 3 kT or more below the band edge", "Whenever the sample is in thermal equilibrium", "Only when the temperature is close to 0 K"], a: 1, w: "費米能階要比導帶底低約 3kT 以上，指數式的誤差才會小於約 5%。熱平衡不保證非簡併，所以第三個選項不夠。" },
    { q: "矽不適合做 LED，最主要的原因是什麼？", o: ["它的能隙比紅光的能量大", "它的電子有效質量太重", "它的載子壽命太短", "它的復合需要聲子補足動量"], a: 3, w: "矽是間接能隙，放出光子時還要聲子參與，機率很低。高純度矽的載子壽命其實很長，正因為輻射復合慢。" },
    { q: "“The lifetime decreased by a factor of four, from 20 to ____ microseconds.”", o: ["5", "16", "80", "4"], a: 0, w: "by a factor of four 是除以 4，20 ÷ 4 = 5。" },
    { q: "Doping n-type silicon from 1e17 to 1e19 per cubic centimeter makes which mechanism much stronger?", o: ["Carrier freeze-out", "Radiative recombination only", "Auger recombination", "Iron contamination"], a: 2, w: "Auger 復合速率隨載子濃度平方增加，濃度乘 100 倍，Auger 壽命縮短約一萬倍。重摻雜反而比較不會凍結。" },
    { q: "Which statement about quasi-Fermi levels is correct?", o: ["They exist only in heavily doped regions.", "They coincide when the device is in equilibrium.", "They measure the energy of trapped electrons.", "They are always located at midgap."], a: 1, w: "準費米能階描述非平衡；回到平衡時，電子和電洞共用同一條費米能階，兩條線重合。" },
    { q: "重摻雜區的能隙窄化，對哪一種量的影響最明顯？", o: ["少數載子的平衡濃度", "多數載子的平衡濃度", "晶格常數的大小", "光子在矽中的速度"], a: 0, w: "多數載子由摻雜決定，變化不大；少數載子的平衡濃度隨能隙縮小而指數上升，所以接面復合電流變大。" },
    { q: "A band with a sharper curvature in the E-k diagram has carriers with ____.", o: ["a heavier effective mass", "a longer lifetime", "a larger electron affinity", "a lighter effective mass"], a: 3, w: "有效質量和曲率成反比，彎得越急，質量越輕，越容易被電場加速。" },
    { q: "報告寫 “which suggests metal contamination”，作者的語氣是哪一種？", o: ["已經證明是金屬汙染", "否定金屬汙染的可能", "有跡象指向金屬汙染，還沒有定論", "要求立刻更換金屬零件"], a: 2, w: "suggest 表示資料指向某個方向，但還需要驗證；要說「證實」會用 confirm 或 prove。" }
  ],
  next: "能帶準備好了，接著在上面加一層氧化層和一個閘極。下一集看 MOS 電容的 C–V 曲線，學會從一條線讀出氧化層厚度、電荷和陷阱。",
  refs: [
    { t: "UC Berkeley, Chenming Hu 教材 Chapter 1（Fermi 函數、Boltzmann 近似、有效質量、游離能、凍結，2009）", url: "https://www.chu.berkeley.edu/wp-content/uploads/2020/01/Chenming-Hu_ch1-3.pdf" },
    { t: "Ioffe Institute NSM Archive: Silicon band structure（Nc、Nv、ni、有效質量，2026 年查閱）", url: "https://www.ioffe.ru/SVA/NSM/Semicond/Si/bandstr.html" },
    { t: "Ioffe Institute NSM Archive: Silicon electrical properties（輻射、Auger 係數與表面復合速度，2026 年查閱）", url: "https://www.ioffe.ru/SVA/NSM/Semicond/Si/electric.html" },
    { t: "Ioffe Institute NSM Archive: GaAs electrical properties（輻射復合係數，2026 年查閱）", url: "https://www.ioffe.ru/SVA/NSM/Semicond/GaAs/electric.html" },
    { t: "TU Graz, P. Hadley: Boltzmann approximation（3kT 成立條件，2026 年查閱）", url: "https://lampz.tugraz.at/~hadley/psd/L3/boltzmann.php" },
    { t: "Yan & Cuevas, J. Appl. Phys. 114, 044508（n 型矽能隙窄化經驗式，2013）", url: "https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/d710ff15-3166-4242-a2dc-289b28993dbb/content" },
    { t: "Macdonald & Geerligs, Appl. Phys. Lett. 85, 4061（鐵等雜質在矽中的能階與俘獲截面，鐵成為復合中心，2004）", url: "https://openresearch-repository.anu.edu.au/bitstreams/1d793f66-9da7-40ae-a374-35b8900c01e3/download" }
  ]
},
// ---------------------------------------------------------- a02
{
  no: 2, id: "a02", phase: 1, tier: "元件｜MOS 電容",
  title: "MOS 電容與 C–V 曲線",
  hook: "同一條 C–V 曲線往左移、變斜、來回不重合，分別代表哪一種問題？",
  goals: [
    "能從 C–V 曲線分辨累積、空乏與反轉，並說明高頻與低頻曲線為什麼不同",
    "能計算平帶電壓、固定電荷造成的位移與高介電疊層的 EOT",
    "能用英文說出曲線的 shift、stretch-out 與 hysteresis，並指出最可能的原因"
  ],
  tags: "功函數、平帶電壓、表面電位、EOT、多晶矽空乏、量子侷限、介面陷阱、磁滯、頻散",
  formula: R`V_{FB}=\phi_{ms}-\frac{Q_f}{C_{ox}},\qquad \mathrm{EOT}=t_{IL}+t_{hk}\,\frac{3.9}{k_{hk}}`,
  pre: [
    { q: "p 型基板的 MOS 電容，閘極加很負的電壓時，表面聚集的是電子還是電洞？", a: "電洞，也就是多數載子。這個狀態叫 accumulation（累積），量到的電容接近氧化層電容。" },
    { q: "多晶矽空乏與量子侷限，會讓量到的反轉電容變大還是變小？", a: "都變小。兩者都讓電荷離氧化層介面更遠，等於把介電層加厚。" },
    { q: "“The curve shifted to the left by 50 mV.” 平帶電壓變正還是變負？", a: "變負 50 mV。C–V 圖的橫軸是閘極電壓，左邊是較負的方向。" }
  ],
  terms: [
    { en: "work function", m: "/ˈwɝːk ˌfʌŋkʃən/", zh: "功函數", d: "把電子從費米能階移到真空能階所需的能量。", col: "a midgap work function／tune the work function", ex: "Changing the metal composition shifts the work function, and the threshold voltage moves by nearly the same amount.", exZh: "改變金屬成分會使功函數移動，臨界電壓也幾乎跟著移動同樣的量。", core: true },
    { en: "flat-band voltage", m: "/ˈflæt bænd ˌvoʊltɪdʒ/", zh: "平帶電壓", d: "讓矽表面能帶沒有彎曲所需的閘極電壓。", col: "extract the flat-band voltage／a flat-band voltage shift", ex: "The flat-band voltage became more negative after the plasma step, which points to positive charge in the oxide.", exZh: "電漿步驟後平帶電壓變得更負，這指向氧化層中有正電荷。", core: true },
    { en: "accumulation", m: "/əˌkjuːmjəˈleɪʃən/", zh: "累積", d: "閘極電壓把多數載子吸引到半導體表面的狀態。", col: "in accumulation／the accumulation region", ex: "Bias the capacitor in accumulation first, because the measured value there is closest to the true oxide capacitance.", exZh: "先把電容偏壓到累積區，因為那裡量到的值最接近真正的氧化層電容。", core: true },
    { en: "surface potential", m: "/ˈsɝːfəs pəˌtɛnʃəl/", zh: "表面電位", d: "半導體表面相對於內部的電位差，也就是能帶彎曲量。", col: "calculate the surface potential", ex: "Once the channel forms, the surface potential hardly changes, even though the gate voltage keeps increasing.", exZh: "通道一旦形成，即使閘極電壓繼續增加，表面電位也幾乎不變。", core: true },
    { en: "strong inversion", m: "/ˌstrɔːŋ ɪnˈvɝːʒən/", zh: "強反轉", d: "表面少數載子濃度達到內部多數載子濃度以上的狀態。", col: "enter strong inversion／at the onset of strong inversion", ex: "By the usual definition, strong inversion begins when the surface has as many electrons as the bulk has holes.", exZh: "依常用定義，當表面的電子和內部的電洞一樣多時，強反轉就開始了。", core: true },
    { en: "interface trap", m: "/ˈɪntɚfeɪs ˌtræp/", zh: "介面陷阱", d: "位於矽與介電層交界、會隨表面電位充放電的能階。", col: "interface trap density／passivate interface traps", ex: "A high interface trap density stretches the curve along the voltage axis and also degrades the subthreshold swing.", exZh: "介面陷阱密度高，會讓曲線沿電壓軸拉長，也會使次臨界擺幅變差。", core: true },
    { en: "fixed charge", m: "/ˌfɪkst ˈtʃɑːrdʒ/", zh: "固定電荷", d: "位於介面附近、不隨閘極電壓改變的電荷。", col: "positive fixed charge／fixed charge density", ex: "Fixed charge shifts the whole curve sideways without changing its shape, so it is easy to tell apart from traps.", exZh: "固定電荷會讓整條曲線平移而不改變形狀，所以很容易和陷阱區分。", core: true },
    { en: "equivalent oxide thickness", m: "/ɪˌkwɪvələnt ˈɑːksaɪd ˌθɪknəs/（縮寫 EOT，唸 E-O-T）", zh: "等效氧化層厚度", d: "產生相同電容所需的 SiO₂ 厚度，縮寫 EOT。", col: "scale the EOT／an EOT below 1 nm", ex: "The new stack is physically thicker, yet its equivalent oxide thickness is 0.2 nm smaller than that of the old one.", exZh: "新疊層的實際厚度較厚，但等效氧化層厚度比舊的小 0.2 nm。", core: true },
    { en: "polysilicon depletion", m: "/ˌpɑːliˈsɪlɪkən dɪˌpliːʃən/", zh: "多晶矽空乏", d: "多晶矽閘極靠近氧化層的一側載子被推開，形成空乏層。", col: "suffer from polysilicon depletion", ex: "Polysilicon depletion adds a second capacitor in series, so the inversion capacitance falls below the ideal value.", exZh: "多晶矽空乏等於串聯了第二個電容，所以反轉電容會低於理想值。", core: true },
    { en: "quantum confinement", m: "/ˌkwɑːntəm kənˈfaɪnmənt/", zh: "量子侷限", d: "載子被關在很窄的位能井中，能量變成分立的能階。", col: "quantum confinement in the inversion layer", ex: "Quantum confinement pushes the peak of the electron density about one nanometer away from the oxide interface.", exZh: "量子侷限把電子密度的峰值推離氧化層介面大約一奈米。", core: true },
    { en: "hysteresis", m: "/ˌhɪstəˈriːsɪs/", zh: "磁滯（來回掃描不重合）", d: "電壓往上掃和往下掃時，曲線不重合的現象。", col: "C–V hysteresis／a hysteresis of 50 mV", ex: "We saw 120 mV of hysteresis between the up sweep and the down sweep, so charge was trapped during the measurement.", exZh: "上掃和下掃之間有 120 mV 的磁滯，所以量測過程中有電荷被抓住。", core: true },
    { en: "frequency dispersion", m: "/ˈfriːkwənsi dɪˌspɝːʒən/", zh: "頻散", d: "量測頻率不同，量到的電容也不同的現象。", col: "frequency dispersion in accumulation", ex: "Before blaming traps for the frequency dispersion, check whether series resistance is reducing the capacitance at 1 MHz.", exZh: "在把頻散歸咎於陷阱之前，先檢查是不是串聯電阻讓 1 MHz 的電容變小。", core: true },
    { en: "depletion capacitance", m: "/dɪˈpliːʃən kəˈpæsɪtəns/", zh: "空乏電容", d: "半導體表面空乏層形成的電容，和氧化層電容串聯。", col: "in series with the depletion capacitance", ex: "As the depletion layer widens, the depletion capacitance decreases and pulls the total measured capacitance down with it.", exZh: "空乏層變寬時，空乏電容變小，也把量到的總電容一起拉低。" },
    { en: "weak inversion", m: "/wiːk ɪnˈvɝːʒən/", zh: "弱反轉", d: "表面少數載子已開始增加，但還少於強反轉標準的狀態。", col: "operate in weak inversion", ex: "In weak inversion, the current depends exponentially on the gate voltage, just as it does in a bipolar transistor.", exZh: "在弱反轉區，電流隨閘極電壓呈指數變化，就像雙極性電晶體一樣。" },
    { en: "metal gate", m: "/ˈmɛtl̩ ɡeɪt/", zh: "金屬閘極", d: "以金屬取代多晶矽的閘極，不會產生多晶矽空乏。", col: "a high-k metal gate／deposit the metal gate", ex: "Switching to a metal gate removed the poly depletion layer and recovered several angstroms of electrical thickness.", exZh: "改用金屬閘極後消除了多晶矽空乏層，省回了好幾埃的電性厚度。" },
    { en: "gate stack", m: "/ɡeɪt stæk/", zh: "閘極疊層", d: "從介面層、高介電層到閘極金屬的整組薄膜。", col: "a high-k gate stack／optimize the gate stack", ex: "The gate stack consists of an interfacial oxide, a hafnium-based dielectric, and one or more work-function metals.", exZh: "閘極疊層由介面氧化層、含鉿介電層和一層以上的功函數金屬組成。" },
    { en: "interfacial layer", m: "/ˌɪntɚˈfeɪʃəl ˈleɪɚ/", zh: "介面層", d: "高介電層和矽之間的薄氧化層，用來維持介面品質。", col: "a thin interfacial layer／scale the interfacial layer", ex: "If you thin the interfacial layer too aggressively, the mobility drops because the high-k film sits closer to the channel.", exZh: "如果把介面層減得太薄，遷移率會下降，因為高介電薄膜離通道更近了。" },
    { en: "border trap", m: "/ˈbɔːrdɚ træp/", zh: "邊界陷阱", d: "位於介電層內、靠近介面、能和矽慢慢交換電荷的陷阱。", col: "border trap density／slow border traps", ex: "A border trap exchanges charge with the channel by tunneling, so it responds more slowly than a trap at the interface.", exZh: "邊界陷阱靠穿隧和通道交換電荷，所以反應比介面上的陷阱慢。" },
    { en: "mobile ion", m: "/ˈmoʊbl̩ ˈaɪɑːn/", zh: "可動離子", d: "能在氧化層中移動的離子，常見的是鈉離子。", col: "mobile ion contamination", ex: "To check for mobile ion contamination, we apply a gate bias at 200 degrees and see whether the curve moves.", exZh: "要檢查可動離子汙染，我們在 200 度下加閘極偏壓，看曲線是否移動。" },
    { en: "deep depletion", m: "/diːp dɪˈpliːʃən/", zh: "深空乏", d: "電壓掃太快、反轉層來不及形成，空乏層繼續變寬的狀態。", col: "drive the capacitor into deep depletion", ex: "The sweep was too fast, so the capacitor went into deep depletion and the capacitance never leveled off.", exZh: "掃描太快，電容進入深空乏，所以電容值一直沒有持平。" },
    { en: "conductance method", m: "/kənˈdʌktəns ˈmɛθəd/", zh: "電導法", d: "量測不同頻率下的電導峰值，求出介面陷阱密度的方法。", col: "extract the trap density by the conductance method", ex: "The conductance method takes longer than a simple capacitance sweep, but it is much more sensitive to small trap densities.", exZh: "電導法比單純的電容掃描花時間，但對低密度的陷阱敏感得多。" },
    { en: "Debye length", m: "/dəˈbaɪ lɛŋθ/", say: "duh bye length", zh: "德拜長度", d: "半導體中電荷擾動被載子屏蔽的特徵距離。", col: "a Debye length of 13 nm", ex: "Doping profiles from capacitance data cannot resolve features much smaller than the Debye length of the material.", exZh: "由電容數據得到的摻雜分布，無法分辨遠小於該材料德拜長度的細節。" },
    { en: "dielectric constant", m: "/ˌdaɪəˈlɛktrɪk ˈkɑːnstənt/", zh: "介電常數", d: "材料儲存電能的能力與真空的比值，記作 k。", col: "a high dielectric constant", ex: "Hafnium oxide has a much higher dielectric constant than silicon dioxide, so a thicker film gives the same capacitance.", exZh: "氧化鉿的介電常數比二氧化矽高很多，所以較厚的薄膜就能得到同樣的電容。" },
    { en: "stretch-out", m: "/ˈstrɛtʃ aʊt/", zh: "拉長（曲線變斜）", d: "陷阱充放電使 C–V 曲線沿電壓軸拉寬、斜率變小。", col: "C–V stretch-out／show severe stretch-out", ex: "The stretch-out disappeared after the forming gas anneal, so interface traps were the most likely cause.", exZh: "經過混合氣體退火後，曲線拉長的現象消失，所以介面陷阱是最可能的原因。" }
  ],
  parse: [
    { src: "Technical report（閘極疊層評估）", en: "Although the high-k stack is physically thicker than the reference oxide, its equivalent oxide thickness is smaller, which reduces the gate leakage without sacrificing the drive current of the transistor.", chunks: [
      { en: "Although ", zh: "雖然", role: "connector" },
      { en: "the high-k stack ", zh: "高介電疊層", role: "subject" },
      { en: "is ", zh: "是", role: "verb" },
      { en: "physically thicker than the reference oxide, ", zh: "實際厚度比參考氧化層厚，", role: "modifier" },
      { en: "its equivalent oxide thickness ", zh: "它的等效氧化層厚度", role: "subject" },
      { en: "is smaller, ", zh: "卻較小，", role: "verb" },
      { en: "which ", zh: "這使得", role: "connector" },
      { en: "reduces ", zh: "降低", role: "verb" },
      { en: "the gate leakage ", zh: "閘極漏電", role: "object" },
      { en: "without sacrificing the drive current of the transistor.", zh: "又不犧牲電晶體的驅動電流", role: "modifier" }
    ], zh: "雖然高介電疊層的實際厚度比參考氧化層厚，等效氧化層厚度卻較小，因此能降低閘極漏電，又不犧牲電晶體的驅動電流。", tip: "Although 引導讓步，後面不可再加 but。physically（實際的）和 equivalent（等效的）是一組對比，讀到這組字就知道作者在比兩種厚度。" },
    { src: "Process document（量測作業說明）", en: "If the capacitance measured in accumulation decreases at high frequency, the operator should repeat the measurement on a smaller capacitor to confirm that the change is not caused by series resistance.", chunks: [
      { en: "If ", zh: "如果", role: "connector" },
      { en: "the capacitance ", zh: "電容", role: "subject" },
      { en: "measured in accumulation ", zh: "在累積區量到的", role: "modifier" },
      { en: "decreases ", zh: "下降", role: "verb" },
      { en: "at high frequency, ", zh: "在高頻時，", role: "modifier" },
      { en: "the operator ", zh: "操作人員", role: "subject" },
      { en: "should repeat ", zh: "應重做", role: "verb" },
      { en: "the measurement ", zh: "量測", role: "object" },
      { en: "on a smaller capacitor ", zh: "改用面積較小的電容", role: "modifier" },
      { en: "to confirm that the change is not caused by series resistance.", zh: "以確認這個變化不是串聯電阻造成的", role: "modifier" }
    ], zh: "如果在累積區量到的電容在高頻時下降，操作人員應改用面積較小的電容重做量測，以確認這個變化不是串聯電阻造成的。", tip: "電容面積越小，串聯電阻的影響越輕。作業文件常用 If＋條件，再接 should＋動作。measured in accumulation 修飾 capacitance，不是動詞；真正的動詞是 decreases。" }
  ],
  dialog: [
    { who: "Mia", en: "The new high-k capacitors look odd. The flat-band voltage moved 80 millivolts to the left.", zh: "新的高介電電容看起來怪怪的。平帶電壓往左移了 80 毫伏。" },
    { who: "Leo", en: "Is it a parallel shift, or did the slope change too?", zh: "是整條平移，還是斜率也變了？" },
    { who: "Mia", en: "Parallel. So I'd guess fixed charge or a different work function, not an interface trap problem.", zh: "平移。所以我猜是固定電荷，或是功函數不同，不是介面陷阱的問題。" },
    { who: "Leo", en: "How would you separate those two?", zh: "那你要怎麼分開這兩個原因？" },
    { who: "Mia", en: "Measure several oxide thicknesses. The fixed charge term grows with thickness, but the work function term doesn't.", zh: "量幾種不同的氧化層厚度。固定電荷那一項會隨厚度變大，功函數那一項不會。" },
    { who: "Leo", en: "Right. And what about the hysteresis?", zh: "對。那磁滯呢？" },
    { who: "Mia", en: "It went from 20 to 90 millivolts, and there's frequency dispersion in accumulation as well.", zh: "從 20 變成 90 毫伏，累積區也有頻散。" },
    { who: "Leo", en: "That smells like border traps. Did the wafers skip the post-deposition anneal?", zh: "聽起來像邊界陷阱。這些晶圓是不是漏了沉積後退火？" },
    { who: "Mia", en: "Let me check the run card. Yes, wafers 3 to 6 bypassed it because the tool was down.", zh: "我查一下流程卡。對，3 到 6 號片因為機台當機而跳過了。" },
    { who: "Leo", en: "Then anneal them first, and compare the equivalent oxide thickness before and after.", zh: "那先補退火，再比較退火前後的等效氧化層厚度。" }
  ],
  drill: [
    { s: "At the flat-____ voltage, the energy bands in the silicon are not bent.", a: ["band"], zh: "在平帶電壓下，矽的能帶沒有彎曲。", hint: "能量的「帶」" },
    { s: "The curve shifted in parallel, so we suspect ____ charge.", a: ["fixed"], zh: "曲線是平移的，所以我們懷疑是固定電荷。", hint: "不會動、不隨電壓改變" },
    { s: "The metal's work ____ sets the threshold voltage.", a: ["function"], zh: "金屬的功函數決定了臨界電壓。", hint: "數學課也會用到的字" },
    { s: "The up and down sweeps do not overlap; the ____ is 40 mV.", a: ["hysteresis"], zh: "上掃和下掃不重合，磁滯是 40 mV。", hint: "h 開頭，結尾和 analysis 押韻" },
    { s: "With a negative gate bias, the p-type surface goes into ____.", a: ["accumulation"], zh: "閘極加負偏壓時，p 型表面進入累積狀態。", hint: "多數載子越聚越多" },
    { s: "The ____ potential stays almost constant after strong inversion.", a: ["surface"], zh: "強反轉之後，表面電位幾乎維持不變。", hint: "bulk 的相對位置" },
    { s: "Replacing the poly gate with metal eliminates polysilicon ____.", a: ["depletion"], zh: "用金屬取代多晶矽閘極，就能消除多晶矽空乏。", hint: "載子被推走，留下空的區域" },
    { s: "The ____ oxide thickness of this stack is 0.9 nm.", a: ["equivalent"], zh: "這個疊層的等效氧化層厚度是 0.9 nm。", hint: "EOT 的第一個字母" },
    { s: "Quantum ____ moves the electrons away from the interface.", a: ["confinement"], zh: "量子侷限讓電子遠離介面。", hint: "動詞是 confine" },
    { s: "We saw almost no frequency ____ between 10 kHz and 1 MHz.", a: ["dispersion"], zh: "在 10 kHz 到 1 MHz 之間幾乎看不到頻散。", hint: "分散、散開；d 開頭" }
  ],
  practice: {
    intro: R`室溫 $kT/q=25.85$ mV，矽的 $\chi=4.05$ eV、$E_g=1.12$ eV、$n_i=10^{10}\ \mathrm{cm^{-3}}$，$\varepsilon_{ox}=3.9\times8.854\times10^{-14}$ F/cm。摻雜、電荷與膜厚都是練習用數字。`,
    items: [
      { q: R`n⁺ 多晶矽閘極（功函數 4.05 V）、p 型基板 $N_A=1\times10^{17}\ \mathrm{cm^{-3}}$，沒有氧化層電荷。平帶電壓是多少 V？（注意正負號）`, a: -0.977, tol: 0.015, hint: R`基板功函數 $=\chi+E_g/2+\phi_B$，$\phi_B=\dfrac{kT}{q}\ln\dfrac{N_A}{n_i}$。這裡假設本質能階在能隙正中央。`, explain: R`公式：$V_{FB}=\phi_m-\phi_s$。代入：$\phi_B=0.02585\times\ln10^{7}=0.417$ V；$\phi_s=4.05+0.56+0.417=5.027$ V；$V_{FB}=4.05-5.027$。結果：約 $-0.98$ V。也就是說，不加電壓時 p 型表面已經略為向下彎，偏向空乏。` },
      { q: R`SiO₂ 厚 2 nm，介面有正固定電荷 $Q_f/q=5\times10^{11}\ \mathrm{cm^{-2}}$。平帶電壓往負方向移動多少 mV？（填正值）`, a: 46.4, tol: 1, hint: R`$|\Delta V_{FB}|=Q_f/C_{ox}$，$C_{ox}=\varepsilon_{ox}/t_{ox}$，2 nm 是 $2\times10^{-7}$ cm。`, explain: R`公式：$|\Delta V_{FB}|=Q_f/C_{ox}$。代入：$C_{ox}=3.453\times10^{-13}/2\times10^{-7}=1.73\times10^{-6}\ \mathrm{F/cm^2}$；$Q_f=5\times10^{11}\times1.602\times10^{-19}=8.01\times10^{-8}\ \mathrm{C/cm^2}$。結果：0.0464 V，約 46 mV。氧化層越薄，同樣的電荷造成的位移越小。` },
      { q: R`閘極疊層是 0.5 nm 的 SiO₂ 介面層，加上 2.0 nm、$k=20$ 的高介電層。EOT 是多少 nm？`, a: 0.89, tol: 0.01, hint: "高介電層的厚度乘上 3.9／k，再加介面層。", explain: R`公式：$\mathrm{EOT}=t_{IL}+t_{hk}\times3.9/k$。代入：$0.5+2.0\times3.9/20=0.5+0.39$。結果：0.89 nm。實際厚度 2.5 nm，EOT 卻不到 1 nm；而且一半以上的 EOT 來自介面層。` },
      { q: R`某元件 EOT 為 1.2 nm，多晶矽空乏層厚 1.5 nm，反轉層電荷中心離介面 1.5 nm。改用金屬閘極、消除多晶矽空乏後，反轉電容增加百分之幾？（單位 %）`, a: 29.4, tol: 1, hint: "矽中的厚度除以 3，換算成等效 SiO₂ 厚度；電容和總厚度成反比。", explain: R`公式：$T_{oxe}=\mathrm{EOT}+W_{poly}/3+T_{inv}/3$，3 是矽與 SiO₂ 介電常數的比值（約 11.7／3.9）。代入：改之前 $1.2+0.5+0.5=2.2$ nm，改之後 $1.2+0.5=1.7$ nm。結果：$2.2/1.7-1=29.4\%$。反轉層厚度來自量子效應，換金屬閘極也不會消失。` }
    ]
  },
  notes: [
    { h: "一條曲線，三個區域", b: R`<p>C–V 量測是在閘極加一個慢慢變化的直流電壓，再疊上小小的交流訊號，量出電容。以 p 型基板為例，電壓由負往正掃：</p><table><tr><th>區域</th><th>表面狀態</th><th>電容</th></tr><tr><td>accumulation</td><td>電洞聚在表面</td><td>接近 $C_{ox}$</td></tr><tr><td>depletion</td><td>電洞被推開，留下空乏層</td><td>下降</td></tr><tr><td>inversion</td><td>電子聚在表面</td><td>依頻率而定</td></tr></table><p>空乏時電容下降，是因為空乏層也是一個電容（depletion capacitance），和氧化層<b>串聯</b>：$\dfrac1C=\dfrac1{C_{ox}}+\dfrac1{C_{dep}}$。串聯的總電容一定小於其中任何一個。</p><p>基板換成 n 型，左右就相反：正電壓是累積，負電壓才是反轉。看圖前先問基板型別。</p>` },
    { h: "表面電位與強反轉", b: R`<p><b>surface potential</b> $\phi_s$ 是矽表面相對於內部的電位，等於能帶彎曲的量。定義 $\phi_B=\dfrac{kT}{q}\ln\dfrac{N_A}{n_i}$，代表費米能階離本質能階多遠。</p><ul><li>$\phi_s=0$：平帶。</li><li>$\phi_B\lt\phi_s\lt2\phi_B$：weak inversion，表面電子已比電洞多，但還不夠多。</li><li>$\phi_s=2\phi_B$：<b>strong inversion</b> 的起點，表面電子濃度等於內部電洞濃度。</li></ul><p>$N_A=10^{17}\ \mathrm{cm^{-3}}$ 時，$2\phi_B$ 約 0.83 V，空乏層最寬約 104 nm。過了這一點，多加的閘極電壓幾乎都落在氧化層上，因為表面電子濃度隨 $\phi_s$ 指數上升，$\phi_s$ 只要多一點點，電子就夠多了。</p><p>常見誤解：$2\phi_B$ 是方便使用的定義，不是物理上的突變。電子濃度是連續增加的，沒有一個瞬間「打開」。</p>` },
    { h: "平帶電壓：曲線為什麼左右移動", b: R`<p><b>work function</b> 是費米能階到真空能階的能量。閘極和矽的功函數不同，不加電壓時能帶就已經彎了；要把它拉平，需要的電壓就是 <b>flat-band voltage</b>：$V_{FB}=\phi_{ms}-\dfrac{Q_f}{C_{ox}}$。$\phi_{ms}$ 是閘極與矽的功函數差（V），$Q_f$ 是介面附近的固定電荷（C/cm²），$C_{ox}$ 是單位面積氧化層電容（F/cm²）。這個式子假設電荷都在介面上。</p><p>方向要記牢：</p><ul><li><b>正的 fixed charge</b> → $V_{FB}$ 變負 → 曲線<b>往左</b>。</li><li>閘極功函數變大 → $V_{FB}$ 變正 → 曲線往右。</li></ul><p>臨界電壓也跟著平帶電壓移動同樣的量。固定電荷不隨偏壓改變，所以是整條<b>平移</b>，形狀不變。</p><p>mobile ion（例如鈉）不同，它會在電場和高溫下移動，做法是在約 200 °C 加偏壓，看曲線是否移位。</p>` },
    { h: "EOT：兩種厚度不要混在一起", b: R`<p>氧化層越薄，閘極控制力越強；但 SiO₂ 薄到約 1.5 nm 以下，電子會直接穿隧，漏電成為主要限制。解法是換材料：<b>dielectric constant</b> 高的材料可以做厚一點，電容卻一樣大。</p><p><b>equivalent oxide thickness</b>（EOT）把任何介電層換算成 SiO₂：$\mathrm{EOT}=t_{hk}\times\dfrac{3.9}{k_{hk}}$，3.9 是 SiO₂ 的介電常數。例如 $k$ 約 24 的 HfO₂，6 nm 厚只相當於約 1 nm 的 SiO₂。</p><p>高介電層和矽之間通常保留一層薄的 interfacial layer，維持介面品質與遷移率。它和高介電層串聯，EOT 要<b>相加</b>，所以 EOT 不可能小於介面層本身的等效厚度。</p><p>英文裡 <i>physically thicker</i>（實際較厚）和 <i>electrically thinner</i>（電性較薄）可以同時成立。</p>` },
    { h: "多晶矽空乏與量子侷限：都讓電容變小", b: R`<p>量到的反轉電容，常常比由 EOT 算出來的低。原因有兩個，而且<b>方向相同</b>：電荷沒有緊貼在氧化層兩側。</p><p><b>polysilicon depletion</b> 發生在閘極側。電晶體導通時，電場把多晶矽中靠近氧化層的載子推開，形成約 1–2 nm 的空乏層。改用 metal gate 就能消除，因為金屬的載子濃度高得多。</p><p><b>quantum confinement</b> 發生在矽側。表面的位能井很窄，電子的能量變成分立能階，機率密度在介面處接近零，峰值退到介面下方約 1 nm 以上；反轉層平均深度在高閘壓時約 1.5 nm。這個效應換閘極材料也去不掉。它還把最低能階抬高，使臨界電壓上升，高摻雜時約可到 100 mV。</p><p>兩者換算成等效 SiO₂：$T_{oxe}=\mathrm{EOT}+\dfrac{W_{poly}}{3}+\dfrac{T_{inv}}{3}$。資料中的 $T_{oxe}$、CET 或 $T_{inv}$（有些公司用來指反轉電性厚度）都比 EOT 大，比較不同報告前，先確認對方報的是哪一種厚度。</p>` },
    { h: "高頻與低頻：少數載子跟不跟得上", b: R`<p>反轉區的電容依頻率分成兩條。頻率很低或掃描很慢時，反轉層電子來得及隨交流訊號增減，電容回升到接近 $C_{ox}$。頻率高時，單獨的 MOS 電容只靠熱產生供應少數載子，速度太慢，電容就停在最低值。</p><p>電晶體不一樣：源極和汲極能直接供應電子，所以高頻時反轉電容也會回升。常見誤解是「高頻曲線在反轉區一定很低」，這只適用於沒有源汲極的電容。</p><p>如果直流電壓掃得太快，連反轉層都來不及形成，空乏層會繼續變寬，電容低於正常的最小值，這叫 deep depletion。把掃描速度放慢，或照光產生載子，就會恢復。</p><p>Debye length 描述載子能把電荷擾動屏蔽在多短的距離內，$10^{17}\ \mathrm{cm^{-3}}$ 的矽約 13 nm。用 C–V 反推摻雜分布時，它就是深度解析度的極限。</p>` },
    { h: "陷阱的三種痕跡：變斜、頻散、磁滯", b: R`<p><b>interface trap</b> 會隨表面電位充放電，等於多了一個要餵飽的電容。結果是同樣的表面電位變化需要更大的閘極電壓，曲線沿電壓軸拉長，叫 stretch-out。</p><p><b>frequency dispersion</b> 是不同頻率量到的電容不同。出現在空乏區，常是介面陷阱在低頻跟得上；出現在累積區，常和 border trap 有關，它在介電層內、靠穿隧交換電荷，反應時間分布很廣。不過串聯電阻也會讓高頻電容下降，要先排除。</p><p><b>hysteresis</b> 是上掃與下掃不重合，表示掃描期間有電荷被抓住、還沒放掉。數量級舉例：2020 年一篇研究在 InGaAs 上製作 Al₂O₃／HfO₂ 電容，在 1 MHz 量到約 120 mV 磁滯，退火後累積區頻散由約 6% 降到約 4%。</p><p>要定量介面陷阱，可用 conductance method：電導對頻率作圖，峰值高度對應陷阱密度，峰的位置對應陷阱的反應時間。</p>` },
    { h: "英文怎麼描述一條曲線", b: R`<p>先說形狀，再說原因，最後說信心程度：</p><table><tr><th>看到的現象</th><th>英文說法</th><th>常見原因</th></tr><tr><td>整條平移</td><td><i>a parallel shift to the left</i></td><td>fixed charge、work function</td></tr><tr><td>變斜</td><td><i>The curve is stretched out.</i></td><td>interface trap</td></tr><tr><td>來回不重合</td><td><i>There is a 60 mV hysteresis.</i></td><td>border trap、可動離子</td></tr><tr><td>最大值變低</td><td><i>The maximum capacitance is lower than expected.</i></td><td>EOT 變厚、串聯電阻</td></tr></table><p>因果句型：<i>The shift is caused by…</i>／<i>The shift is due to…</i>／<i>The data are consistent with…</i>（數據和……相符，不等於證明）。</p><p>比較句型：<i>50 mV more negative than the reference</i>（比參考片負 50 mV）。電壓有正負，說 <i>lower</i> 容易誤會，寫 <i>more negative</i> 或 <i>more positive</i> 比較清楚。</p><p>易混淆字：<b>inversion</b> 是反轉層，<b>conversion</b> 是轉換；<b>depletion</b> 是空乏，<b>deposition</b> 是沉積。</p>` }
  ],
  quiz: [
    { q: "A positive fixed charge at the oxide–silicon interface moves the C–V curve ____.", o: ["to the left, toward negative voltage", "to the right, toward positive voltage", "upward, toward higher capacitance", "nowhere; only the slope changes"], a: 0, w: "正電荷幫閘極做了一部分工作，所以平帶電壓變得更負，曲線往左平移，和基板型別無關。" },
    { q: "多晶矽空乏最直接的解決方法是什麼？", o: ["降低基板摻雜濃度", "把介面層加厚", "改用金屬閘極", "提高量測頻率"], a: 2, w: "空乏層長在多晶矽閘極內。金屬的載子濃度高得多，電場只穿入極短的距離，就沒有空乏層。" },
    { q: "Two gate stacks have the same EOT. Which quantity must also be the same?", o: ["Their physical thickness", "Their dielectric constant", "Their leakage current", "Their oxide capacitance per unit area"], a: 3, w: "EOT 就是用電容定義的。同樣的 EOT 可以對應不同的實際厚度、介電常數與漏電流。" },
    { q: "“The curve is stretched out along the voltage axis.” 最可能的原因是？", o: ["固定電荷太多", "介面陷阱太多", "閘極功函數改變", "氧化層變薄"], a: 1, w: "固定電荷和功函數改變只造成平移；介面陷阱會隨偏壓充放電，讓曲線變斜、拉長。" },
    { q: "Why does the high-frequency capacitance of a MOS capacitor stay low in inversion?", o: ["The oxide breaks down at high frequency.", "The gate metal becomes depleted.", "The majority carriers freeze out.", "The minority carriers cannot be generated fast enough."], a: 3, w: "單獨的電容只靠熱產生供應少數載子，跟不上高頻訊號，所以電荷變化發生在空乏層底部，電容維持在低值。" },
    { q: "量子侷限對電晶體的影響，哪一個方向正確？", o: ["反轉電容變小，臨界電壓上升", "反轉電容變大，臨界電壓上升", "反轉電容變小，臨界電壓下降", "反轉電容變大，臨界電壓下降"], a: 0, w: "電子離開介面，等效厚度增加，電容變小；最低能階抬高，需要更大的能帶彎曲才能反轉，臨界電壓上升。" },
    { q: "“The data are consistent with border traps.” 這句話的主張強度是？", o: ["已經排除其他所有原因", "否定邊界陷阱這個解釋", "和邊界陷阱的解釋相符，但未證實", "邊界陷阱的密度沒有變化"], a: 2, w: "consistent with 表示不矛盾、相符，其他原因仍有可能，例如串聯電阻。" },
    { q: "A high-k film is 3 nm thick with k = 19.5. Its EOT is ____.", o: ["0.3 nm", "0.6 nm", "1.5 nm", "15 nm"], a: 1, w: R`$3\times3.9/19.5=3\times0.2=0.6$ nm。k 越高，EOT 越小。` }
  ],
  next: "電容兩側加上源極和汲極，把通道縮到幾十奈米，電流就不再聽話。下一集看速度飽和、臨界電壓下滑和三種漏電路徑，還有應變與矽化物怎麼把電流救回來。",
  refs: [
    { t: "UC Berkeley, Chenming Hu 教材 Chapter 5（平帶電壓、多晶矽空乏、反轉層厚度、氧化層電荷，2009）", url: "https://www.chu.berkeley.edu/wp-content/uploads/2020/01/Chenming-Hu_ch5-1.pdf" },
    { t: "UC Berkeley, Chenming Hu 教材 Chapter 7（HfO₂ 的 EOT、介面層、SiO₂ 穿隧限制，2009）", url: "https://www.chu.berkeley.edu/wp-content/uploads/2020/01/Chenming-Hu_ch7.pdf" },
    { t: "Nanomaterials / PMC7153472（HfO₂ 與 ZrO₂ 電容的邊界陷阱、頻散與磁滯，2020）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7153472" },
    { t: "Ioffe Institute NSM Archive: Silicon basic parameters（介電常數、電子親和力，2026 年查閱）", url: "https://www.ioffe.ru/SVA/NSM/Semicond/Si/basic.html" }
  ]
},
// ---------------------------------------------------------- a03
{
  no: 3, id: "a03", phase: 1, tier: "元件｜短通道效應",
  title: "短通道電晶體與漏電",
  hook: "電晶體明明關了，電流卻還在流。這道漏電從哪裡來、往哪裡去？",
  goals: [
    "能說明速度飽和、通道長度調變與臨界電壓下滑的機制，不把三者混為一談",
    "能從偏壓條件與電流流向，分辨 DIBL、punch-through、GIDL 與閘極漏電",
    "能用英文說出漏電的原因與對策，並用 because of、as a result 串成因果"
  ],
  tags: "速度飽和、通道長度調變、DIBL、GIDL、punch-through、穿隧、串聯電阻、矽化物、應變、基板效應",
  formula: R`\frac{1}{V_{dsat}}=\frac{m}{V_{GS}-V_T}+\frac{1}{E_{sat}L},\qquad E_{sat}=\frac{2\,v_{sat}}{\mu}`,
  pre: [
    { q: "通道縮短後，臨界電壓通常會上升還是下降？", a: "下降，這叫 threshold roll-off。源極和汲極的電場分擔了控制通道的工作，閘極只要較小的電壓就能打開通道。" },
    { q: "汲極電壓升高、臨界電壓跟著降低，這個效應的英文是什麼？", a: "drain-induced barrier lowering，縮寫 DIBL。汲極電壓把源極端的能障拉低了。" },
    { q: "“Off-state current went up because of tunneling.” 哪個字是原因？", a: "tunneling（穿隧）。because of 後面接名詞，表示原因；整句是「因為穿隧，關態電流上升」。" }
  ],
  terms: [
    { en: "velocity saturation", m: "/vəˈlɑːsəti ˌsætʃəˈreɪʃən/", zh: "速度飽和", d: "電場夠高時，載子速度趨近上限、不再隨電場增加的現象。", col: "limited by velocity saturation", ex: "Because of velocity saturation, the drain current grows almost linearly with overdrive voltage instead of with its square.", exZh: "因為速度飽和，汲極電流大約隨過驅動電壓線性增加，而不是隨平方增加。", core: true },
    { en: "channel length modulation", m: "/ˈtʃænl̩ ˌlɛŋθ ˌmɑːdʒəˈleɪʃən/", zh: "通道長度調變", d: "汲極電壓升高使有效通道變短，飽和電流因而緩慢上升。", col: "the channel length modulation parameter", ex: "Channel length modulation makes the current keep rising slightly after saturation, so the output curve is never perfectly flat.", exZh: "通道長度調變讓電流在飽和後仍略微上升，所以輸出曲線不會完全水平。", core: true },
    { en: "threshold roll-off", m: "/ˈθrɛʃhoʊld ˈroʊl ˌɔːf/", zh: "臨界電壓下滑", d: "閘極長度縮短時，臨界電壓隨之降低的現象。", col: "severe threshold roll-off／suppress threshold roll-off", ex: "Threshold roll-off becomes severe below 30 nm, so even a small variation in gate length causes a large leakage spread.", exZh: "30 nm 以下的臨界電壓下滑很嚴重，所以閘極長度只要有小變動，漏電就會分散得很開。", core: true },
    { en: "punch-through", m: "/ˈpʌntʃ ˌθruː/", zh: "貫穿（擊穿）", d: "源極與汲極的空乏區相接，電流從表面下方繞過閘極控制。", col: "a punch-through path／suppress punch-through", ex: "The leakage barely responds to the gate voltage, which suggests a punch-through path deep below the surface.", exZh: "漏電對閘極電壓幾乎沒有反應，這顯示表面下方深處可能有一條貫穿路徑。", core: true },
    { en: "halo implant", m: "/ˈheɪloʊ ˌɪmplænt/", zh: "暈環佈植（口袋佈植）", d: "在源汲極旁局部提高基板同型摻雜，縮小空乏區。", col: "a tilted halo implant／increase the halo dose", ex: "The halo implant raises the doping next to the junctions, so the depletion regions extend less into the channel.", exZh: "暈環佈植提高了接面旁的摻雜，所以空乏區往通道內延伸得比較少。", core: true },
    { en: "gate-induced drain leakage", m: "/ˈɡeɪt ɪnˌduːst ˈdreɪn ˌliːkɪdʒ/（縮寫 GIDL，唸 /ˈɡɪdl̩/）", zh: "閘極引發汲極漏電", d: "閘極與汲極重疊區的能帶強烈彎曲，引發帶間穿隧的漏電。", col: "reduce gate-induced drain leakage", ex: "Gate-induced drain leakage increases as the gate goes more negative, while subthreshold leakage does exactly the opposite.", exZh: "閘極電壓越負，閘極引發汲極漏電越大，次臨界漏電則剛好相反。", core: true },
    { en: "tunneling", m: "/ˈtʌnəlɪŋ/", zh: "穿隧", d: "載子的能量低於能障，仍有機率穿過薄能障的量子現象。", col: "band-to-band tunneling／a tunneling current", ex: "Tunneling depends exponentially on barrier thickness, so removing just a few angstroms of oxide multiplies the gate current.", exZh: "穿隧隨能障厚度呈指數變化，所以氧化層只要少幾埃，閘極電流就會增加好幾倍。", core: true },
    { en: "series resistance", m: "/ˈsɪriːz rɪˌzɪstəns/", zh: "串聯電阻", d: "通道以外、源極與汲極路徑上的寄生電阻總和。", col: "parasitic series resistance／extract the series resistance", ex: "At short gate lengths, series resistance takes up a large share of the applied voltage and hides the mobility gain.", exZh: "在短閘極長度下，串聯電阻吃掉很大一部分外加電壓，也掩蓋了遷移率的提升。", core: true },
    { en: "contact resistance", m: "/ˈkɑːntækt rɪˌzɪstəns/", zh: "接觸電阻", d: "電流穿過金屬與半導體介面時遇到的電阻。", col: "lower the contact resistance", ex: "Contact resistance rises quickly when the contact area shrinks, even if the interface quality stays exactly the same.", exZh: "接觸面積縮小時，接觸電阻會快速上升，即使介面品質完全沒變。", core: true },
    { en: "silicide", m: "/ˈsɪlɪˌsaɪd/", zh: "金屬矽化物", d: "金屬與矽反應生成的低電阻化合物，用在接觸處。", col: "form a titanium silicide／a silicide contact", ex: "A thin silicide is formed at the bottom of the contact so that current can enter the source more easily.", exZh: "接觸孔底部會形成一層薄矽化物，讓電流更容易進入源極。", core: true },
    { en: "strain engineering", m: "/ˈstreɪn ˌɛndʒɪˌnɪrɪŋ/", zh: "應變工程", d: "刻意拉伸或壓縮通道的晶格，以提高載子遷移率的做法。", col: "apply strain engineering to the channel", ex: "Through strain engineering, the team recovered the drive current that was lost when the operating voltage was reduced.", exZh: "透過應變工程，團隊補回了降低操作電壓時損失的驅動電流。", core: true },
    { en: "body effect", m: "/ˈbɑːdi ɪˌfɛkt/", zh: "基板效應", d: "源極與基板之間的逆向偏壓使臨界電壓升高的現象。", col: "the body effect coefficient／a strong body effect", ex: "In a stack of two NMOS transistors, the body effect raises the threshold voltage of the upper one.", exZh: "在兩顆疊接的 NMOS 中，基板效應會提高上面那一顆的臨界電壓。", core: true },
    { en: "output conductance", m: "/ˈaʊtpʊt kənˈdʌktəns/", zh: "輸出電導", d: "飽和區中，汲極電流隨汲極電壓變化的斜率。", col: "a low output conductance", ex: "Analog designers prefer longer channels because a lower output conductance gives each amplifier stage a higher voltage gain.", exZh: "類比設計者偏好較長的通道，因為較低的輸出電導能讓每一級放大器有更高的電壓增益。" },
    { en: "mobility degradation", m: "/moʊˈbɪləti ˌdɛɡrəˈdeɪʃən/", zh: "遷移率劣化", d: "垂直電場增強使載子更貼近表面、散射增加而變慢。", col: "suffer mobility degradation", ex: "At high gate voltage, mobility degradation flattens the transfer curve because carriers scatter more often at the rough interface.", exZh: "在高閘極電壓下，遷移率劣化讓轉移曲線變平，因為載子在粗糙介面上更常散射。" },
    { en: "effective field", m: "/ɪˈfɛktɪv fiːld/", zh: "有效電場", d: "反轉層中載子平均感受到的垂直電場。", col: "at a high effective field", ex: "We plot mobility against the effective field so that devices with different doping levels can be compared fairly.", exZh: "我們把遷移率對有效電場作圖，讓不同摻雜濃度的元件可以公平比較。" },
    { en: "lightly doped drain", m: "/ˈlaɪtli doʊpt dreɪn/（縮寫 LDD）", zh: "輕摻雜汲極", d: "通道旁摻雜較淡的汲極延伸區，用來降低電場峰值。", col: "a lightly doped drain extension", ex: "A lightly doped drain lowers the peak electric field near the junction, but it also adds some resistance.", exZh: "輕摻雜汲極降低了接面附近的電場峰值，但也增加了一些電阻。" },
    { en: "natural length", m: "/ˈnætʃərəl lɛŋθ/", zh: "自然長度", d: "汲極電場滲入通道的特徵長度，越短表示閘極控制越好。", col: "scale the natural length", ex: "As a rule of thumb, the gate length should be several times the natural length to keep short-channel effects small.", exZh: "依經驗法則，閘極長度應該是自然長度的好幾倍，才能壓住短通道效應。" },
    { en: "Fowler-Nordheim tunneling", m: "/ˈfaʊlɚ ˈnɔːrdhaɪm ˈtʌnəlɪŋ/", zh: "Fowler–Nordheim 穿隧", d: "強電場把能障壓成三角形，載子穿過變薄的部分進入介電層的導帶。", col: "erase by Fowler-Nordheim tunneling", ex: "In thick oxides, Fowler-Nordheim tunneling starts only when the field is strong enough to bend the barrier into a triangle.", exZh: "在較厚的氧化層中，要等電場強到把能障彎成三角形，Fowler–Nordheim 穿隧才會開始。" },
    { en: "direct tunneling", m: "/dəˈrɛkt ˈtʌnəlɪŋ/", zh: "直接穿隧", d: "載子穿過整層很薄的介電層，不經過其導帶。", col: "a direct tunneling current", ex: "Direct tunneling flows even at low gate voltage, so it wastes power while the chip is sitting idle.", exZh: "即使閘極電壓很低，也會有直接穿隧電流，所以晶片閒置時也在耗電。" },
    { en: "gate leakage", m: "/ɡeɪt ˈliːkɪdʒ/", zh: "閘極漏電", d: "穿過閘極介電層的漏電流。", col: "a gate leakage specification", ex: "The high-k stack cut the gate leakage by several orders of magnitude while keeping the same oxide capacitance.", exZh: "高介電疊層在維持相同氧化層電容的情況下，把閘極漏電降低了好幾個數量級。" },
    { en: "transfer length method", m: "/ˈtrænsfɝː lɛŋθ ˈmɛθəd/（縮寫 TLM）", zh: "傳輸長度法", d: "量測不同間距接觸對的電阻，外插求出接觸電阻的方法。", col: "a transfer length method structure", ex: "Using the transfer length method, we plot resistance against contact spacing and read the contact resistance from the intercept.", exZh: "我們用傳輸長度法，把電阻對接觸間距作圖，再從截距讀出接觸電阻。" },
    { en: "specific contact resistivity", m: "/spəˈsɪfɪk ˈkɑːntækt ˌriːzɪˈstɪvəti/", zh: "比接觸電阻率", d: "單位面積的接觸電阻，單位 Ω·cm²，反映介面本身的好壞。", col: "a low specific contact resistivity", ex: "Raising the surface doping lowers the specific contact resistivity because the barrier becomes thin enough for electrons to tunnel through.", exZh: "提高表面摻雜可降低比接觸電阻率，因為能障薄到電子可以穿隧過去。" },
    { en: "compressive strain", m: "/kəmˈprɛsɪv streɪn/", zh: "壓縮應變", d: "晶格沿某方向被壓短，沿通道方向可提高電洞遷移率。", col: "under compressive strain", ex: "Silicon-germanium in the source and drain puts the PMOS channel under compressive strain and speeds up the holes.", exZh: "源汲極的矽鍺讓 PMOS 通道處於壓縮應變，使電洞跑得更快。" },
    { en: "tensile strain", m: "/ˈtɛnsl̩ streɪn/", zh: "拉伸應變", d: "晶格沿某方向被拉長，沿通道方向可提高電子遷移率。", col: "induce tensile strain", ex: "Tensile strain along the channel helps electrons but hurts holes, so NMOS and PMOS need different stress sources.", exZh: "沿通道的拉伸應變對電子有利、對電洞不利，所以 NMOS 與 PMOS 需要不同的應力來源。" }
  ],
  parse: [
    { src: "Device report（漏電分析報告）", en: "When the drain voltage is high and the gate voltage is negative, electrons tunnel from the valence band to the conduction band in the overlap region, causing the off-state current to rise again.", chunks: [
      { en: "When ", zh: "當", role: "connector" },
      { en: "the drain voltage ", zh: "汲極電壓", role: "subject" },
      { en: "is high ", zh: "很高", role: "verb" },
      { en: "and ", zh: "而且", role: "connector" },
      { en: "the gate voltage ", zh: "閘極電壓", role: "subject" },
      { en: "is negative, ", zh: "為負時，", role: "verb" },
      { en: "electrons ", zh: "電子", role: "subject" },
      { en: "tunnel ", zh: "穿隧", role: "verb" },
      { en: "from the valence band to the conduction band in the overlap region, ", zh: "在重疊區由價帶到導帶，", role: "modifier" },
      { en: "causing the off-state current to rise again.", zh: "使得關態電流再度上升", role: "modifier" }
    ], zh: "當汲極電壓很高且閘極電壓為負時，電子在重疊區由價帶穿隧到導帶，使得關態電流再度上升。", tip: "這句描述的是 GIDL。When 帶出兩個條件，主句的動詞是 tunnel（這裡當動詞用）。句尾 causing… 是分詞片語，說明前面動作造成的結果。" },
    { src: "Specification note（元件規格說明）", en: "Compared with the reference device, the transistor with the higher halo dose shows less threshold roll-off, but its junction leakage is roughly twice as high because of the stronger electric field.", chunks: [
      { en: "Compared with the reference device, ", zh: "和參考元件相比，", role: "modifier" },
      { en: "the transistor ", zh: "電晶體", role: "subject" },
      { en: "with the higher halo dose ", zh: "暈環劑量較高的那一顆", role: "modifier" },
      { en: "shows ", zh: "表現出", role: "verb" },
      { en: "less threshold roll-off, ", zh: "較小的臨界電壓下滑，", role: "object" },
      { en: "but ", zh: "但是", role: "connector" },
      { en: "its junction leakage ", zh: "它的接面漏電", role: "subject" },
      { en: "is roughly twice as high ", zh: "約為兩倍高", role: "verb" },
      { en: "because of the stronger electric field.", zh: "因為電場較強", role: "modifier" }
    ], zh: "和參考元件相比，暈環劑量較高的電晶體臨界電壓下滑較小，但因為電場較強，接面漏電約為兩倍。", tip: "Compared with 開頭時，逗號後的主詞必須是被比較的東西。twice as high 是「兩倍高」，後面省略了 as that of the reference device。because of 後面只接名詞。" }
  ],
  dialog: [
    { who: "Leo", en: "Look at this transfer curve. The off current goes back up when the gate drops below minus 0.2 volts.", zh: "看看這條轉移曲線。閘極低於 −0.2 伏時，關態電流又升回去了。" },
    { who: "Mia", en: "That hook looks like gate-induced drain leakage to me.", zh: "我覺得那個勾起來的地方像是閘極引發汲極漏電。" },
    { who: "Leo", en: "Why not punch-through?", zh: "為什麼不是貫穿？" },
    { who: "Mia", en: "Punch-through runs from source to drain. Here the source current is flat, and the extra current goes to the body.", zh: "貫穿是從源極到汲極。這裡源極電流是平的，多出來的電流跑到基板去了。" },
    { who: "Leo", en: "Nice, you checked all four terminals. What changed in this lot?", zh: "很好，四個端點你都查了。這一批改了什麼？" },
    { who: "Mia", en: "The spacer etch ran long, so the gate overlaps the drain more. That makes band-to-band tunneling stronger.", zh: "間隔層蝕刻跑太久，閘極和汲極重疊變多，帶間穿隧就變強了。" },
    { who: "Leo", en: "And the threshold roll-off? The short devices are 60 millivolts lower.", zh: "那臨界電壓下滑呢？短通道元件低了 60 毫伏。" },
    { who: "Mia", en: "That's a separate issue. The halo implant dose was at the low end of the spec.", zh: "那是另一個問題。暈環佈植的劑量落在規格下緣。" },
    { who: "Leo", en: "If we raise the dose, what do we pay for it?", zh: "如果提高劑量，要付出什麼代價？" },
    { who: "Mia", en: "More junction leakage and a stronger body effect. I'd split the lot at three doses before we decide.", zh: "接面漏電變大，基板效應也變強。我建議先分三種劑量做實驗，再決定。" }
  ],
  drill: [
    { s: "At high fields, carriers reach a maximum speed; this is called velocity ____.", a: ["saturation"], zh: "在高電場下，載子達到最高速度，這叫速度飽和。", hint: "也用來形容「飽和」區" },
    { s: "The effective channel gets shorter as drain voltage rises, which is channel length ____.", a: ["modulation"], zh: "汲極電壓升高時有效通道變短，這就是通道長度調變。", hint: "調整、調變；AM 廣播的 M" },
    { s: "A ____ implant is added next to the source and drain to control short-channel effects.", a: ["halo", "pocket"], zh: "在源汲極旁加上暈環佈植，以控制短通道效應。", hint: "天使頭上的光環" },
    { s: "The source and drain depletion regions touched, and the device suffered ____.", a: ["punch-through", "punchthrough", "punch through"], zh: "源極和汲極的空乏區碰在一起，元件發生貫穿。", hint: "兩個字用連字號接起來，前半是「打洞」" },
    { s: "Oxide this thin leaks because of ____.", a: ["tunneling", "direct tunneling"], zh: "這麼薄的氧化層會因為穿隧而漏電。", hint: "動詞也是「隧道」" },
    { s: "Titanium ____ lowers the resistance between the metal plug and the silicon.", a: ["silicide"], zh: "鈦矽化物降低了金屬插塞和矽之間的電阻。", hint: "silicon 換一個字尾" },
    { s: "Reverse bias on the body raises the threshold voltage; we call this the ____ effect.", a: ["body"], zh: "基板加逆向偏壓會提高臨界電壓，我們稱為基板效應。", hint: "電晶體的第四個端點" },
    { s: "We use ____ engineering to boost hole mobility.", a: ["strain"], zh: "我們用應變工程來提升電洞遷移率。", hint: "拉伸或壓縮晶格；s 開頭" },
    { s: "The current drop comes from high ____ resistance, not from low mobility.", a: ["series"], zh: "電流下降來自偏高的串聯電阻，不是遷移率低。", hint: "並聯是 parallel，這個是另一種接法" },
    { s: "Threshold ____ means that shorter gates turn on at a lower voltage.", a: ["roll-off", "rolloff", "roll off"], zh: "臨界電壓下滑，意思是閘極越短，導通所需的電壓越低。", hint: "像球滾下斜坡" }
  ],
  practice: {
    intro: R`偏壓、尺寸與摻雜都是練習用數字。電子的飽和速度取教科書值 $v_{sat}=8\times10^{6}$ cm/s。`,
    items: [
      { q: R`NMOS：$L=30$ nm，表面遷移率 $\mu=250\ \mathrm{cm^2/V\cdot s}$，$V_{GS}-V_T=0.6$ V，$m=1.2$。考慮速度飽和，$V_{dsat}$ 是多少 V？`, a: 0.139, tol: 0.003, hint: R`先算 $E_{sat}=2v_{sat}/\mu$，再乘上 $L$（30 nm 是 $3\times10^{-6}$ cm）。`, explain: R`公式：$\dfrac1{V_{dsat}}=\dfrac{m}{V_{GS}-V_T}+\dfrac1{E_{sat}L}$。代入：$E_{sat}=1.6\times10^{7}/250=6.4\times10^{4}$ V/cm；$E_{sat}L=6.4\times10^{4}\times3\times10^{-6}=0.192$ V；$1.2/0.6+1/0.192=2+5.21=7.21$。結果：$V_{dsat}=0.139$ V。長通道公式會給 0.5 V，所以短通道的電流提早飽和。` },
      { q: R`$V_{DS}=0.05$ V 時 $V_T=0.35$ V，$V_{DS}=0.75$ V 時 $V_T=0.28$ V，次臨界擺幅 80 mV/dec。汲極電壓由 0.05 V 升到 0.75 V，次臨界漏電變成幾倍？`, a: 7.5, tol: 0.2, hint: R`$V_T$ 每下降一個擺幅，漏電乘 10。`, explain: R`公式：倍數 $=10^{\Delta V_T/S}$。代入：$\Delta V_T=0.35-0.28=70$ mV，$10^{70/80}=10^{0.875}$。結果：約 7.5 倍。DIBL 係數是 $70\ \mathrm{mV}/0.70\ \mathrm{V}=100$ mV/V。` },
      { q: R`$T_{oxe}=2$ nm、最大空乏寬度 $W_{dmax}=40$ nm。用 $\Delta V_T=\alpha V_{SB}$、$\alpha=3T_{oxe}/W_{dmax}$，源極與基板逆偏 $V_{SB}=0.6$ V 時，臨界電壓上升多少 mV？`, a: 90, tol: 1, hint: "先算沒有單位的係數，再乘上電壓。", explain: R`公式：$\alpha=3T_{oxe}/W_{dmax}$，3 是矽與 SiO₂ 介電常數的比值。代入：$\alpha=3\times2/40=0.15$；$\Delta V_T=0.15\times0.6=0.09$ V。結果：90 mV。這個線性式適用於空乏寬度大致固定的陡峭逆向摻雜（retrograde）元件。` },
      { q: R`接觸面積 20 nm × 40 nm，比接觸電阻率 $\rho_c=1.5\times10^{-9}\ \Omega\cdot\mathrm{cm^2}$。假設電流均勻通過整個接觸面，接觸電阻是多少 Ω？`, a: 187.5, tol: 2, hint: "面積換成 cm²：1 nm² 等於 1e-14 cm²。", explain: R`公式：$R_c=\rho_c/A$。代入：$A=20\times40\times10^{-14}=8\times10^{-12}\ \mathrm{cm^2}$；$R_c=1.5\times10^{-9}/8\times10^{-12}$。結果：187.5 Ω。面積如果再減半，電阻就加倍，所以縮小接觸時必須同時降低 $\rho_c$。` }
    ]
  },
  notes: [
    { h: "速度飽和：電流不再跟平方走", b: R`<p>現象：長通道電晶體的飽和電流正比於 $(V_{GS}-V_T)^2$；通道短到幾十奈米後，電流變成接近一次方。</p><p>原因是 <b>velocity saturation</b>。低電場時，速度等於遷移率乘電場；電場高時，載子得到的能量很快就在散射中交給晶格，速度趨近上限。矽中電子的飽和速度約 $8\times10^{6}$ cm/s，電洞約 $6\times10^{6}$ cm/s（反轉層的教科書值）。</p><p>數量級：0.7 V 跨在 30 nm 上，平均電場約 230 kV/cm，早已超過 $E_{sat}$（約幾十 kV/cm）。公式 $\dfrac1{V_{dsat}}=\dfrac{m}{V_{GS}-V_T}+\dfrac1{E_{sat}L}$ 中，$V_{dsat}$ 是開始飽和的汲極電壓，$m$ 是基板電荷造成的修正，常見約 1.2，$E_{sat}=2v_{sat}/\mu$。$L$ 很大時第二項消失，回到長通道的結果。</p><p>常見誤解：電流飽和（current saturation）和速度飽和不是同一件事。長通道的電流飽和來自汲極端的 pinch-off，那時載子平均速度可能還遠低於上限。</p>` },
    { h: "飽和區為什麼不平：通道長度調變", b: R`<p>理想的輸出曲線在飽和後應該水平，實際上卻往上斜。這個斜率叫 output conductance。</p><p>第一個原因是 <b>channel length modulation</b>：汲極電壓超過 $V_{dsat}$ 的部分，落在汲極旁一小段高電場區。電壓越高，這一段越長，剩下的有效通道就越短，而電流和通道長度成反比，所以略為上升。</p><p>第二個原因是下一節的 DIBL：汲極電壓直接降低臨界電壓。通道很短時，DIBL 往往才是主因；通道較長時，通道長度調變比較明顯。</p><p>英文描述可以說 <i>The curve has a slight upward slope in saturation.</i> 類比電路很在意這個斜率，因為電壓增益等於轉導除以輸出電導。所以同一個製程裡，類比電路常故意用比最小值長的閘極。</p>` },
    { h: "誰在改變臨界電壓：長度、汲極、基板", b: R`<p>同一片晶圓上，三件事會讓臨界電壓移動：</p><ul><li><b>threshold roll-off</b>：閘極越短，源極與汲極越靠近，它們的電場分擔了通道的控制，$V_T$ 下降。</li><li><b>DIBL</b>：汲極電壓越高，源極端的能障越低，$V_T$ 再下降。常用單位是 mV/V。</li><li><b>body effect</b>：源極對基板逆偏時，空乏區變寬，$V_T$ <b>上升</b>。近似式 $\Delta V_T=\alpha V_{SB}$，$\alpha=3T_{oxe}/W_{dmax}$。</li></ul><p>前兩者是短通道效應，長通道幾乎看不到；基板效應在長通道也有。汲極影響深入通道的距離用 natural length 描述，$V_T$ 的下降量大致隨 $e^{-L/\lambda}$ 變化，所以閘極長度要是它的好幾倍。</p><p>平面電晶體的對策是 <b>halo implant</b>：在源汲極旁斜角打入和基板同型的摻質，縮小空乏區。副作用是接面電場變強、漏電增加。有暈環佈植的元件，閘極縮短時 $V_T$ 可能先升後降，前半段叫 reverse short-channel effect。</p>` },
    { h: "關不緊的電晶體：四條漏電路徑", b: R`<table><tr><th>漏電</th><th>機制與位置</th><th>怎麼辨認</th></tr><tr><td>次臨界漏電（DIBL 使它變大）</td><td>載子越過源極端被拉低的能障，在表面流動</td><td>源極與汲極電流相等；閘極越負越小</td></tr><tr><td><b>punch-through</b></td><td>源汲極空乏區相接，在表面下方流動</td><td>源極到汲極；閘極幾乎管不住</td></tr><tr><td><b>GIDL</b></td><td>閘極與汲極重疊區深空乏，發生帶間穿隧</td><td>汲極到基板；閘極越負越大</td></tr><tr><td>gate leakage</td><td>載子穿隧過閘極介電層</td><td>從閘極端量得到</td></tr></table><p>最容易混淆的是 DIBL 和 GIDL，全名裡都有 drain 和 induced。DIBL 是「<b>汲極</b>電壓降低<b>源極端</b>能障」；GIDL 是「<b>閘極</b>電壓在<b>汲極端</b>引發穿隧」。前者載子越過能障，受溫度影響大；後者載子穿過能隙，受溫度影響小。</p><p>punch-through 可以看成 DIBL 在表面下方的極端情況。實務上量四個端點的電流，看多出來的電流從哪裡進、哪裡出，就能先分類。</p>` },
    { h: "穿隧：薄到擋不住", b: R`<p><b>tunneling</b> 是量子現象：能障夠薄時，載子能量不夠也有機率穿過去。機率隨能障厚度指數下降，所以厚度差一點，電流差很多。</p><ul><li><b>direct tunneling</b>：載子穿過整層介電層。SiO₂ 薄到約 1.5 nm 以下，它就成為主要限制；1.2 nm 時漏電約 $10^3\ \mathrm{A/cm^2}$。</li><li><b>Fowler-Nordheim tunneling</b>：氧化層較厚、跨壓大於能障高度（矽對 SiO₂ 約 3.1 V）時，能障被拉成三角形，載子只穿過前段，就進入氧化層的導帶。浮閘式快閃記憶體的抹除用的就是它。</li><li><b>band-to-band tunneling</b>：電子由價帶穿到導帶，發生在矽裡面，不是穿過氧化層。GIDL 和高摻雜接面的漏電都屬於這一類。</li></ul><p>常見誤解：聽到 tunneling 就以為是閘極氧化層太薄。報告裡一定要寫清楚是穿過哪一層、從哪裡到哪裡：<i>tunneling through the gate oxide</i> 或 <i>band-to-band tunneling at the drain</i>。</p>` },
    { h: "把速度救回來：遷移率與應變", b: R`<p>閘極電壓升高時，載子被壓得更靠近粗糙的介面，散射變多，這叫 mobility degradation。橫軸改用 effective field（載子平均感受到的垂直電場），不同摻雜的矽電晶體會落在幾乎同一條曲線上，稱為 universal mobility。</p><p>提高遷移率的方法之一是 <b>strain engineering</b>：改變晶格間距，就改變能帶形狀，也就改變有效質量與散射。約從 90 nm 世代起，量產製程開始使用。</p><table><tr><th>元件</th><th>通道方向需要</th><th>常見做法</th></tr><tr><td>PMOS</td><td>compressive strain</td><td>源汲極長 SiGe，鍺原子較大，往通道擠</td></tr><tr><td>NMOS</td><td>tensile strain</td><td>拉伸應力的氮化矽覆蓋層等</td></tr></table><p>方向弄反會讓元件變慢，所以 NMOS 和 PMOS 要分開處理。</p><p>易混淆字：<b>stress</b> 是應力，單位 GPa；<b>strain</b> 是應變，是長度變化的比例，沒有單位。英文常說 <i>Stress induces strain.</i></p>` },
    { h: "看不見的電阻：矽化物與接觸", b: R`<p>通道越短，通道電阻越小，外圍電阻的占比就越高。<b>series resistance</b> 包含延伸區、源汲極本體與接觸。飽和電流大約變成 $\dfrac{I_{dsat0}}{1+R_sI_{dsat0}/(V_{GS}-V_T)}$，$I_{dsat0}$ 是沒有源極電阻時的電流。lightly doped drain 降低電場峰值，代價也是這裡的電阻增加。</p><p><b>silicide</b> 是金屬和矽反應成的化合物，用來降低源汲極的片電阻與接觸電阻。<b>contact resistance</b> 由介面品質和面積共同決定：$R_c=\rho_c/A$，$\rho_c$ 是 specific contact resistivity（Ω·cm²）。文獻中先進 GAA 元件的傳統佈植接觸約 $1.5\times10^{-9}$，低溫磊晶可低於 $1\times10^{-9}$。表面摻雜越高，能障越薄，電子越容易穿隧，$\rho_c$ 就越低。</p><p>量測用 transfer length method：量一排不同間距的接觸，電阻對間距畫直線，截距是兩倍接觸電阻。transfer length $L_T=\sqrt{\rho_c/R_{sh}}$ 表示電流大約在多長的距離內進入金屬，$R_{sh}$ 是片電阻。接觸比 $L_T$ 長很多時，再加長也幾乎沒有幫助。</p>` },
    { h: "英文怎麼說因果與取捨", b: R`<p>漏電報告的骨架是「現象 → 原因 → 對策 → 代價」：</p><table><tr><th>功能</th><th>句型</th></tr><tr><td>原因＋名詞</td><td><i>Leakage rises <b>because of</b> tunneling.</i></td></tr><tr><td>原因＋句子</td><td><i>Leakage rises <b>because</b> the oxide is too thin.</i></td></tr><tr><td>結果</td><td><i>The oxide is too thin. <b>As a result</b>, leakage rises.</i></td></tr><tr><td>動詞表因果</td><td><i>Thin oxide <b>leads to</b> higher leakage.</i></td></tr><tr><td>取捨</td><td><i>A higher dose reduces roll-off <b>at the cost of</b> junction leakage.</i></td></tr></table><p>常見錯誤有三個。第一，<i>because of the oxide is thin</i> 是錯的，because of 後面不能接句子。第二，<i>result in</i> 接結果，<i>result from</i> 接原因，方向相反。第三，<i>leakage current is large</i> 沒有錯，但報告裡最好給比較對象：<i>five times that of the reference device</i>（參考元件的五倍）。</p><p>縮寫第一次出現要寫全名：<i>gate-induced drain leakage (GIDL)</i>，之後才單獨用 GIDL。口語中 GIDL 唸成一個字，DIBL 也一樣，唸 /ˈdɪbl̩/。</p>` }
  ],
  quiz: [
    { q: "Off-state current increases as the gate voltage becomes more negative, and the extra current flows from drain to body. What is the most likely mechanism?", o: ["Drain-induced barrier lowering", "Punch-through", "Gate-induced drain leakage", "Channel length modulation"], a: 2, w: "閘極越負電流越大、而且流到基板，是 GIDL 的特徵。DIBL 與 punch-through 的電流都在源極與汲極之間流動。" },
    { q: "速度飽和之後，短通道電晶體的飽和電流和過驅動電壓的關係接近？", o: ["一次方", "平方", "指數", "無關"], a: 0, w: "載子速度固定在上限，電流約等於電荷量乘速度，而電荷量正比於過驅動電壓，所以接近一次方。" },
    { q: "Why does a halo implant help control short-channel effects?", o: ["It makes the gate oxide thinner.", "It stretches the silicon lattice.", "It lowers the contact resistance.", "It keeps the source and drain depletion regions from spreading."], a: 3, w: "暈環佈植局部提高基板同型摻雜，空乏區變窄，源汲極就較不容易影響通道。" },
    { q: "“A higher dose reduces roll-off at the cost of junction leakage.” 這句話的意思是？", o: ["劑量越高，製造成本越高", "臨界電壓下滑改善，但接面漏電增加", "臨界電壓下滑和接面漏電都改善", "接面漏電是臨界電壓下滑的原因"], a: 1, w: "at the cost of 是「以……為代價」，後面接的是變差的那一項。" },
    { q: "Which strain along the channel improves PMOS hole mobility in silicon?", o: ["Compressive strain", "Tensile strain", "Either one equally", "Neither one"], a: 0, w: "沿通道方向壓縮有利於電洞，常用源汲極的 SiGe 產生；拉伸有利於電子。" },
    { q: "傳輸長度法中，電阻對接觸間距作圖，直線在縱軸的截距代表什麼？", o: ["片電阻", "通道遷移率", "兩倍的接觸電阻", "臨界電壓"], a: 2, w: "間距外插到零時，只剩兩個接觸的電阻，所以截距是 2Rc；斜率才和片電阻有關。" },
    { q: "Two NMOS transistors are stacked in series. The upper device has a higher threshold voltage mainly because of ____.", o: ["direct tunneling", "the body effect", "velocity saturation", "mobility degradation"], a: 1, w: "上面那顆的源極電位高於基板，源極與基板之間是逆偏，臨界電壓因此上升。" },
    { q: "要表達「氧化層太薄，造成漏電上升」，哪一句的文法和因果方向都正確？", o: ["Leakage increased because of the oxide was too thin.", "The thin oxide resulted from higher leakage.", "As a result of, the leakage increased.", "The thin oxide led to higher leakage."], a: 3, w: "led to 接結果，方向正確。第一句 because of 後面不能接句子；第二句文法沒錯，但因果顛倒；第三句 As a result 不加 of。" }
  ],
  next: "平面電晶體的對策快用完了，只好改變形狀。下一集走一遍 FinFET 與 GAA 的製程流程，看每一步為什麼要排在那個位置。",
  refs: [
    { t: "UC Berkeley, Chenming Hu 教材 Chapter 6（速度飽和、基板效應、串聯電阻與矽化物，2009）", url: "https://www.chu.berkeley.edu/wp-content/uploads/2020/01/Chenming-Hu_ch6-1.pdf" },
    { t: "UC Berkeley, Chenming Hu 教材 Chapter 7（臨界電壓下滑、DIBL、穿隧漏電、應變、輸出電導，2009）", url: "https://www.chu.berkeley.edu/wp-content/uploads/2020/01/Chenming-Hu_ch7.pdf" },
    { t: "Purdue University, K. Roy: Short Channel MOS Transistor（GIDL、punch-through、halo 講義，2005）", url: "https://engineering.purdue.edu/~vlsi/courses/ee695kr/f2005/ee695kr_notes/Lect_02_MOS.pdf" },
    { t: "TU Wien, Habaš 博士論文：band-to-band tunneling 與 GIDL（2026 年查閱）", url: "https://iue.tuwien.ac.at/phd/habas/node59.html" },
    { t: "Auburn University ELEC6710（halo 與 reverse short-channel effect，2026 年查閱）", url: "https://eng.auburn.edu/~niuguof/elec6710dev/html/subthreshold.html" },
    { t: "SISPAD 2025 論文（GAA 接觸電阻率 1.5e-9 與低於 1e-9 Ω·cm²，2025）", url: "https://in4.iue.tuwien.ac.at/pdfs/sispad2025/SISPAD2025_017.pdf" },
    { t: "Georgia Tech ECE 4813: Contact Resistance（transfer length 定義，2026 年查閱）", url: "https://alan.ece.gatech.edu/ECE4813/Lectures/Lecture4ContactResistance.pdf" }
  ]
},
// ---------------------------------------------------------- a04
{
  no: 4, id: "a04", phase: 2, tier: "整合｜FinFET 與 GAA",
  title: "FinFET 與 GAA 製程整合",
  hook: "閘極為什麼要先做一個假的再拆掉？奈米片又是怎麼懸空的？",
  goals: [
    "能依順序說出 GAA 從超晶格、內間隔層、源汲極磊晶到通道釋放與金屬閘極的主要步驟，並說明先後的理由",
    "能計算奈米片與鰭片的有效寬度、SiGe 晶格失配，以及閘距縮小後剩下的接觸寬度",
    "能用英文說出製程順序與因果，使用 prior to、once、so that 等連接方式"
  ],
  tags: "製程流程、FEOL、MOL、BEOL、淺溝槽隔離、內間隔層、通道釋放、取代金屬閘極、自對準接觸、設計規則",
  formula: R`W_{\mathrm{eff}}^{\mathrm{sheet}}=2N(W+T),\qquad W_{\mathrm{eff}}^{\mathrm{fin}}=N_{\mathrm{fin}}(2H+W)`,
  pre: [
    { q: "FinFET 和 GAA 的閘極，各包住通道的幾面？", a: "FinFET 的閘極包住鰭片三面；GAA 的閘極四面全包，控制力更好。" },
    { q: "磊晶（epitaxy）和一般沉積最大的差別是什麼？", a: "磊晶長出來的薄膜會延續底下單晶的晶格排列；一般沉積得到的常是多晶或非晶薄膜。" },
    { q: "“The dummy gate is removed prior to channel release.” 哪一步先做？", a: "先移除虛擬閘極，再做通道釋放。prior to 等於 before，後面接名詞或動名詞。" }
  ],
  terms: [
    { en: "process flow", m: "/ˈprɑːsɛs floʊ/", zh: "製程流程", d: "把一片晶圓從頭做到尾的步驟順序。", col: "an integrated process flow／modify the process flow", ex: "Before changing the process flow, we need to check which later steps depend on the film that we want to remove.", exZh: "在修改製程流程之前，我們要先確認哪些後續步驟會依賴這層打算拿掉的薄膜。", core: true },
    { en: "front-end-of-line", m: "/ˌfrʌnt ɛnd əv ˈlaɪn/（縮寫 FEOL，唸 F-E-O-L 或 /ˈfiːoʊl/）", zh: "前段製程", d: "在矽中與矽表面製作電晶體的步驟。", col: "front-end-of-line processing", ex: "High-temperature anneals are finished in the front-end-of-line, long before any copper is deposited on the wafer.", exZh: "高溫退火在前段製程就做完，遠早於晶圓上沉積任何銅。", core: true },
    { en: "middle-of-line", m: "/ˌmɪdl̩ əv ˈlaɪn/（縮寫 MOL）", zh: "中段製程", d: "製作源汲極與閘極接觸、連接電晶體與第一層金屬的步驟。", col: "middle-of-line contacts／middle-of-line resistance", ex: "Most of the resistance increase came from the middle-of-line contacts, not from the transistor channel or the upper metal layers.", exZh: "電阻增加大多來自中段製程的接觸，不是電晶體通道，也不是上層金屬。", core: true },
    { en: "back-end-of-line", m: "/ˌbæk ɛnd əv ˈlaɪn/（縮寫 BEOL，唸 B-E-O-L 或 /ˈbiːoʊl/）", zh: "後段製程", d: "製作多層金屬導線與導孔的步驟。", col: "back-end-of-line interconnects", ex: "The back-end-of-line has a limited temperature budget because hot steps can damage the copper and the low-k films.", exZh: "後段製程的溫度預算有限，因為高溫步驟會損壞銅和低介電薄膜。", core: true },
    { en: "shallow trench isolation", m: "/ˈʃæloʊ trɛntʃ ˌaɪsəˈleɪʃən/（縮寫 STI）", zh: "淺溝槽隔離", d: "在矽上蝕刻淺溝並填入氧化物，隔開相鄰元件。", col: "form shallow trench isolation／recess the STI oxide", ex: "After shallow trench isolation is filled and polished, the oxide is recessed so that the top of each fin is exposed.", exZh: "淺溝槽隔離填滿並磨平之後，再把氧化物往下蝕刻，讓每根鰭片的上半部露出來。", core: true },
    { en: "spacer", m: "/ˈspeɪsɚ/", zh: "間隔層（側壁）", d: "閘極兩側的介電薄壁，隔開閘極與源汲極。", col: "gate spacer／a low-k spacer", ex: "A thicker spacer lowers the parasitic capacitance between the gate and the contact, but it leaves less room for metal.", exZh: "較厚的間隔層降低了閘極與接觸之間的寄生電容，但留給金屬的空間變少。", core: true },
    { en: "replacement metal gate", m: "/rɪˈpleɪsmənt ˈmɛtl̩ ɡeɪt/（縮寫 RMG）", zh: "取代金屬閘極", d: "先用虛擬閘極走完高溫步驟，再挖除並填入高介電層與金屬。", col: "a replacement metal gate flow", ex: "In a replacement metal gate flow, the high-k film never sees the hot anneal used to activate the source and drain.", exZh: "在取代金屬閘極流程中，高介電薄膜不會經歷用來活化源汲極的高溫退火。", core: true },
    { en: "self-aligned contact", m: "/ˌsɛlf əˈlaɪnd ˈkɑːntækt/（縮寫 SAC）", zh: "自對準接觸", d: "靠閘極上的保護蓋與間隔層擋住蝕刻，接觸稍微偏移也不短路。", col: "a self-aligned contact etch", ex: "The self-aligned contact tolerates some overlay error because the etch stops on the nitride cap above the gate.", exZh: "自對準接觸可以容忍一些疊對誤差，因為蝕刻會停在閘極上方的氮化矽蓋層。", core: true },
    { en: "source/drain epitaxy", m: "/sɔːrs dreɪn ˈɛpɪˌtæksi/", say: "source drain epitaxy", zh: "源汲極磊晶", d: "在挖開的源汲極區選擇性長出高摻雜單晶材料。", col: "selective source/drain epitaxy", ex: "During source/drain epitaxy, the crystal grows only on exposed silicon and not on the surrounding oxide or nitride.", exZh: "在源汲極磊晶時，晶體只長在露出的矽上，不會長在周圍的氧化物或氮化物上。", core: true },
    { en: "inner spacer", m: "/ˈɪnɚ ˈspeɪsɚ/", zh: "內間隔層", d: "奈米片之間、隔開閘極金屬與源汲極的介電層。", col: "form the inner spacer／inner spacer thickness", ex: "If the inner spacer is too thin, the etchant can break through it and attack the source and drain.", exZh: "如果內間隔層太薄，蝕刻劑可能穿過它，傷到源極和汲極。", core: true },
    { en: "channel release", m: "/ˈtʃænl̩ rɪˈliːs/", zh: "通道釋放", d: "選擇性移除犧牲 SiGe 層，讓矽奈米片懸空。", col: "a selective channel release etch", ex: "Channel release must remove all of the sacrificial layers without thinning the silicon sheets that will carry the current.", exZh: "通道釋放必須把犧牲層全部移除，又不能削薄將來要導通電流的矽片。", core: true },
    { en: "design rule", m: "/dɪˈzaɪn ruːl/", zh: "設計規則", d: "佈局必須遵守的最小寬度、間距與重疊等限制。", col: "a design rule check／violate a design rule", ex: "The layout violates a design rule because the two contacts are closer together than the process can reliably print.", exZh: "這個佈局違反了設計規則，因為兩個接觸的距離比製程能可靠製作的還近。", core: true },
    { en: "fin pitch", m: "/fɪn pɪtʃ/", zh: "鰭片間距", d: "相鄰兩根鰭片中心到中心的距離。", col: "scale the fin pitch／a 30 nm fin pitch", ex: "Reducing the fin pitch packs more current into the same area, but filling the narrow gaps becomes much harder.", exZh: "縮小鰭片間距可以在同樣面積中塞進更多電流，但填滿窄縫會困難很多。" },
    { en: "contacted poly pitch", m: "/ˈkɑːntæktɪd ˈpɑːli pɪtʃ/（縮寫 CPP）", zh: "閘極間距（含接觸）", d: "相鄰兩條閘極中心距離，中間要放得下一個接觸。", col: "scale the contacted poly pitch", ex: "The contacted poly pitch has to fit the gate length, two spacers, and one contact, so every nanometer counts.", exZh: "閘極間距要容納閘極長度、兩道間隔層和一個接觸，所以每一奈米都很重要。" },
    { en: "dummy gate", m: "/ˈdʌmi ɡeɪt/", zh: "虛擬閘極", d: "暫時占住閘極位置的多晶矽結構，之後會被移除。", col: "pattern the dummy gate／remove the dummy gate", ex: "The dummy gate holds the place of the real gate while the source and drain are being formed.", exZh: "在形成源極和汲極的期間，虛擬閘極先替真正的閘極占住位置。" },
    { en: "superlattice", m: "/ˌsuːpɚˈlætɪs/", zh: "超晶格", d: "兩種材料以奈米厚度交替堆疊的磊晶結構。", col: "a silicon and silicon-germanium superlattice", ex: "The flow starts with a superlattice of silicon and silicon-germanium, whose layer thicknesses set the final sheet dimensions.", exZh: "流程從矽與矽鍺的超晶格開始，各層厚度決定了最後奈米片的尺寸。" },
    { en: "silicon-germanium", m: "/ˈsɪlɪkən dʒɚˈmeɪniəm/", zh: "矽鍺", d: "矽與鍺的合金，在 GAA 中當犧牲層或 PMOS 源汲極。", col: "a sacrificial silicon-germanium layer", ex: "The germanium content of the silicon-germanium layer controls how selectively it can be etched against pure silicon.", exZh: "矽鍺層的鍺含量，決定它相對於純矽的蝕刻選擇性有多好。" },
    { en: "lattice mismatch", m: "/ˈlætɪs ˈmɪsmætʃ/", zh: "晶格失配", d: "兩種晶體晶格常數的相對差異。", col: "a one percent lattice mismatch", ex: "A larger lattice mismatch adds useful strain, but beyond a critical thickness the film relaxes and forms dislocations.", exZh: "較大的晶格失配能帶來有用的應變，但超過臨界厚度，薄膜就會鬆弛並產生差排。" },
    { en: "work-function metal", m: "/ˈwɝːk ˌfʌŋkʃən ˈmɛtl̩/", zh: "功函數金屬", d: "閘極疊層中用來設定臨界電壓的金屬層。", col: "an n-type work-function metal", ex: "There is very little space between the sheets, so the work-function metal has to be only a few nanometers thick.", exZh: "奈米片之間的空間很小，所以功函數金屬只能有幾奈米厚。" },
    { en: "contact over active gate", m: "/ˈkɑːntækt ˈoʊvɚ ˈæktɪv ɡeɪt/（縮寫 COAG）", zh: "主動區上方閘極接觸", d: "把閘極接觸直接放在電晶體主動區上方，以縮小單元面積。", col: "enable contact over active gate", ex: "Contact over active gate saves cell height, but it needs two different cap materials to prevent shorts.", exZh: "把閘極接觸放在主動區上方可以節省單元高度，但需要兩種不同的蓋層材料來防止短路。" },
    { en: "diffusion break", m: "/dɪˈfjuːʒən breɪk/", zh: "擴散區隔斷", d: "切斷主動區、隔開相鄰電晶體的絕緣結構。", col: "a single diffusion break", ex: "Replacing a double diffusion break with a single one saves about one gate pitch at each cell boundary.", exZh: "把雙重擴散區隔斷改成單一隔斷，每個單元邊界大約可省下一個閘極間距。" },
    { en: "self-aligned double patterning", m: "/ˌsɛlf əˈlaɪnd ˈdʌbl̩ ˈpætɚnɪŋ/（縮寫 SADP）", zh: "自對準雙重圖案化", d: "利用芯軸兩側的側壁當遮罩，使線條間距減半的做法。", col: "use self-aligned double patterning for the fins", ex: "With self-aligned double patterning, an 80 nm mandrel pitch becomes a 40 nm fin pitch after the core is removed.", exZh: "用自對準雙重圖案化，移除芯軸後，80 nm 的芯軸間距就變成 40 nm 的鰭片間距。" },
    { en: "gate cut", m: "/ɡeɪt kʌt/", zh: "閘極切斷", d: "把長條閘極切開、使相鄰電晶體的閘極分離的步驟。", col: "perform the gate cut after metal fill", ex: "The gate cut was slightly off target, which left a thin metal bridge between two neighboring gates.", exZh: "閘極切斷的位置略為偏移，在兩個相鄰閘極之間留下一條薄薄的金屬橋。" },
    { en: "interlayer dielectric", m: "/ˌɪntɚˈleɪɚ ˌdaɪəˈlɛktrɪk/（縮寫 ILD）", zh: "層間介電層", d: "填在閘極或導線之間、隔開導體的絕緣層。", col: "deposit the interlayer dielectric", ex: "The interlayer dielectric is polished until the top of the dummy gate appears, which opens the way for its removal.", exZh: "把層間介電層磨到虛擬閘極的頂部露出來，之後才能把它移除。" }
  ],
  parse: [
    { src: "Process document（流程說明）", en: "Once the source and drain have been grown, the wafer is covered with a dielectric and polished, and the dummy gate is then removed prior to the channel release etch.", chunks: [
      { en: "Once ", zh: "一旦", role: "connector" },
      { en: "the source and drain ", zh: "源極與汲極", role: "subject" },
      { en: "have been grown, ", zh: "長好之後，", role: "verb" },
      { en: "the wafer ", zh: "晶圓", role: "subject" },
      { en: "is covered ", zh: "被覆蓋", role: "verb" },
      { en: "with a dielectric ", zh: "一層介電材料", role: "modifier" },
      { en: "and polished, ", zh: "並磨平，", role: "verb" },
      { en: "and ", zh: "接著", role: "connector" },
      { en: "the dummy gate ", zh: "虛擬閘極", role: "subject" },
      { en: "is then removed ", zh: "隨後被移除", role: "verb" },
      { en: "prior to the channel release etch.", zh: "在通道釋放蝕刻之前", role: "modifier" }
    ], zh: "源極與汲極長好之後，晶圓先覆蓋一層介電材料並磨平，接著移除虛擬閘極，再進行通道釋放蝕刻。", tip: "製程文件大量使用被動語態，因為重點是晶圓發生了什麼。找順序時看 Once（之後）、then（接著）、prior to（之前）這三個訊號字，不要只靠句子的前後位置。" },
    { src: "Integration report（整合異常報告）", en: "The short circuit between the gate and the drain was traced to an inner spacer that was too thin to protect the epitaxial layer when the sacrificial silicon-germanium was etched away.", chunks: [
      { en: "The short circuit ", zh: "短路", role: "subject" },
      { en: "between the gate and the drain ", zh: "閘極與汲極之間的", role: "modifier" },
      { en: "was traced ", zh: "經追查來自", role: "verb" },
      { en: "to an inner spacer ", zh: "一道內間隔層", role: "object" },
      { en: "that was too thin to protect the epitaxial layer ", zh: "太薄，無法保護磊晶層", role: "modifier" },
      { en: "when ", zh: "當", role: "connector" },
      { en: "the sacrificial silicon-germanium ", zh: "犧牲用的矽鍺", role: "subject" },
      { en: "was etched away.", zh: "被蝕刻掉時", role: "verb" }
    ], zh: "閘極與汲極之間的短路，經追查是因為內間隔層太薄，在蝕刻犧牲矽鍺時無法保護磊晶層。", tip: "was traced to 是「追查到……是原因」，to 後面接的就是根因。too thin to protect 是「太薄而不能保護」，字面沒有 not，意思卻是否定。" }
  ],
  dialog: [
    { who: "Leo", en: "We have gate-to-drain shorts on the nanosheet lot. Walk me through the process flow so we can narrow it down.", zh: "奈米片那一批有閘極對汲極短路。你把製程流程講一遍，我們來縮小範圍。" },
    { who: "Mia", en: "Superlattice, fins, isolation, dummy gate, then we recess the source and drain and form the inner spacer.", zh: "超晶格、鰭片、隔離、虛擬閘極，然後挖開源汲極，做內間隔層。" },
    { who: "Leo", en: "And after that?", zh: "再來呢？" },
    { who: "Mia", en: "Source/drain epitaxy, dielectric fill and polish, dummy gate removal, channel release, and finally the replacement metal gate.", zh: "源汲極磊晶、填介電層並研磨、移除虛擬閘極、通道釋放，最後是取代金屬閘極。" },
    { who: "Leo", en: "Where would you look first?", zh: "你會先看哪裡？" },
    { who: "Mia", en: "The inner spacer. If it's thin, the release etch reaches the epi, and the gate metal fills the hole.", zh: "內間隔層。如果太薄，釋放蝕刻會碰到磊晶層，閘極金屬就會填進那個洞。" },
    { who: "Leo", en: "Could it be a self-aligned contact problem instead? That's middle-of-line.", zh: "會不會其實是自對準接觸的問題？那屬於中段製程。" },
    { who: "Mia", en: "I doubt it. The shorts show up on test structures without any contacts on top of them.", zh: "我覺得不像。上面沒有接觸的測試結構也出現短路。" },
    { who: "Leo", en: "Good evidence. Pull two wafers for cross sections, and ask etch for the indent depth data.", zh: "這個證據不錯。抽兩片去做截面，再跟蝕刻部門要內凹深度的數據。" },
    { who: "Mia", en: "Will do. I'll also check whether the layout meets the design rule for minimum sheet width.", zh: "好。我也會確認佈局有沒有符合最小片寬的設計規則。" }
  ],
  drill: [
    { s: "Each sheet hangs in the air after channel ____.", a: ["release"], zh: "通道釋放之後，每一片奈米片都懸空。", hint: "釋放；r 開頭" },
    { s: "The ____ spacer sits between the sheets and separates the gate metal from the source.", a: ["inner"], zh: "內間隔層位於奈米片之間，隔開閘極金屬與源極。", hint: "outer 的相反" },
    { s: "The dummy gate is taken out and metal is filled in during the ____ metal gate process.", a: ["replacement"], zh: "在取代金屬閘極製程中，虛擬閘極會被挖掉，再填入金屬。", hint: "動詞是 replace" },
    { s: "Shallow trench ____ keeps neighboring transistors apart.", a: ["isolation"], zh: "淺溝槽隔離把相鄰的電晶體分開。", hint: "動詞是 isolate" },
    { s: "A self-____ contact will not short to the gate even if it lands slightly off.", a: ["aligned"], zh: "自對準接觸即使落點略偏，也不會和閘極短路。", hint: "對準；overlay 量的就是這件事" },
    { s: "Copper wiring belongs to the ____-end-of-line.", a: ["back"], zh: "銅導線屬於後段製程。", hint: "front 的相反" },
    { s: "The checker flagged three design ____ violations.", a: ["rule"], zh: "檢查程式標出了三個違反設計規則的地方。", hint: "規則" },
    { s: "Boron-doped silicon-germanium is grown by source/drain ____ for the PMOS.", a: ["epitaxy", "epi"], zh: "PMOS 的硼摻雜矽鍺是用源汲極磊晶長出來的。", hint: "延續單晶晶格的成長方式" },
    { s: "We added one etch step to the process ____.", a: ["flow"], zh: "我們在製程流程中加了一道蝕刻。", hint: "也有「流動」的意思" },
    { s: "The local contacts are formed in the ____-of-line.", a: ["middle"], zh: "局部接觸在中段製程形成。", hint: "在前段和後段之間" }
  ],
  practice: {
    intro: "以下尺寸都是練習用數字，不代表任何公司的實際製程。",
    items: [
      { q: R`GAA 元件疊了 3 片奈米片，每片寬 40 nm、厚 5 nm，閘極四面全包。有效寬度 $W_{\mathrm{eff}}$ 是多少 nm？`, a: 270, tol: 1, hint: "每一片的有效寬度就是截面的周長。", explain: R`公式：$W_{\mathrm{eff}}=2N(W+T)$。代入：$2\times3\times(40+5)$。結果：270 nm。平面上只占約 40 nm 寬，因為電流沿三片的上下左右四面流動。` },
      { q: R`承上題，相近的占地可以放 2 根鰭片，每根高 50 nm、寬 6 nm，閘極包三面。奈米片的有效寬度比鰭片多百分之幾？（單位 %）`, a: 27.4, tol: 0.5, hint: "鰭片的有效寬度＝兩個側面加一個頂面。", explain: R`公式：$W_{\mathrm{eff}}=N_{\mathrm{fin}}(2H+W)$。代入：$2\times(2\times50+6)=212$ nm；$270/212-1=0.274$。結果：多約 27.4%。實際電流還要看遷移率與寄生電阻，不會剛好多 27%。` },
      { q: R`$\mathrm{Si_{1-x}Ge_x}$ 的晶格常數 $a(x)=5.431+0.20x+0.027x^2$ Å。$x=0.3$ 的 SiGe 相對於矽，晶格失配是多少 %？`, a: 1.15, tol: 0.02, hint: "算出 a(0.3)，減去矽的 5.431，再除以 5.431。", explain: R`公式：失配 $=\dfrac{a(x)-a_{Si}}{a_{Si}}$。代入：$a(0.3)=5.431+0.060+0.0024=5.4934$ Å；$(5.4934-5.431)/5.431=0.0115$。結果：約 1.15%。純鍺和矽差約 4.2%，所以鍺含量越高，應變越大，也越容易產生缺陷。` },
      { q: R`閘極間距（CPP）48 nm，閘極長度 12 nm，兩側間隔層各 6 nm，剩下的寬度給接觸。CPP 縮到 44 nm，其他尺寸不變，接觸寬度減少百分之幾？（單位 %）`, a: 16.7, tol: 0.3, hint: "接觸寬度＝CPP − 閘極長度 − 兩道間隔層。", explain: R`公式：接觸寬度 $=\mathrm{CPP}-L_g-2t_{sp}$。代入：$48-12-12=24$ nm；$44-12-12=20$ nm；$1-20/24=0.167$。結果：減少約 16.7%。CPP 只縮 8.3%，接觸卻縮了兩倍的比例，接觸電阻因此惡化得更快。` }
    ]
  },
  notes: [
    { h: "三段路：FEOL、MOL、BEOL", b: R`<p>一份 <b>process flow</b> 有數百到上千道步驟，先分成三段，才知道自己在哪裡：</p><table><tr><th>英文</th><th>做什麼</th><th>主要限制</th></tr><tr><td><b>front-end-of-line</b></td><td>隔離、通道、閘極、源汲極</td><td>有高溫退火，禁止銅汙染</td></tr><tr><td><b>middle-of-line</b></td><td>源汲極接觸、閘極接觸</td><td>接觸面積小，電阻高</td></tr><tr><td><b>back-end-of-line</b></td><td>金屬導線、導孔、低介電層</td><td>溫度要低，保護銅與低介電材料</td></tr></table><p>先高溫、後低溫是排序的基本原則：每一步都不能破壞前面已經做好的東西。所以活化退火一定在金屬導線之前。</p><p>常見誤解：後段製程（back-end-of-line）不是封裝。中文說的「後段」有時指封裝測試，跟國外同事溝通時，封裝說 <i>assembly</i> 或 <i>packaging</i>，導線說 <i>BEOL</i>。各公司對 MOL 的邊界也不完全一樣，開會時先確認。</p>` },
    { h: "從鰭片到奈米片：為什麼要換結構", b: R`<p>通道越短，閘極就要越靠近每一處通道，才壓得住漏電。FinFET 用三面閘極，GAA 用四面。電流則看有效寬度：鰭片是 $N_{\mathrm{fin}}(2H+W)$，$H$ 是高度、$W$ 是寬度；奈米片是 $2N(W+T)$，$N$ 是片數、$T$ 是厚度。</p><p>鰭片只能一根一根增加，寬度是跳著變的；奈米片的寬度可以由佈局連續調整，設計彈性較大。IBM 等單位在 2017 年發表的堆疊奈米片，閘極長度 12 nm，contacted poly pitch 為 44／48 nm。</p><p>量產狀態（截至 2026 年 12 月查閱）：Samsung 在 2022 年 6 月宣布 3 奈米 GAA 開始初期生產；TSMC 官網寫明 N2 於 2025 年第 4 季開始量產；Intel 18A 在亞利桑那 Fab 52 生產，該廠於 2025 年 10 月全面啟用，2026 年 6 月的報導指出良率仍在提升。</p><p>三家的節點名稱不能直接互相比較，要比的是閘極間距、金屬間距和實測效能。</p>` },
    { h: "起點：超晶格、鰭片與隔離", b: R`<p>GAA 的第一步是在矽晶圓上磊晶長出 <b>superlattice</b>：矽與矽鍺交替堆疊。矽是將來的通道，矽鍺是犧牲層，之後會被挖掉。文獻中的實驗結構每層約 9 nm、鍺含量約 30%。各層厚度直接決定奈米片厚度與片間空隙，所以磊晶的均勻度就是元件的均勻度。</p><p>鍺原子比矽大，純鍺與矽的 lattice mismatch 約 4%，30% 的矽鍺約 1.2%。薄膜夠薄時，晶格會被迫對齊，帶著應變；超過臨界厚度就會鬆弛並產生差排。</p><p>接著把整疊刻成一條條鰭片。間距小於單次曝光能力時，可用 self-aligned double patterning：先做芯軸，在兩側長側壁，再移除芯軸，間距減半。</p><p>鰭片之間挖溝、填氧化物、磨平、再往下蝕刻，就是 <b>shallow trench isolation</b>。它隔開相鄰元件，也決定露出來的高度。</p>` },
    { h: "先放假的閘極：順序的關鍵", b: R`<p>源汲極需要高溫磊晶與活化退火，金屬閘極和高介電層受不了這樣的熱預算，臨界電壓會漂移。解法是先放一條多晶矽 <b>dummy gate</b> 占位，等高溫步驟做完再換成真的，這就是 <b>replacement metal gate</b>，也叫 gate-last。</p><p>GAA 主要步驟的順序：</p><ol><li>矽／矽鍺超晶格磊晶</li><li>鰭片圖案化與淺溝槽隔離</li><li>虛擬閘極與閘極 spacer</li><li>源汲極挖開，矽鍺側向內凹，填入 inner spacer</li><li><b>source/drain epitaxy</b></li><li>填 interlayer dielectric，磨到虛擬閘極露出</li><li>移除虛擬閘極</li><li><b>channel release</b></li><li>填入介面層、高介電層與 work-function metal</li><li>接觸與後段導線</li></ol><p>FinFET 的流程很像，但沒有超晶格、內間隔層和通道釋放這三項。常見誤解是「先釋放通道，再長源汲極」；順序反過來，懸空的矽片就沒有源汲極支撐。</p>` },
    { h: "內間隔層與源汲極磊晶：尺寸的拔河", b: R`<p>一般的 <b>spacer</b> 在閘極兩側，奈米片之間的縫隙它碰不到，所以 GAA 要多做一道 <b>inner spacer</b>。做法是把源汲極區挖開後，從側面選擇性地吃掉一點矽鍺，形成凹槽，再填入介電材料並回蝕。</p><p>它有三個任務：隔開閘極金屬與源汲極、降低寄生電容、在之後的通道釋放中保護磊晶層。PMOS 的源汲極本身也是矽鍺，和犧牲層成分相近，更需要這道屏障。</p><p>內凹深度是一場拔河：太深，閘極長度被吃掉；太淺，內間隔層太薄，擋不住蝕刻劑。一整疊上中下幾片還要一致，所以量測內凹深度本身就是難題。</p><p>接著的磊晶要從各片矽的端面長出來再接合。NMOS 常用摻磷的矽，PMOS 常用摻硼的矽鍺。磊晶是 selective（選擇性）的：只長在露出的矽上，不長在介電層上。</p>` },
    { h: "通道釋放與金屬閘極：在縫隙裡施工", b: R`<p>虛擬閘極移除後，兩側的矽／矽鍺疊層露出來。<b>channel release</b> 用選擇性蝕刻把矽鍺全部拿掉、留下矽片。矽片兩端由源汲極固定，內間隔層也提供支撐，中間懸空。</p><p>選擇性為什麼重要：矽鍺要吃光，矽片卻只有幾奈米厚，多吃一點就改變厚度，臨界電壓也跟著變。片子太長或太寬時，清洗後的液體表面張力可能把上下兩片黏在一起，英文叫 <i>stiction</i>。</p><p>最後在片間空隙依序填入介面層、高介電層與 work-function metal，全部要靠原子層沉積這類能均勻包覆的方法。以前述每層約 9 nm 的結構為例，空隙也只有約 9 nm；介電層從上下兩面長進來，留給金屬的空間很少，所以要做出多種臨界電壓就更困難。</p><p>整條閘極原本連在一起，需要 gate cut 把不同電晶體的閘極切開；切割可以在填金屬之前或之後做，各有取捨。</p>` },
    { h: "接觸怎麼塞進去：SAC、COAG 與設計規則", b: R`<p>contacted poly pitch（CPP）＝閘極長度＋兩道間隔層＋接觸寬度。CPP 縮小時，受擠壓最嚴重的是接觸。</p><p><b>self-aligned contact</b> 在閘極上方加一層蓋（例如氮化矽），接觸蝕刻只吃層間介電層，不吃蓋和間隔層。就算疊對偏了一點，接觸也不會碰到閘極金屬。注意：自對準不是不用對準，只是把容許誤差放大。</p><p>contact over active gate（COAG）更進一步，把閘極接觸放到主動區上方，單元可以更矮。條件是閘極蓋與源汲極接觸蓋要用兩種材料，蝕刻其中一種時另一種留得住。</p><p>相鄰單元之間用 diffusion break 隔開：雙重隔斷約占兩條閘極寬，單一隔斷不到一條閘極寬，可以省面積，但製作較難。</p><p>這些限制最後寫成 <b>design rule</b>：最小寬度、間距、重疊。設計規則不是物理定律，而是「照這樣畫，良率可以接受」的約定，會隨製程成熟而修訂。</p>` },
    { h: "英文怎麼說順序與理由", b: R`<p>整合工程師最常說的，就是「先做什麼、為什麼」：</p><table><tr><th>功能</th><th>句型</th></tr><tr><td>之前</td><td><i>The dummy gate is removed <b>prior to</b> channel release.</i></td></tr><tr><td>之後</td><td><i><b>Once</b> the epi is complete, the dielectric is deposited.</i></td></tr><tr><td>接著</td><td><i>The oxide is polished and <b>subsequently</b> recessed.</i></td></tr><tr><td>目的</td><td><i>A cap is added <b>so that</b> the contact does not short to the gate.</i></td></tr><tr><td>避免</td><td><i>We lowered the temperature <b>to avoid</b> relaxing the film.</i></td></tr></table><p>Once 引導的子句用現在式或現在完成式，不用未來式：說 <i>once the epi is complete</i>，不說 <i>once the epi will be complete</i>。</p><p>易混淆字：</p><ul><li><b>spacer</b>（閘極側壁）和 <b>spacing</b>（兩個圖形之間的距離）。</li><li><b>pitch</b>（中心到中心）和 <b>space</b>（邊到邊）；pitch＝線寬＋space。</li><li><b>release</b> 在這裡是釋放通道，在 <i>release the lot</i> 是把扣住的批次放行。</li></ul>` }
  ],
  quiz: [
    { q: "Which sequence is correct for a gate-all-around flow?", o: ["Channel release → source/drain epitaxy → dummy gate removal → metal gate", "Dummy gate removal → source/drain epitaxy → metal gate → channel release", "Source/drain epitaxy → dummy gate removal → channel release → metal gate", "Source/drain epitaxy → channel release → metal gate → dummy gate removal"], a: 2, w: "先長好源汲極，填介電層並研磨後移除虛擬閘極，再釋放通道，最後填入高介電層與金屬閘極。" },
    { q: "為什麼不一開始就做真正的金屬閘極？", o: ["避免閘極材料承受源汲極的高溫步驟", "因為金屬無法用微影做出圖案", "為了讓通道長度變得更長", "因為多晶矽比金屬更導電"], a: 0, w: "取代金屬閘極的主要理由是熱預算：高溫磊晶與活化退火先做完，高介電層與金屬才進場，臨界電壓較穩定。" },
    { q: "What does the inner spacer do?", o: ["It connects the sheets to the first metal layer.", "It applies tensile strain to the channel.", "It isolates neighboring transistors from each other.", "It separates the gate metal from the source and drain between the sheets."], a: 3, w: "內間隔層位於片與片之間，隔開閘極金屬與源汲極，並在通道釋放時保護磊晶層。隔開相鄰電晶體的是淺溝槽隔離。" },
    { q: "鍺含量提高，SiGe 相對於矽的晶格失配會怎麼變？", o: ["變小", "變大", "不變", "先變大，到 30% 後變為零"], a: 1, w: "鍺的晶格常數比矽大約 4%，鍺含量越高，合金的晶格常數越大，失配越大。" },
    { q: "“The oxide is polished and subsequently recessed.” 哪一步先做？", o: ["先回蝕，再研磨", "兩步同時進行", "先研磨，再回蝕", "只做其中一步"], a: 2, w: "subsequently 是「隨後」，所以先 polish（研磨），再 recess（往下蝕刻）。" },
    { q: "A self-aligned contact mainly helps because ____.", o: ["it tolerates small overlay errors without shorting to the gate", "it eliminates the need for lithography", "it makes the gate length shorter", "it removes the need for a gate spacer"], a: 0, w: "閘極蓋與間隔層擋住蝕刻，接觸稍微偏移也不會碰到閘極。微影和間隔層都還是需要。" },
    { q: "Which item belongs to the back-end-of-line?", o: ["Fin patterning", "Copper interconnect layers", "Source/drain epitaxy", "Shallow trench isolation"], a: 1, w: "多層銅導線與導孔屬於 BEOL；其餘三項都是做電晶體的前段製程。" },
    { q: "CPP 縮小，但閘極長度和間隔層厚度不變，最先受到擠壓的是什麼？", o: ["鰭片高度", "矽片厚度", "淺溝槽深度", "接觸的寬度"], a: 3, w: "CPP＝閘極長度＋兩道間隔層＋接觸寬度，前兩項不變，縮小的量全部由接觸承擔，接觸電阻會上升。" }
  ],
  next: "邏輯電晶體做好了，接著看資料存在哪裡。下一集比較 SRAM、DRAM 與 NAND 怎麼讀寫，又會怎麼出錯。",
  refs: [
    { t: "Electronics (MDPI): A Review of the Gate-All-Around Nanosheet FET Process Opportunities（流程順序，2022）", url: "https://www.mdpi.com/2079-9292/11/21/3589" },
    { t: "PMC7221596（GAA 內間隔層與製程順序圖，2020）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7221596" },
    { t: "Nanomaterials / PMC9920338（通道釋放、Si/SiGe 層厚與應變，2023）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9920338" },
    { t: "Schmidt et al., arXiv 2201.04725（SiGe 內凹深度量測與取捨，2022）", url: "https://arxiv.org/pdf/2201.04725" },
    { t: "IBM Research: Stacked nanosheet GAA transistor（12 nm 閘長、44/48 nm CPP，2017）", url: "https://research.ibm.com/publications/stacked-nanosheet-gate-all-around-transistor-to-enable-scaling-beyond-finfet" },
    { t: "TSMC 2nm Technology 官網（N2 於 2025 年第 4 季量產，2026 年查閱）", url: "https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm" },
    { t: "Samsung Semiconductor 官網：Begins Chip Production Using 3nm Process Technology With GAA Architecture（initial production，2022 年 6 月 30 日）", url: "https://news.samsungsemiconductor.com/global/samsung-begins-chip-production-using-3nm-process-technology-with-gaa-architecture/" },
    { t: "Tom's Hardware: Intel's fab roadmap examined（Fab 52 與 18A 狀態，2026 年 6 月）", url: "https://tomshardware.com/tech-industry/semiconductors/intels-fab-roadmap-examined" },
    { t: "Ioffe Institute NSM Archive: SiGe basic parameters（晶格常數公式，2026 年查閱）", url: "https://www.ioffe.ru/SVA/NSM/Semicond/SiGe/basic.html" },
    { t: "Google Patents US8436404B2, Intel（自對準接觸的閘極蓋，2013）", url: "https://patents.google.com/patent/US8436404B2/en" },
    { t: "Google Patents US9461143B2, Intel（主動區上方閘極接觸，2016）", url: "https://patents.google.com/patent/US9461143B2/en" },
    { t: "Google Patents US9412616B1, GlobalFoundries（單一與雙重擴散區隔斷，2016）", url: "https://patents.google.com/patent/US9412616B1/en" },
    { t: "Electronics (MDPI) 10, 1395（內間隔層對奈米片的支撐作用，2021）", url: "https://www.mdpi.com/2079-9292/10/12/1395" }
  ]
},
// ---------------------------------------------------------- a05
{
  no: 5, id: "a05", phase: 2, tier: "記憶體｜讀寫、干擾與糾錯",
  title: "記憶體怎麼讀寫、怎麼出錯",
  hook: "「The cell didn't fail. We read its neighbors too many times.」記憶胞沒壞，為什麼讀久了資料還是會錯？",
  goals: [
    "能用電荷守恆推導 DRAM 的位元線訊號 ΔV，並估算保存時間",
    "能分清 NAND 的 read disturb、program disturb 與 retention 損失，說出各自影響哪些記憶胞、臨界電壓往哪邊移",
    "能用英文說出一項可靠度數據的趨勢、原因與對策"
  ],
  tags: "DRAM、SRAM、NAND、電荷分享、雜訊邊際、讀取干擾、錯誤更正碼",
  formula: R`\Delta V=(V_{\mathrm{cell}}-V_{\mathrm{pre}})\,\frac{C_s}{C_s+C_{\mathrm{BL}}}`,
  pre: [
    { q: "DRAM 的一個位元存在哪裡？為什麼需要定期刷新（refresh）？", a: "存在電容的電荷裡。電荷會經由電晶體與接面慢慢漏掉，所以要在訊號變得太小之前重新寫回去。" },
    { q: "NAND 快閃記憶體斷電後，資料為什麼還在？", a: "電子被關在浮動閘極或電荷捕捉層裡，四周是絕緣體，臨界電壓因此改變並保留下來。" },
    { q: "「多讀幾次」有可能讓別的資料出錯嗎？", a: "可能。NAND 的讀取會對同一區塊其他字線加較高的電壓；DRAM 反覆開關同一列，也會加速鄰近列漏電。" }
  ],
  terms: [
    { en: "sense amplifier", m: "/ˈsɛns ˌæmplɪfaɪɚ/", zh: "感測放大器", d: "把位元線上的微小電壓差放大成完整 0 或 1 的電路。", col: "a latch-type sense amplifier／sense amplifier offset", ex: "The sense amplifier must resolve a difference of about one hundred millivolts within a few nanoseconds.", exZh: "感測放大器必須在幾奈秒內分辨約一百毫伏的電壓差。", core: true },
    { en: "charge sharing", m: "/ˈtʃɑːrdʒ ˌʃɛrɪŋ/", zh: "電荷分享", d: "兩個電容接通後，電荷重新分配到相同電壓的過程。", col: "charge sharing between the cell and the bit line", ex: "During charge sharing, the small cell capacitor moves the voltage of a much larger bit line only slightly.", exZh: "電荷分享時，小小的記憶胞電容只能讓大得多的位元線電壓移動一點點。", core: true },
    { en: "retention time", m: "/rɪˈtɛnʃən taɪm/", zh: "資料保存時間", d: "不刷新或不通電時，資料還能正確讀出的最長時間。", col: "a retention time test／weak retention cells", ex: "Only a few cells in the tail of the distribution have a retention time shorter than one second.", exZh: "只有分布尾端的少數記憶胞，保存時間會短於一秒。", core: true },
    { en: "endurance", m: "/ɪnˈdʊrəns/", zh: "耐久度（可擦寫次數）", d: "記憶胞在失效前能承受的寫入與抹除次數。", col: "an endurance rating／improve endurance", ex: "Endurance usually drops when we store more bits per cell because the gaps between states become narrower.", exZh: "每個記憶胞存的位元越多，耐久度通常越低，因為狀態之間的間隔變窄了。", core: true },
    { en: "program/erase cycle", m: "/ˈproʊɡræm ɪˈreɪs ˌsaɪkəl/", say: "program erase cycle", zh: "寫入／抹除循環（P/E 循環）", d: "NAND 區塊一次完整的寫入加抹除，是計算磨損的單位。", col: "after 3,000 program/erase cycles", ex: "Each program/erase cycle leaves a few more traps in the tunnel oxide, so the cell leaks faster later.", exZh: "每次寫入／抹除循環都會在穿隧氧化層多留下一些陷阱，記憶胞之後就漏得更快。", core: true },
    { en: "multi-level cell", m: "/ˌmʌlti ˈlɛvəl sɛl/", zh: "多階記憶胞（MLC）", d: "用四種以上臨界電壓狀態存兩個以上位元的記憶胞，MLC 常專指兩位元。", col: "multi-level cell (MLC) flash", ex: "A two-bit multi-level cell needs four separate threshold states and three read reference voltages between them.", exZh: "兩位元的多階記憶胞需要四個分開的臨界電壓狀態，以及中間的三個讀取參考電壓。", core: true },
    { en: "threshold distribution", m: "/ˈθrɛʃhoʊld ˌdɪstrɪˈbjuːʃən/", zh: "臨界電壓分布", d: "一群記憶胞臨界電壓的統計分布，每個狀態各成一個峰。", col: "a wide threshold distribution／overlapping distributions", ex: "The threshold distribution of the highest state shifted left after the wafer was baked at high temperature.", exZh: "晶圓高溫烘烤之後，最高狀態的臨界電壓分布向左移動。", core: true },
    { en: "read disturb", m: "/ˈriːd dɪˌstɝːb/", zh: "讀取干擾", d: "讀取某頁時，同區塊未選字線受導通電壓影響而被輕微寫入。", col: "read disturb errors／read disturb stress", ex: "Read disturb mainly raises the threshold of erased cells that share the block with a frequently read page.", exZh: "讀取干擾主要會抬高抹除態記憶胞的臨界電壓，這些記憶胞和常被讀取的頁面同在一個區塊。", core: true },
    { en: "static noise margin", m: "/ˈstætɪk ˈnɔɪz ˌmɑːrdʒɪn/", zh: "靜態雜訊邊際（SNM）", d: "SRAM 儲存節點能承受而不翻轉的最大直流雜訊電壓。", col: "read static noise margin／hold SNM", ex: "The static noise margin shrinks at low supply voltage, so the cache sets the minimum operating voltage.", exZh: "供應電壓低時靜態雜訊邊際會縮小，因此最低工作電壓由快取決定。", core: true },
    { en: "write margin", m: "/ˈraɪt ˌmɑːrdʒɪn/", zh: "寫入邊際", d: "衡量 SRAM 記憶胞有多容易被寫入新值的餘裕。", col: "improve write margin／write margin failure", ex: "A stronger access transistor improves the write margin but makes the cell easier to upset during a read.", exZh: "較強的存取電晶體能改善寫入邊際，卻也讓記憶胞在讀取時更容易被擾動。", core: true },
    { en: "row hammer", m: "/ˈroʊ ˌhæmɚ/", zh: "列錘擊（Row hammer）", d: "反覆開關 DRAM 同一列，使鄰近列漏電加快而翻轉位元。", col: "a row hammer attack／row hammer mitigation", ex: "In a row hammer test, we activate one row repeatedly and check the neighboring rows for flipped bits.", exZh: "做列錘擊測試時，我們反覆啟用同一列，再檢查鄰近列有沒有翻轉的位元。", core: true },
    { en: "error correction code", m: "/ˈɛrɚ kəˈrɛkʃən koʊd/", zh: "錯誤更正碼（ECC）", d: "多存一些檢查位元，用來偵測並修正有限個錯誤。", col: "on-die ECC／ECC engine", ex: "The error correction code can fix one wrong bit in each word, but two wrong bits may escape.", exZh: "這組錯誤更正碼能修正每個字組中的一個錯誤位元，但兩個錯誤位元可能就漏掉了。", core: true },
    { en: "storage node", m: "/ˈstɔːrɪdʒ noʊd/", zh: "儲存節點", d: "真正保存電荷或電壓的電路節點，例如 DRAM 電容的上端。", col: "storage node leakage／storage node contact", ex: "Any junction leakage at the storage node slowly pulls the stored high level down toward the substrate voltage.", exZh: "儲存節點的任何接面漏電，都會慢慢把存著的高電位往基板電壓拉下去。" },
    { en: "precharge", m: "/ˌpriːˈtʃɑːrdʒ/", zh: "預充電", d: "讀取前先把位元線充到固定電壓，DRAM 常用電源的一半。", col: "precharge the bit lines／a precharge command", ex: "We precharge both bit lines to half of the supply voltage before the word line is turned on.", exZh: "字線開啟之前，我們先把兩條位元線都預充電到供應電壓的一半。" },
    { en: "access transistor", m: "/ˈæksɛs trænˌzɪstɚ/", zh: "存取電晶體", d: "由字線控制，把儲存節點接到位元線的開關。", col: "a buried-gate access transistor", ex: "The access transistor needs very low off-state leakage because it is the main gate between charge and bit line.", exZh: "存取電晶體需要極低的關閉態漏電，因為它是電荷與位元線之間的主要關卡。" },
    { en: "pass gate", m: "/ˈpæs ɡeɪt/", zh: "傳輸閘（通道閘）", d: "SRAM 中連接內部節點與位元線的電晶體，與下拉電晶體分壓。", col: "pass gate strength／the pass-gate transistor", ex: "If the pass gate is too strong relative to the pull-down device, reading the cell can flip its data.", exZh: "如果傳輸閘相對於下拉電晶體太強，讀取記憶胞就可能翻轉資料。" },
    { en: "butterfly curve", m: "/ˈbʌtɚflaɪ kɝːv/", zh: "蝶形曲線", d: "把 SRAM 兩個反相器的轉移曲線疊成的圖，用來量 SNM。", col: "plot a butterfly curve／the lobes of the butterfly curve", ex: "We take the side of the largest square inside the smaller lobe of the butterfly curve as the margin.", exZh: "我們取蝶形曲線較小那一瓣內最大正方形的邊長，作為雜訊邊際。" },
    { en: "soft error", m: "/ˈsɔːft ˌɛrɚ/", zh: "軟錯誤", d: "由宇宙射線或 α 粒子等引起、重寫即可恢復的位元翻轉。", col: "soft error rate (SER)", ex: "A soft error changes the stored data without damaging the cell, so writing the bit again removes it.", exZh: "軟錯誤只改變存著的資料，不會損壞記憶胞，所以重寫一次就消失了。" },
    { en: "wear leveling", m: "/ˈwɛr ˌlɛvəlɪŋ/", zh: "磨損平均", d: "控制器把寫入分散到各區塊，避免少數區塊先壞。", col: "static wear leveling／wear-leveling algorithm", ex: "Without wear leveling, a few blocks holding busy log files would reach their cycle limit long before the others.", exZh: "沒有磨損平均的話，存放頻繁更新記錄檔的少數區塊，會遠比其他區塊早用完循環次數。" },
    { en: "erase block", m: "/ɪˈreɪs blɑːk/", zh: "抹除區塊", d: "NAND 一次抹除的最小單位，包含許多頁。", col: "a 16 MB erase block／retire a bad block", ex: "Data can be programmed one page at a time, but it can only be removed one erase block at a time.", exZh: "資料可以一頁一頁寫入，但只能一次清除整個抹除區塊。" },
    { en: "incremental step pulse programming", m: "/ˌɪnkrəˈmɛntəl ˈstɛp pʌls ˈproʊɡræmɪŋ/", zh: "遞增步階脈衝寫入（ISPP）", d: "以逐步升高的脈衝寫入，每打一次就驗證一次。", col: "ISPP step size／a program-verify loop", ex: "With incremental step pulse programming, a smaller voltage step gives a tighter distribution but takes more pulses to finish.", exZh: "使用遞增步階脈衝寫入時，電壓步階越小，分布越窄，但要更多脈衝才能完成。" },
    { en: "charge migration", m: "/ˈtʃɑːrdʒ maɪˌɡreɪʃən/", zh: "電荷遷移", d: "被捕捉的電子在電荷捕捉層內慢慢移往別處。", col: "lateral charge migration", ex: "Charge migration along the continuous nitride layer makes the threshold voltage drop soon after the cell is programmed.", exZh: "電荷沿著連續的氮化物層遷移，使記憶胞在寫入後不久臨界電壓就下降。" },
    { en: "raw bit error rate", m: "/ˈrɔː ˈbɪt ˌɛrɚ reɪt/", zh: "原始位元錯誤率（RBER）", d: "糾錯之前，讀出的錯誤位元數除以總讀取位元數。", col: "a raw bit error rate of 1E-3", ex: "The raw bit error rate climbed with cycling, but the corrected error rate stayed within the drive specification.", exZh: "原始位元錯誤率隨循環次數上升，但糾錯後的錯誤率仍在硬碟規格內。" },
    { en: "redundancy", m: "/rɪˈdʌndənsi/", zh: "備援（冗餘）", d: "預先多做的列、行或區塊，用來替換測試時發現的壞單元。", col: "row redundancy／redundancy repair", ex: "Redundancy lets us replace a bad row with a spare one during wafer test and save the die.", exZh: "備援讓我們在晶圓測試時用備用列換掉壞列，把晶粒救回來。" }
  ],
  parse: [
    {
      src: "Reliability report｜NAND 讀取干擾評估",
      en: "After one hundred thousand reads of the same page, the erased state shifted upward by about two hundred millivolts, which suggests that the pass voltage is weakly programming the unselected word lines.",
      chunks: [
        { en: "After one hundred thousand reads of the same page, ", zh: "同一頁讀取十萬次之後", role: "modifier" },
        { en: "the erased state ", zh: "抹除態", role: "subject" },
        { en: "shifted upward ", zh: "向上移動", role: "verb" },
        { en: "by about two hundred millivolts, ", zh: "幅度約兩百毫伏", role: "modifier" },
        { en: "which ", zh: "這件事", role: "connector" },
        { en: "suggests ", zh: "表示很可能", role: "verb" },
        { en: "that the pass voltage is weakly programming the unselected word lines.", zh: "導通電壓正在輕微寫入未選的字線", role: "object" }
      ],
      zh: "同一頁讀取十萬次之後，抹除態向上移動約兩百毫伏，這表示導通電壓很可能正在輕微寫入未選的字線。",
      tip: "主句只有「the erased state shifted upward」。前面的 After 說條件，by 說幅度；which 指前面整件事，suggest 表示這是推論，不是直接量到的事實。數值為練習用數字。"
    },
    {
      src: "Design review note｜SRAM 記憶胞尺寸取捨",
      en: "Although a wider pass gate improves the write margin, it also reduces the read static noise margin, so the final cell size must be chosen at the lowest supply voltage and the worst corner.",
      chunks: [
        { en: "Although ", zh: "雖然", role: "connector" },
        { en: "a wider pass gate improves the write margin, ", zh: "較寬的傳輸閘能改善寫入邊際", role: "modifier" },
        { en: "it ", zh: "它", role: "subject" },
        { en: "also reduces ", zh: "也會降低", role: "verb" },
        { en: "the read static noise margin, ", zh: "讀取時的靜態雜訊邊際", role: "object" },
        { en: "so ", zh: "所以", role: "connector" },
        { en: "the final cell size ", zh: "最後的記憶胞尺寸", role: "subject" },
        { en: "must be chosen ", zh: "必須選定", role: "verb" },
        { en: "at the lowest supply voltage and the worst corner.", zh: "在最低供應電壓與最差製程角落下", role: "modifier" }
      ],
      zh: "雖然較寬的傳輸閘能改善寫入邊際，但也會降低讀取時的靜態雜訊邊際，所以最後的記憶胞尺寸必須在最低供應電壓與最差製程角落下選定。",
      tip: "Although A, B, so C 是說明取捨的常用架構：A 是好處，B 是代價，C 是結論。英文裡 although 和 but 不要同時用。"
    }
  ],
  dialog: [
    { who: "Leo", en: "The drive returned two uncorrectable pages last night. Mia, what do you see in the block history?", zh: "那顆硬碟昨晚出現兩個無法糾正的頁面。Mia，你從區塊紀錄看到什麼？" },
    { who: "Mia", en: "The endurance looks fine. That block has seen only four hundred program/erase cycles.", zh: "耐久度看起來沒問題，那個區塊只做過四百次寫入／抹除循環。" },
    { who: "Leo", en: "So it isn't wear. How many reads has it taken since the last erase?", zh: "那就不是磨損。上次抹除之後，它被讀了幾次？" },
    { who: "Mia", en: "More than two million, and almost all of them hit the same page.", zh: "超過兩百萬次，而且幾乎都打在同一頁。" },
    { who: "Leo", en: "That sounds like read disturb. Which way did the threshold distribution move?", zh: "聽起來像讀取干擾。臨界電壓分布往哪邊移？" },
    { who: "Mia", en: "The erased state moved up, while the top state hardly changed. If it were charge loss, the top state would move down first.", zh: "抹除態往上移，最高的狀態幾乎沒變。如果是電荷流失，應該是最高的狀態先往下移。" },
    { who: "Leo", en: "Good reasoning. Could it be program disturb instead?", zh: "推論得不錯。有沒有可能是寫入干擾？" },
    { who: "Mia", en: "I doubt it. Nothing was written to that block after the data was verified.", zh: "我覺得不太像。資料驗證完之後，那個區塊就沒有再寫入過。" },
    { who: "Leo", en: "Then ask the firmware team to move the data before the error correction code runs out of room.", zh: "那就請韌體團隊在錯誤更正碼的能力用完之前，先把資料搬走。" },
    { who: "Mia", en: "I'll propose a read limit per block and test it at two temperatures.", zh: "我會提議設定每個區塊的讀取次數上限，並在兩個溫度下測試。" }
  ],
  drill: [
    { s: "Before a read, both bit lines are ____ to half of the supply voltage.", a: ["precharged", "pre-charged"], zh: "讀取之前，兩條位元線都會預充電到供應電壓的一半。", hint: "pre 開頭的動詞，用過去分詞" },
    { s: "The cell shares its ____ with the bit line, and the voltage moves by a small amount.", a: ["charge"], zh: "記憶胞把電荷分給位元線，電壓移動一點點。", hint: "電容裡存的東西" },
    { s: "The ____ amplifier turns a small signal into a full logic level.", a: ["sense"], zh: "感測放大器把小訊號變成完整的邏輯電位。", hint: "意思是「感覺到」" },
    { s: "Leaky cells have a short retention ____, so they fail first.", a: ["time"], zh: "會漏電的記憶胞保存時間短，所以最先失效。", hint: "和鐘錶有關的字" },
    { s: "The flash block is rated for three thousand program/erase ____.", a: ["cycles"], zh: "這個快閃區塊的規格是三千次寫入／抹除循環。", hint: "一圈一圈重複，用複數" },
    { s: "Reading one page many times can cause read ____ in the same block.", a: ["disturb", "disturbance"], zh: "同一頁讀很多次，會在同一區塊造成讀取干擾。", hint: "原本是「打擾」的動詞" },
    { s: "The write ____ is too small, so the new value sometimes fails to flip the cell.", a: ["margin"], zh: "寫入邊際太小，所以新的值有時翻不動記憶胞。", hint: "也可以指紙張四周的空白" },
    { s: "Opening and closing one row again and again is called row ____.", a: ["hammer", "hammering"], zh: "一再開關同一列，叫做列錘擊。", hint: "工具箱裡用來敲釘子的" },
    { s: "The ____ corrected eleven bad bits in this page.", a: ["ECC", "error correction code"], zh: "錯誤更正碼修正了這一頁的十一個錯誤位元。", hint: "三個字母的縮寫" },
    { s: "Wear ____ spreads the writes evenly over all blocks.", a: ["leveling", "levelling"], zh: "磨損平均把寫入均勻分散到所有區塊。", hint: "把高低「弄平」" }
  ],
  practice: {
    intro: "以下都是練習用數字，不代表特定產品。DRAM：$C_s=8$ fF、$C_{\\mathrm{BL}}=32$ fF、存「1」時 $V_{\\mathrm{cell}}=1.1$ V、位元線預充電到 $V_{\\mathrm{pre}}=0.55$ V。",
    items: [
      { q: "讀取存「1」的記憶胞時，位元線電壓上升多少？（單位 mV）", a: 110, tol: 1, hint: "用 $\\Delta V=(V_{\\mathrm{cell}}-V_{\\mathrm{pre}})\\dfrac{C_s}{C_s+C_{\\mathrm{BL}}}$。", explain: "$C_s/(C_s+C_{\\mathrm{BL}})=8/(8+32)=0.2$；$\\Delta V=(1.1-0.55)\\times0.2=0.11$ V＝110 mV。存「0」時同理得 −110 mV，兩邊對稱，這就是預充電到一半的好處。" },
      { q: "感測放大器至少需要 50 mV 的訊號，記憶胞的漏電流固定為 20 fA。存「1」的記憶胞最久可以放多久不刷新？（單位 ms）", a: 120, tol: 2, hint: "先反推 $V_{\\mathrm{cell}}$ 最低可以到多少，再用 $t=C_s\\,\\Delta V_{\\mathrm{cell}}/I$。", explain: "需要 $V_{\\mathrm{cell}}-0.55\\ge0.050/0.2=0.25$ V，最低 0.80 V，可以掉 $1.1-0.80=0.30$ V。$t=8\\,\\mathrm{fF}\\times0.30\\,\\mathrm{V}/20\\,\\mathrm{fA}=2.4\\,\\mathrm{fC}/20\\,\\mathrm{fA}=0.12$ s＝120 ms。實際漏電會隨電壓與溫度改變，這裡取固定值。" },
      { q: "某 NAND 頁面的原始位元錯誤率是 $1\\times10^{-3}$。一個 4 KB 的碼字（1 KB＝1024 byte，1 byte＝8 bit，只算資料位元），平均會有幾個錯誤位元？", a: 32.8, tol: 0.8, hint: "先算出總位元數，再乘上錯誤率。", explain: "$4\\times1024\\times8=32{,}768$ bit；$32{,}768\\times10^{-3}\\approx32.8$ 個。只能更正 1 個位元的碼完全不夠，所以 NAND 控制器要用更正能力強得多的碼。" },
      { q: "一顆 1,000 GB 的 SSD，每個記憶胞可承受 3,000 次 P/E 循環，寫入放大係數為 3，主機每天寫入 500 GB。假設磨損完全平均，大約可用幾年？（一年 365 天）", a: 5.48, tol: 0.1, hint: "可寫入主機資料總量＝容量×循環次數÷寫入放大係數。", explain: "$1000\\times3000/3=1{,}000{,}000$ GB；$1{,}000{,}000/500=2000$ 天；$2000/365\\approx5.48$ 年。寫入放大（write amplification）指控制器搬移資料時多寫的量。" }
    ]
  },
  notes: [
    { h: "DRAM 讀取：先預充電，再分電荷", b: R`<p>DRAM 的位元存在一個很小的電容裡，上端叫 <b>storage node</b>（儲存節點），由 <b>access transistor</b>（存取電晶體）接到位元線。位元線上掛著幾百個以上的記憶胞，寄生電容 $C_{\mathrm{BL}}$ 比記憶胞電容 $C_s$ 大好幾倍，所以讀取時不是記憶胞「推動」位元線，而是兩者把電荷重新分配，這叫 <b>charge sharing</b>。</p><p>讀取前先 <b>precharge</b>：把位元線充到 $V_{\mathrm{pre}}$（常取供應電壓的一半），再放開。字線打開後電荷守恆：$C_sV_{\mathrm{cell}}+C_{\mathrm{BL}}V_{\mathrm{pre}}=(C_s+C_{\mathrm{BL}})V_f$。移項得到位元線的變化量 $\Delta V=V_f-V_{\mathrm{pre}}=(V_{\mathrm{cell}}-V_{\mathrm{pre}})\dfrac{C_s}{C_s+C_{\mathrm{BL}}}$。電壓單位是 V，電容單位是 F，右邊的分數沒有單位。</p><p>成立條件是電荷沒有從別處流失，而且字線電壓夠高，讓存取電晶體能完整導通。常見誤解是「$\Delta V$ 等於記憶胞電壓」：它只是差值再打折。</p>` },
    { h: "感測放大器：把 0.1 V 變成 0 和 1", b: R`<p>代入練習用數字 $C_s=8$ fF、$C_{\mathrm{BL}}=32$ fF、$V_{\mathrm{cell}}=1.1$ V、$V_{\mathrm{pre}}=0.55$ V，得到 $\Delta V=+110$ mV；存「0」則是 −110 mV。兩種資料一正一負、大小相同，<b>sense amplifier</b> 只要拿另一條同樣預充電過的位元線當參考，比較誰高誰低即可。</p><p>感測放大器本身的兩邊電晶體不會完全一樣，這個偏差叫 offset。$\Delta V$ 必須大於 offset 加上雜訊，才讀得對。產業分析指出，D1z、D1a 世代的記憶胞電容已低於 10 fF（<a href="https://www.techinsights.com/ja/node/37840" target="_blank" rel="noopener">TechInsights，2026 年查閱</a>），$C_s$ 變小，$\Delta V$ 就跟著變小，這是 DRAM 微縮的主要壓力之一。</p><p>分完電荷後，記憶胞裡的電壓也被拉到 $V_f$ 附近，原本的資料已被破壞，所以叫 destructive read（破壞性讀取）。感測放大器把位元線拉到滿電位時，順便把資料寫回記憶胞。</p>` },
    { h: "保存時間、刷新與 row hammer", b: R`<p>電荷會經由接面與關閉中的存取電晶體漏掉。從寫入到訊號小到讀不對，這段時間就是 <b>retention time</b>。同一顆晶片上每個記憶胞的保存時間差很多：多數遠長於 64 ms，少數弱記憶胞才決定規格。常見的標準刷新間隔，DDR4 是 64 ms，DDR5 是 32 ms，都以 85 °C 以下為準；溫度更高時漏電增加，要刷新得更勤。</p><p><b>row hammer</b> 是另一種漏電：在一個刷新間隔內反覆啟用同一列，字線電壓一直切換，會讓實體相鄰列的電荷漏得更快。2014 年發表的研究測試 129 條 DRAM 模組，有 110 條出現這種錯誤（<a href="https://arxiv.org/abs/1904.09724" target="_blank" rel="noopener">Mutlu 與 Kim 回顧，2019</a>）。假設每次啟用要 50 ns（練習用數字），64 ms 內最多可啟用約 128 萬次，攻擊者有足夠的次數可用。</p><p>常見誤解：row hammer 不是把被敲的那一列敲壞，出錯的是<b>鄰近列</b>，而且重寫就會恢復。對策是記錄啟用次數，或額外刷新鄰近列。</p>` },
    { h: "SRAM：讀要穩，寫要翻得動", b: R`<p>6T SRAM 用兩個反相器互相鎖住資料，不需要刷新，但有兩個互相拉扯的要求。讀取時兩條位元線先預充電到高電位，存「0」的節點會被 <b>pass gate</b>（傳輸閘，也就是 SRAM 的存取電晶體）往上拉，由下拉電晶體拉住。拉不住，資料就翻了。</p><table><tr><th></th><th>讀取穩定</th><th>寫入能力</th></tr><tr><td>誰和誰拔河</td><td>下拉電晶體對傳輸閘</td><td>傳輸閘對上拉電晶體</td></tr><tr><td>希望</td><td>下拉較強</td><td>傳輸閘較強</td></tr><tr><td>指標</td><td><b>static noise margin</b>（SNM）</td><td><b>write margin</b></td></tr></table><p>SNM 是儲存節點能承受而不翻轉的最大直流雜訊。畫法是把兩個反相器的轉移曲線疊在一起，得到 <b>butterfly curve</b>；較小那一瓣裡能放進的最大正方形，邊長就是 SNM，單位是 V 或 mV。讀取時傳輸閘打開，那一瓣會變小，所以 read SNM 小於 hold SNM。</p><p>write margin 有好幾種定義，例如「把位元線降到多低才寫得進去」。看報告時先找定義，不同定義的數字不能互相比。</p>` },
    { h: "NAND：用臨界電壓存好幾個位元", b: R`<p>NAND 把電子送進閘極下方的儲存層，電子越多，臨界電壓越高。一個記憶胞存 $n$ 個位元，要分出 $2^n$ 個狀態，中間需要 $2^n-1$ 個讀取參考電壓：1 位元要 1 個，2 位元 3 個，3 位元 7 個，4 位元 15 個。<b>multi-level cell</b> 字面上是「多階記憶胞」，但業界說 MLC 常專指 2 位元，3 位元叫 TLC，4 位元叫 QLC。</p><p>幾百萬個記憶胞不會剛好落在同一個電壓，而是形成 <b>threshold distribution</b>。可用的電壓範圍差不多固定，狀態越多，峰與峰之間越擠，一點點移動就會讀錯。</p><p>為了把每個峰做窄，寫入採用 <b>incremental step pulse programming</b>（ISPP）：打一個脈衝，驗證一次，不夠高就把電壓加一階再打。步階小，分布窄，但寫入慢。寫入以頁為單位，抹除則一次清掉整個 <b>erase block</b>，這也是控制器必須搬資料的原因。</p>` },
    { h: "四種讓臨界電壓跑掉的原因", b: R`<p>先看出事時機，再看往哪邊移：</p><table><tr><th>英文</th><th>什麼時候發生</th><th>受影響的記憶胞</th><th>臨界電壓</th></tr><tr><td><b>read disturb</b></td><td>讀取，累積很多次</td><td>同區塊<b>未選字線</b>，受導通電壓（約 6 V）影響</td><td>多半上升，抹除態最明顯</td></tr><tr><td><b>program disturb</b></td><td>寫入</td><td>同字線上「不該寫」的記憶胞，受寫入電壓影響；以及同一串其他字線，受導通電壓影響</td><td>上升</td></tr><tr><td>retention loss</td><td>放著不動</td><td>高階狀態最明顯</td><td>高階狀態下降</td></tr><tr><td>cycling（磨損）</td><td>反覆 P/E</td><td>整個區塊</td><td>分布變寬</td></tr></table><p>read disturb 的原因是 NAND 記憶胞串聯：要讀一個，其他的都得加導通電壓打開，等於很弱的寫入。program disturb 則發生在寫入當下，對策是把不寫的那一串通道電位抬高，減少穿隧（<a href="https://patents.google.com/patent/US7619933B2/en" target="_blank" rel="noopener">專利說明，2009</a>）。</p><p><b>endurance</b> 用 <b>program/erase cycle</b> 次數表示。文獻給的例子是早期 SLC 約 15 萬次，15–19 nm 平面 MLC 約 3,000 次（<a href="https://arxiv.org/abs/1706.08642" target="_blank" rel="noopener">Cai 等人，2017</a>）。3D NAND 多用連續的電荷捕捉層，電子還可能沿垂直方向跑到旁邊，這種 <b>charge migration</b> 讓剛寫完的幾小時內就有明顯的早期流失。</p>` },
    { h: "錯誤一定會發生：怎麼收拾", b: R`<p>做法分三層。出廠前用 <b>redundancy</b>：測試發現壞列或壞行，就換成備用的。使用中靠 <b>error correction code</b>（ECC）：多存幾個檢查位元，讀出時算出哪一位錯了。平時由控制器做 <b>wear leveling</b>，把寫入分散到各個區塊。</p><p>ECC 的能力有限。DDR5 的晶片內建 ECC 每 128 個資料位元配 8 個檢查位元，可以更正 1 個錯誤位元，不保護晶片到控制器之間的傳輸（<a href="https://semiengineering.com/what-designers-need-to-know-about-error-correction-code-ecc-in-ddr-memories" target="_blank" rel="noopener">Semiconductor Engineering，2020</a>）。NAND 的 <b>raw bit error rate</b>（RBER，糾錯前的錯誤率）高得多，控制器的 ECC 要能處理 $10^{-3}$ 到 $10^{-2}$ 的水準。</p><p><b>soft error</b> 是粒子打進晶片造成的翻轉，重寫就恢復；hard error 是記憶胞真的壞了，重寫也沒用。常見誤解是「有 ECC 就不必管錯誤率」：錯誤數一旦超過更正能力，整頁資料就讀不回來，所以要在接近上限之前先搬資料。</p>` },
    { h: "英文用法：趨勢、原因、幅度怎麼說", b: R`<p>描述數據時依序講三件事：<b>往哪走、走多少、為什麼</b>。</p><ul><li>趨勢：<i>The error rate rises with cycling.</i>／<i>Retention drops as temperature goes up.</i> 用 with 或 as 帶出一起變化的量。</li><li>幅度：<i>The state shifted by 200 mV.</i>（移動了 200 mV）和 <i>shifted to 200 mV</i>（移到 200 mV）意思完全不同。</li><li>因果：<i>because of</i> 後面接名詞，<i>because</i> 後面接句子。<i>Bits flipped because of leakage.</i>／<i>Bits flipped because the cell leaked.</i></li><li>推論：還沒證實時用 <i>which suggests that…</i>，不要直接說 <i>which proves</i>。</li></ul><p>易混淆字：<b>disturb</b> 在這個領域直接當名詞用（read disturb），不必改成 disturbance。<b>retention</b> 講放著不動能撐多久，<b>endurance</b> 講能寫幾次。DRAM 的 retention 以毫秒到秒計，NAND 以數日到數年計，開會時要先說清楚講的是哪一種。報告數字時也要附上條件，例如 <i>after 1,000 cycles at 85 °C</i>，因為同一顆晶片換個溫度或循環次數，結果就不同。</p>` }
  ],
  quiz: [
    { q: "Why is the bit line precharged to half of the supply voltage?", o: ["It turns off every access transistor in the array", "It removes the need to refresh the storage node", "A stored 1 and a stored 0 give equal and opposite signals", "It makes the bit line capacitance smaller"], a: 2, w: "$V_{\\mathrm{pre}}$ 取一半時，存「1」得到正的 $\\Delta V$，存「0」得到大小相同的負值，感測放大器只需比較高低。電容大小與刷新需求都不受影響。" },
    { q: "$C_s$ 不變，位元線電容 $C_{\\mathrm{BL}}$ 從 $4C_s$ 降到 $3C_s$，$\\Delta V$ 會變成原來的幾倍？", o: ["1.25 倍", "1.33 倍", "0.80 倍", "0.75 倍"], a: 0, w: "$C_s/(C_s+C_{\\mathrm{BL}})$ 從 1/5 變成 1/4，$0.25/0.20=1.25$ 倍。直接用 4/3 算會得到 1.33，忘了分母還有 $C_s$。" },
    { q: "Read disturb in NAND flash mainly affects which cells?", o: ["Cells on the word line being read", "Cells in blocks that were just erased", "Cells in the spare rows used for repair", "Cells on unselected word lines in the same block"], a: 3, w: "讀取時，同區塊未選字線要加導通電壓（pass voltage）才能讓電流通過，等於很弱的寫入。被讀的字線加的是較低的讀取電壓。" },
    { q: "一批 NAND 高溫存放後，最高狀態的分布明顯往低電壓移，抹除態變化很小。最可能的原因是？", o: ["read disturb", "電荷流失（retention loss）", "program disturb", "row hammer"], a: 1, w: "存放時沒有讀寫，高階狀態電子多、內部電場大，流失也最多，所以往下移。兩種 disturb 都會讓臨界電壓往上；row hammer 是 DRAM 的現象。" },
    { q: "Making the SRAM pass gate stronger will usually ____.", o: ["improve both read stability and writability", "hurt both read stability and writability", "hurt read stability but improve writability", "improve read stability but hurt writability"], a: 2, w: "讀取時傳輸閘和下拉電晶體拔河，傳輸閘太強會把存 0 的節點拉高；寫入時傳輸閘要贏過上拉電晶體，越強越好寫。" },
    { q: "In a row hammer event, which data is corrupted?", o: ["The row that is opened again and again", "Rows physically next to the hammered row", "Every row that shares the same refresh group", "Only rows that have failed the endurance test"], a: 1, w: "被反覆啟用的列每次都會重新寫回，資料反而是新的；漏電加快的是實體位置相鄰的列。" },
    { q: "某 NAND 改用較小的 ISPP 電壓步階，最可能的結果是？", o: ["寫入變快，分布變寬", "寫入變快，分布變窄", "寫入變慢，分布變寬", "寫入變慢，分布變窄"], a: 3, w: "步階小，每次只多一點電子，最後停得更準，分布較窄；但要更多次脈衝與驗證，寫入時間變長。" },
    { q: "“The state shifted by 200 mV.” 這句話的意思是？", o: ["移動量是 200 mV", "移動後位在 200 mV", "從 200 mV 開始移動", "移動不超過 200 mV"], a: 0, w: "by 後面接變化的幅度；to 才是終點，from 是起點，不超過要說 by less than。" }
  ],
  next: "這些記憶胞的線寬只有十幾奈米，圖案是怎麼印上去的？下一集進到微影，看解析度、焦深和光子數怎麼互相牽制。",
  refs: [
    { t: "University of Maryland ENEE 359a：DRAM Circuits 講義（電荷分享公式、半電壓預充電，2007）", url: "https://ece.umd.edu/class/enee359a.S2007/enee359a-DRAM-ii.pdf" },
    { t: "Cai 等人：Error Characterization, Mitigation, and Recovery in Flash-Memory-Based Solid-State Drives（ISPP、導通電壓、read disturb、保存流失、P/E 次數，2017）", url: "https://arxiv.org/abs/1706.08642" },
    { t: "Luo 等人：Improving 3D NAND Flash Memory Lifetime by Tolerating Early Retention Loss and Process Variation（電荷捕捉層與早期流失，2018）", url: "https://arxiv.org/pdf/1807.05140" },
    { t: "Mutlu、Kim：RowHammer: A Retrospective（129 條模組中 110 條受影響、64 ms 刷新間隔，2019）", url: "https://arxiv.org/pdf/1904.09724" },
    { t: "Purdue ECE 559 作業解答（SRAM 的 SNM 定義、cell ratio 與 pull-up ratio，2009）", url: "https://engineering.purdue.edu/~vlsi/ECE559_Fall09/HW/HW6_Solution.pdf" },
    { t: "US7619933B2：Reducing effects of program disturb in a memory device（boosting 與 Vpass 兩種寫入干擾，2009）", url: "https://patents.google.com/patent/US7619933B2/en" },
    { t: "TechInsights：DRAM Scaling Trend and Beyond（D1z、D1a 記憶胞電容低於 10 fF，原文未標日期，2026 年查閱）", url: "https://www.techinsights.com/ja/node/37840" },
    { t: "Semiconductor Engineering：Error Correction Code (ECC) in DDR Memories（DDR5 晶片內建 ECC 為 128＋8 位元，2020）", url: "https://semiengineering.com/what-designers-need-to-know-about-error-correction-code-ecc-in-ddr-memories" },
    { t: "Guo 等人：Large-Scale SRAM Variability Characterization in 45 nm CMOS, IEEE JSSC 44(11)（讀取雜訊邊際與寫入能力的定義，2009）", url: "https://people.eecs.berkeley.edu/~bora/Journals/2009/JSSC2009-Nov.pdf" },
    { t: "Micron 16Gb DDR5 SDRAM 規格書（85 °C 以下 32 ms 內刷新完，2026 年查閱）", url: "https://www.farnell.com/datasheets/3916625.pdf" }
  ]
},
// ---------------------------------------------------------- a06
{
  no: 6, id: "a06", phase: 3, tier: "微影｜解析度、製程窗口與隨機誤差",
  title: "微影的解析度與製程窗口",
  hook: "「It resolves at best focus, but there's no process window.」印得出來，為什麼還是不能量產？",
  goals: [
    "能說明 k₁ 下限 0.25 的由來與成立條件，並用 Rayleigh 式算半節距與焦深",
    "能從光子能量算出每平方奈米的光子數，判斷 shot noise 是否會限制線邊粗糙度",
    "能用英文說出解析度、焦深、曝光寬容度之間的取捨"
  ],
  tags: "Rayleigh、k1、製程窗口、OPC、相移光罩、化學放大光阻、shot noise、MEEF",
  formula: R`\mathrm{HP}=k_1\,\frac{\lambda}{\mathrm{NA}},\qquad \mathrm{DOF}=k_2\,\frac{\lambda}{\mathrm{NA}^2},\qquad \frac{\sigma_N}{N}=\frac{1}{\sqrt{N}}`,
  pre: [
    { q: "要印出更細的線，波長和數值孔徑（NA）各要往哪個方向調？", a: "波長要短，NA 要大：$\\mathrm{CD}=k_1\\lambda/\\mathrm{NA}$。" },
    { q: "把 NA 加大，會付出什麼代價？", a: "焦深變淺。焦深和 $1/\\mathrm{NA}^2$ 成正比，NA 加大一點，焦深就掉很多。" },
    { q: "同樣的曝光劑量，EUV 和 193 nm 光，哪一種的光子數比較少？", a: "EUV。單一光子的能量和波長成反比，EUV 光子的能量約是 193 nm 光子的 14 倍，同樣能量裡的光子數就只有約十四分之一。" }
  ],
  terms: [
    { en: "Rayleigh criterion", m: "/ˈreɪli kraɪˌtɪriən/", zh: "Rayleigh 準則（瑞利準則）", d: "用波長、NA 與 k₁ 估計最小可印尺寸的關係式。", col: "according to the Rayleigh criterion", ex: "According to the Rayleigh criterion, a shorter wavelength or a larger numerical aperture lets us print smaller features.", exZh: "依照 Rayleigh 準則，波長更短或數值孔徑更大，就能印出更小的圖形。", core: true },
    { en: "k1 factor", m: "/ˌkeɪ ˈwʌn ˌfæktɚ/", say: "k one factor", zh: "k₁ 因子", d: "代表製程難度的無單位係數，越小越難印。", col: "a low k1 factor／push k1 down", ex: "At a k1 factor below about 0.4, the layer usually needs strong resolution enhancement to print reliably.", exZh: "k₁ 因子低於約 0.4 時，這一層通常要靠強力的解析度增強技術才印得穩。", core: true },
    { en: "process window", m: "/ˈprɑːsɛs ˌwɪndoʊ/", zh: "製程窗口", d: "焦距與劑量同時變動時，尺寸仍合格的範圍。", col: "a wide process window／overlapping process window", ex: "The dense lines and the isolated line must share one process window because they are exposed together.", exZh: "密集線和孤立線必須共用同一個製程窗口，因為它們是一起曝光的。", core: true },
    { en: "focus-exposure matrix", m: "/ˈfoʊkəs ɪkˈspoʊʒɚ ˌmeɪtrɪks/", zh: "焦距—曝光矩陣（FEM）", d: "在一片晶圓上逐格改變焦距與劑量，用來找製程窗口。", col: "run a focus-exposure matrix／FEM wafer", ex: "We ran a focus-exposure matrix on one wafer and measured the line width in every field.", exZh: "我們在一片晶圓上跑了焦距—曝光矩陣，並量測每一格的線寬。", core: true },
    { en: "optical proximity correction", m: "/ˈɑːptɪkəl prɑːkˈsɪməti kəˌrɛkʃən/", zh: "光學鄰近效應修正（OPC）", d: "預先改變光罩圖形，抵消繞射造成的線寬與轉角失真。", col: "model-based OPC／OPC model", ex: "Optical proximity correction adds small shapes to the mask so that the printed corners match the design more closely.", exZh: "光學鄰近效應修正在光罩上加小圖形，讓印出來的轉角更接近設計。", core: true },
    { en: "phase-shift mask", m: "/ˈfeɪz ʃɪft mæsk/", zh: "相移光罩（PSM）", d: "讓相鄰區域的光相位差 180 度，藉相消干涉提高對比。", col: "attenuated phase-shift mask／alternating PSM", ex: "The phase-shift mask creates a sharp dark line where two waves of opposite phase cancel each other.", exZh: "相移光罩讓兩道相位相反的光互相抵消，形成一條銳利的暗線。", core: true },
    { en: "off-axis illumination", m: "/ˌɔːf ˈæksɪs ɪˌluːmɪˈneɪʃən/", zh: "偏軸照明", d: "讓光斜射光罩，使鏡頭同時收到零階與一個一階繞射光。", col: "dipole／quadrupole off-axis illumination", ex: "Off-axis illumination improves the focus margin for dense lines but gives little benefit to isolated lines.", exZh: "偏軸照明能改善密集線的焦距餘裕，但對孤立線幫助不大。", core: true },
    { en: "chemically amplified resist", m: "/ˈkɛmɪkli ˈæmplɪfaɪd rɪˌzɪst/", zh: "化學放大光阻（CAR）", d: "一個光酸分子能在烘烤時催化許多次反應的光阻。", col: "a chemically amplified resist (CAR)", ex: "In a chemically amplified resist, one acid molecule can trigger many reactions during the bake after exposure.", exZh: "在化學放大光阻中，一個酸分子能在曝光後的烘烤中觸發許多次反應。", core: true },
    { en: "anti-reflective coating", m: "/ˌænti rɪˈflɛktɪv ˈkoʊtɪŋ/", zh: "抗反射層（ARC）", d: "塗在光阻下方或上方，用來壓低反射光的薄膜。", col: "a bottom anti-reflective coating (BARC)", ex: "A thin anti-reflective coating under the resist cuts the reflected light that would otherwise change the line width.", exZh: "光阻下方一層薄薄的抗反射層，能減少原本會改變線寬的反射光。", core: true },
    { en: "line edge roughness", m: "/ˈlaɪn ɛdʒ ˌrʌfnəs/", zh: "線邊粗糙度（LER）", d: "線條邊緣偏離理想直線的程度，常以 3σ 表示，單位 nm。", col: "reduce line edge roughness／LER spec", ex: "Line edge roughness of two nanometers matters far more on a ten-nanometer line than on a forty-nanometer line.", exZh: "同樣兩奈米的線邊粗糙度，對十奈米線的影響遠大於四十奈米線。", core: true },
    { en: "shot noise", m: "/ˈʃɑːt nɔɪz/", zh: "散粒雜訊（shot noise）", d: "光子一顆顆隨機到達，使吸收數量產生的統計起伏。", col: "photon shot noise／shot noise limit", ex: "Shot noise becomes serious when each small area of resist absorbs only a few hundred photons or fewer.", exZh: "當光阻每一小塊面積只吸收幾百顆光子或更少時，散粒雜訊就會變得嚴重。", core: true },
    { en: "mask error enhancement factor", m: "/ˈmæsk ˌɛrɚ ɪnˈhænsmənt ˌfæktɚ/", zh: "光罩誤差放大因子（MEEF）", d: "晶圓線寬變化除以換算到晶圓尺度的光罩線寬變化。", col: "a high MEEF／MEEF of three", ex: "With a mask error enhancement factor of three, a tiny mask error becomes a visible width change on the wafer.", exZh: "光罩誤差放大因子是三時，光罩上微小的誤差會在晶圓上變成看得出來的線寬變化。", core: true },
    { en: "aerial image", m: "/ˈɛriəl ˌɪmɪdʒ/", zh: "空間影像", d: "鏡頭投射到晶圓位置的光強度分布，還沒經過光阻反應。", col: "aerial image contrast／simulate the aerial image", ex: "If the aerial image already has poor contrast, changing the resist alone will not save the layer.", exZh: "如果空間影像的對比已經很差，只換光阻救不了這一層。" },
    { en: "diffraction order", m: "/dɪˈfrækʃən ˌɔːrdɚ/", zh: "繞射階", d: "週期圖形把光分成的一道道方向，編號為 0、±1、±2。", col: "zeroth and first diffraction orders", ex: "The lens must collect at least two diffraction orders, or the pattern of lines disappears from the image.", exZh: "鏡頭至少要收到兩個繞射階，否則線條圖案會從影像中消失。" },
    { en: "partial coherence", m: "/ˈpɑːrʃəl koʊˈhɪrəns/", zh: "部分同調（同調因子 σ）", d: "描述照明角度範圍相對於鏡頭 NA 的大小。", col: "partial coherence setting／sigma", ex: "We raised the partial coherence from 0.6 to 0.8 and checked how the dense and sparse features responded.", exZh: "我們把部分同調因子從 0.6 提高到 0.8，觀察密集與稀疏圖形的反應。" },
    { en: "normalized image log-slope", m: "/ˈnɔːrməlaɪzd ˈɪmɪdʒ ˈlɔːɡ sloʊp/", zh: "正規化影像對數斜率（NILS）", d: "線邊處光強度對數的斜率乘以線寬，越大越好控制。", col: "a NILS above two／NILS versus focus", ex: "A higher normalized image log-slope means the line width changes less when the exposure dose drifts slightly.", exZh: "正規化影像對數斜率越高，曝光劑量稍微漂移時線寬變化越小。" },
    { en: "assist feature", m: "/əˈsɪst ˌfiːtʃɚ/", zh: "輔助圖形（SRAF）", d: "放在主圖形旁、細到不會印出來的線條，用來改善焦深。", col: "sub-resolution assist feature (SRAF)", ex: "The assist feature beside the isolated line is too narrow to print, but it makes the main line behave like a dense one.", exZh: "孤立線旁的輔助圖形窄到印不出來，卻能讓主線的表現接近密集線。" },
    { en: "exposure latitude", m: "/ɪkˈspoʊʒɚ ˌlætɪtuːd/", zh: "曝光寬容度", d: "線寬仍在規格內時，劑量可以變動的百分比。", col: "ten percent exposure latitude", ex: "The exposure latitude falls from fifteen percent at best focus to six percent at fifty nanometers of defocus.", exZh: "曝光寬容度從最佳焦距的百分之十五，降到離焦五十奈米時的百分之六。" },
    { en: "photoacid generator", m: "/ˌfoʊtoʊˈæsɪd ˌdʒɛnəreɪtɚ/", zh: "光酸產生劑（PAG）", d: "光阻中受曝光後釋放酸的成分。", col: "PAG loading／a photoacid generator (PAG)", ex: "Adding more photoacid generator raises the sensitivity, but too much of it can hurt the resist contrast.", exZh: "增加光酸產生劑能提高感光度，但加太多可能損害光阻對比。" },
    { en: "acid diffusion", m: "/ˈæsɪd dɪˌfjuːʒən/", zh: "酸擴散", d: "烘烤時光酸在光阻中移動，會抹平粗糙，也會模糊影像。", col: "acid diffusion length／limit acid diffusion", ex: "Longer acid diffusion smooths the line edges, but it also blurs the image and limits the final resolution.", exZh: "酸擴散距離越長，線邊越平滑，但也會模糊影像並限制最終解析度。" },
    { en: "standing wave", m: "/ˈstændɪŋ weɪv/", zh: "駐波", d: "入射光與基板反射光干涉，在光阻深度方向形成的明暗條紋。", col: "standing wave ripples／standing wave effect", ex: "The ripples on the resist sidewall come from a standing wave between the incoming and reflected light.", exZh: "光阻側壁上的波紋，來自入射光與反射光形成的駐波。" },
    { en: "forbidden pitch", m: "/fɚˈbɪdən pɪtʃ/", zh: "禁用節距", d: "在特定照明下，對比或焦深特別差的節距。", col: "a forbidden pitch／avoid the forbidden pitch", ex: "The dipole setting that helps the tightest lines creates a forbidden pitch for lines that are spaced wider.", exZh: "幫助最密線條的雙極照明設定，會讓間距較寬的線條出現禁用節距。" },
    { en: "photon energy", m: "/ˈfoʊtɑːn ˌɛnɚdʒi/", zh: "光子能量", d: "單一光子的能量，和波長成反比，EUV 約 92 eV。", col: "a photon energy of 92 eV", ex: "Because the photon energy of EUV light is so high, each millijoule of dose contains far fewer photons.", exZh: "因為 EUV 光的光子能量很高，每一毫焦耳劑量裡的光子數就少很多。" },
    { en: "pattern collapse", m: "/ˈpætɚn kəˌlæps/", zh: "圖案倒塌", d: "顯影沖洗後乾燥時，表面張力把細高的光阻線拉倒。", col: "prevent pattern collapse／collapse margin", ex: "Pattern collapse limits the resist height because tall, thin lines are pulled together as the rinse water dries.", exZh: "圖案倒塌限制了光阻高度，因為沖洗水乾燥時，又高又細的線會被拉在一起。" }
  ],
  parse: [
    {
      src: "Lithography report｜FEM 結果摘要",
      en: "The focus-exposure matrix shows that the isolated line loses its exposure latitude much faster than the dense line, so the shared process window is limited by focus rather than by dose.",
      chunks: [
        { en: "The focus-exposure matrix ", zh: "焦距—曝光矩陣", role: "subject" },
        { en: "shows ", zh: "顯示", role: "verb" },
        { en: "that ", zh: "（帶出顯示的內容）", role: "connector" },
        { en: "the isolated line loses its exposure latitude much faster than the dense line, ", zh: "孤立線的曝光寬容度下降得比密集線快很多", role: "object" },
        { en: "so ", zh: "所以", role: "connector" },
        { en: "the shared process window ", zh: "共用的製程窗口", role: "subject" },
        { en: "is limited ", zh: "受到限制", role: "verb" },
        { en: "by focus rather than by dose.", zh: "被焦距限制，而不是被劑量限制", role: "modifier" }
      ],
      zh: "焦距—曝光矩陣顯示，孤立線的曝光寬容度下降得比密集線快很多，所以共用製程窗口受限於焦距，而不是劑量。",
      tip: "rather than 前後要放同樣的結構（by focus / by dose）。比較級 much faster than 說明差距很大，如果差不多就說 slightly faster than。"
    },
    {
      src: "Process document｜EUV 劑量調整說明",
      en: "Raising the dose from thirty to forty millijoules per square centimeter reduces the roughness by about thirteen percent, but it also slows the scanner, because every field needs a longer exposure.",
      chunks: [
        { en: "Raising the dose from thirty to forty millijoules per square centimeter ", zh: "把劑量從每平方公分 30 提高到 40 毫焦耳", role: "subject" },
        { en: "reduces ", zh: "會降低", role: "verb" },
        { en: "the roughness ", zh: "粗糙度", role: "object" },
        { en: "by about thirteen percent, ", zh: "約 13%", role: "modifier" },
        { en: "but ", zh: "但", role: "connector" },
        { en: "it ", zh: "它", role: "subject" },
        { en: "also slows ", zh: "也會拖慢", role: "verb" },
        { en: "the scanner, ", zh: "曝光機", role: "object" },
        { en: "because every field needs a longer exposure.", zh: "因為每一格都要曝光更久", role: "modifier" }
      ],
      zh: "把劑量從每平方公分 30 毫焦耳提高到 40 毫焦耳，粗糙度約降低 13%，但也會拖慢曝光機，因為每一格都要曝光更久。",
      tip: "動名詞片語 Raising the dose… 整串是主詞，動詞用單數 reduces。數值為練習用數字；若粗糙度只由光子起伏決定，30 除以 40 開根號得 0.87，剛好降低約 13%。"
    }
  ],
  dialog: [
    { who: "Leo", en: "The new metal layer resolves at best focus, so why are you worried, Mia?", zh: "新的金屬層在最佳焦距下印得出來，Mia，你在擔心什麼？" },
    { who: "Mia", en: "Because the process window is too small. The isolated line goes out of spec after thirty nanometers of defocus.", zh: "因為製程窗口太小了，離焦三十奈米，孤立線就不合格了。" },
    { who: "Leo", en: "What is the k1 factor for this pitch?", zh: "這個節距的 k₁ 因子是多少？" },
    { who: "Mia", en: "About 0.31. That's close to the single-exposure limit of 0.25.", zh: "大約 0.31，已經接近單次曝光的極限 0.25。" },
    { who: "Leo", en: "Would off-axis illumination help?", zh: "用偏軸照明有幫助嗎？" },
    { who: "Mia", en: "It helps the dense lines, but the medium pitch gets worse. We'd have to add assist features there.", zh: "對密集線有幫助，但中等節距會變差，那邊得加輔助圖形。" },
    { who: "Leo", en: "And the bridges on wafer six? Those showed up at the center of the window.", zh: "那第六片上的橋接呢？那些是在窗口正中央出現的。" },
    { who: "Mia", en: "They look random, so I suspect shot noise. Line edge roughness also went up when we cut the dose.", zh: "看起來是隨機的，所以我懷疑是散粒雜訊。我們降低劑量時，線邊粗糙度也變大了。" },
    { who: "Leo", en: "Then run a focus-exposure matrix at two doses, and count the bridges as well as the width.", zh: "那就用兩種劑量各跑一次焦距—曝光矩陣，線寬之外，橋接數也要算。" },
    { who: "Mia", en: "Will do. I'll also check the mask error enhancement factor before we blame the resist.", zh: "好。在怪光阻之前，我也會先查光罩誤差放大因子。" }
  ],
  drill: [
    { s: "The process ____ shows how much focus and dose can vary.", a: ["window"], zh: "製程窗口顯示焦距和劑量可以變動多少。", hint: "房間牆上可以打開的東西" },
    { s: "A larger numerical aperture improves resolution but reduces the depth of ____.", a: ["focus"], zh: "較大的數值孔徑能提升解析度，但會減少焦深。", hint: "相機對準時要調的" },
    { s: "The lens has to catch two ____ orders to form the line image.", a: ["diffraction", "diffracted"], zh: "鏡頭要收到兩個繞射階，才能形成線條影像。", hint: "光經過狹縫會散開的現象" },
    { s: "We corrected the mask shapes with ____ so the corners print better.", a: ["OPC", "optical proximity correction"], zh: "我們用 OPC 修正光罩圖形，讓轉角印得更好。", hint: "三個字母的縮寫，P 是 proximity" },
    { s: "Random photon arrival causes shot ____.", a: ["noise"], zh: "光子隨機到達會造成散粒雜訊。", hint: "signal 的相反" },
    { s: "The bottom anti-____ coating keeps light from bouncing back.", a: ["reflective", "reflection"], zh: "底部抗反射層避免光線彈回來。", hint: "和鏡子的作用有關" },
    { s: "The edges look wavy, so line edge ____ is out of spec.", a: ["roughness"], zh: "邊緣看起來彎彎曲曲，所以線邊粗糙度超出規格。", hint: "rough 的名詞" },
    { s: "One acid molecule drives many reactions in a chemically ____ resist.", a: ["amplified"], zh: "在化學放大光阻中，一個酸分子能推動許多反應。", hint: "和音響「放大器」同字根，用過去分詞" },
    { s: "The tall resist lines fell over during drying; this is pattern ____.", a: ["collapse"], zh: "高高的光阻線在乾燥時倒了，這就是圖案倒塌。", hint: "房子垮掉也用這個字" },
    { s: "A small mask error grew on the wafer because the ____ was high.", a: ["MEEF", "mask error enhancement factor", "MEF"], zh: "因為 MEEF 很高，光罩上的小誤差到晶圓上變大了。", hint: "光罩誤差「放大因子」的縮寫" }
  ],
  practice: {
    intro: "以下的劑量、吸收率、$k_2$ 與 MEEF 都是練習用數字。常數：$h=6.626\\times10^{-34}$ J·s、$c=2.998\\times10^{8}$ m/s、$1$ eV $=1.602\\times10^{-19}$ J。",
    items: [
      { q: "193 nm 浸潤式曝光機，NA＝1.35。單次曝光、密集等寬線的理論下限 $k_1=0.25$，最小<b>節距</b>（線寬加間距）是多少 nm？", a: 71.5, tol: 0.5, hint: "Rayleigh 式算出的是半節距，節距要再乘以 2。", explain: "半節距＝$0.25\\times193/1.35=35.7$ nm；節距＝$2\\times35.7=71.5$ nm。更密的節距要靠多重圖案化或更短的波長。" },
      { q: "EUV 波長 13.5 nm，NA 從 0.33 提高到 0.55，取 $k_2=0.5$。NA＝0.55 時焦深約多少 nm？", a: 22.3, tol: 0.4, hint: "$\\mathrm{DOF}=k_2\\lambda/\\mathrm{NA}^2$，記得 NA 要平方。", explain: "$0.5\\times13.5/0.55^2=6.75/0.3025=22.3$ nm。NA＝0.33 時是 $6.75/0.1089=62.0$ nm，只剩 $(0.33/0.55)^2=36\\%$。" },
      { q: "EUV（13.5 nm）劑量 30 mJ/cm²，光阻吸收 20% 的光子。在 10 nm × 10 nm 的面積裡，吸收光子數的相對起伏 $1/\\sqrt{N}$ 是多少 %？", a: 4.95, tol: 0.15, hint: "先算一顆光子的能量 $hc/\\lambda$，再把劑量換成 J/nm²（1 cm²＝$10^{14}$ nm²）。", explain: "光子能量 $hc/\\lambda=1.471\\times10^{-17}$ J（約 91.8 eV）。劑量 $30\\times10^{-3}/10^{14}=3.0\\times10^{-16}$ J/nm²，等於每 nm² 有 20.4 顆。100 nm² 有 2039 顆，吸收 20% 得 $N\\approx408$；$1/\\sqrt{408}=0.0495$，約 4.95%。" },
      { q: "某層的 MEEF 是 3，曝光機縮小 4 倍。光罩上的線寬（光罩尺度）寬了 1.2 nm，晶圓上的線寬會改變幾 nm？", a: 0.9, tol: 0.02, hint: "先把光罩誤差除以 4 換算到晶圓尺度，再乘以 MEEF。", explain: "換算到晶圓尺度：$1.2/4=0.3$ nm；乘上 MEEF：$3\\times0.3=0.9$ nm。若 MEEF＝1，只會改變 0.3 nm。" }
    ]
  },
  notes: [
    { h: "k₁ 為什麼不能小於 0.25", b: R`<p><b>Rayleigh criterion</b> 寫成 $\mathrm{HP}=k_1\lambda/\mathrm{NA}$：HP 是半節距（線寬等於間距時就是線寬，單位 nm），$\lambda$ 是波長（nm），NA 與 <b>k1 factor</b> 沒有單位。</p><p>原因在繞射。節距 $P$ 的線條會把光分成許多 <b>diffraction order</b>，第一階的角度滿足 $\sin\theta=\lambda/P$。鏡頭只收到零階，晶圓上就是一片均勻的光；至少要<b>兩個階</b>一起進鏡頭，才會干涉出線條。光斜著打進來，讓零階和一階分別貼著鏡頭的兩邊，兩者最多相差 $2\mathrm{NA}$，所以 $\lambda/P\le2\mathrm{NA}$，$\mathrm{HP}=P/2\ge0.25\,\lambda/\mathrm{NA}$。</p><p>成立條件：<b>單次曝光、週期性的密集線條</b>。193 nm、NA 1.35 的下限是 35.7 nm；EUV 在 NA 0.33 是 10.2 nm，在 0.55 是 6.1 nm。ASML 標示這兩種 EUV 平台的解析度是 13 nm 與 8 nm，反推 $k_1$ 約 0.32 與 0.33。常見誤解：「比 35.7 nm 更細就做不到」。多重圖案化把密集線拆成幾次曝光，或用側壁間隔物把節距減半，每一次曝光仍然遵守這個下限。</p>` },
    { h: "焦深與製程窗口：印得出來不等於能量產", b: R`<p>焦深 $\mathrm{DOF}=k_2\lambda/\mathrm{NA}^2$，$k_2$ 沒有單位，和圖形、照明以及「合格」的定義有關，常以 0.5 估算。NA 在分母而且要平方，所以 EUV 從 0.33 換到 0.55，解析度變成 1.67 倍，焦深只剩 36%。這是小角度近似，浸潤式等高 NA 系統要用完整式。</p><p>焦距和劑量會同時漂移，因此要看 <b>process window</b>：以焦距為橫軸、劑量為縱軸，所有尺寸都合格的那塊區域。做法是跑一片 <b>focus-exposure matrix</b>（FEM），每一格用不同的焦距與劑量，再量線寬。</p><p>窗口的高度是 <b>exposure latitude</b>（劑量可變動的百分比），寬度是焦深，兩者互相交換：要求劑量餘裕越大，能用的焦深就越小。所以報告裡只寫「DOF 80 nm」不夠，要寫「80 nm at 10% exposure latitude」。</p>` },
    { h: "三種把 k₁ 壓低的方法", b: R`<table><tr><th>方法</th><th>做了什麼</th><th>代價</th></tr><tr><td><b>off-axis illumination</b></td><td>光斜射，讓零階與一個一階進鏡頭</td><td>只對某些節距有利</td></tr><tr><td><b>phase-shift mask</b></td><td>相鄰區域相位差 180 度，暗處更暗</td><td>光罩較難做，可能產生多餘圖形</td></tr><tr><td><b>optical proximity correction</b></td><td>修改光罩形狀，抵消失真</td><td>計算量與光罩資料量大</td></tr></table><p>照明角度的範圍用 <b>partial coherence</b>（同調因子 σ）描述：σ 小，光接近從單一方向來；σ 大，角度分散。照明專為最密的節距調整後，某個中等節距的繞射階會落在鏡頭裡不好的位置，對比和焦深特別差，這就是 <b>forbidden pitch</b>。</p><p>孤立線沒有鄰居，繞射光不集中在特定角度，偏軸照明幫不上忙。做法是在旁邊放很細的 <b>assist feature</b>，讓它「看起來像密集線」，但輔助線本身不可以印出來。常見誤解是把這些線當成光罩缺陷，其實是故意放的。</p>` },
    { h: "MEEF 與 NILS：誤差被放大多少", b: R`<p>理想情況下，光罩線寬變多少，晶圓就按倍率變多少。<b>mask error enhancement factor</b> 把這件事量化：</p><p>$\mathrm{MEEF}=\dfrac{\Delta\mathrm{CD}_{\mathrm{wafer}}}{\Delta\mathrm{CD}_{\mathrm{mask}}/M}$，$M$ 是縮小倍率，常見為 4，MEEF 沒有單位。等於 1 表示照比例轉印；影像品質變差時會大於 1，光罩誤差就被放大。</p><p><b>aerial image</b> 是鏡頭投射到晶圓位置的光強度分布，還沒碰到光阻。線邊的光強度變化越陡，邊緣位置越穩。這個陡度用 <b>normalized image log-slope</b> 表示：$\mathrm{NILS}=w\,\dfrac{d\ln I}{dx}$，$w$ 是線寬，$I$ 是光強度，沒有單位。假設光阻是理想的門檻反應，線寬允許 ±10% 時，曝光寬容度約為 $10\times\mathrm{NILS}$（%），NILS 是 2 就約 20%；真實光阻會再打折。</p><p>所以 NILS 變低時，好幾個指標會一起變差：曝光寬容度下降、MEEF 上升、線邊變粗。看到這三個同時惡化，先查影像，不要先換光阻。</p>` },
    { h: "化學放大光阻：一顆光子換很多次反應", b: R`<p>248 nm 與 193 nm 微影的主流是 <b>chemically amplified resist</b>（CAR），也用在 EUV。曝光時，<b>photoacid generator</b>（PAG）分解出酸；曝光後烘烤（PEB）時，酸當催化劑，一個酸分子可以讓許多個聚合物位置改變溶解度，自己不消耗。這就是「放大」：用很少的光得到夠大的溶解度差。</p><p>代價是酸會移動。<b>acid diffusion</b> 太短，反應不均勻，邊緣粗；太長，影像被抹糊，細線的對比下降。烘烤溫度因此要控制得很準，溫度高一點，擴散就遠一點，線寬跟著變。</p><p>解析度、粗糙度、感光度三者互相拉扯，英文稱為 RLS trade-off。想提高感光度（少用劑量），通常就得接受更粗的線邊或更模糊的影像。常見誤解是「感光度越高越好」：對產能是好事，對粗糙度往往相反。</p>` },
    { h: "反射與倒塌：光阻本身的物理限制", b: R`<p>光穿過光阻，碰到基板會反射，和入射光干涉成 <b>standing wave</b>，在深度方向留下明暗條紋，週期是 $\lambda/2n$，$n$ 是光阻折射率。以 $\lambda=193$ nm、$n=1.7$（練習用數字）計算約 57 nm，顯影後側壁會出現一圈圈波紋。光阻厚度稍有不同，吸收的光也跟著變，線寬就飄。</p><p>對策是在光阻下方鋪一層 <b>anti-reflective coating</b>，教材的說法是可把光阻看到的反射率壓到 1% 以下（<a href="https://www.lithoguru.com/scientist/lithobasics.html" target="_blank" rel="noopener">Mack，2026 年查閱</a>）。它靠吸收，或讓上下介面的反射光互相抵消。</p><p>線又高又細時會遇到 <b>pattern collapse</b>：沖洗水乾燥時，線與線之間的液面彎曲，毛細力把兩條線往中間拉。力量隨表面張力增加，也隨間距變窄而增加；線越高越細，越撐不住。所以線寬縮小，光阻厚度也得跟著變薄，後面的蝕刻就要靠硬遮罩補足。</p>` },
    { h: "Shot noise：光子太少，邊緣就粗", b: R`<p>光子一顆一顆隨機到達。平均吸收 $N$ 顆，實際數目的標準差是 $\sqrt{N}$，相對起伏是 $1/\sqrt{N}$，這就是 <b>shot noise</b>。條件是每顆光子獨立到達（Poisson 統計）。</p><p><b>photon energy</b> 可以用 $E(\mathrm{eV})\approx1240/\lambda(\mathrm{nm})$ 算：193 nm 是 6.4 eV，13.5 nm 是 92 eV。同樣 30 mJ/cm²，193 nm 每 nm² 有約 292 顆光子，EUV 只有約 20 顆，差 14.3 倍。若吸收比例相同，EUV 的相對起伏就大 $\sqrt{14.3}\approx3.8$ 倍。</p><p>起伏表現在線上就是 <b>line edge roughness</b>；更嚴重時，某處光子剛好太多或太少，就出現橋接或斷線。劑量變成 4 倍，起伏才減半，產能卻明顯下降，所以加劑量很貴。</p><p>兩個常見誤解。第一，看的是<b>吸收</b>的光子，不是照射的光子，提高吸收率一樣有效。第二，LER 不全是光子造成的，光阻分子、酸擴散和量測雜訊都有份；劑量加了粗糙度卻不降，就表示其他來源在主導。</p>` },
    { h: "英文用法：說清楚「好了這個，壞了那個」", b: R`<p>微影會議幾乎都在談取捨。三個好用的句型：</p><ul><li><b>A improves X at the expense of Y.</b><br><i>A higher dose improves roughness at the expense of throughput.</i></li><li><b>The more…, the less….</b><br><i>The more latitude we ask for, the less focus margin we get.</i></li><li><b>X is limited by A rather than by B.</b><br><i>The window is limited by focus rather than by dose.</i></li></ul><p>倍數和比例要說準：<i>DOF drops to 36%</i>（剩下 36%）和 <i>DOF drops by 36%</i>（少了 36%，剩 64%）相差很遠。報告焦深時把條件一起說完：<i>The depth of focus is 80 nm at 10% exposure latitude.</i> 少了 at 後面那一段，別人就沒辦法拿去和自己的數字比較。</p><p>易混淆字：<b>dose</b> 是單位面積的能量（mJ/cm²），<b>intensity</b> 是單位時間、單位面積的能量。<b>resolution</b> 變好時，數字是變小，所以說 <i>better resolution</i> 或 <i>finer resolution</i>，避免 <i>higher</i> 和 <i>lower</i> 讓人搞混。<b>defocus</b> 是離開最佳焦距的距離，當名詞用。</p>` }
  ],
  quiz: [
    { q: "The limit of 0.25 for the k1 factor applies to which case?", o: ["Dense periodic lines printed in a single exposure", "Any pattern, no matter how many exposures are used", "Isolated lines printed with a phase-shift mask", "Only EUV scanners with a numerical aperture of 0.33"], a: 0, w: "推導的前提是週期圖形要有兩個繞射階進入鏡頭，而且只曝光一次。多重圖案化是把圖案拆成幾次曝光，每次仍遵守這個下限；它也和波長種類無關。" },
    { q: "NA 從 0.33 提高到 0.55，$k_1$、$k_2$、波長不變。下列哪一個正確？", o: ["解析度與焦深都變成 1.67 倍", "可印尺寸變成 60%，焦深變成 60%", "可印尺寸變成 36%，焦深變成 60%", "可印尺寸變成 60%，焦深變成 36%"], a: 3, w: "可印尺寸和 $1/\\mathrm{NA}$ 成正比：$0.33/0.55=0.60$；焦深和 $1/\\mathrm{NA}^2$ 成正比：$0.60^2=0.36$。" },
    { q: "If the absorbed dose is made four times larger, the relative shot noise becomes ____.", o: ["one quarter of its old value", "twice as large as before", "one half of its old value", "the same as before"], a: 2, w: "相對起伏是 $1/\\sqrt{N}$，$N$ 變 4 倍，起伏變成 1/2。想把起伏降到四分之一，要 16 倍的劑量。" },
    { q: "孤立線旁邊放很細的輔助圖形（assist feature），主要目的是什麼？", o: ["印出額外的線，增加密度", "讓孤立線的成像接近密集線，改善焦深", "降低光阻厚度，避免倒塌", "減少光罩上需要檢查的缺陷"], a: 1, w: "輔助圖形要細到不會印出來，作用是改變繞射光的分布，讓孤立線能從偏軸照明得到好處。" },
    { q: "What does an MEEF of 2 mean on a 4x scanner?", o: ["A 4 nm mask error gives a 1 nm wafer error", "A 4 nm mask error gives a 4 nm wafer error", "A 4 nm mask error gives a 2 nm wafer error", "A 4 nm mask error gives an 8 nm wafer error"], a: 2, w: "先把 4 nm 除以 4 得到 1 nm（晶圓尺度），再乘以 MEEF 2，得到 2 nm。MEEF＝1 時才是 1 nm。" },
    { q: "提高曝光後烘烤溫度，酸擴散變長，最可能的結果是？", o: ["線邊變平滑，但影像變模糊", "線邊變粗糙，影像更銳利", "光子數增加，散粒雜訊下降", "駐波條紋變得更明顯"], a: 0, w: "酸走得越遠，局部不均勻被平均掉，線邊較平滑，駐波也會變淡；同時細線的對比被抹掉。烘烤不會改變已吸收的光子數。" },
    { q: "“Contrast at the medium pitch is poor even though the tightest pitch prints well.” What is the likely cause?", o: ["The resist film is too thin for etching", "The rinse water dries too quickly", "The scanner dose is drifting over time", "The illumination was tuned for the tight pitch"], a: 3, w: "照明針對最密節距最佳化後，其他節距可能遇到 forbidden pitch。劑量漂移會讓所有節距一起變化，不會只差在中等節距。" },
    { q: "報告寫「DOF drops by 40%」，焦深原本 60 nm，現在是多少？", o: ["24 nm", "36 nm", "40 nm", "20 nm"], a: 1, w: "drop by 40% 是減少 40%，剩 60%：$60\\times0.6=36$ nm。如果是 drops to 40%，才是 24 nm。" }
  ],
  next: "圖案印在光阻上之後，要靠電漿把它刻進薄膜。下一集看鞘層怎麼把離子拉直，以及為什麼溝槽底部會出現小凹槽。",
  refs: [
    { t: "ASML：The Rayleigh criterion（CD 公式與 k₁ 物理下限 0.25，2026 年查閱）", url: "https://www.asml.com/en/technology/lithography-principles/rayleigh-criterion" },
    { t: "ASML：EUV lithography systems（NA 0.33 解析度 13 nm、NA 0.55 解析度 8 nm，2026 年查閱）", url: "https://www.asml.com/en/products/euv-lithography-systems" },
    { t: "Mack：Resolution and Depth of Focus in Optical Lithography（製程窗口、曝光寬容度與焦深的取捨，1997；2026 年查閱）", url: "https://www.lithoguru.com/scientist/litho_papers/1997_63_Resolution%20and%20Depth%20of%20Focus%20in%20OL.pdf" },
    { t: "Mack：The Basics of Microlithography（駐波、抗反射層、化學放大光阻與 PEB，2026 年查閱）", url: "https://www.lithoguru.com/scientist/lithobasics.html" },
    { t: "Schellenberg、Mack：MEEF in Theory and Practice（MEEF 定義，1999；2026 年查閱）", url: "https://www.lithoguru.com/scientist/litho_papers/1999_91_MEEF%20in%20Theory%20and%20Practice.pdf" },
    { t: "Smith：Forbidden Pitch or Duty-Free（偏軸照明、禁用節距與輔助圖形，2003）", url: "https://rit.edu/~w-lithography/research/imagetheory/SPIE_5040-36_full.pdf" },
    { t: "Mack：Shot noise, a 100-year history, with applications to lithography（Poisson 統計與劑量縮放，2018）", url: "https://www.lithoguru.com/scientist/litho_papers/2018_Shot%20Noise%20History.pdf" },
    { t: "Review of recent advances in inorganic photoresists（光阻深寬比與圖案倒塌，2020）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9049984/" }
  ]
},
// ---------------------------------------------------------- a07
{
  no: 7, id: "a07", phase: 3, tier: "蝕刻｜鞘層、離子與輪廓控制",
  title: "電漿與蝕刻機制",
  hook: "「We raised the source power, but the profile didn't get any straighter.」為什麼加大功率，側壁還是不直？",
  goals: [
    "能說明電漿鞘層怎麼形成、怎麼決定離子能量，並分清 ICP 的線圈功率與 RF bias 各控制什麼",
    "能從蝕刻輪廓（bowing、microtrenching、notching）反推可能的原因與對策",
    "能用英文說出一個蝕刻問題的現象、機制與下一步實驗"
  ],
  tags: "電漿鞘層、離子能量、ICP、CCP、側壁鈍化、負載效應、原子層蝕刻",
  formula: R`E_i\approx e\,(V_p-V_{\mathrm{dc}}),\qquad \lambda=\frac{k_BT}{\sqrt2\,\pi d^2 p},\qquad \tau=\frac{pV}{Q}`,
  pre: [
    { q: "反應式離子蝕刻（RIE）裡，化學反應和離子轟擊各負責什麼？", a: "自由基提供化學反應，把材料變成可揮發的產物；離子垂直打下來，讓底部的反應比側壁快很多，蝕刻才有方向性。" },
    { q: "選擇比（selectivity）20 是什麼意思？", a: "目標薄膜被蝕刻的速率是另一種材料（光阻或停止層）的 20 倍。" },
    { q: "為什麼蝕刻腔體的壓力只有大氣壓的十萬分之一左右？", a: "氣體稀薄，離子穿過晶圓上方的鞘層時才不會一直被撞歪，能保持垂直。" }
  ],
  terms: [
    { en: "plasma sheath", m: "/ˈplæzmə ʃiːθ/", zh: "電漿鞘層", d: "電漿與固體表面之間帶正電的薄層，把離子往表面加速。", col: "across the plasma sheath／sheath voltage", ex: "The plasma sheath accelerates positive ions straight toward the wafer, which gives the etch its vertical direction.", exZh: "電漿鞘層把正離子筆直地往晶圓加速，蝕刻因此有了垂直方向。", core: true },
    { en: "ion energy", m: "/ˈaɪɑːn ˌɛnɚdʒi/", zh: "離子能量", d: "離子打到晶圓表面時的動能，單位是 eV。", col: "mean ion energy／raise the ion energy", ex: "If the ion energy is too high, the mask wears away faster and the layer underneath may be damaged.", exZh: "如果離子能量太高，遮罩會磨損得更快，下面那一層也可能受損。", core: true },
    { en: "radical", m: "/ˈrædɪkəl/", zh: "自由基", d: "有未成對電子、不帶電但很容易反應的原子或分子。", col: "fluorine radicals／radical flux", ex: "Neutral radicals arrive from every direction, so they attack the sidewall unless something protects it.", exZh: "中性的自由基從四面八方過來，所以除非有東西保護，否則會攻擊側壁。", core: true },
    { en: "RF bias", m: "/ˌɑːr ˈɛf ˌbaɪəs/", say: "R F bias", zh: "射頻偏壓", d: "加在晶圓電極上的射頻功率，主要用來調整離子能量。", col: "apply RF bias／bias power", ex: "We lowered the RF bias during the last step to protect the thin oxide under the gate.", exZh: "我們在最後一步降低射頻偏壓，以保護閘極下方的薄氧化層。", core: true },
    { en: "inductively coupled plasma", m: "/ɪnˈdʌktɪvli ˈkʌpəld ˈplæzmə/", zh: "電感耦合電漿（ICP）", d: "用腔體外的線圈感應電場產生的高密度電漿。", col: "an ICP source／ICP etcher", ex: "An inductively coupled plasma uses a coil to raise the density while a separate generator sets the ion energy.", exZh: "電感耦合電漿用線圈提高密度，再由另一台產生器設定離子能量。", core: true },
    { en: "mean free path", m: "/ˌmiːn friː ˈpæθ/", zh: "平均自由徑", d: "粒子連續兩次碰撞之間平均走的距離。", col: "a long mean free path at low pressure", ex: "At ten millitorr the mean free path is a few millimeters, which is longer than the sheath is thick.", exZh: "在十毫托時平均自由徑是幾毫米，比鞘層的厚度還長。", core: true },
    { en: "etch profile", m: "/ˈɛtʃ ˌproʊfaɪl/", zh: "蝕刻輪廓", d: "蝕刻後溝槽或孔洞的截面形狀。", col: "a vertical etch profile／a tapered profile", ex: "The cross section shows a tapered etch profile, so the bottom of the trench is narrower than the top.", exZh: "截面顯示蝕刻輪廓是漸縮的，所以溝槽底部比頂部窄。", core: true },
    { en: "sidewall passivation", m: "/ˈsaɪdwɔːl ˌpæsɪˈveɪʃən/", zh: "側壁鈍化", d: "側壁覆上一層薄膜，擋住自由基的橫向蝕刻。", col: "a sidewall passivation layer", ex: "Adding a little oxygen strengthens the sidewall passivation and stops the trench from getting wider.", exZh: "加一點氧氣能強化側壁鈍化，讓溝槽不再變寬。", core: true },
    { en: "loading effect", m: "/ˈloʊdɪŋ ɪˌfɛkt/", zh: "負載效應", d: "露出的蝕刻面積越大，反應物越不夠，速率越慢。", col: "macro-loading／micro-loading", ex: "Because of the loading effect, a wafer with more open area etches more slowly in the same recipe.", exZh: "因為負載效應，在相同配方下，開口面積較大的晶圓蝕刻得比較慢。", core: true },
    { en: "microtrenching", m: "/ˈmaɪkroʊˌtrɛntʃɪŋ/", zh: "微溝槽（底角過深）", d: "溝槽底部兩側角落被蝕刻得比中央更深的現象。", col: "microtrenching at the corners", ex: "Microtrenching appears at the bottom corners when ions glance off the sidewall and land in one narrow spot.", exZh: "離子擦過側壁，落在同一個窄小位置時，底部角落就會出現微溝槽。", core: true },
    { en: "residence time", m: "/ˈrɛzɪdəns taɪm/", zh: "滯留時間", d: "氣體分子從進腔到被抽走平均停留的時間。", col: "a short residence time", ex: "A shorter residence time removes the reaction products quickly, so fewer of them fall back onto the wafer.", exZh: "滯留時間較短能快速帶走反應產物，落回晶圓上的就比較少。", core: true },
    { en: "atomic layer etching", m: "/əˈtɑːmɪk ˈleɪɚ ˌɛtʃɪŋ/", zh: "原子層蝕刻（ALE）", d: "把改質與移除分成兩個自限步驟，一次去掉極薄一層。", col: "plasma ALE／thermal ALE", ex: "Atomic layer etching removes a fixed, tiny thickness in each cycle, so small time errors hardly matter.", exZh: "原子層蝕刻每個循環只移除固定的極小厚度，所以時間上的小誤差幾乎沒有影響。", core: true },
    { en: "electron temperature", m: "/ɪˈlɛktrɑːn ˌtɛmprətʃɚ/", zh: "電子溫度", d: "描述電漿中電子平均動能的量，常用 eV 表示，約為幾 eV。", col: "an electron temperature of 3 eV", ex: "The electron temperature is a few electron volts, while the gas itself stays close to room temperature.", exZh: "電子溫度有幾個電子伏特，但氣體本身仍接近室溫。" },
    { en: "plasma density", m: "/ˈplæzmə ˌdɛnsəti/", zh: "電漿密度", d: "每立方公分的電子或離子數量。", col: "high plasma density／density uniformity", ex: "Doubling the coil power raised the plasma density, and the ion flux to the wafer increased with it.", exZh: "線圈功率加倍後電漿密度上升，打到晶圓的離子通量也跟著增加。" },
    { en: "capacitively coupled plasma", m: "/kəˈpæsətɪvli ˈkʌpəld ˈplæzmə/", zh: "電容耦合電漿（CCP）", d: "在兩片平行電極間加射頻電壓產生的電漿。", col: "a dual-frequency CCP reactor", ex: "Oxide etchers often use a capacitively coupled plasma because it can deliver very energetic ions to the wafer.", exZh: "氧化層蝕刻機常用電容耦合電漿，因為它能把能量很高的離子送到晶圓。" },
    { en: "self-bias", m: "/ˌsɛlf ˈbaɪəs/", zh: "自偏壓", d: "射頻電極因收集較多電子而自動形成的負直流電壓。", col: "a dc self-bias of minus 200 volts", ex: "The electrode collects electrons easily, so it develops a negative self-bias that pulls the ions in.", exZh: "電極容易收集電子，因此形成負的自偏壓，把離子拉進來。" },
    { en: "bowing", m: "/ˈboʊɪŋ/", zh: "弓形（側壁鼓出）", d: "孔洞中上段側壁被橫向蝕刻，截面像木桶。", col: "sidewall bowing／a bowed profile", ex: "Bowing near the top of the hole leaves too little dielectric between two neighboring contacts.", exZh: "孔洞上段的弓形會讓相鄰兩個接點之間的介電層太薄。" },
    { en: "notching", m: "/ˈnɑːtʃɪŋ/", zh: "底部側蝕（缺口）", d: "蝕刻到絕緣層後，電荷累積使離子偏向，在底部側壁挖出缺口。", col: "notching at the oxide interface", ex: "Notching at the foot of the gate usually means the insulator charged up during the last part of the etch.", exZh: "閘極底部出現缺口，通常代表絕緣層在蝕刻最後階段累積了電荷。" },
    { en: "over-etch", m: "/ˈoʊvɚ ˌɛtʃ/", zh: "過蝕刻", d: "到達終點後再多蝕刻一段時間，清掉較厚或較慢處的殘留。", col: "a thirty percent over-etch／the over-etch step", ex: "We added a gentle over-etch to clear the corners without cutting deeply into the layer below.", exZh: "我們加了一段溫和的過蝕刻，把角落清乾淨，又不會深入下面那一層。" },
    { en: "etch by-product", m: "/ˈɛtʃ ˌbaɪprɑːdʌkt/", zh: "蝕刻副產物", d: "反應後產生的物質，能揮發的抽走，不能的會沉積。", col: "volatile etch by-products", ex: "If the etch by-product is not volatile, it stays on the wafer and blocks the reaction.", exZh: "如果蝕刻副產物不會揮發，就會留在晶圓上，擋住反應。" },
    { en: "optical emission spectroscopy", m: "/ˈɑːptɪkəl ɪˈmɪʃən spɛkˈtrɑːskəpi/", zh: "光學發射光譜（OES）", d: "分析電漿發出的光，用來判斷成分與蝕刻終點。", col: "an OES endpoint signal", ex: "Optical emission spectroscopy showed the product line dropping, which told us that the film had cleared.", exZh: "光學發射光譜顯示產物的譜線下降，表示薄膜已經蝕刻完了。" },
    { en: "fluorocarbon", m: "/ˌflʊroʊˈkɑːrbən/", zh: "氟碳化合物", d: "只含碳與氟的氣體，蝕刻氧化矽時同時會沉積聚合物。", col: "fluorocarbon gas／fluorocarbon polymer", ex: "A fluorocarbon gas with more carbon leaves a thicker polymer, which protects silicon but can block narrow holes.", exZh: "含碳較多的氟碳氣體會留下較厚的聚合物，能保護矽，但也可能堵住窄孔。" },
    { en: "pulsed plasma", m: "/ˈpʌlst ˈplæzmə/", zh: "脈衝電漿", d: "把射頻功率快速開關，讓關閉期間的電荷有時間中和。", col: "a pulsed plasma recipe／duty cycle", ex: "A pulsed plasma gives trapped charge time to escape, so the ions stay straight near the bottom.", exZh: "脈衝電漿讓累積的電荷有時間散掉，離子在接近底部時仍能保持筆直。" },
    { en: "ion angular distribution", m: "/ˈaɪɑːn ˈæŋɡjəlɚ ˌdɪstrɪˈbjuːʃən/", zh: "離子角度分布", d: "離子抵達晶圓時，偏離垂直方向的角度分布。", col: "a narrow ion angular distribution", ex: "Raising the pressure causes more collisions in the sheath and widens the ion angular distribution.", exZh: "提高壓力會讓鞘層中的碰撞變多，離子角度分布也跟著變寬。" }
  ],
  parse: [
    {
      src: "Etch engineering report｜輪廓異常分析",
      en: "Because the chamber pressure was doubled, more ions collided inside the sheath and reached the wafer at an angle, which explains why the sidewalls became bowed near the top of the trench.",
      chunks: [
        { en: "Because the chamber pressure was doubled, ", zh: "因為腔體壓力加倍", role: "modifier" },
        { en: "more ions ", zh: "更多離子", role: "subject" },
        { en: "collided ", zh: "發生碰撞", role: "verb" },
        { en: "inside the sheath ", zh: "在鞘層內", role: "modifier" },
        { en: "and ", zh: "並且", role: "connector" },
        { en: "reached ", zh: "抵達", role: "verb" },
        { en: "the wafer ", zh: "晶圓", role: "object" },
        { en: "at an angle, ", zh: "以傾斜的角度", role: "modifier" },
        { en: "which explains why the sidewalls became bowed near the top of the trench.", zh: "這說明了溝槽上段的側壁為什麼會鼓出", role: "modifier" }
      ],
      zh: "因為腔體壓力加倍，更多離子在鞘層內碰撞，斜著抵達晶圓，這說明了溝槽上段的側壁為什麼會鼓出。",
      tip: "一句話走完「改了什麼 → 中間機制 → 看到的結果」。which explains why 指前面整個機制；如果還沒做對照實驗，改成 which may explain why 比較穩當。"
    },
    {
      src: "Tool specification｜ICP 蝕刻機操作說明",
      en: "The coil generator controls the plasma density, whereas the bias generator sets the ion energy at the wafer, although a small amount of coupling between the two remains at high power.",
      chunks: [
        { en: "The coil generator ", zh: "線圈產生器", role: "subject" },
        { en: "controls ", zh: "控制", role: "verb" },
        { en: "the plasma density, ", zh: "電漿密度", role: "object" },
        { en: "whereas ", zh: "而", role: "connector" },
        { en: "the bias generator ", zh: "偏壓產生器", role: "subject" },
        { en: "sets ", zh: "設定", role: "verb" },
        { en: "the ion energy at the wafer, ", zh: "晶圓處的離子能量", role: "object" },
        { en: "although a small amount of coupling between the two remains at high power.", zh: "不過在高功率時兩者仍有少許互相影響", role: "modifier" }
      ],
      zh: "線圈產生器控制電漿密度，偏壓產生器設定晶圓處的離子能量，不過在高功率時兩者仍有少許互相影響。",
      tip: "whereas 把兩件對照的事並排，兩邊句型要一致（A controls X, whereas B sets Y）。although 後面補上例外，是規格書常見的保留說法。"
    }
  ],
  dialog: [
    { who: "Leo", en: "Mia, the cross section from this morning looks strange. What's wrong with the trench bottom?", zh: "Mia，今天早上的截面看起來怪怪的，溝槽底部怎麼了？" },
    { who: "Mia", en: "There's microtrenching at both corners, about eight nanometers deeper than the center.", zh: "兩邊角落都有微溝槽，比中央深大約八奈米。" },
    { who: "Leo", en: "Did anyone change the recipe?", zh: "有人改過配方嗎？" },
    { who: "Mia", en: "Yes, the RF bias went up last week to speed up the main etch.", zh: "有，上週為了加快主蝕刻，把射頻偏壓調高了。" },
    { who: "Leo", en: "So the ion energy is higher. Would that alone dig the corners?", zh: "所以離子能量變高了。光是這樣會挖出角落嗎？" },
    { who: "Mia", en: "Not by itself. The sidewall is also slightly tapered, so ions can bounce off it and land in the corners.", zh: "單靠這點不會。側壁也有一點斜，離子會從上面彈開，落在角落。" },
    { who: "Leo", en: "What would you try first?", zh: "你會先試什麼？" },
    { who: "Mia", en: "I'd lower the bias in the final step and reduce the sidewall passivation a little to get a straighter etch profile.", zh: "我會在最後一步降低偏壓，再稍微減少側壁鈍化，讓蝕刻輪廓直一點。" },
    { who: "Leo", en: "Be careful. With less passivation, radicals may widen the trench.", zh: "小心一點，鈍化減少，自由基可能會把溝槽變寬。" },
    { who: "Mia", en: "Right, so I'll split one factor at a time and check the dense and open areas for any loading effect.", zh: "對，所以我會一次只改一個因子，並檢查密集區和空曠區有沒有負載效應。" },
    { who: "Leo", en: "Good plan. Show me the results before the night shift takes over.", zh: "這個計畫不錯，夜班接手之前把結果給我看。" }
  ],
  drill: [
    { s: "Ions speed up as they cross the plasma ____.", a: ["sheath"], zh: "離子穿過電漿鞘層時會加速。", hint: "原意是「刀鞘」" },
    { s: "The bias generator mainly controls the ion ____.", a: ["energy", "energies"], zh: "偏壓產生器主要控制離子能量。", hint: "單位是 eV 的量" },
    { s: "Fluorine ____ carry no charge, but they react very easily.", a: ["radicals"], zh: "氟自由基不帶電，但非常容易反應。", hint: "用複數，有未成對電子的粒子" },
    { s: "At low pressure, the mean free ____ is longer.", a: ["path"], zh: "低壓時平均自由徑比較長。", hint: "也有「小路」的意思" },
    { s: "A thin polymer on the ____ protects it from lateral etching.", a: ["sidewall", "sidewalls", "side wall"], zh: "側壁上的薄聚合物保護它不被橫向蝕刻。", hint: "溝槽兩邊的「牆」" },
    { s: "The gas stays in the chamber for a short ____ time.", a: ["residence"], zh: "氣體在腔體中的滯留時間很短。", hint: "和「居住」同字根" },
    { s: "Wafers with more open area etch slowly; this is the ____ effect.", a: ["loading", "macro-loading", "macroloading"], zh: "開口面積大的晶圓蝕刻得慢，這是負載效應。", hint: "由「裝載」變來的字" },
    { s: "In atomic layer ____, each cycle removes about the same thickness.", a: ["etching", "etch"], zh: "在原子層蝕刻中，每個循環移除的厚度差不多。", hint: "deposition 的相反" },
    { s: "The hole is wider in the middle, so we call the profile ____.", a: ["bowed", "bowing"], zh: "孔洞中段比較寬，所以我們說它的輪廓是弓形的。", hint: "像弓一樣彎，bow 的變化形" },
    { s: "We run a short over-____ to clear the last residue.", a: ["etch", "etching"], zh: "我們跑一小段過蝕刻，把最後的殘留清掉。", hint: "本集主題的動詞" }
  ],
  practice: {
    intro: "以下的腔體、配方與速率都是練習用數字。換算：1 mTorr＝0.1333 Pa，1 sccm＝0.01267 Torr·L/s，$k_B=1.381\\times10^{-23}$ J/K。",
    items: [
      { q: "氬氣溫度 300 K、壓力 10 mTorr，碰撞直徑取 0.36 nm。用 $\\lambda=\\dfrac{k_BT}{\\sqrt2\\,\\pi d^2p}$，平均自由徑約幾 mm？", a: 5.4, tol: 0.15, hint: "壓力先換成 Pa，直徑換成 m，算出來是 m。", explain: "$k_BT=4.14\\times10^{-21}$ J；$\\sqrt2\\,\\pi d^2=5.76\\times10^{-19}$ m²；$p=1.333$ Pa。$\\lambda=4.14\\times10^{-21}/(5.76\\times10^{-19}\\times1.333)=5.4\\times10^{-3}$ m＝5.4 mm。壓力改成 100 mTorr 就只剩 0.54 mm。" },
      { q: "腔體體積 30 L，壓力 10 mTorr，氣體流量 200 sccm。滯留時間 $\\tau=pV/Q$ 是多少 ms？", a: 118, tol: 3, hint: "先把流量換成 Torr·L/s，再算 $pV$（Torr·L）。", explain: "$pV=0.010\\times30=0.30$ Torr·L；$Q=200\\times0.01267=2.53$ Torr·L/s；$\\tau=0.30/2.53=0.118$ s＝118 ms。流量加倍，滯留時間減半。" },
      { q: "量到電漿電位 $V_p=+25$ V，晶圓電極的自偏壓 $V_{\\mathrm{dc}}=-180$ V（都相對於地）。假設鞘層內沒有碰撞、離子帶一個正電荷，離子打到晶圓的平均能量約多少 eV？", a: 205, tol: 2, hint: "離子得到的能量看的是電位「差」。", explain: "鞘層壓降＝$25-(-180)=205$ V，單電荷離子得到 205 eV。只用 180 會漏掉電漿電位本身。" },
      { q: "要蝕刻 90 nm 的薄膜，速率 180 nm/min。到終點後再做 40% 的過蝕刻，對停止層的選擇比是 20。停止層會被吃掉幾 nm？", a: 1.8, tol: 0.05, hint: "過蝕刻時間是主蝕刻時間的 40%；停止層的速率＝180÷20。", explain: "主蝕刻 $90/180=0.5$ min＝30 s；過蝕刻 12 s＝0.2 min。停止層速率 $180/20=9$ nm/min，損失 $9\\times0.2=1.8$ nm。" }
    ]
  },
  notes: [
    { h: "鞘層：離子為什麼會垂直打下來", b: R`<p>電漿整體接近電中性，但電子比離子輕幾萬倍，跑得快很多，最先撞到腔壁和晶圓，讓表面帶負電，電漿本身留下稍微偏正的電位。表面附近因此出現一層電子很少、帶正電的薄層，就是 <b>plasma sheath</b>，厚度常在毫米等級或更薄。</p><p>鞘層裡的電場垂直於表面：往外推電子，往內拉正離子。離子在電漿內部幾乎沒有方向，進了鞘層才被加速成垂直，這就是非等向性蝕刻的來源。</p><p>沒有外加偏壓時，壓降由電子與離子通量相等決定，約是電子溫度的 5 倍。氬氣的 <b>electron temperature</b> 取 3 eV，壓降約 14 V，<b>ion energy</b> 約 15 eV。常見誤解是「電漿很熱」：電子的溫度換算有好幾萬度，但數量少、質量小，氣體和晶圓可以接近室溫。</p>` },
    { h: "離子能量看偏壓，離子數量看密度", b: R`<p>想要更高的離子能量，就在晶圓電極上加 <b>RF bias</b>。電極收集電子比收集離子容易，一個射頻週期下來會累積負電，形成負的直流電壓，叫 <b>self-bias</b>。鞘層壓降是電漿電位減去它：$E_i\approx e(V_p-V_{\mathrm{dc}})$，$V$ 的單位是伏特，單電荷離子得到的能量用 eV 表示時數字相同。條件是鞘層內沒有碰撞；真實離子能量會有分布，低頻偏壓時常出現兩個峰。</p><table><tr><th></th><th>CCP（電容耦合）</th><th>ICP（電感耦合）</th></tr><tr><td>怎麼產生</td><td>兩片平行電極間的射頻電壓</td><td>腔外線圈感應出電場</td></tr><tr><td><b>plasma density</b></td><td>較低</td><td>較高</td></tr><tr><td>離子能量</td><td>高，容易上到數百 eV 以上</td><td>不加偏壓時很低</td></tr><tr><td>怎麼分開控制</td><td>單頻時綁在一起；雙頻用高頻調密度、低頻調能量</td><td>線圈功率調密度，RF bias 調能量</td></tr></table><p>回到開頭的問題：只加大 <b>inductively coupled plasma</b> 的線圈功率，增加的是離子與自由基的數量，不是離子能量，側壁當然不會因此變直。另外「分開控制」是近似，線圈功率改變密度後，同樣的偏壓功率得到的電壓也會變。</p>` },
    { h: "壓力決定碰撞，流量決定停留", b: R`<p><b>mean free path</b> 是 $\lambda=\dfrac{k_BT}{\sqrt2\,\pi d^2p}$：$T$ 是氣體溫度（K），$d$ 是碰撞直徑（m），$p$ 是壓力（Pa）。它和壓力成反比。以氬氣、300 K、$d=0.36$ nm 計算，10 mTorr 時約 5.4 mm，100 mTorr 時只剩 0.54 mm。</p><p>和鞘層厚度比一比就知道會不會撞。$\lambda$ 比鞘層厚，離子多半一路直下；$\lambda$ 比鞘層薄，離子會被中性分子撞偏，<b>ion angular distribution</b> 變寬，能量也降低。（這條公式算的是中性分子，離子的碰撞截面不同，拿來看趨勢即可。）</p><p><b>residence time</b> 是 $\tau=pV/Q$：$V$ 是腔體體積，$Q$ 是流量，三者單位要一致，例如 Torr、L、Torr·L/s。停留短，新鮮氣體多，<b>etch by-product</b> 很快被抽走；停留長，氣體分解更徹底，副產物也更可能落回晶圓。調壓力時要注意，若流量不變，壓力加倍，滯留時間也加倍，兩個效果會混在一起。</p>` },
    { h: "自由基、離子與側壁保護膜", b: R`<p><b>radical</b> 不帶電，不受鞘層電場影響，從各個方向進來，負責化學反應。只有自由基時，蝕刻偏向等向性；只有離子時，靠濺射，慢又沒有選擇性。兩者一起打在底部，速率會高於各自單獨作用的總和，這叫 ion–neutral synergy。</p><p>側壁靠 <b>sidewall passivation</b> 保護：聚合物或氧化物覆蓋在表面，底部的那層被離子打掉，側壁很少有離子直接打到，膜就留著。太薄，側壁被自由基吃掉；太厚，溝槽會越來越窄，<b>etch profile</b> 變成漸縮。</p><p>以 <b>fluorocarbon</b> 氣體蝕刻氧化矽為例：氣體同時提供氟和碳。氧化矽裡的氧會把碳帶走，變成 CO 或 CO₂，所以能繼續蝕刻；碰到矽時沒有氧，碳聚合物堆積起來，蝕刻就慢下來。這就是氧化層對矽有選擇比的原因。碳太多時，連氧化層也會停住，叫 etch stop，配方常常就在這條界線附近。</p>` },
    { h: "看截面，找原因", b: R`<table><tr><th>缺陷</th><th>長什麼樣</th><th>主要原因</th><th>常見對策</th></tr><tr><td><b>bowing</b></td><td>中上段側壁鼓出</td><td>離子角度太分散，或從遮罩斜面反射到側壁</td><td>降壓、加強側壁保護、維持遮罩形狀</td></tr><tr><td><b>microtrenching</b></td><td>底部兩角特別深</td><td>離子擦過側壁後集中到角落；側壁帶電也會有影響</td><td>讓側壁更直、降低最後一步的離子能量</td></tr><tr><td><b>notching</b></td><td>最底部側壁有缺口</td><td>停在絕緣層時底部累積正電，把離子推向兩側</td><td><b>pulsed plasma</b>、縮短過蝕刻</td></tr></table><p>後兩者都和電荷有關。電子角度很散，多半落在溝槽上段，正離子則能直達底部，結果上段偏負、底部偏正，後來的離子就被推歪。脈衝電漿在關閉期間讓電荷有機會中和，所以能減輕這類問題。</p><p>同一個現象可能有好幾種原因，報告裡先寫「看到什麼」，再寫「可能是什麼」。只憑一張截面就說 <i>caused by charging</i>，會被要求拿出對照實驗。</p>` },
    { h: "負載效應與過蝕刻：同一配方，不同結果", b: R`<p>反應物的供應有限，要蝕刻的面積越大，分到每處的就越少，速率下降，這是 <b>loading effect</b>。整片晶圓的開口率不同造成的叫 macro-loading；同一顆晶粒裡密集區比孤立區慢，叫 micro-loading。換新產品時開口率變了，舊配方的蝕刻時間就不能直接沿用。</p><p>另一個相近的現象是深寬比相依蝕刻（ARDE，也叫 RIE lag）：孔越窄越深，自由基和離子越難到底部，速率越慢。分辨方法是固定線寬、只改周圍密度（看 micro-loading），或固定密度、只改線寬（看 ARDE）。</p><p>因為快慢不一，終點到了還要做 <b>over-etch</b>，把慢的地方清乾淨。終點常用 <b>optical emission spectroscopy</b> 判斷：產物發出的光變弱，表示薄膜快沒了。過蝕刻的代價由選擇比決定，停止層損失＝停止層速率×過蝕刻時間。常見做法是主蝕刻用高能量求快，過蝕刻改用低能量、高選擇比的條件。</p>` },
    { h: "原子層蝕刻：把一步拆成兩步", b: R`<p>一般電漿蝕刻是連續的，時間多一秒就多蝕刻一點。<b>atomic layer etching</b>（ALE）把它拆開：先用反應氣體改變最表面一層，抽乾淨；再用低能量離子只移除這一層，然後重複。兩步都會自己停下來，所以每個循環的移除量幾乎固定。</p><p>離子能量要落在一個窗口裡：太低，改質層拿不掉；太高，連底下沒改質的材料也被濺射，失去自限性。以氯氣改質、氬離子移除矽為例，綜述文獻整理的窗口約 40–60 eV（<a href="https://par.nsf.gov/servlets/purl/10538846" target="_blank" rel="noopener">J. Phys. D 綜述，2020</a>），其他實驗與模擬得到的範圍不同。所以 RF bias 必須穩定地落在窗口內。</p><p>代價是慢，每個循環都要切換氣體和抽氣。所以它用在差幾個原子層就會出問題的地方，不會拿來挖幾微米深的孔。另一個常見誤解是「ALE 一定有方向性」：用離子移除的電漿 ALE 有方向性，用氣體反應移除的熱 ALE（thermal ALE）是等向性的。</p>` },
    { h: "英文用法：現象、機制、下一步", b: R`<p>除錯會議照三步講，聽的人最容易跟上：</p><ul><li><b>現象</b>用過去式，只講看到的：<i>The trench was 5 nm wider at the center.</i></li><li><b>機制</b>用現在式，因為是通則：<i>Higher pressure widens the ion angles.</i></li><li><b>下一步</b>用未來式或建議：<i>I'll split the pressure at three levels.</i></li></ul><p>表達對照用 <i>whereas</i>、<i>while</i>；表達結果用 <i>As a result,</i> 或 <i>so</i>。<i>Source power sets the density, whereas bias power sets the energy.</i> 一句就把 ICP 講完。</p><p>易混淆字：<b>etch rate</b>（每分鐘幾奈米）和 <b>etch depth</b>（總共多深）；<b>ion flux</b>（單位時間、面積的離子數）和 <b>ion energy</b>（每顆的能量）。<b>bowing</b> 唸 /ˈboʊɪŋ/，和「弓」的 bow 同音；唸成 /ˈbaʊɪŋ/ 會變成「鞠躬」。<b>etch stop</b> 可以指停止層，也可以指蝕刻意外停住，要看上下文。</p>` }
  ],
  quiz: [
    { q: "In an ICP etcher, you increase only the coil (source) power. What changes most directly?", o: ["The dc self-bias of the wafer becomes more negative", "The density of ions and radicals goes up", "The ions strike the wafer with much more energy", "The mean free path becomes much longer"], a: 1, w: "線圈功率主要影響電漿密度，離子與自由基的通量上升。離子能量主要由晶圓端的 RF bias 決定；平均自由徑由壓力決定。" },
    { q: "壓力從 10 mTorr 提高到 50 mTorr，其他不變，下列哪一項正確？", o: ["平均自由徑變成 5 倍，離子角度更集中", "平均自由徑幾乎不變，但離子能量明顯上升", "滯留時間變短，離子更垂直", "平均自由徑變成 1/5，離子角度變寬"], a: 3, w: "$\\lambda$ 和壓力成反比；鞘層內碰撞變多，離子角度分布變寬。流量不變時，滯留時間 $\\tau=pV/Q$ 會變長而不是變短。" },
    { q: "Why does sidewall passivation protect the wall but not the bottom?", o: ["Vertical ions keep removing the film at the bottom", "The film can form only on surfaces that are slightly tilted", "Radicals never reach the bottom of a trench", "The bottom is always hotter than the sidewall"], a: 0, w: "鈍化膜到處都會形成，但垂直的離子不斷打掉底部的膜，側壁很少被離子直接打到，膜就留下來。" },
    { q: "截面顯示溝槽底部兩個角落比中央深，這叫什麼？最可能的原因是？", o: ["bowing，離子角度太分散而打到側壁中段", "notching，絕緣層累積電荷", "microtrenching，離子擦過側壁後集中在角落", "loading，開口面積太大"], a: 2, w: "底角特別深是 microtrenching。bowing 是中上段側壁鼓出；notching 是停在絕緣層時底部側壁出現缺口；loading 影響的是整體速率。" },
    { q: "In plasma ALE, what happens if the ion energy is above the window?", o: ["The modified layer can no longer be removed", "The unmodified material is sputtered as well", "The surface stops reacting with the gas", "Each cycle removes exactly one atomic layer"], a: 1, w: "能量超過上限時，離子連底下沒改質的材料也會打掉，移除量隨時間增加，失去自限性。改質層拿不掉是能量低於下限的情況。" },
    { q: "同一配方，開口率 10% 的產品正常，換到開口率 40% 的產品後整片都蝕刻不足。最可能的原因是？", o: ["離子能量因為圖形而提高", "光學終點偵測的波長改變", "鞘層厚度變成四倍", "反應物被較大的蝕刻面積消耗"], a: 3, w: "這是 macro-loading：面積變大，自由基不夠分，整片的速率一起下降。" },
    { q: "“Source power sets the density, whereas bias power sets the energy.” What does “whereas” do here?", o: ["It contrasts two different roles", "It gives the main reason for the first part", "It shows that one event follows the other", "It adds a condition that must be met"], a: 0, w: "whereas 用來對照兩件不同的事，相當於「而」。原因用 because，先後用 then，條件用 if 或 provided that。" },
    { q: "停在絕緣層的過蝕刻階段出現 notching。下列哪個對策最對準原因？", o: ["提高線圈功率，加快蝕刻", "延長過蝕刻時間", "改用脈衝電漿，讓累積的電荷中和", "增加腔體壓力，讓離子分散"], a: 2, w: "notching 來自絕緣層上的電荷把離子推向側壁。脈衝電漿在關閉期間讓電荷中和；延長過蝕刻只會更嚴重。" }
  ],
  next: "溝槽挖好了，接下來要把金屬填進去、磨平，還不能留下空洞。下一集看薄膜成核、應力、CMP 與銅線變細後電阻為何暴增。",
  refs: [
    { t: "Sirard（Lam Research）：Introduction to Plasma Etching, Day 1，UT Austin 課程（鞘層、自偏壓、CCP 與 ICP 比較、氧化層蝕刻，2017）", url: "https://willson.cm.utexas.edu/Teaching/LithoClass2017/Files/Introduction%20to%20Plasma%20Etching_Lecture_101917_Day1_Sntzd.pdf" },
    { t: "Sirard（Lam Research）：Introduction to Plasma Etching, Day 2，UT Austin 課程（macro／micro-loading 與 ARDE，2017）", url: "https://willson.cm.utexas.edu/Teaching/LithoClass2017/Files/Introduction%20to%20Plasma%20Etching_Lecture_102417_Day2_sntzd.pdf" },
    { t: "Lieberman：Plasma discharge 短期課程講義，UC Berkeley（浮動鞘層約 4.7 倍電子溫度、離子能量約 5.2 倍，2013）", url: "https://people.eecs.berkeley.edu/~lieber/GEC130928crop.pdf" },
    { t: "F. F. Chen：Plasma sources，UCLA（雙頻 CCP、偏壓與離子能量分布，2005）", url: "https://www.seas.ucla.edu/~ffchen/Publs/Chen213R.pdf" },
    { t: "Sang、Chang：Physical and chemical effects in directional atomic layer etching, J. Phys. D 53, 183001（矽的 ALE 能量窗口 40–60 eV，2020）", url: "https://par.nsf.gov/servlets/purl/10538846" },
    { t: "Krüger 等人：Voltage Waveform Tailoring for High Aspect Ratio Plasma Etching of SiO2（特徵內充電與輪廓變形，2026 年查閱）", url: "https://par.nsf.gov/servlets/purl/10433327" },
    { t: "J. Vac. Sci. Technol. A 38, 023001：高深寬比蝕刻的輪廓變形模擬（bowing 的成因，2020）", url: "https://cpseg.eecs.umich.edu/pub/articles/JVSTA_38_023001_2020.pdf" },
    { t: "Kanarik 等人：J. Vac. Sci. Technol. A 35, 05C302（矽的 ALE 能量窗口 40–60 eV 與協同度，2017）", url: "https://www.osti.gov/servlets/purl/1376399" }
  ]
},
// ---------------------------------------------------------- a08
{
  no: 8, id: "a08", phase: 3, tier: "薄膜與導線｜應力、填孔、研磨、電阻",
  title: "薄膜、研磨與導線整合",
  hook: "「The line is half as wide, but its resistance is five times as high.」線寬減半，電阻為什麼不只變兩倍？",
  goals: [
    "能說明薄膜成核、應力與附著力的關係，並用 Stoney 式從晶圓曲率算出薄膜應力",
    "能用 Preston 式估算研磨速率，並分清 dishing 與 erosion",
    "能用英文說出銅線變細後電阻率上升的兩個原因，以及氣隙降低電容的好處與代價"
  ],
  tags: "成核、薄膜應力、填孔、CMP、Preston、電阻率尺寸效應、氣隙",
  formula: R`\mathrm{RR}=K_p\,P\,V,\qquad \sigma_f=\frac{E_s\,t_s^2}{6(1-\nu_s)\,t_f}\,\frac1R,\qquad R_{\mathrm{line}}=\rho\,\frac{L}{w\,h}`,
  pre: [
    { q: "CMP 是什麼？為什麼銅導線製程一定要用到它？", a: "化學機械研磨，用研磨液與研磨墊把表面磨平。銅難以用電漿蝕刻，所以先挖溝槽、填銅，再用 CMP 把溝槽外多餘的銅磨掉。" },
    { q: "導線的電阻公式怎麼寫？寬度減半、其他不變，電阻變幾倍？", a: "$R=\\rho L/(wh)$，寬度減半電阻變 2 倍，前提是電阻率 $\\rho$ 不變。" },
    { q: "RC delay 裡的 R 和 C 各指什麼？", a: "R 是導線的電阻，C 是導線和鄰居之間的電容。兩者相乘決定訊號傳遞的延遲。" }
  ],
  terms: [
    { en: "nucleation", m: "/ˌnuːkliˈeɪʃən/", zh: "成核", d: "薄膜剛開始生長時，原子聚成穩定小島的過程。", col: "a nucleation layer／nucleation delay", ex: "Poor nucleation on the oxide surface leaves small islands instead of a smooth, continuous metal film.", exZh: "氧化層表面成核不良，只會留下小島，而不是平滑連續的金屬薄膜。", core: true },
    { en: "film stress", m: "/ˈfɪlm ˌstrɛs/", zh: "薄膜應力", d: "薄膜內部的拉伸或壓縮應力，慣例上拉伸為正、壓縮為負。", col: "tensile／compressive film stress", ex: "The film stress changed from tensile to compressive after we raised the bias power during deposition.", exZh: "沉積時提高偏壓功率之後，薄膜應力從拉伸變成壓縮。", core: true },
    { en: "adhesion", m: "/ədˈhiːʒən/", zh: "附著力", d: "薄膜與下方材料黏在一起的強度。", col: "poor adhesion／an adhesion layer", ex: "Copper has poor adhesion to oxide, so we deposit a thin metal layer first to hold it in place.", exZh: "銅對氧化層的附著力差，所以我們先沉積一層薄金屬把它固定住。", core: true },
    { en: "gap fill", m: "/ˈɡæp ˌfɪl/", zh: "填溝、填孔", d: "把材料填進窄溝槽或孔洞，且不留空洞。", col: "void-free gap fill／gap-fill capability", ex: "The new recipe achieves complete gap fill in trenches that are five times as deep as they are wide.", exZh: "新配方在深度是寬度五倍的溝槽裡，也能做到完全填滿。", core: true },
    { en: "void", m: "/vɔɪd/", zh: "空洞", d: "填充材料內部沒有材料的空腔，會提高電阻並降低可靠度。", col: "a void inside the via／void formation", ex: "A small void inside the via may pass the first test but open up later under high current.", exZh: "導通孔裡的小空洞可能通過第一次測試，之後卻在大電流下斷開。", core: true },
    { en: "grain boundary", m: "/ˈɡreɪn ˌbaʊndəri/", zh: "晶界", d: "兩個方向不同的晶粒相接的介面，會散射電子。", col: "grain boundary scattering", ex: "Electrons may bounce back at a grain boundary, so a film with tiny grains has a higher resistance.", exZh: "電子碰到晶界可能會彈回來，所以晶粒細小的薄膜電阻較高。", core: true },
    { en: "resistivity", m: "/ˌriːzɪˈstɪvəti/", zh: "電阻率", d: "材料阻擋電流的能力，常用單位 µΩ·cm，與形狀分開看。", col: "bulk resistivity／effective resistivity", ex: "The resistivity of copper rises sharply once the line becomes narrower than about forty nanometers.", exZh: "銅線寬度小於約四十奈米之後，電阻率會急遽上升。", core: true },
    { en: "removal rate", m: "/rɪˈmuːvəl ˌreɪt/", zh: "移除速率", d: "研磨時單位時間磨掉的厚度，常用 nm/min。", col: "copper removal rate／a removal rate profile", ex: "The removal rate dropped by twenty percent because the polishing pad had become smooth and could not hold the slurry.", exZh: "移除速率掉了百分之二十，因為研磨墊變得光滑，留不住研磨液。", core: true },
    { en: "erosion", m: "/ɪˈroʊʒən/", zh: "侵蝕（密集區變薄）", d: "密集圖形區的介電層與金屬一起被磨低的現象。", col: "oxide erosion／array erosion", ex: "Erosion in the dense array makes the lines thinner there than in the open area next to it.", exZh: "密集陣列區的侵蝕，讓那裡的線比旁邊空曠區的更薄。", core: true },
    { en: "line resistance", m: "/ˈlaɪn rɪˌzɪstəns/", zh: "導線電阻", d: "一段導線的電阻，由電阻率、長度與截面積決定。", col: "line resistance per micron", ex: "We measured the line resistance on fifty sites and found that the edge dies were ten percent higher.", exZh: "我們在五十個位置量測導線電阻，發現邊緣晶粒高了百分之十。", core: true },
    { en: "air gap", m: "/ˈɛr ˌɡæp/", zh: "氣隙", d: "刻意在導線之間留下的空氣，用來降低電容。", col: "an air-gap interconnect", ex: "An air gap between two metal lines lowers the capacitance, but it also weakens the mechanical support.", exZh: "兩條金屬線之間的氣隙能降低電容，但也削弱了機械支撐。", core: true },
    { en: "etch stop layer", m: "/ˈɛtʃ ˌstɑːp ˌleɪɚ/", zh: "蝕刻停止層", d: "蝕刻很慢的薄層，讓蝕刻停在正確深度。", col: "a thin etch stop layer (ESL)", ex: "The etch stop layer keeps the via from cutting into the metal below when the overlay is slightly off.", exZh: "疊對稍有偏移時，蝕刻停止層能避免導通孔切進下方的金屬。", core: true },
    { en: "surface diffusion", m: "/ˈsɝːfɪs dɪˌfjuːʒən/", zh: "表面擴散", d: "吸附在表面的原子移動，尋找較穩定的位置。", col: "surface diffusion length", ex: "At a higher temperature, faster surface diffusion lets the atoms find better positions and form larger grains.", exZh: "溫度較高時，表面擴散較快，原子能找到更好的位置並形成較大的晶粒。" },
    { en: "sticking coefficient", m: "/ˈstɪkɪŋ ˌkoʊɪˈfɪʃənt/", zh: "附著係數", d: "打到表面的分子留下來的機率，介於 0 與 1。", col: "a low sticking coefficient", ex: "Molecules with a low sticking coefficient bounce many times, so they coat the bottom of a deep hole well.", exZh: "附著係數低的分子會反彈很多次，所以能把深孔底部鍍得很好。" },
    { en: "wafer bow", m: "/ˈweɪfɚ boʊ/", zh: "晶圓翹曲", d: "晶圓中心相對於邊緣的高低差，常因薄膜應力產生。", col: "measure wafer bow／excessive wafer bow", ex: "If the wafer bow is larger than the chuck can handle, the scanner cannot hold the wafer flat.", exZh: "如果晶圓翹曲超過吸盤能處理的範圍，曝光機就無法把晶圓吸平。" },
    { en: "delamination", m: "/diːˌlæmɪˈneɪʃən/", zh: "脫層（剝離）", d: "薄膜從介面分離、掀起。", col: "film delamination during CMP", ex: "We saw delamination at the wafer edge, where a thick film with high stress met a dirty surface.", exZh: "我們在晶圓邊緣看到脫層，那裡的厚膜應力高，表面又不乾淨。" },
    { en: "seam", m: "/siːm/", zh: "接縫", d: "兩側薄膜在中間相遇時留下的弱面。", col: "a center seam／seam opening", ex: "Because the film grows equally from both walls, a seam remains where the two sides meet in the middle.", exZh: "因為薄膜從兩側以相同速度生長，中間相遇處就會留下一道接縫。" },
    { en: "bottom-up fill", m: "/ˌbɑːtəm ˈʌp fɪl/", zh: "由下往上填充", d: "讓溝槽底部長得比側壁和開口快的填充方式。", col: "bottom-up copper fill", ex: "Bottom-up fill closes the trench from the floor, so the opening stays free until the metal reaches the top.", exZh: "由下往上填充從底部開始填，所以開口會一直暢通，直到金屬到達頂部。" },
    { en: "Preston equation", m: "/ˈprɛstən ɪˌkweɪʒən/", zh: "Preston 方程式", d: "移除速率正比於壓力乘以相對速度的經驗式。", col: "according to the Preston equation", ex: "The Preston equation predicts that doubling the pressure will double how fast we polish the film.", exZh: "Preston 方程式預測，壓力加倍會讓薄膜的研磨速度也加倍。" },
    { en: "polishing pad", m: "/ˈpɑːlɪʃɪŋ pæd/", zh: "研磨墊", d: "多孔的高分子墊，帶著研磨液與晶圓摩擦。", col: "a hard polishing pad／pad conditioning", ex: "A hard polishing pad bends less, so it levels the high spots first and leaves a flatter surface.", exZh: "硬的研磨墊變形較小，會先磨掉高點，留下較平的表面。" },
    { en: "liner", m: "/ˈlaɪnɚ/", zh: "襯層", d: "鋪在溝槽內壁、幫助銅附著與填充的薄金屬層。", col: "a cobalt liner／barrier and liner", ex: "The liner helps the copper wet the trench wall, but every nanometer it uses is lost to conduction.", exZh: "襯層幫助銅附著在溝槽壁上，但它占用的每一奈米都不能拿來導電。" },
    { en: "capping layer", m: "/ˈkæpɪŋ ˌleɪɚ/", zh: "覆蓋層", d: "蓋在金屬線上方，擋住擴散並提升可靠度的薄層。", col: "a dielectric capping layer", ex: "A selective capping layer on top of the copper slows atom movement and extends the life of the line.", exZh: "銅線上方的選擇性覆蓋層能減緩原子移動，延長導線的壽命。" },
    { en: "grain growth", m: "/ˈɡreɪn ɡroʊθ/", zh: "晶粒成長", d: "加熱時大晶粒吞掉小晶粒，晶界總量減少。", col: "grain growth during annealing", ex: "The anneal promotes grain growth, which lowers the resistance and makes the copper more stable before polishing.", exZh: "退火促進晶粒成長，讓電阻下降，也讓銅在研磨前更穩定。" },
    { en: "line-to-line capacitance", m: "/ˌlaɪn tə ˈlaɪn kəˈpæsətəns/", zh: "線間電容", d: "同一層相鄰導線之間的電容，間距越小越大。", col: "reduce line-to-line capacitance", ex: "When the spacing shrinks, the line-to-line capacitance rises, and signals on one wire disturb the next.", exZh: "間距縮小時線間電容上升，一條線上的訊號就會干擾旁邊那條。" }
  ],
  parse: [
    {
      src: "Integration report｜銅線電阻異常",
      en: "Compared with the reference wafers, the narrow lines showed a much higher resistance, mainly because the thicker liner left less room for copper and the grains inside the trench stayed small.",
      chunks: [
        { en: "Compared with the reference wafers, ", zh: "和對照晶圓相比", role: "modifier" },
        { en: "the narrow lines ", zh: "窄線", role: "subject" },
        { en: "showed ", zh: "顯示", role: "verb" },
        { en: "a much higher resistance, ", zh: "明顯較高的電阻", role: "object" },
        { en: "mainly because ", zh: "主要因為", role: "connector" },
        { en: "the thicker liner left less room for copper ", zh: "較厚的襯層留給銅的空間變少", role: "modifier" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "the grains inside the trench stayed small.", zh: "溝槽內的晶粒一直很小", role: "modifier" }
      ],
      zh: "和對照晶圓相比，窄線的電阻明顯較高，主要是因為較厚的襯層讓銅的空間變少，而且溝槽內的晶粒一直很小。",
      tip: "Compared with… 開頭時，主詞要和比較對象同類（lines 對 wafers 上的線）。mainly because 表示還有次要原因；如果只有一個原因就用 because。"
    },
    {
      src: "CMP process document｜停止條件說明",
      en: "Polishing should stop as soon as the copper outside the trenches has cleared, since extra polishing time causes dishing in wide lines and erosion in dense arrays, both of which reduce the metal thickness.",
      chunks: [
        { en: "Polishing ", zh: "研磨", role: "subject" },
        { en: "should stop ", zh: "應該停止", role: "verb" },
        { en: "as soon as the copper outside the trenches has cleared, ", zh: "一旦溝槽外的銅清除乾淨", role: "modifier" },
        { en: "since ", zh: "因為", role: "connector" },
        { en: "extra polishing time ", zh: "多餘的研磨時間", role: "subject" },
        { en: "causes ", zh: "會造成", role: "verb" },
        { en: "dishing in wide lines and erosion in dense arrays, ", zh: "寬線的碟陷與密集陣列的侵蝕", role: "object" },
        { en: "both of which reduce the metal thickness.", zh: "兩者都會讓金屬變薄", role: "modifier" }
      ],
      zh: "溝槽外的銅一清除乾淨，研磨就應該停止，因為多餘的研磨時間會造成寬線的碟陷與密集陣列的侵蝕，兩者都會讓金屬變薄。",
      tip: "since 在這裡是「因為」，不是「自從」：後面是現在式的通則。both of which 指前面兩件事 dishing 和 erosion，是製程文件常見的收尾。"
    }
  ],
  dialog: [
    { who: "Leo", en: "Resistance on the first metal layer is up by thirty percent. Is it geometry or material?", zh: "第一層金屬的電阻高了百分之三十。是幾何問題還是材料問題？" },
    { who: "Mia", en: "Both, I think. The trench is two nanometers narrower, and the resistivity went up as well.", zh: "我想兩者都有。溝槽窄了兩奈米，電阻率也上升了。" },
    { who: "Leo", en: "How did you separate the two?", zh: "你怎麼把兩者分開的？" },
    { who: "Mia", en: "I took the copper area from the cross section and calculated the rest. The grains look very small, so each electron meets more grain boundaries.", zh: "我從截面量出銅的面積，再算剩下的部分。晶粒看起來很小，所以電子會遇到更多晶界。" },
    { who: "Leo", en: "What about gap fill? A void would also raise the line resistance.", zh: "那填孔呢？空洞也會讓導線電阻升高。" },
    { who: "Mia", en: "We checked twenty lines and found no voids, only a faint seam in two of them.", zh: "我們檢查了二十條線，沒有空洞，只有兩條有淡淡的接縫。" },
    { who: "Leo", en: "Okay. And the polish? The dense area looks thinner to me.", zh: "好。那研磨呢？我覺得密集區看起來比較薄。" },
    { who: "Mia", en: "Yes, that's erosion. The removal rate was a little high after the pad change.", zh: "對，那是侵蝕。換過研磨墊之後，移除速率有點偏高。" },
    { who: "Leo", en: "So we have three small causes, not one big one. Which one do we fix first?", zh: "所以是三個小原因，不是一個大原因。先修哪一個？" },
    { who: "Mia", en: "The polish time, because it's the fastest to change. Then I'd try a longer anneal for larger grains.", zh: "先改研磨時間，因為改起來最快。接著我想試更長的退火，讓晶粒變大。" }
  ],
  drill: [
    { s: "The metal first forms small islands during ____.", a: ["nucleation"], zh: "金屬在成核階段先形成小島。", hint: "和 nucleus（核）同字根" },
    { s: "A film with tensile ____ pulls the wafer edges upward.", a: ["stress"], zh: "帶拉伸應力的薄膜會把晶圓邊緣往上拉。", hint: "也有「壓力大」的意思" },
    { s: "The tape test showed that the film has poor ____.", a: ["adhesion"], zh: "膠帶測試顯示這層薄膜的附著力很差。", hint: "adhesive tape 的名詞形" },
    { s: "The opening closed too early and left a ____ inside the trench.", a: ["void"], zh: "開口太早封住，在溝槽裡留下一個空洞。", hint: "四個字母，指「空的地方」" },
    { s: "According to the Preston equation, more pressure gives a higher removal ____.", a: ["rate"], zh: "依照 Preston 方程式，壓力越大，移除速率越高。", hint: "單位時間的量" },
    { s: "Over-polishing the dense array causes ____ of the oxide between the lines.", a: ["erosion"], zh: "密集陣列過度研磨，會造成線間氧化層的侵蝕。", hint: "地理課講河流沖刷也用這個字" },
    { s: "Copper ____ goes up when the line gets very narrow.", a: ["resistivity"], zh: "線變得很窄時，銅的電阻率會上升。", hint: "是材料性質，不是整條線的電阻" },
    { s: "An air ____ has the lowest dielectric constant between two wires.", a: ["gap"], zh: "兩條導線之間，氣隙的介電常數最低。", hint: "月台和車廂之間的「間隙」" },
    { s: "The via etch lands safely on the etch ____ layer.", a: ["stop"], zh: "導通孔蝕刻安全地停在蝕刻停止層上。", hint: "go 的相反" },
    { s: "Electrons scatter at every grain ____ in the metal.", a: ["boundary"], zh: "電子在金屬的每一個晶界都會散射。", hint: "「邊界」，用單數" }
  ],
  practice: {
    intro: "以下的係數、尺寸與電阻率都是練習用數字，不代表特定產品。注意每一題的單位換算。",
    items: [
      { q: "CMP 的 Preston 係數 $K_p=1.2\\times10^{-13}$ Pa⁻¹，下壓力 20 kPa，相對速度 1.0 m/s。移除速率是多少 nm/min？", a: 144, tol: 2, hint: "$\\mathrm{RR}=K_pPV$ 算出來是 m/s，再換成 nm/min。", explain: "$1.2\\times10^{-13}\\times2.0\\times10^{4}\\times1.0=2.4\\times10^{-9}$ m/s＝2.4 nm/s；乘以 60 得 144 nm/min。" },
      { q: "溝槽寬 20 nm、深 40 nm，兩側與底部各鋪 2 nm 不導電的阻障層，其餘填滿銅。銅的電阻率取 5 µΩ·cm，導線長 10 µm，電阻是多少 Ω？", a: 822, tol: 8, hint: "銅的寬度要扣兩側，深度只扣底部。5 µΩ·cm＝$5\\times10^{-8}$ Ω·m。", explain: "銅截面＝$(20-4)\\times(40-2)=608$ nm²＝$6.08\\times10^{-16}$ m²。$R=5\\times10^{-8}\\times10\\times10^{-6}/6.08\\times10^{-16}\\approx822$ Ω。若整個溝槽都是銅是 625 Ω，阻障層讓電阻多了約 32%。" },
      { q: "775 µm 厚的矽晶圓鍍上 500 nm 薄膜後，曲率半徑變成 100 m（原本是平的，薄膜面凹）。取矽的 $E_s/(1-\\nu_s)=180$ GPa，用 Stoney 式算薄膜應力是多少 MPa？（拉伸為正）", a: 360, tol: 5, hint: "$\\sigma_f=\\dfrac{E_s}{1-\\nu_s}\\cdot\\dfrac{t_s^2}{6\\,t_fR}$，長度全部換成 m。", explain: "$180\\times10^9\\times(775\\times10^{-6})^2=1.081\\times10^5$；$6\\times500\\times10^{-9}\\times100=3.0\\times10^{-4}$；相除得 $3.60\\times10^8$ Pa＝+360 MPa。薄膜面凹代表拉伸，取正號。" },
      { q: "兩條線間距 20 nm，中間是氣隙：兩側各有 3 nm、介電常數 4 的保護層，中央 14 nm 是空氣（介電常數 1）。用平行板串聯模型，等效介電常數是多少？", a: 1.29, tol: 0.02, hint: "串聯時，$\\dfrac{s}{k_{\\mathrm{eff}}}=\\sum\\dfrac{t_i}{k_i}$。", explain: "$\\sum t_i/k_i=6/4+14/1=15.5$ nm；$k_{\\mathrm{eff}}=20/15.5\\approx1.29$。和整段填 $k=2.8$ 的介電層相比，理想上少 54%；實際還有上下方的邊緣電場，改善會小得多。" }
    ]
  },
  notes: [
    { h: "薄膜不是一開始就連續", b: R`<p>原子落到表面後會先移動一段距離，這叫 <b>surface diffusion</b>；遇到其他原子聚在一起，形成穩定的小島，就是 <b>nucleation</b>。小島長大、相連，才變成連續薄膜。兩個島方向不同，相接處就留下 <b>grain boundary</b>。</p><p>成核密度高，膜在很薄時就能連續；密度低，要長得厚才會連成一片，還會留下針孔。所以常先沉積一層薄的成核層，再換條件快速長厚。例如接點的鎢，做法就是先長成核層，再長主體（<a href="https://patents.google.com/patent/US8975184B2/en" target="_blank" rel="noopener">專利說明，2015</a>）。</p><p>另一個關鍵是 <b>sticking coefficient</b>：分子每次碰到表面留下來的機率。接近 1 時，碰到就黏，開口厚、底部薄；很低時會反彈多次，深孔底部也鍍得到。常見誤解是「黏得越牢越好」。對覆蓋深孔來說，機率低反而有利；這和 <b>adhesion</b>（附著力，膜長好之後黏得牢不牢）是兩回事。</p>` },
    { h: "薄膜應力：正負號與晶圓往哪彎", b: R`<p><b>film stress</b> 的慣例是<b>拉伸為正、壓縮為負</b>，單位 MPa 或 GPa。拉伸（tensile）的薄膜想縮短，把晶圓拉成薄膜面凹的碗形；壓縮（compressive）的薄膜想伸長，晶圓變成薄膜面凸的拱形。<b>wafer bow</b> 儀器的正負號各家定義不同，看數字前先確認。</p><p>應力有兩個來源：熱膨脹係數不同（降溫時產生），以及生長過程本身。小島相連時會產生拉伸應力，之後原子擠進晶界又會往壓縮方向走。</p><p>量法是比較鍍膜前後的曲率，代入 Stoney 式 $\sigma_f=\dfrac{E_st_s^2}{6(1-\nu_s)t_f}\cdot\dfrac1R$：$E_s$、$\nu_s$ 是<b>基板</b>的楊氏模數與蒲松比，$t_s$、$t_f$ 是基板與薄膜厚度，$R$ 是薄膜造成的曲率半徑（晶圓原本就有彎曲時，$1/R$ 要用鍍膜前後的差）。條件是薄膜遠比基板薄，而且應力均勻。它不需要知道薄膜的楊氏模數，這是好用之處。</p><p>薄膜裡存的彈性能，每單位面積是 $\sigma_f^2t_f(1-\nu_f)/E_f$，超過介面能承受的程度就會 <b>delamination</b>。應力加倍，驅動力變 4 倍；厚度加倍，驅動力變 2 倍。所以同樣的應力，薄的時候沒事，長厚就掀起來。</p>` },
    { h: "填孔：從哪裡長，決定有沒有空洞", b: R`<p><b>gap fill</b> 的結果取決於各處的生長速度：</p><table><tr><th>哪裡長得快</th><th>結果</th></tr><tr><td>開口最快</td><td>開口先封住，裡面留下 <b>void</b></td></tr><tr><td>各處一樣快</td><td>兩側在中間相遇，留下 <b>seam</b></td></tr><tr><td>底部最快</td><td><b>bottom-up fill</b>，由下往上填滿</td></tr></table><p>銅電鍍靠添加劑做到第三種。抑制劑讓平坦處長得慢；加速劑留在銅表面，溝槽底部的凹面越縮越小，加速劑就越濃，底部因此越長越快（<a href="https://www.nist.gov/publications/superconformal-film-growth" target="_blank" rel="noopener">NIST，2002</a>）。</p><p>void 會減少導電截面，通電後空位也容易聚集在那裡，造成可靠度問題。seam 剛做好時電阻可能正常，但後面的研磨液或蝕刻液會沿著它滲進去，把它挖開。常見誤解是「測得到導通就代表填滿」：小空洞不會讓電路立刻斷開，要看截面或做可靠度測試才知道。</p>` },
    { h: "CMP：Preston 式與兩種磨過頭", b: R`<p><b>Preston equation</b> 是經驗式：$\mathrm{RR}=K_pPV$。RR 是 <b>removal rate</b>（m/s），$P$ 是下壓力（Pa），$V$ 是晶圓與 <b>polishing pad</b> 的相對速度（m/s）。兩邊單位相消，$K_p$ 的單位是 Pa⁻¹，也就是 m²/N，它把研磨液化學、研磨粒、墊子與材料硬度全包在裡面。</p><p>限制：壓力或速度很低時不一定通過原點，速度太高時研磨液可能把晶圓托起來，也會偏離直線。提高壓力雖快，墊子會變形並壓進低處，平坦度反而變差。</p><p>停得太晚會出現兩種損失。<b>dishing</b> 是<b>寬金屬線</b>中央凹下去，像盤子；<b>erosion</b> 是<b>密集區</b>的介電層連同金屬一起變薄。兩者都讓線變薄、電阻上升，也讓下一層微影的表面高低不平。硬的墊子能減輕，但容易刮傷；另一個方法是在空曠處加虛擬圖形，讓整片的密度接近。</p>` },
    { h: "銅線變細，電阻率自己會上升", b: R`<p>塊材銅在室溫的 <b>resistivity</b> 約 1.7 µΩ·cm，電子平均自由徑約 39 nm（<a href="https://link.aps.org/accepted/10.1103/PhysRevB.84.235423" target="_blank" rel="noopener">Phys. Rev. B，2011</a>）。線寬接近這個距離時，電子還沒走完一段自由路程就撞到邊界，電阻率上升，稱為尺寸效應。</p><p>兩個機制：<b>表面散射</b>，電子撞到線的側壁與上下介面；<b>晶界散射</b>，電子撞到 grain boundary。薄膜的一階近似把兩者相加：</p><p>$\dfrac{\rho}{\rho_0}\approx1+\dfrac38(1-p)\dfrac{\lambda}{d}+\dfrac32\cdot\dfrac{\lambda}{D}\cdot\dfrac{R_g}{1-R_g}$</p><p>$\lambda$ 是平均自由徑，$d$ 是膜厚，$D$ 是晶粒大小（單位都是 nm）；$p$ 是表面鏡面反射的比例，$R_g$ 是晶界反射係數，都介於 0 與 1。取 $d=D=40$ nm、$p=0$、$R_g=0.3$，得到約 2 倍。這個式子只在 $d$ 大於 $\lambda$ 時夠準，更窄的線會低估。</p><p>哪個機制為主，要看晶粒大小與介面，文獻並沒有一致結論。退火讓 <b>grain growth</b> 發生，可以降低晶界的部分，但溝槽寬度會限制晶粒能長多大。</p>` },
    { h: "導線電阻：銅的空間被誰占走", b: R`<p><b>line resistance</b> 是 $R=\rho L/(wh)$。線寬縮小時有兩件事同時發生：電阻率 $\rho$ 上升，導電截面又比溝槽本身的截面小。</p><p>銅會擴散進介電層，所以要先鋪阻障層，再鋪 <b>liner</b> 幫助銅附著與填充。這兩層的電阻率高得多，幾乎不幫忙導電，厚度又難以跟著線寬等比例變薄。溝槽 20 nm 寬、40 nm 深，兩側與底部各 2 nm，銅的截面只剩 76%，電阻多約 32%。</p><p>回到開頭的問題：寬度減半，如果深度也跟著縮小、電阻率上升、襯層占比又變大，三個倍數乘起來就可能到 5 倍。</p><p>銅線上方還有 <b>capping layer</b>，擋住銅往上擴散，也減少銅原子沿上表面移動，延長壽命。易混淆的地方：liner 鋪在溝槽<b>裡面</b>，capping layer 蓋在<b>上面</b>。說「resistance」時指整條線，單位 Ω；說「resistivity」時指材料，單位 µΩ·cm，兩個字不能互換。</p>` },
    { h: "電容：氣隙的好處與代價", b: R`<p>訊號延遲看 R 乘 C。相鄰兩條線像平行板電容，每單位長度的 <b>line-to-line capacitance</b> 約是 $\varepsilon_0kh/s$：$k$ 是介電常數（沒有單位），$h$ 是線高，$s$ 是間距。取 $k=3$、$h=40$ nm、$s=20$ nm，約 53 aF/µm。這只算正對的側面，實際還有上下方的邊緣電場。</p><p>$s$ 縮小，C 就上升，只能降低 $k$。空氣的 $k$ 約是 1，是能用的最低值，所以有人刻意在線間留 <b>air gap</b>。它和填孔的 void 外觀相似，差別在於一個是設計出來的，位置與大小受控；一個是缺陷。</p><p>代價有三個：機械支撐變弱，研磨和封裝時較容易壞；散熱變差；導通孔若稍微對偏，可能掉進氣隙。因此通常只用在電容最關鍵的幾層。</p><p><b>etch stop layer</b> 是另一個電容來源。它讓導通孔蝕刻停在正確深度，材料必須和介電層有高選擇比，但這類材料的 $k$ 通常較高，所以會盡量做薄。越薄越省電容，也越容易被打穿，這是整合時要反覆調整的地方。</p>` },
    { h: "英文用法：拆解原因、比較幅度", b: R`<p>整合問題常有好幾個原因，下面的說法能分出主次：</p><ul><li><i>mainly because…</i>（主要因為）、<i>partly because…</i>（部分因為）、<i>A accounts for about two thirds of the increase.</i>（A 占增幅約三分之二）</li><li><i>X has little effect on Y.</i>（影響很小，否定語氣）和 <i>X has a little effect</i>（有一點影響）只差一個 a，意思不同。</li><li>比較倍數：<i>twice as high as</i>、<i>2.5 times the bulk value</i> 最清楚。避免 <i>2.5 times higher than</i>，有人會理解成 3.5 倍。</li></ul><p>描述幾何用 <i>wide</i>／<i>narrow</i>（寬窄）、<i>thick</i>／<i>thin</i>（厚薄）、<i>tall</i>／<i>short</i>（高矮）、<i>deep</i>／<i>shallow</i>（深淺）。導線「變細」通常說 <i>narrower</i>，不說 <i>thinner</i>，因為 thinner 是變薄。</p><p>易混淆字：<b>bow</b> 當「翹曲」唸 /boʊ/。<b>seam</b> 和 <b>seem</b> 同音，寫報告時別打錯。<b>erosion</b>（密集區磨低）和 <b>corrosion</b>（化學腐蝕）只差幾個字母，成因完全不同。</p>` }
  ],
  quiz: [
    { q: "A film pulls the wafer into a bowl shape that is concave on the film side. The film stress is ____.", o: ["tensile, usually written as positive", "tensile, usually written as negative", "compressive, usually written as positive", "compressive, usually written as negative"], a: 0, w: "拉伸的薄膜想縮短，把薄膜面拉凹；慣例上拉伸取正號、壓縮取負號。" },
    { q: "Preston 係數 $K_p$ 的單位應該是哪一個？", o: ["m/s", "Pa·s", "N/m²", "Pa⁻¹（即 m²/N）"], a: 3, w: "$\\mathrm{RR}$ 是 m/s，$PV$ 是 Pa·m/s，相除得到 Pa⁻¹，也就是 m²/N。N/m² 是壓力的單位。" },
    { q: "If the film grows at the same speed on both walls of a trench, what is most likely left in the middle?", o: ["A large void near the bottom", "A seam where the two sides meet", "A layer of copper oxide", "A region of severe dishing"], a: 1, w: "各處等速生長時，兩側在中間相遇形成 seam。開口長得比較快，才會提早封口留下 void。dishing 是研磨造成的。" },
    { q: "研磨後，寬 50 µm 的銅墊中央比邊緣低，密集細線區正常。這叫什麼？", o: ["erosion", "delamination", "dishing", "nucleation"], a: 2, w: "寬金屬中央凹陷是 dishing。erosion 是密集區的介電層與金屬一起變薄；delamination 是薄膜剝離。" },
    { q: "Why does copper resistivity rise in a 20 nm wide line?", o: ["The copper atoms carry less charge", "The liner makes the line longer", "The electric field becomes too weak", "Electrons hit walls and grain boundaries more often"], a: 3, w: "線寬小於約 39 nm 的平均自由徑，表面散射與晶界散射都增加。襯層會減少截面、提高電阻，但不是電阻率上升的原因。" },
    { q: "深孔要從上到下鍍得均勻，前驅物的附著係數（sticking coefficient）應該如何？", o: ["低，分子能反彈多次到達底部", "高，分子一碰到表面就留下", "剛好等於 1，沒有任何反彈", "和附著力相同，越高越好"], a: 0, w: "機率低時分子會在孔裡反彈多次，底部也分得到。它描述的是一次碰撞留下的機率，和長好之後的附著力（adhesion）無關。" },
    { q: "Which statement about air gaps is correct?", o: ["They raise the capacitance but improve heat flow", "They are defects caused by poor gap fill", "They lower the capacitance but weaken the structure", "They replace the liner to reduce resistance"], a: 2, w: "空氣的介電常數約 1，能降低線間電容；代價是機械支撐與散熱變差。它是刻意設計的，和填孔不良的 void 不同。" },
    { q: "“Liner thickness has little effect on this wide line.” 這句話的意思是？", o: ["襯層讓寬線變得很薄", "襯層厚度對寬線幾乎沒影響", "襯層厚度對寬線有一點影響", "寬線的襯層做得比較薄"], a: 1, w: "little 沒有 a，語氣接近否定，表示幾乎沒有影響；a little 才是有一點。寬線的截面大，襯層占的比例很小。" }
  ],
  next: "電阻、線寬、膜厚都要量得準，才談得上改善。下一集看 CD-SEM、橢偏儀和實驗設計，學會用數據判斷差異是真的還是雜訊。",
  refs: [
    { t: "DoITPoMS（University of Cambridge）：The Stoney Equation（曲率與薄膜應力、正負號慣例，2026 年查閱）", url: "https://doitpoms.ac.uk/tlplib/coating_mechanics/stoney.php" },
    { t: "Chason 等人：Origins of Residual Stress in Polycrystalline Thin Films（小島相連產生拉伸、晶界產生壓縮應力，2012）", url: "https://www.osti.gov/servlets/purl/1116818" },
    { t: "Chawla 等人：Electron scattering at surfaces and grain boundaries in Cu thin films and wires, Phys. Rev. B 84, 235423（平均自由徑 39 nm、一階近似式，2011）", url: "https://link.aps.org/accepted/10.1103/PhysRevB.84.235423" },
    { t: "Milosevic、Gall：Copper Interconnects, Surface State Engineering to Facilitate Specular Electron Scattering（銅線尺寸效應，2019）", url: "https://par.nsf.gov/servlets/purl/10100609" },
    { t: "nanoHUB／Purdue ECE 695Q L48：CMP 講義（Preston 式、dishing 與 erosion 定義、研磨墊硬度，2016）", url: "https://nanohub.org/resources/25347/download/2016.04.25-ECE695Q-L48.pdf" },
    { t: "MIT CMP 論文第 3 部分（Preston 常數單位 m²/N 與壓力、速度範圍，2026 年查閱）", url: "https://mit.edu/cmp/publications/thesis/jiunyulai/ch3.pdf" },
    { t: "NIST：Superconformal Film Growth（加速劑在凹面濃縮，形成由下往上填充，2002）", url: "https://www.nist.gov/publications/superconformal-film-growth" },
    { t: "US8975184B2：tungsten contact fill（鎢成核層與主體層，2015）", url: "https://patents.google.com/patent/US8975184B2/en" }
  ]
},
// ---------------------------------------------------------- a09
{
  no: 9, id: "a09", phase: 4, tier: "量測｜數據可不可信",
  title: "量測、實驗設計與統計",
  hook: "新配方讓線寬少了 0.4 nm。這是製程真的變了，還是量具自己在晃？",
  goals: [
    "能依想知道的量（線寬、膜厚、成分、摻雜、片電阻），選出合適的量測工具並說出它的限制",
    "能算出 gauge R&R 比例、二水準因子實驗的主效應與交互作用，以及平均值的 95% 信賴區間",
    "能用英文說出「差異有沒有統計顯著、實際上重不重要」，並正確解釋 p-value"
  ],
  tags: "CD-SEM、橢圓偏光、TEM、XRD、SIMS、四點探針、gauge R&R、DOE、信賴區間、p 值、抽樣、R2R",
  formula: R`\sigma_{\mathrm{total}}^2=\sigma_{\mathrm{process}}^2+\sigma_{\mathrm{gauge}}^2,\qquad \bar{x}\pm t_{\alpha/2,\,n-1}\,\frac{s}{\sqrt{n}}`,
  pre: [
    { q: "同一片晶圓、同一個位置，連續量十次，十個數字不完全一樣。這個變動叫什麼？", a: "重複性（repeatability）。換人、換機台或換日期所增加的變動，則叫再現性（reproducibility）。" },
    { q: "做兩組比較得到 p = 0.03，能不能說「新配方沒有效果的機率是 3%」？", a: "不能。p 值是「假設真的沒有差異時，得到這麼大或更大差異的機率」，不是假設為真或為假的機率。" },
    { q: "想知道源極裡的硼濃度隨深度怎麼變，該用哪一種量測？", a: "SIMS（二次離子質譜）。它邊濺射邊分析，能給出濃度對深度的曲線，但會破壞樣品。" }
  ],
  terms: [
    { en: "CD-SEM", m: "/ˌsiː diː ˈsɛm/", say: "C D sem", zh: "關鍵尺寸掃描式電子顯微鏡", d: "用低能量電子束從上方掃描，自動量測線寬與孔徑的機台。", col: "CD-SEM measurement／CD-SEM recipe", ex: "The CD-SEM reports a mean line width of 18.2 nm, but it cannot see the undercut below the top edge.", exZh: "CD-SEM 量到的平均線寬是 18.2 nm，但它看不到上緣底下的側向內切。", core: true },
    { en: "ellipsometry", m: "/ɪˌlɪpˈsɑːmətri/", zh: "橢圓偏光術", d: "量反射光偏振的改變，再用光學模型反推膜厚與折射率。", col: "spectroscopic ellipsometry／fit the ellipsometry data", ex: "We use ellipsometry to monitor oxide thickness inline because it is fast, non-contact, and does not damage the wafer.", exZh: "我們用橢圓偏光術在線上監控氧化層厚度，因為它快速、不接觸，也不會損傷晶圓。", core: true },
    { en: "transmission electron microscopy", m: "/trænzˈmɪʃən ɪˈlɛktrɑːn maɪˈkrɑːskəpi/", zh: "穿透式電子顯微術（TEM）", d: "讓電子束穿過極薄的切片，得到接近原子尺度的剖面影像。", col: "a cross-sectional TEM image／prepare a TEM lamella", ex: "Transmission electron microscopy confirmed a 0.7 nm interfacial layer, although the sample covered only one device on one wafer.", exZh: "穿透式電子顯微術證實有一層 0.7 nm 的介面層，不過樣品只涵蓋一片晶圓上的一個元件。", core: true },
    { en: "X-ray diffraction", m: "/ˈɛks reɪ dɪˈfrækʃən/", zh: "X 光繞射（XRD）", d: "由繞射峰的角度求晶格間距，判斷晶相、應變與磊晶品質。", col: "an X-ray diffraction peak／high-resolution XRD", ex: "The X-ray diffraction peak shifted to a lower angle, which indicates a larger lattice spacing in the germanium-rich film.", exZh: "X 光繞射峰往低角度移動，表示鍺含量高的薄膜晶格間距較大。", core: true },
    { en: "secondary ion mass spectrometry", m: "/ˈsɛkənˌdɛri ˈaɪən mæs spɛkˈtrɑːmətri/", zh: "二次離子質譜術（SIMS）", d: "用離子束濺射表面並分析彈出的離子，得到微量元素的深度分布。", col: "a SIMS depth profile／quantify with a SIMS standard", ex: "Secondary ion mass spectrometry shows that the boron profile is about 3 nm deeper after the longer spike anneal.", exZh: "二次離子質譜顯示，尖峰退火時間拉長之後，硼的分布深了約 3 nm。", core: true },
    { en: "four-point probe", m: "/ˌfɔːr pɔɪnt ˈproʊb/", zh: "四點探針", d: "外側兩針通電流、內側兩針量電壓，排除接觸電阻的片電阻量測。", col: "a four-point probe map／four-point probe resistivity", ex: "A four-point probe removes most of the contact resistance error because the voltage pins carry almost no current.", exZh: "四點探針能排除大部分的接觸電阻誤差，因為量電壓的探針幾乎沒有電流通過。", core: true },
    { en: "gauge repeatability and reproducibility", m: "/ɡeɪdʒ rɪˌpiːtəˈbɪləti ænd ˌriːprəˌduːsəˈbɪləti/", zh: "量具重複性與再現性（gauge R&R）", d: "評估總變異裡有多少來自量測系統本身的研究。", col: "run a gauge R&R study／pass gauge R&R", ex: "Before we compare the two recipes, the gauge repeatability and reproducibility study must show that the tool can resolve this difference.", exZh: "在比較兩個配方之前，量具重複性與再現性研究必須先證明機台分辨得出這個差異。", core: true },
    { en: "design of experiments", m: "/dɪˌzaɪn əv ɪkˈspɛrəmənts/", zh: "實驗設計（DOE）", d: "有計畫地同時改變多個因子，用較少次數估計各自與交互的影響。", col: "run a DOE／a two-level design of experiments", ex: "A design of experiments with eight runs told us more than twenty runs of changing one factor at a time.", exZh: "一組八次的實驗設計，比一次只改一個因子的二十次實驗告訴我們更多。", core: true },
    { en: "confidence interval", m: "/ˈkɑːnfədəns ˌɪntɚvəl/", zh: "信賴區間", d: "用樣本算出的範圍；同樣的做法重複多次，有固定比例會涵蓋真值。", col: "a 95% confidence interval／a wide confidence interval", ex: "The 95% confidence interval for the mean shift runs from 0.1 to 0.7 nm, so the direction is clear but the size is not.", exZh: "平均偏移量的 95% 信賴區間是 0.1 到 0.7 nm，所以方向明確，大小還不確定。", core: true },
    { en: "statistical significance", m: "/stəˌtɪstɪkəl sɪɡˈnɪfɪkəns/", zh: "統計顯著性", d: "數據和「沒有差異」的假設不相容到超過事先訂好的門檻。", col: "reach statistical significance／test for statistical significance", ex: "With ten thousand dies per split, even a trivial change can reach statistical significance without having any practical importance.", exZh: "每組有一萬顆晶粒時，再小的改變也可能達到統計顯著，實務上卻毫無重要性。", core: true },
    { en: "sampling plan", m: "/ˈsæmplɪŋ ˌplæn/", zh: "抽樣計畫", d: "規定抽幾批、幾片、哪些位置，以及合格與否的判定條件。", col: "a five-wafer sampling plan／tighten the sampling plan", ex: "Our current sampling plan measures nine sites on two wafers per lot, so an edge-only problem may go unnoticed.", exZh: "我們目前的抽樣計畫是每批兩片、每片量九點，所以只發生在邊緣的問題可能不會被發現。", core: true },
    { en: "run-to-run control", m: "/ˌrʌn tə ˌrʌn kənˈtroʊl/", zh: "批次間控制（R2R）", d: "依上一批的量測結果，自動修正下一批的配方參數。", col: "a run-to-run controller／enable run-to-run control", ex: "Run-to-run control lengthens the polish time by a few seconds as the pad wears out and the removal rate drops.", exZh: "研磨墊磨耗、移除率下降時，批次間控制會把研磨時間拉長幾秒。", core: true },
    { en: "scatterometry", m: "/ˌskætəˈrɑːmətri/", zh: "散射量測術（OCD）", d: "量週期結構的反射光譜，用模型反推線寬、高度與側壁角。", col: "scatterometry target／optical critical dimension (OCD)", ex: "Scatterometry gives us the sidewall angle as well as the line width, but only on a dedicated periodic target.", exZh: "散射量測除了線寬還能給出側壁角，但只能在專用的週期性標靶上量。" },
    { en: "X-ray photoelectron spectroscopy", m: "/ˈɛks reɪ ˌfoʊtoʊɪˈlɛktrɑːn spɛkˈtrɑːskəpi/", zh: "X 光光電子能譜術（XPS）", d: "由 X 光打出的電子能量，判斷表面幾奈米內的元素與鍵結狀態。", col: "an XPS spectrum／the binding energy shift", ex: "X-ray photoelectron spectroscopy found a thin layer of titanium oxide on the surface, which explains the high contact resistance.", exZh: "X 光光電子能譜發現表面有一層薄薄的氧化鈦，這解釋了接觸電阻為什麼偏高。" },
    { en: "atomic force microscopy", m: "/əˈtɑːmɪk fɔːrs maɪˈkrɑːskəpi/", zh: "原子力顯微術（AFM）", d: "用極細的探針掃過表面，量出高低起伏與粗糙度。", col: "AFM roughness／a 1 µm by 1 µm AFM scan", ex: "Atomic force microscopy measured a surface roughness of 0.2 nm after polishing, down from 0.9 nm before the process change.", exZh: "原子力顯微術量到研磨後的表面粗糙度是 0.2 nm，製程變更前是 0.9 nm。" },
    { en: "sheet resistance", m: "/ʃiːt rɪˈzɪstəns/", zh: "片電阻", d: "正方形薄膜的電阻，等於電阻率除以膜厚，單位 Ω/□。", col: "ohms per square／a sheet resistance map", ex: "Sheet resistance went up by eight percent across the wafer, so either the film is thinner or its resistivity has changed.", exZh: "整片晶圓的片電阻上升 8%，所以不是膜變薄，就是電阻率變了。" },
    { en: "standard deviation", m: "/ˈstændɚd ˌdiːviˈeɪʃən/", zh: "標準差", d: "描述數據離平均值多分散的量，單位和原始數據相同。", col: "a standard deviation of 0.8 nm／within one standard deviation", ex: "The mean did not move, but the standard deviation doubled, which means the process is on target and less stable.", exZh: "平均值沒有動，標準差卻變成兩倍，代表製程仍在目標上，但變得不穩定。" },
    { en: "null hypothesis", m: "/nʌl haɪˈpɑːθəsɪs/", zh: "虛無假設", d: "檢定時先假設成立、等著被數據反駁的說法，通常是「沒有差異」。", col: "reject the null hypothesis／fail to reject the null hypothesis", ex: "Our null hypothesis is that both chambers etch at the same rate, and the data do not give us enough reason to reject it.", exZh: "我們的虛無假設是兩個腔體蝕刻率相同，而數據不足以讓我們拒絕它。" },
    { en: "p-value", m: "/ˈpiː ˌvæljuː/", zh: "p 值", d: "假設虛無假設成立時，得到這麼極端或更極端結果的機率。", col: "a p-value of 0.03／report the exact p-value", ex: "A p-value of 0.03 does not tell you the probability that the new recipe works; it assumes there is no real difference.", exZh: "p 值 0.03 並沒有告訴你新配方有效的機率；它的前提是兩者其實沒有差異。" },
    { en: "main effect", m: "/meɪn ɪˈfɛkt/", zh: "主效應", d: "一個因子從低水準換到高水準時，反應值的平均改變量。", col: "the main effect of pressure／a main effect plot", ex: "The main effect of RF power is thirty nanometers per minute, which is larger than the effect of any other factor.", exZh: "射頻功率的主效應是每分鐘 30 奈米，大於其他任何因子的效應。" },
    { en: "interaction effect", m: "/ˌɪntɚˈækʃən ɪˈfɛkt/", zh: "交互作用（效應）", d: "一個因子的影響大小，隨另一個因子的水準而改變。", col: "a two-factor interaction effect／a strong interaction effect", ex: "Because of the interaction effect, raising the temperature helps a lot at high power but makes little difference at low power.", exZh: "因為有交互作用，升溫在高功率時幫助很大，在低功率時幾乎沒差。" },
    { en: "factorial design", m: "/fækˈtɔːriəl dɪˈzaɪn/", zh: "因子設計", d: "把各因子的各水準全部（或挑一部分）組合起來做實驗。", col: "a full factorial design／a two-level factorial design", ex: "A full factorial design with three factors at two levels needs eight runs, not counting the replicates or the center points.", exZh: "三個因子、兩個水準的全因子設計需要八次實驗，不含重複與中心點。" },
    { en: "response surface", m: "/rɪˈspɑːns ˌsɝːfəs/", zh: "反應曲面", d: "用含平方項的模型描述反應值與因子的關係，用來找最佳點。", col: "a response surface model／response surface methodology", ex: "Once the screening is done, we fit a response surface to find the pressure and power that give the best uniformity.", exZh: "篩選完因子之後，我們擬合反應曲面，找出均勻度最好的壓力與功率。" },
    { en: "feed-forward control", m: "/ˌfiːd ˈfɔːrwɚd kənˈtroʊl/", zh: "前饋控制", d: "用前一站的量測值，先調整同一批貨在下一站的配方。", col: "feed-forward control of etch time／a feed-forward signal", ex: "With feed-forward control, the resist line width measured after lithography sets the trim time for the same lot at etch.", exZh: "有了前饋控制，微影後量到的光阻線寬，會決定同一批貨在蝕刻站的修整時間。" }
  ],
  practice: {
    intro: "你負責一個新的蝕刻配方，要在星期四的會議說明數據能不能信。以下數據都是練習用數字。",
    items: [
      { q: R`四點探針量一層 30 nm 厚的金屬膜，電流 2.0 mA、電壓 5.0 mV。用 $R_s=4.532\,\dfrac{V}{I}$、$\rho=R_s t$，求電阻率是多少 µΩ·cm？`, a: 34.0, tol: 0.5, hint: "先算片電阻（Ω/□），再把 30 nm 換成 30 × 10⁻⁷ cm。", explain: R`$V/I=5.0/2.0=2.5\ \Omega$，$R_s=4.532\times2.5=11.33\ \Omega/\square$。$\rho=11.33\times30\times10^{-7}\ \mathrm{cm}=3.40\times10^{-5}\ \Omega\cdot\mathrm{cm}=34.0\ \mu\Omega\cdot\mathrm{cm}$。4.532 是 $\pi/\ln2$，只適用於膜厚遠小於探針間距、而且量測點遠離晶圓邊緣的情況。` },
      { q: R`CD-SEM 的重複性標準差是 0.12 nm，再現性標準差是 0.09 nm。線寬數據的總標準差是 0.60 nm。量測系統占總變異的比例 $\sigma_{\mathrm{gauge}}/\sigma_{\mathrm{total}}$ 是幾 %？`, a: 25, tol: 0.5, hint: "變異數（標準差的平方）才能相加，標準差不行。", explain: R`$\sigma_{\mathrm{gauge}}=\sqrt{0.12^2+0.09^2}=\sqrt{0.0225}=0.15$ nm。$0.15/0.60=25\%$。依 AIAG 準則落在 10%–30% 的灰色地帶：要看用途與成本決定能不能接受。` },
      { q: "二水準因子實驗的蝕刻率（nm/min）：低溫低功率 100、高溫低功率 110、低溫高功率 120、高溫高功率 150。溫度與功率的交互作用是多少 nm/min？（定義為高功率時的溫度效應減低功率時的溫度效應，再除以 2）", a: 10, tol: 0.1, hint: "先分別算兩種功率下「高溫減低溫」的差。", explain: R`高功率時的溫度效應是 $150-120=30$，低功率時是 $110-100=10$。交互作用 $=(30-10)/2=10$ nm/min。溫度的主效應是兩者平均 $(30+10)/2=20$。只報 20，會讓人以為任何功率下升溫都多 20，其實是 10 或 30。` },
      { q: R`新配方量了 16 點，平均線寬 45.3 nm，樣本標準差 0.8 nm。自由度 15 的雙尾 95% 臨界值 $t=2.131$。平均值的 95% 信賴區間半寬是多少 nm？`, a: 0.43, tol: 0.01, hint: R`半寬 $=t\,s/\sqrt{n}$，$\sqrt{16}=4$。`, explain: R`$2.131\times0.8/4=0.426\approx0.43$ nm，區間約是 44.87 到 45.73 nm。目標值 45.0 落在區間內，所以在 5% 水準下不能說平均值偏離目標。但這不等於證明「平均值就是 45.0」：45.5 也落在區間內。` }
    ]
  },
  notes: [
    { h: "線寬少了 0.4 nm，先別急著調機", b: "<p>看到差異時，依序問三個問題。第一，<b>量具分得出來嗎？</b>同一片重複量就會跳 0.3 nm 的機台，沒辦法判斷 0.4 nm 的差異。第二，<b>是不是抽樣的偶然？</b>只量一片九點，和量五片的結論可能不同。第三，<b>差異大到需要處理嗎？</b></p><p>三個問題對應三組工具：gauge R&amp;R 管量具，統計檢定與信賴區間管偶然，規格與產品需求管重要性。順序不能倒過來：量具不合格時，後面的統計做得再仔細，也只是在分析雜訊。</p><p>英文會議上常見的第一句提問就是 <i>Is it real, or is it the gauge?</i></p>" },
    { h: "九種量測，各看見什麼", b: "<table><tr><th>工具</th><th>主要回答的問題</th><th>要記得的限制</th></tr><tr><td>CD-SEM</td><td>線寬、孔徑（由上往下看）</td><td>看不到側壁內切；電子束會讓光阻縮小</td></tr><tr><td>scatterometry</td><td>線寬、高度、側壁角</td><td>要週期性標靶與模型</td></tr><tr><td>ellipsometry</td><td>膜厚、折射率</td><td>量的是偏振變化，膜厚由模型反推</td></tr><tr><td>TEM（transmission electron microscopy，穿透式電子顯微術）</td><td>接近原子尺度的剖面</td><td>要切薄片，破壞樣品，只看到極小範圍</td></tr><tr><td>XRD（X-ray diffraction，X 光繞射）</td><td>晶格間距、應變、晶相</td><td>通常平均一大塊面積</td></tr><tr><td>SIMS（secondary ion mass spectrometry，二次離子質譜術）</td><td>微量元素對深度的分布</td><td>破壞性，定量要靠標準樣品</td></tr><tr><td>XPS</td><td>表面成分與鍵結</td><td>只看最上面約 10 nm，低於約 0.1 at% 就量不到</td></tr><tr><td>AFM</td><td>表面高低與粗糙度</td><td>慢；針尖形狀會影響窄溝的結果</td></tr><tr><td>four-point probe</td><td>片電阻</td><td>探針會碰到表面</td></tr></table><p>選工具時先分兩類：能放在產線上、不傷晶圓的（inline），和要送實驗室、會破壞樣品的（offline）。TEM 影像很有說服力，但它只是一個位置的一張照片，不能代表整批貨。</p>" },
    { h: "四點探針：為什麼要四根針", b: R`<p>只用兩根針量薄膜，讀到的電阻包含探針和表面之間的接觸電阻，常常比薄膜本身還大。四點探針把工作分開：外側兩針送電流，內側兩針只量電壓。電壓計幾乎不吃電流，接觸電阻上就沒有壓降。</p><p>對很薄、面積很大的膜，片電阻是 $R_s=\dfrac{\pi}{\ln 2}\dfrac{V}{I}\approx4.532\,\dfrac{V}{I}$，單位寫成 Ω/□，唸 <i>ohms per square</i>。成立條件有兩個：膜厚遠小於探針間距，而且量測點離邊緣夠遠；不符合就要乘修正係數。</p><p>片電阻 $R_s=\rho/t$，$\rho$ 是電阻率（Ω·cm），$t$ 是膜厚（cm）。所以片電阻變大有兩種可能：膜變薄，或電阻率變高。要分清楚，得另外用橢圓偏光或 X 光量厚度。英文會這樣說：<i>We can't separate the two effects from sheet resistance alone.</i></p>` },
    { h: "gauge R&R：量具自己晃多少", b: R`<p>全名是 gauge repeatability and reproducibility。重複性（repeatability）是同一個人、同一台機台、同一片晶圓重複量的變動；再現性（reproducibility）是換人、換機台、換日期後多出來的變動。兩者獨立時，相加的是變異數：$\sigma_{\mathrm{gauge}}^2=\sigma_{\mathrm{repeat}}^2+\sigma_{\mathrm{reprod}}^2$。</p><p>判定最常引用汽車產業 AIAG 的量測系統分析（MSA）準則，看 $\sigma_{\mathrm{gauge}}$ 占總變異（或規格公差）的比例：</p><table><tr><th>比例（以標準差計）</th><th>判定</th></tr><tr><td>低於 10%</td><td>可接受</td></tr><tr><td>10%–30%</td><td>視用途、量具成本、修理成本決定</td></tr><tr><td>高於 30%</td><td>不可接受，要改善</td></tr></table><p>這是經驗準則，不是物理定律，表中數字取自二手整理；很多晶圓廠另訂更嚴的內部標準。還要看清楚報告寫的是標準差比例還是變異數比例（% contribution）：標準差占 30%，換成變異數只占 9%，兩個數字混用會誤判。</p>` },
    { h: "DOE：一次改一個因子會漏掉什麼", b: "<p>練習第 3 題的四個數字是：升溫在低功率時只多 10 nm/min，在高功率時多 30。這種「效果大小要看另一個因子」就是交互作用（interaction effect）。如果先固定低功率找溫度，再固定溫度找功率，永遠看不到這件事。</p><p>實驗設計（design of experiments，DOE）的做法是有計畫地同時改變多個因子。其中因子設計（factorial design）把組合排齊：<i>k</i> 個因子、每個兩水準，全因子要 2<sup>k</sup> 次，三個因子就是 8 次，不含重複。每一次實驗都同時用來估計所有主效應（main effect）和交互作用，所以比一次改一個因子省。</p><p>常見的順序是：先用二水準設計篩出重要因子，再加入更多水準，擬合含平方項的反應曲面（response surface）找最佳點。二水準只能畫直線，看不出中間有沒有彎曲，所以要加中心點檢查。執行順序也要隨機排，免得機台隨時間飄移的影響混進某個因子。</p>" },
    { h: "p 值與信賴區間：最常說錯的兩句話", b: R`<p>虛無假設（null hypothesis）通常是「兩組沒有差異」。<b>p 值</b>是在這個假設和模型都成立時，得到目前這麼大、或更大差異的機率。美國統計學會 2016 年的聲明特別指出：p 值不是「假設為真的機率」，也不是「結果純屬偶然的機率」，更不代表效果大小。</p><table><tr><th>錯誤說法</th><th>正確說法</th></tr><tr><td>p = 0.03，所以新配方有效的機率是 97%</td><td>如果兩者沒差，看到這麼大或更大差異的機率約 3%</td></tr><tr><td>p = 0.20，所以兩個配方一樣</td><td>證據不足，不能拒絕「沒有差異」</td></tr><tr><td>真值有 95% 的機率落在這個區間</td><td>用這個方法重複抽樣，約 95% 的區間會涵蓋真值</td></tr></table><p><b>信賴區間</b>比單獨一個 p 值有用，因為它同時告訴你方向和範圍。半寬是 $t\,s/\sqrt{n}$，樣本數變 4 倍，區間大約縮成一半。樣本很大時，0.05 nm 的差異也會達到統計顯著性（statistical significance），所以顯著之後還要問：這個差異對產品重要嗎？</p>` },
    { h: "抽多少，怎麼用：抽樣計畫與批次控制", b: R`<p>抽樣計畫（sampling plan）決定你看得見什麼。抽 300 顆、零失效，不代表不良率是零：真實不良率如果是 1%，抽 300 顆全部過關的機率仍有約 $0.99^{300}\approx5\%$。所以只能說「有 95% 信心，不良率低於約 1%」。空間也一樣，九點都在中間，就看不到邊緣的問題。</p><p>量到的數字還可以回頭控制製程。<b>run-to-run control</b> 用上一批的結果修正下一批的配方，適合補償研磨墊磨耗這類慢慢飄移的現象；常見做法是 EWMA，只修正一部分誤差，避免追著雜訊跑。<b>feed-forward control</b> 則是用同一批貨在前一站的量測值，先調整下一站。</p><p>分辨方法：feedback 修的是<b>下一批</b>，feed-forward 救的是<b>這一批</b>。兩者都要先有可信的量測，否則控制器只會把量具的誤差寫進製程。</p>` },
    { h: "英文用法：報告差異的四個層次", b: "<p>同一組數據，話可以說得更準。依序交代大小、不確定度、顯著性、重要性：</p><ul><li><b>大小</b>：<i>The new recipe reduced the line width by 0.4 nm on average.</i></li><li><b>不確定度</b>：<i>The 95% confidence interval is 0.1 to 0.7 nm.</i></li><li><b>顯著性</b>：<i>The difference is statistically significant at the 5% level.</i>／不顯著時說 <i>We did not see a significant difference</i>，不要說 <i>There is no difference.</i></li><li><b>重要性</b>：<i>It is still well within spec, so we don't expect any yield impact.</i></li></ul><p>原因要配合證據選字：做過隨機化實驗可以說 <i>caused</i>；只看產線歷史資料，用 <i>is associated with</i> 或 <i>may be due to</i>。</p><p>易混淆字：<b>accuracy</b>（準，平均值接近真值）和 <b>precision</b>（精，重複量很集中）不同；gauge R&amp;R 查的是 precision，accuracy 要靠標準片校正。<b>significant</b> 在日常英文是「重大的」，在統計只代表過了門檻，寫報告時加上 <i>statistically</i> 才不會被誤解。</p>" }
  ],
  parse: [
    {
      src: "Engineering report｜量測比對報告",
      en: "Although the CD-SEM and scatterometry results agree within 0.3 nm on dense lines, they differ by more than 1 nm on isolated lines, where the optical model has not yet been validated.",
      chunks: [
        { en: "Although the CD-SEM and scatterometry results agree within 0.3 nm on dense lines, ", zh: "雖然 CD-SEM 和散射量測在密集線上相差不到 0.3 nm", role: "modifier" },
        { en: "they ", zh: "兩者（的結果）", role: "subject" },
        { en: "differ ", zh: "有差異", role: "verb" },
        { en: "by more than 1 nm ", zh: "差超過 1 nm", role: "modifier" },
        { en: "on isolated lines, ", zh: "在孤立線上", role: "modifier" },
        { en: "where the optical model has not yet been validated.", zh: "而那裡的光學模型還沒有驗證過", role: "modifier" }
      ],
      zh: "雖然 CD-SEM 和散射量測在密集線上相差不到 0.3 nm，但在孤立線上差超過 1 nm，而那裡的光學模型還沒有驗證過。",
      tip: "Although 開頭的是讓步，重點在逗號後的主句 they differ。differ by 後面接差多少，agree within 後面接差距的上限。句尾 where 補充說明孤立線的狀況，暗示光學模型可能是差異來源，但沒有直接下定論。"
    },
    {
      src: "Process change document｜製程變更文件",
      en: "The split lots will be processed in random order, and the new recipe will be approved only if the p-value is below 0.05 and the mean improvement exceeds the agreed minimum of 0.5 nm.",
      chunks: [
        { en: "The split lots ", zh: "分組批次", role: "subject" },
        { en: "will be processed ", zh: "將進行加工", role: "verb" },
        { en: "in random order, ", zh: "以隨機順序", role: "modifier" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "the new recipe ", zh: "新配方", role: "subject" },
        { en: "will be approved ", zh: "將獲得核准", role: "verb" },
        { en: "only if the p-value is below 0.05 and the mean improvement exceeds the agreed minimum of 0.5 nm.", zh: "只有在 p 值低於 0.05，而且平均改善超過約定的下限 0.5 nm 時", role: "modifier" }
      ],
      zh: "分組批次將以隨機順序加工；只有在 p 值低於 0.05，而且平均改善超過約定的下限 0.5 nm 時，才會核准新配方。",
      tip: "only if 是「只有在……才」，後面兩個條件用 and 相連，缺一不可。p 值管統計顯著，0.5 nm 管實務重要性；兩個門檻都事先寫定，避免看到數據之後再改標準。"
    }
  ],
  dialog: [
    { who: "Mia", en: "The new etch recipe took 0.4 nm off the line width. Can I put that in the slides?", zh: "新的蝕刻配方讓線寬少了 0.4 nm。我可以寫進投影片嗎？" },
    { who: "Leo", en: "First, tell me how much the CD-SEM moves when you measure the same wafer twice.", zh: "先告訴我，同一片晶圓量兩次，CD-SEM 會差多少。" },
    { who: "Mia", en: "About 0.15 nm, one sigma. That comes from last month's gauge repeatability and reproducibility study.", zh: "約 0.15 nm，一個標準差。這是上個月 gauge R&R 的結果。" },
    { who: "Leo", en: "Good, so the tool can probably see it. How many wafers did you compare?", zh: "好，那機台應該分辨得出來。你比了幾片？" },
    { who: "Mia", en: "Five per split. The difference has a 95% confidence interval of 0.1 to 0.7 nm.", zh: "每組五片。差異的 95% 信賴區間是 0.1 到 0.7 nm。" },
    { who: "Leo", en: "Zero is outside the interval, so you have statistical significance. But don't tell people there's a 95% chance the recipe works.", zh: "區間不包含零，所以有統計顯著。但別跟大家說配方有效的機率是 95%。" },
    { who: "Mia", en: "Right. It only means the data don't fit well with no difference at all.", zh: "對。它只代表數據和「完全沒有差異」不太相容。" },
    { who: "Leo", en: "Exactly. Next, I'd run a small design of experiments. Power and temperature may interact.", zh: "沒錯。接下來我會做一個小型的實驗設計，功率和溫度可能有交互作用。" },
    { who: "Mia", en: "Two levels each, two replicates. That's eight runs, and I'll randomize the order.", zh: "各兩個水準、重複兩次，一共八次，順序我會隨機排。" },
    { who: "Leo", en: "Perfect. Once we trust the model, we can hand it over to run-to-run control.", zh: "很好。等模型可信了，就能交給批次間控制去用。" }
  ],
  drill: [
    { s: "We need a cross-section, so please send the sample to the ____ lab.", a: ["TEM", "transmission electron microscopy"], zh: "我們需要剖面，請把樣品送到穿透式電子顯微術的實驗室。", hint: "三個字母的縮寫，電子要穿過薄片" },
    { s: "A gauge R&R study separates repeatability from ____.", a: ["reproducibility"], zh: "gauge R&R 研究把重複性和再現性分開。", hint: "第二個 R，換人換機台的變動" },
    { s: "Zero lies outside the 95% confidence ____.", a: ["interval"], zh: "零落在這個 95% 信賴區間之外。", hint: "「區間」，i 開頭" },
    { s: "The difference is statistically ____, but it is too small to matter.", a: ["significant"], zh: "這個差異有統計顯著性，但小到不重要。", hint: "要用形容詞" },
    { s: "We failed to reject the ____ hypothesis.", a: ["null"], zh: "我們無法拒絕虛無假設。", hint: "四個字母，「沒有差異」的那個假設" },
    { s: "Under the new ____ plan, we check five wafers from every lot.", a: ["sampling", "sample"], zh: "依照新的抽樣計畫，每批都要檢查五片。", hint: "「抽樣」，s 開頭" },
    { s: "The SIMS depth ____ shows a second phosphorus peak near the interface.", a: ["profile"], zh: "SIMS 的深度分布在介面附近出現第二個磷的峰。", hint: "隨深度變化的曲線，p 開頭" },
    { s: "Temperature and pressure have a strong ____, so we cannot tune them one at a time.", a: ["interaction", "interaction effect"], zh: "溫度和壓力有很強的交互作用，所以不能一次只調一個。", hint: "兩個因子互相影響，i 開頭" },
    { s: "The probe card is fine, but the ____ resistance of the film is ten percent high.", a: ["sheet"], zh: "探針卡沒問題，但薄膜的片電阻高了 10%。", hint: "單位是 ohms per square" },
    { s: "The ____-to-run controller changed the polish time after the last lot.", a: ["run"], zh: "批次間控制器在上一批之後改了研磨時間。", hint: "R2R 的第一個 R" }
  ],
  quiz: [
    { q: "A two-sample test gives p = 0.03. Which statement is correct?", o: ["There is a 3% chance that the recipes are identical.", "If there were no real difference, a gap at least this large would appear about 3% of the time.", "The new recipe has a 97% chance of being better than the old one in production.", "The difference is 3% of the target value."], a: 1, w: "p 值以「沒有差異」為前提，算的是看到這麼大或更大差異的機率。它不是任何假設為真或為假的機率，也不代表差異大小。" },
    { q: "你想知道奈米薄膜的膜厚，又不能傷到產品晶圓。最合適的是哪一個？", o: ["SIMS", "TEM", "ellipsometry", "切片後用 SEM 看"], a: 2, w: "橢圓偏光用光量測、不接觸、不破壞。SIMS 會濺射掉表面，TEM 和切片都要切開晶圓。" },
    { q: "Repeatability is 0.3 nm and reproducibility is 0.4 nm (standard deviations). What is the total gauge standard deviation?", o: ["0.50 nm", "0.70 nm", "0.35 nm", "0.12 nm"], a: 0, w: "相加的是變異數：0.3² ＋ 0.4² ＝ 0.25，開根號得 0.50 nm。直接把標準差相加成 0.70 是常見錯誤。" },
    { q: "Which sentence describes an interaction effect?", o: ["Etch rate rises by 20 nm/min for every 10 degrees.", "Etch rate varies from wafer to wafer.", "Pressure has no effect on etch rate.", "Heating helps at high power but not at low power."], a: 3, w: "一個因子（溫度）的效果，要看另一個因子（功率）的水準，這就是交互作用。第一個選項是主效應。" },
    { q: "檢定結果 p = 0.40，正確的結論是？", o: ["已證明兩個機台完全相同", "兩個機台相同的機率是 40%", "證據不足以拒絕「沒有差異」", "量測機台一定有問題"], a: 2, w: "不顯著只代表證據不夠，可能真的沒差，也可能樣本太少看不出來。英文說 fail to reject，而不是 prove。" },
    { q: "Lithography measures the resist line width, and etch then adjusts its trim time for that same lot. What is this called?", o: ["Feed-forward control", "Feedback control", "Acceptance sampling", "A factorial design"], a: 0, w: "用前一站的資料調整同一批貨的下一站，是前饋（feed-forward）。用這一批的結果修正下一批才是回饋（feedback）。" },
    { q: "四點探針用外側兩針通電流、內側兩針量電壓，主要目的是？", o: ["讓電流變大", "讓探針不必碰到薄膜", "同時得到膜厚", "排除接觸電阻的影響"], a: 3, w: "量電壓的針幾乎沒有電流，接觸電阻上就沒有壓降。它仍然要接觸表面，也不會直接給出膜厚。" },
    { q: "“The 95% confidence interval is 0.1 to 0.7 nm.” What does the 95% refer to?", o: ["The share of wafers inside the interval", "How often this method captures the true value", "The probability that the null hypothesis is false", "The accuracy of the CD-SEM"], a: 1, w: "95% 描述的是方法：同樣的抽樣與計算重複很多次，約 95% 的區間會涵蓋真值。它不是晶圓落在區間內的比例，也不是假設的機率。" }
  ],
  next: "數據可信了，下一題是時間：今天合格的元件，十年後還在嗎？下一集用 Weibull 分布、活化能和 Black 方程式，把幾百小時的測試換算成壽命。",
  refs: [
    { t: "Minitab Support: Is my measurement system acceptable?（AIAG 的 10%／30% 準則，2026 年查閱）", url: "https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/is-my-measurement-system-acceptable/" },
    { t: "Wasserstein & Lazar: The ASA's Statement on p-Values（p 值定義與六項原則，2016）", url: "https://www.stat.berkeley.edu/%7Ealdous/Real_World/ASA_statement.pdf" },
    { t: "NIST/SEMATECH e-Handbook: Confidence Limits for the Mean（公式與正確解釋，2026 年查閱）", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm" },
    { t: "NIST/SEMATECH e-Handbook: Two-level full factorial designs（實驗次數、主效應與交互作用，2026 年查閱）", url: "https://www.itl.nist.gov/div898/handbook/pri/section3/pri3331.htm" },
    { t: "PVEducation: Four Point Probe Resistivity Measurements（4.532 係數與適用條件，2026 年查閱）", url: "https://www.pveducation.org/pvcdrom/characterisation/four-point-probe-resistivity-measurements" },
    { t: "EAG Laboratories: SIMS（偵測極限、破壞性，2026 年查閱）", url: "https://www.eag.com/techniques/mass-spec/secondary-ion-mass-spectrometry-sims/" },
    { t: "EAG Laboratories: XPS／ESCA（分析深度與偵測極限，2026 年查閱）", url: "https://www.eag.com/techniques/spectroscopy/x-ray-photoelectron-spectroscopy-xps-esca/" },
    { t: "Boning et al., MIT: Compensating for CMP Pad Wear Using Run by Run Feedback Control（批次間控制，2026 年查閱）", url: "https://boning.mit.edu/wp-content/uploads/2022/11/Compensating-for-CMP-Pad-Wear-Using-Run-by-Run-Feedback-Control.pdf" },
    { t: "US Patent 7285781: Characterizing resist line shrinkage due to CD-SEM inspection（電子束使光阻縮小，2026 年查閱）", url: "https://patents.google.com/patent/US7285781" }
  ]
},
// ---------------------------------------------------------- a10
{
  no: 10, id: "a10", phase: 4, tier: "可靠度｜壽命怎麼算出來",
  title: "可靠度物理與壽命預測",
  hook: "產品要保證十年，你只有一千小時可以測。中間差的那 99%，靠什麼補？",
  goals: [
    "能說出介電層、電晶體、金屬線各自怎麼老化，並分清 TDDB、BTI、HCI、電遷移與應力遷移",
    "能用 Black 方程式、Weibull 分布、面積換算與 Blech 乘積做手算估計，並說出每個公式的成立條件",
    "能用英文說出一個壽命預測的假設、外推範圍與失效判準"
  ],
  tags: "TDDB、BTI、HCI、電遷移、應力遷移、Weibull、活化能、Black 方程式、Blech 長度、ESD、latch-up、產品認證",
  formula: R`\mathrm{MTTF}=A\,J^{-n}\exp\!\left(\frac{E_a}{k_BT}\right),\qquad F(t)=1-\exp\!\left[-\left(\frac{t}{\eta}\right)^{\beta}\right]`,
  pre: [
    { q: "Weibull 分布的形狀參數 β 小於 1、等於 1、大於 1，各代表什麼？", a: "小於 1：故障率隨時間下降（早夭）；等於 1：故障率固定（隨機失效）；大於 1：故障率隨時間上升（磨耗）。" },
    { q: "其他條件不變，溫度升高，電遷移的壽命會變長還是變短？", a: "變短。Black 方程式裡的 $\\exp(E_a/k_BT)$ 隨溫度升高而變小，原子擴散變快，空洞長得更快。" },
    { q: "Vth 在通電加熱的測試後偏移了，停止施加電壓又回復一部分。最可能是哪一種機制？", a: "BTI（偏壓溫度不穩定性）。它的特徵就是移除應力後會部分回復，所以量測要快，還要說明延遲多久才量。" }
  ],
  terms: [
    { en: "time-dependent dielectric breakdown", m: "/taɪm dɪˈpɛndənt ˌdaɪəˈlɛktrɪk ˈbreɪkdaʊn/", zh: "與時間相關的介電崩潰（TDDB）", d: "電場低於瞬間崩潰值，但長時間施加後介電層仍被擊穿。", col: "a TDDB test／TDDB lifetime", ex: "Time-dependent dielectric breakdown limits how high we can set the supply voltage, even when the oxide looks perfect on day one.", exZh: "即使氧化層第一天看起來毫無問題，TDDB 仍限制了電源電壓能設多高。", core: true },
    { en: "bias temperature instability", m: "/ˈbaɪəs ˈtɛmprətʃɚ ˌɪnstəˈbɪləti/", zh: "偏壓溫度不穩定性（BTI）", d: "閘極長時間受偏壓、溫度又高時，臨界電壓慢慢偏移的現象。", col: "negative bias temperature instability (NBTI)／BTI degradation", ex: "Bias temperature instability shifted the threshold voltage of the PMOS devices by 25 mV after one thousand hours at 125 degrees.", exZh: "在 125 度下經過一千小時，偏壓溫度不穩定性讓 PMOS 的臨界電壓偏移了 25 mV。", core: true },
    { en: "hot carrier injection", m: "/hɑːt ˈkæriɚ ɪnˈdʒɛkʃən/", zh: "熱載子注入（HCI）", d: "載子在汲極附近被強電場加速，撞壞介面或注入氧化層。", col: "hot carrier degradation／HCI stress", ex: "Hot carrier injection damages the interface near the drain, so the drive current drops more in one direction than in the other.", exZh: "熱載子注入損壞的是靠近汲極的介面，所以驅動電流在一個方向上掉得比另一個方向多。", core: true },
    { en: "stress migration", m: "/ˈstrɛs maɪˌɡreɪʃən/", zh: "應力遷移", d: "沒有通電時，機械應力梯度推動空位聚集，在金屬裡形成空洞。", col: "stress-induced voiding／a stress migration bake", ex: "Stress migration can open a via during a high-temperature bake even though no current ever flows through the line.", exZh: "即使導線從來沒有電流通過，應力遷移也可能在高溫烘烤時讓導孔斷路。", core: true },
    { en: "Weibull distribution", m: "/ˈwaɪbʊl ˌdɪstrəˈbjuːʃən/", say: "why bull distribution", zh: "Weibull 分布（韋伯分布）", d: "描述最弱環節何時失效的統計分布，由形狀與尺度兩個參數決定。", col: "a Weibull plot／fit a Weibull distribution", ex: "The breakdown times follow a Weibull distribution, so we plot them on a Weibull scale and read the slope directly.", exZh: "崩潰時間符合 Weibull 分布，所以我們把它畫在 Weibull 座標上，直接讀出斜率。", core: true },
    { en: "activation energy", m: "/ˌæktəˈveɪʃən ˌɛnɚdʒi/", zh: "活化能", d: "反應要跨過的能量門檻；數值越大，壽命對溫度越敏感。", col: "extract the activation energy／an activation energy of 0.7 eV", ex: "We measured lifetime at three temperatures so that we could extract the activation energy instead of assuming a textbook value.", exZh: "我們在三個溫度下量測壽命，這樣就能求出活化能，不必直接假設教科書上的數值。", core: true },
    { en: "accelerated test", m: "/əkˌsɛləreɪtɪd ˈtɛst/", zh: "加速測試", d: "提高溫度、電壓或電流，讓同樣的失效機制更快發生的測試。", col: "run an accelerated test／accelerated test conditions", ex: "An accelerated test is only useful if the harsher conditions speed up the same failure mechanism that customers will see.", exZh: "只有在更嚴苛的條件加速的是客戶也會遇到的同一種失效機制時，加速測試才有意義。", core: true },
    { en: "Black's equation", m: "/ˌblæks ɪˈkweɪʒən/", zh: "Black 方程式", d: "用電流密度和溫度估計電遷移平均失效時間的經驗式。", col: "fit Black's equation／the current exponent in Black's equation", ex: "According to Black's equation, a hotter line fails sooner, and doubling the current density more than halves the lifetime when n exceeds one.", exZh: "依 Black 方程式，導線越熱越早失效；n 大於 1 時，電流密度加倍，壽命會少於一半。", core: true },
    { en: "percolation path", m: "/ˌpɝːkəˈleɪʃən ˌpæθ/", zh: "滲流路徑", d: "陷阱隨機產生，直到連成一條貫穿介電層的導電通路。", col: "form a percolation path／the percolation model", ex: "Breakdown happens when enough traps line up to form a percolation path from the gate to the channel.", exZh: "當足夠多的陷阱連成一條從閘極到通道的滲流路徑，崩潰就發生了。", core: true },
    { en: "electrostatic discharge", m: "/ɪˌlɛktroʊˈstætɪk ˈdɪstʃɑːrdʒ/", zh: "靜電放電（ESD）", d: "累積的靜電在奈秒等級內放掉，瞬間大電流可能燒毀元件。", col: "ESD protection／an ESD event", ex: "One careless touch can cause an electrostatic discharge that destroys a thin gate oxide before the part ever reaches the customer.", exZh: "一次不小心的觸碰就可能造成靜電放電，零件還沒到客戶手上，薄閘極氧化層就壞了。", core: true },
    { en: "latch-up", m: "/ˈlætʃˌʌp/", zh: "閂鎖效應", d: "CMOS 裡寄生的 PNPN 結構被觸發，電源到地之間持續大電流。", col: "trigger latch-up／latch-up immunity", ex: "After latch-up is triggered, the high current usually continues until someone removes the supply voltage or the part burns out.", exZh: "閂鎖一旦觸發，大電流通常會一直持續，直到有人切斷電源，或零件燒毀。", core: true },
    { en: "qualification", m: "/ˌkwɑːləfəˈkeɪʃən/", zh: "產品認證（可靠度驗證）", d: "量產前用一套標準壓力測試，證明產品與製程可以出貨。", col: "pass qualification／a qualification plan", ex: "The product passed qualification with zero failures in three lots, but that alone does not prove a ten-year lifetime.", exZh: "產品以三批零失效通過認證，但這件事本身不能證明壽命有十年。", core: true },
    { en: "stress-induced leakage current", m: "/strɛs ɪnˈduːst ˈliːkɪdʒ ˈkɝːənt/", zh: "應力引發漏電流（SILC）", d: "氧化層受電應力後產生陷阱，低電場下的漏電流因此增加。", col: "measure SILC／a rise in SILC", ex: "Stress-induced leakage current rises long before hard breakdown, which makes it a useful early sign of oxide wear.", exZh: "應力引發漏電流遠在硬崩潰之前就會上升，因此是氧化層磨耗的實用早期徵兆。" },
    { en: "trap generation", m: "/træp ˌdʒɛnəˈreɪʃən/", zh: "陷阱生成", d: "電應力打斷鍵結，在介電層或介面產生新的缺陷能階。", col: "the trap generation rate／field-driven trap generation", ex: "Higher voltage speeds up trap generation inside the oxide, so the time to breakdown gets shorter very quickly.", exZh: "較高的電壓會加速氧化層內的陷阱生成，因此崩潰時間會很快縮短。" },
    { en: "recovery effect", m: "/rɪˈkʌvɚi ɪˈfɛkt/", zh: "回復效應", d: "移除偏壓後，BTI 造成的偏移會自行回復一部分。", col: "BTI recovery／a recovery effect after stress", ex: "Because of the recovery effect, a one-second measurement delay can make the device look healthier than it really is.", exZh: "因為有回復效應，只要量測延遲一秒，元件看起來就可能比實際狀況更健康。" },
    { en: "Arrhenius equation", m: "/əˈreɪniəs ɪˈkweɪʒən/", zh: "Arrhenius 方程式（阿瑞尼士方程式）", d: "反應速率隨溫度呈指數變化的關係式，用來換算溫度加速因子。", col: "an Arrhenius plot／the Arrhenius acceleration factor", ex: "The Arrhenius equation turns our 125 degree test hours into equivalent field hours at 55 degrees, given a known activation energy.", exZh: "活化能已知時，Arrhenius 方程式能把 125 度的測試時數換算成 55 度的等效使用時數。" },
    { en: "shape parameter", m: "/ʃeɪp pəˈræmətɚ/", zh: "形狀參數（β）", d: "Weibull 分布的斜率，決定故障率隨時間上升、持平或下降。", col: "a shape parameter of 1.5／the Weibull slope", ex: "A shape parameter below one points to early failures, so we should look for defects rather than for wear-out.", exZh: "形狀參數小於 1 指向早期失效，所以我們該找的是缺陷，而不是磨耗。" },
    { en: "failure criterion", m: "/ˈfeɪljɚ kraɪˈtɪriən/", zh: "失效判準", d: "事先訂好的門檻，超過就算失效，例如電阻增加 10%。", col: "define the failure criterion／a 10% failure criterion", ex: "Please state the failure criterion clearly, because a ten percent resistance increase and an open circuit give very different lifetimes.", exZh: "請清楚寫出失效判準，因為「電阻增加 10%」和「斷路」得到的壽命差很多。" },
    { en: "Blech length", m: "/blɛk lɛŋkθ/", zh: "Blech 長度（布萊克長度）", d: "在某個電流密度下，導線短於此長度就不會因電遷移失效。", col: "below the Blech length／the Blech product", ex: "This wire is shorter than the Blech length, so back stress should balance the electron wind and stop the void.", exZh: "這條導線比 Blech 長度短，所以背向應力應該能抵銷電子風，讓空洞不再長大。" },
    { en: "bathtub curve", m: "/ˈbæθtʌb kɝːv/", zh: "浴缸曲線", d: "故障率先降、再持平、最後上升的曲線。", col: "the bottom of the bathtub curve", ex: "Burn-in is meant to move customers past the steep left side of the bathtub curve before we ship.", exZh: "預燒的用意，是在出貨前就先走過浴缸曲線左側陡降的那一段。" },
    { en: "infant mortality", m: "/ˈɪnfənt mɔːrˈtæləti/", zh: "早夭期失效", d: "使用初期因製造缺陷造成、故障率隨時間下降的失效。", col: "screen out infant mortality／infant mortality failures", ex: "Most of these returns came back within two weeks, which looks like infant mortality rather than normal wear-out.", exZh: "這些退貨大多在兩週內就回來了，看起來是早夭，不是正常磨耗。" },
    { en: "human body model", m: "/ˈhjuːmən ˈbɑːdi ˌmɑːdəl/", zh: "人體放電模型（HBM）", d: "模擬帶靜電的人碰到接腳：100 pF 電容經 1,500 Ω 放電。", col: "a 2 kV HBM rating／an HBM test", ex: "The part is rated at 2 kV for the human body model, but it still needs a grounded workstation during assembly.", exZh: "這個零件的人體放電模型等級是 2 kV，但組裝時仍然需要接地的工作台。" },
    { en: "charged device model", m: "/tʃɑːrdʒd dɪˈvaɪs ˌmɑːdəl/", zh: "帶電元件模型（CDM）", d: "元件本身帶電，接腳一碰到金屬就在約 1 ns 內放電。", col: "a CDM failure／CDM withstand voltage", ex: "A charged device model event lasts about a nanosecond, yet its peak current can reach several amperes or more.", exZh: "帶電元件模型的放電只持續約一奈秒，峰值電流卻可達數安培以上。" },
    { en: "guard ring", m: "/ɡɑːrd rɪŋ/", zh: "保護環", d: "圍住元件的重摻雜環，接電源或地，收走亂跑的載子以防閂鎖。", col: "add a guard ring／a double guard ring", ex: "We added a guard ring around the output drivers to collect injected carriers before they could reach the neighboring well.", exZh: "我們在輸出驅動器外圍加了保護環，在注入的載子跑到旁邊的井之前先收走。" }
  ],
  practice: {
    intro: "你要替一個新製程估壽命。以下數據都是練習用數字；所有公式都以「測試與使用時的失效機制相同」為前提。",
    items: [
      { q: R`同一溫度下，電遷移測試的 MTTF 在 1 MA/cm² 時是 900 小時，在 2 MA/cm² 時是 300 小時。用 $\mathrm{MTTF}\propto J^{-n}$，求電流密度指數 $n$。`, a: 1.585, tol: 0.02, hint: "溫度相同，指數項和 A 都會消掉。兩邊取對數。", explain: R`$900/300=(2/1)^n$，所以 $n=\ln3/\ln2=1.0986/0.6931=1.585$。$n$ 介於 1 和 2 之間：接近 1 時多由空洞成長主導，接近 2 時多由空洞成核主導。` },
      { q: R`TDDB 測試電容的面積是 $10^{-4}$ cm²，63.2% 壽命是 1,000 小時，Weibull 斜率 $\beta=1.5$。同樣的電場與溫度下，總閘極面積 $10^{-1}$ cm² 的產品，63.2% 壽命是幾小時？用 $\dfrac{t_2}{t_1}=\left(\dfrac{A_1}{A_2}\right)^{1/\beta}$。`, a: 10, tol: 0.1, hint: "面積比是 1/1000，指數是 1/1.5 ＝ 2/3。", explain: R`$t_2=1000\times(10^{-3})^{2/3}=1000\times10^{-2}=10$ 小時。面積大 1,000 倍，壽命縮成 1/100。如果 $\beta=1$，就會縮成 1/1000，只剩 1 小時：斜率越小，面積的懲罰越重。此式假設缺陷隨機且均勻分布。` },
      { q: R`某產品的 Weibull 尺度參數 $\eta=100$ 年、形狀參數 $\beta=2$。累積失效達到 0.1% 是第幾年？用 $t=\eta\,[-\ln(1-F)]^{1/\beta}$。`, a: 3.16, tol: 0.03, hint: R`$F=0.001$ 時，$-\ln(1-F)\approx0.001$。$\beta=2$ 就是開平方根。`, explain: R`$-\ln(0.999)=0.0010005$，開根號得 0.03163，乘以 100 年得 3.16 年。「63.2% 的壽命是 100 年」聽起來很安全，但第 3 年多就已經有千分之一失效。客戶在意的是低百分位，不是平均。` },
      { q: R`某銅導線的臨界乘積 $(JL)_c=3{,}000$ A/cm，工作電流密度是 1 MA/cm²。Blech 長度是多少 µm？`, a: 30, tol: 0.3, hint: R`$L=(JL)_c/J$，1 MA/cm² ＝ $10^6$ A/cm²；算出來的單位是 cm。`, explain: R`$L=3000/10^6=3\times10^{-3}$ cm $=30$ µm。文獻中的銅導線臨界乘積約 2,000–10,000 A/cm，這裡取偏低的值。電流密度加倍，Blech 長度就減半為 15 µm。` }
    ]
  },
  notes: [
    { h: "出廠都合格，為什麼三年後才壞", b: R`<p>故障率對時間畫出來像浴缸（bathtub curve）：左邊是早夭期（infant mortality），少數有缺陷的零件先壞；中間低而平；右邊是磨耗期（wear-out），好的零件也開始老化。</p><p>Weibull 分布（Weibull distribution）用一個式子就能描述這三段：$F(t)=1-\exp[-(t/\eta)^\beta]$。$F$ 是到時間 $t$ 為止的累積失效比例；$\eta$ 是尺度參數，單位是時間，到了 $t=\eta$，不管 $\beta$ 是多少，都有 63.2% 失效；$\beta$ 是形狀參數（shape parameter），沒有單位。</p><table><tr><th>β</th><th>故障率</th><th>先往哪裡查</th></tr><tr><td>&lt; 1</td><td>隨時間下降</td><td>製造缺陷、篩選不足</td></tr><tr><td>＝ 1</td><td>固定</td><td>隨機事件</td></tr><tr><td>&gt; 1</td><td>隨時間上升</td><td>材料磨耗、設計壽命</td></tr></table><p>它特別適合「最弱的一處壞了，整體就壞」的情況，例如介電崩潰。</p>` },
    { h: "介電層：陷阱一顆顆連成路", b: R`<p>TDDB（time-dependent dielectric breakdown）的電場比瞬間崩潰低，但持續施加會打斷鍵結，在氧化層裡隨機產生陷阱（trap generation）。陷阱變多，電子可以踩著它們穿過去，低電場漏電先上升，這就是 SILC。等到陷阱剛好連成一條從上到下的滲流路徑（percolation path），電流暴增，介電層就崩潰。</p><p>這個圖像能解釋兩個實驗趨勢：</p><ul><li><b>氧化層越薄，β 越小</b>：只要少數幾顆陷阱就能連通，運氣的成分變大，崩潰時間的分布就更散。</li><li><b>面積越大，壽命越短</b>：可能連通的地方變多。換算式是 $t_2/t_1=(A_1/A_2)^{1/\beta}$，$A$ 是面積、$t$ 是同一累積失效比例的時間。</li></ul><p>成立條件是缺陷隨機且均勻，而且兩種面積的電場和溫度相同。如果 Weibull 圖出現轉折，代表混入了另一群外因性缺陷，就不能用同一條直線外推。</p>` },
    { h: "電晶體：BTI 和 HCI 都讓它變慢", b: "<table><tr><th></th><th>BTI</th><th>HCI</th></tr><tr><td>全名</td><td>bias temperature instability，偏壓溫度不穩定性</td><td>hot carrier injection，熱載子注入</td></tr><tr><td>什麼時候最傷</td><td>閘極有偏壓、溫度高，通道不必有電流</td><td>有電流通過，汲極電場強</td></tr><tr><td>損傷位置</td><td>沿整個通道</td><td>集中在靠近汲極的一端</td></tr><tr><td>停止之後</td><td>會回復一部分</td><td>大多留下來</td></tr></table><p>兩者都會產生介面陷阱，讓臨界電壓偏移、驅動電流下降，電路就變慢。NBTI 主要出現在 PMOS，因為它導通時閘極相對源極是負的；採用高介電常數閘極後，NMOS 的 PBTI 也要一起看。</p><p>回復效應（recovery effect）讓 BTI 很難量準：停下來量測的那段時間，元件已經在自己恢復。所以報告要寫明量測延遲。</p><p>HCI 的最壞條件和元件長短有關。長通道 NMOS 常取閘極電壓約為汲極電壓的 0.4–0.5 倍，那時基板電流最大；這個經驗值不可以直接套到短通道元件，要實際量。</p>" },
    { h: "金屬線：Black 方程式的每一個符號", b: R`<p>電遷移是電子把動量傳給金屬原子，像持續的風把原子往陽極推，陰極端留下空洞。Black 方程式（Black's equation）估計失效時間：</p><p>$$\mathrm{MTTF}=A\,J^{-n}\exp\!\left(\frac{E_a}{k_BT}\right)$$</p><ul><li>$J$：電流密度，常用 MA/cm²。</li><li>$n$：電流密度指數，沒有單位，通常在 1–2 左右。接近 1 時多由空洞成長主導，接近 2 時多由空洞成核主導。</li><li>$E_a$：活化能（activation energy），單位 eV。NIST 手冊給的常見範圍是 0.5–1.2 eV；銅導線用標準 SiN 覆蓋層時，常見的實驗值約 0.9–1.2 eV。</li><li>$k_B=8.617\times10^{-5}$ eV/K；$T$ 是<b>絕對溫度</b>（K），要用導線本身的溫度，包含電流自己加熱的部分。</li><li>$A$：和材料、結構、幾何有關的常數，只能由實驗得到。</li></ul><p>常見誤解是把 $T$ 代成攝氏，或把別人的 $E_a$ 和 $n$ 直接拿來用。擴散路徑改變（例如換了覆蓋層），兩個數字都要重新量。</p>` },
    { h: "短導線不會死，沒通電卻會壞", b: R`<p>原子被推到陽極堆積，那一端的壓應力上升，會反過來把原子往回推，這叫背向應力。導線夠短時，兩股力量可以完全抵銷，空洞就停止長大。1976 年 Blech 用實驗歸納出臨界乘積：</p><p>$$J\,L&lt;(JL)_c\quad\Rightarrow\quad \text{no failure expected}$$</p><p>銅導線的 $(JL)_c$ 文獻值約 2,000–10,000 A/cm，和介電層的硬度、殘留應力有關。固定 $J$ 時，能承受的最大長度就是 Blech length。製程殘留的應力會先用掉一部分餘裕，所以實際的長度比簡單公式算的更短。</p><p>應力遷移（stress migration）則不需要電流。金屬和介電層的熱膨脹不同，從高溫製程冷卻之後，金屬被拉緊；空位沿著應力梯度聚到導孔底下，就長出空洞。溫度太低，空位走不動；溫度太高，接近無應力的狀態，推力又消失，所以最嚴重的溫度通常在中間，專利文獻舉的範圍約 100–200 °C，實際峰值依結構而定。常見的測試是不通電，在 175 °C 左右烘烤數百小時。分辨兩者最快的問題是：<i>Was the line under current?</i></p>` },
    { h: "把十年壓進幾百小時", b: R`<p>加速測試（accelerated test）用較高的溫度、電壓或電流換時間。只考慮溫度時，用 Arrhenius 方程式（Arrhenius equation）算加速因子：</p><p>$$AF=\exp\!\left[\frac{E_a}{k_B}\left(\frac{1}{T_{\mathrm{use}}}-\frac{1}{T_{\mathrm{stress}}}\right)\right]$$</p><p>測試 125 °C、使用 55 °C，活化能取 0.6、0.7、0.8 eV，加速因子分別約是 42、78、145。0.7 eV 是業界估算時<b>常用的假設值</b>，不是材料常數；報告一定要寫明是量出來的還是假設的。</p><p>外推時至少做了三件事：從高應力推到低應力，從小面積推到整顆晶片，從 63.2% 推到 0.1% 甚至更低。每一步都有假設：<b>失效機制相同</b>、分布的斜率不變、模型在低電場仍成立。</p><p>失效判準（failure criterion）也要先講定。電遷移常用電阻增加某個百分比，BTI 常用臨界電壓偏移量；門檻不同，同一組數據會得到不同的壽命。</p>` },
    { h: "瞬間的傷害：ESD、latch-up，以及認證", b: "<p>前面都是慢慢老化，靜電放電（electrostatic discharge）則在不到一微秒內完成。人體放電模型（HBM）用 100 pF 電容經 1,500 Ω 放電，2 kV 時峰值約 2000／1500＝1.33 A。帶電元件模型（CDM）是零件自己帶電，碰到金屬就放掉，時間約 1 ns，峰值電流更高，現代自動化產線特別在意它。</p><p>latch-up（閂鎖效應）是 CMOS 的 N 井、P 井湊出寄生的 PNPN 開關，被突波觸發後，電源到地之間一路導通，通常要斷電才會停。常見對策是保護環（guard ring）、拉開 N 與 P 的距離，以及多放井與基板的接點。</p><p>認證（qualification）把這些測試排成一套。JEDEC 的 JESD47 常見做法之一是高溫操作壽命試驗取 3 批、每批 77 顆、1,000 小時、零失效。231 顆零失效只代表：在該測試條件下，有 90% 信心不良率低於約 1%。標準本身也提醒，通過不等於證明某個使用條件下的壽命。</p>" },
    { h: "英文用法：把假設說在數字前面", b: "<p>壽命數字最怕脫離條件。比較好的順序是「假設 → 結果 → 範圍」：</p><ul><li><b>假設</b>：<i>Assuming an activation energy of 0.9 eV and a current exponent of 1.5,</i></li><li><b>結果</b>：<i>we project a lifetime of more than ten years at 105 degrees.</i></li><li><b>範圍</b>：<i>This holds only if the failure mechanism does not change between stress and use conditions.</i></li></ul><p>說趨勢用 <i>as</i> 與 <i>the more … the more</i>：<i>As the oxide gets thinner, the Weibull slope decreases.</i>／<i>The hotter the line, the sooner it fails.</i> 說因果用 <i>because of</i>、<i>as a result of</i>：<i>The resistance rose as a result of void growth under the via.</i></p><p>易混淆字：<b>lifetime</b> 是分布上的一個時間點，要說清楚是哪個百分位；<b>MTTF</b> 是平均值，不代表「每顆都能用到那時候」。<b>stress</b> 有兩個意思，電應力（voltage stress）和機械應力（mechanical stress）。另外，HBM 在這裡是 human body model，在記憶體是 high bandwidth memory，第一次出現要寫全名。</p>" }
  ],
  parse: [
    {
      src: "Reliability report｜可靠度測試報告",
      en: "The median time to failure at use conditions was projected with Black's equation, assuming that the activation energy extracted between 250 and 325 degrees remains valid at 105 degrees.",
      chunks: [
        { en: "The median time to failure at use conditions ", zh: "使用條件下的中位失效時間", role: "subject" },
        { en: "was projected ", zh: "是推估出來的", role: "verb" },
        { en: "with Black's equation, ", zh: "用 Black 方程式", role: "modifier" },
        { en: "assuming that the activation energy extracted between 250 and 325 degrees ", zh: "假設在 250 到 325 度之間求得的活化能", role: "modifier" },
        { en: "remains valid at 105 degrees.", zh: "在 105 度仍然適用", role: "modifier" }
      ],
      zh: "使用條件下的中位失效時間是用 Black 方程式推估的，前提是在 250 到 325 度之間求得的活化能，在 105 度仍然適用。",
      tip: "主句很短：The median time … was projected。assuming that 之後全是前提，讀報告時要把這段圈起來。was projected 表示推估，不是直接量到；extracted 是過去分詞，修飾 the activation energy。"
    },
    {
      src: "Design guideline｜佈局設計規範",
      en: "To prevent latch-up, every I/O driver must be surrounded by a guard ring that is tied directly to supply or ground, and the distance between well contacts must not exceed the value in Table 4.",
      chunks: [
        { en: "To prevent latch-up, ", zh: "為了防止閂鎖", role: "modifier" },
        { en: "every I/O driver ", zh: "每個 I/O 驅動器", role: "subject" },
        { en: "must be surrounded ", zh: "必須被圍住", role: "verb" },
        { en: "by a guard ring that is tied directly to supply or ground, ", zh: "由直接接到電源或地的保護環", role: "modifier" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "the distance between well contacts ", zh: "井接點之間的距離", role: "subject" },
        { en: "must not exceed ", zh: "不可超過", role: "verb" },
        { en: "the value in Table 4.", zh: "表 4 的數值", role: "object" }
      ],
      zh: "為了防止閂鎖，每個 I/O 驅動器都必須由直接接到電源或地的保護環圍住，而且井接點之間的距離不可超過表 4 的數值。",
      tip: "規範文件用 must 表示強制，must not 是「不可以」，比 do not have to（不必）強得多。be tied to 在電路裡是「接到」。and 連接兩條規則，兩條都要滿足。"
    }
  ],
  dialog: [
    { who: "Leo", en: "Mia, two units failed in the high-temperature run. What does the Weibull distribution look like?", zh: "Mia，高溫測試有兩顆失效。Weibull 分布看起來怎麼樣？" },
    { who: "Mia", en: "With only two points I can't say much, but both failed in the first fifty hours.", zh: "只有兩個點，沒辦法說太多，不過兩顆都在前五十小時就壞了。" },
    { who: "Leo", en: "That smells like a defect, not wear-out. Which mechanism do you suspect?", zh: "聽起來像缺陷，不是磨耗。你懷疑哪一種機制？" },
    { who: "Mia", en: "At first I thought of electromigration. But that line carries almost no current, so stress migration fits better.", zh: "我一開始想到電遷移，但那條線幾乎沒有電流，所以應力遷移比較合理。" },
    { who: "Leo", en: "Good reasoning. Did you check the void position?", zh: "推得不錯。你確認過空洞的位置嗎？" },
    { who: "Mia", en: "Yes, the void sits right under a via that connects to a very wide line.", zh: "有，空洞就在一個連到很寬導線的導孔正下方。" },
    { who: "Leo", en: "That supports your idea. How will you prove it with an accelerated test?", zh: "這支持你的想法。你打算怎麼用加速測試來證明？" },
    { who: "Mia", en: "I'll bake samples at three temperatures with no bias. If they still fail, current isn't the cause.", zh: "我會把樣品在三個溫度下烘烤，不加偏壓。如果還是失效，原因就不是電流。" },
    { who: "Leo", en: "And don't just borrow 0.7 eV from the last report. Extract the activation energy yourself.", zh: "還有，別直接沿用上一份報告的 0.7 eV，活化能要自己求出來。" },
    { who: "Mia", en: "Understood. Does this put our qualification date at risk?", zh: "了解。這會影響我們的認證日期嗎？" },
    { who: "Leo", en: "Possibly. Let's tell the customer today that the schedule may slip by two weeks.", zh: "有可能。我們今天就告訴客戶，時程可能延後兩週。" }
  ],
  drill: [
    { s: "The traps formed a ____ path through the oxide.", a: ["percolation"], zh: "陷阱在氧化層中連成一條滲流路徑。", hint: "滲流，和咖啡滲濾壺 percolator 同字根" },
    { s: "A higher activation ____ means the lifetime depends more strongly on temperature.", a: ["energy"], zh: "活化能越高，壽命對溫度越敏感。", hint: "單位是 eV" },
    { s: "The bias temperature ____ of the PMOS device is worse than that of the NMOS.", a: ["instability"], zh: "PMOS 的偏壓溫度不穩定性比 NMOS 嚴重。", hint: "BTI 的 I，stable 的反義名詞" },
    { s: "Hot ____ injection is most severe near the drain.", a: ["carrier", "carriers"], zh: "熱載子注入在靠近汲極處最嚴重。", hint: "電子和電洞的總稱" },
    { s: "A shape parameter greater than one indicates ____.", a: ["wear-out", "wearout", "wear out"], zh: "形狀參數大於 1 表示磨耗。", hint: "浴缸曲線右邊那一段" },
    { s: "The part went into ____ and drew two amperes until we cut the power.", a: ["latch-up", "latchup", "latch up"], zh: "零件進入閂鎖狀態，電流高達兩安培，直到我們切斷電源。", hint: "寄生的 PNPN 結構導通" },
    { s: "Wear a wrist strap to avoid electrostatic ____.", a: ["discharge", "discharges"], zh: "請戴接地手環，避免靜電放電。", hint: "charge 前面加一個字首" },
    { s: "Any line shorter than the ____ length is considered immortal at this current density.", a: ["Blech"], zh: "在這個電流密度下，短於 Blech 長度的導線都視為不會失效。", hint: "1976 年做這個實驗的人名" },
    { s: "We ____ the lifetime from 125 degrees down to 55 degrees.", a: ["extrapolated", "extrapolate"], zh: "我們把壽命從 125 度外推到 55 度。", hint: "外推，extra 開頭" },
    { s: "What failure ____ did you use, a 10% resistance increase or an open circuit?", a: ["criterion"], zh: "你用的失效判準是什麼，電阻增加 10% 還是斷路？", hint: "單數以 -on 結尾" }
  ],
  quiz: [
    { q: "A Weibull plot of field returns gives a shape parameter of 0.6. What should the team look at first?", o: ["The design lifetime of the metal lines", "Wear-out of the gate oxide after years of use", "Manufacturing defects and screening", "Random events such as power surges"], a: 2, w: "β 小於 1 代表故障率隨時間下降，是早夭的特徵，要先查製造缺陷和篩選。磨耗是 β 大於 1，隨機事件是 β 約等於 1。" },
    { q: "Black 方程式裡的 T 應該代入什麼？", o: ["導線的絕對溫度（K）", "環境的攝氏溫度", "測試箱設定的華氏溫度", "導線與環境的溫差"], a: 0, w: "指數裡的 $k_BT$ 要用絕對溫度，而且是導線本身的溫度。電流自體加熱時，導線會比測試箱更熱。" },
    { q: "A line that never carries current develops a void under a via after a long bake. Which mechanism is most likely?", o: ["Electromigration", "Latch-up", "Hot carrier injection", "Stress migration"], a: 3, w: "沒有電流就排除電遷移和熱載子。由機械應力梯度推動空位聚集的是應力遷移。" },
    { q: "同樣的電場與溫度，產品的閘極總面積是測試電容的 100 倍，β = 2。產品的 63.2% 壽命是測試電容的幾倍？", o: ["1/100", "1/10", "1/2", "10"], a: 1, w: "$(1/100)^{1/2}=1/10$。面積越大，最弱點出現的機會越多，壽命越短。" },
    { q: "Why does the Weibull slope for breakdown get smaller as the gate oxide gets thinner?", o: ["Fewer traps are needed to form a path, so chance plays a larger role.", "Thin oxides have no traps at all.", "Thin oxides always run at lower temperature.", "The area of the capacitor becomes smaller."], a: 0, w: "滲流模型裡，薄氧化層只要少數幾顆陷阱就能連通，崩潰時間的隨機性變大，分布變散，斜率就變小。" },
    { q: "What does it mean if BTI data were taken one second after the stress was removed?", o: ["The device was still under full stress.", "The activation energy must be zero.", "The measured shift may be smaller than the shift during stress.", "The device has failed from hot carriers."], a: 2, w: "BTI 移除應力後會立刻開始回復，延遲越久，量到的偏移越小，會低估實際的劣化。" },
    { q: "“231 units passed 1,000 hours with zero failures.” 哪個結論最恰當？", o: ["產品保證能用十年", "不良率確定是零", "活化能已經由這次測試求出", "在此條件下，不良率很可能低於約 1%"], a: 3, w: "零失效只給不良率的上限，231 顆在 90% 信心下約是 1%。只有一個溫度也求不出活化能，要換算成使用壽命還需要加速模型。" },
    { q: "Which change makes a copper line less likely to fail by electromigration?", o: ["A higher line temperature", "A shorter line at the same current density", "A higher current density", "A narrower line carrying the same current"], a: 1, w: "導線短於 Blech 長度時，背向應力能抵銷電子風。升溫、提高電流密度都會縮短壽命；同樣電流走更窄的線，電流密度反而更高。" }
  ],
  next: "晶粒本身夠耐用，接著要裝進封裝。下一集看熱往哪裡走、錫球為什麼疲勞，以及測試怎麼決定有多少壞晶片溜到客戶手上。",
  refs: [
    { t: "NIST/SEMATECH e-Handbook: Electromigration model（Black 方程式形式與常見 Ea、n，2026 年查閱）", url: "https://www.itl.nist.gov/div898/handbook/apr/section1/apr153.htm" },
    { t: "NIST/SEMATECH e-Handbook: Weibull（63.2% 壽命與形狀參數意義，2026 年查閱）", url: "https://www.itl.nist.gov/div898/handbook/apr/section1/apr162.htm" },
    { t: "TU Wien, R. L. de Orio 博士論文: Blech 效應與銅的臨界乘積 2,000–10,000 A/cm（2026 年查閱）", url: "https://www.iue.tuwien.ac.at/phd/orio/node26.html" },
    { t: "TU Wien, R. L. de Orio 博士論文: 銅導線的擴散路徑與活化能（2026 年查閱）", url: "https://www.iue.tuwien.ac.at/phd/orio/node13.html" },
    { t: "US Patent 6864701: Test patterns for vacancy diffusion area（應力遷移的烘烤測試條件，2026 年查閱）", url: "https://patents.google.com/patent/US6864701" },
    { t: "US Patent 8435802: Conductor layout technique to reduce stress-induced void formations（應力遷移約在 100–200 °C 最明顯與原因，2026 年查閱）", url: "https://patents.google.com/patent/US8435802B2/en" },
    { t: "TU Wien, M. Rovitto 博士論文: Black's Equation（n 的物理意義，2026 年查閱）", url: "https://www.iue.tuwien.ac.at/phd/rovitto/node24.html" },
    { t: "University of Waterloo 論文: Bimodal Gate Oxide Breakdown（滲流模型，Weibull 斜率隨厚度變化，2008）", url: "https://uwspace.uwaterloo.ca/items/85852d46-3adf-43f1-8715-8385fb82d1da" },
    { t: "Starkov et al., SISPAD 2011: Worst-Case Hot-Carrier Degradation Conditions（長通道最壞偏壓，2011）", url: "https://in4.iue.tuwien.ac.at/pdfs/sispad2011/pdf/7-3.pdf" },
    { t: "EOS/ESD Association: Device Sensitivity and Testing（HBM、CDM 波形與數值，2026 年查閱）", url: "https://www.esda.org/esd-overview/esd-fundamentals/part-5-device-sensitivity-and-testing/" },
    { t: "Texas Instruments SCAA124: Latch-Up（保護環與 JESD78，2015）", url: "https://www.ti.com/lit/pdf/scaa124" },
    { t: "NASA NEPP Workshop: Life test sampling（JESD47 的 3 批 × 77 顆與統計意義，2023）", url: "https://nepp.nasa.gov/workshops/etw2023/talks/15-JUN-THU/1000_Chen_20230009005.pdf" },
    { t: "Wikipedia: Negative-bias temperature instability（回復與 PBTI，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Negative-bias_temperature_instability" },
    { t: "Wikipedia: High-temperature operating life（0.7 eV 假設值與加速因子算例，2026 年查閱）", url: "https://en.wikipedia.org/wiki/High-temperature_operating_life" },
    { t: "Ogawa 等人：Stress-induced voiding under vias connected to wide Cu metal leads, IRPS（摘要：約 190 °C 附近空洞長得最快，2002）", url: "https://search.isc.ac/inventory/49/2427122.htm" }
  ]
},
// ---------------------------------------------------------- a11
{
  no: 11, id: "a11", phase: 5, tier: "封測｜熱、應力、訊號、覆蓋率",
  title: "先進封裝、散熱與測試工程",
  hook: "測試覆蓋率 99%，聽起來很安全。每一百萬顆出貨，還會有幾顆壞的？",
  goals: [
    "能說明扇出型封裝的流程，並用接點間距估算接點密度",
    "能用熱阻算接面溫度、用 CTE 差估錫球剪應變、用覆蓋率與良率估漏測率，並說出各式的成立條件",
    "能用英文說出測試結果的原因、對比與後續行動"
  ],
  tags: "扇出型封裝、熱阻、接面溫度、CTE、錫球疲勞、接點間距、訊號完整性、DFT、掃描鏈、覆蓋率、shmoo、漏測",
  formula: R`T_J=T_A+P\,R_{\theta JA},\qquad \Delta\gamma\approx\frac{L_D}{h}\,\Delta\alpha\,\Delta T,\qquad DL=1-Y^{\,1-T}`,
  pre: [
    { q: "資料表寫 RθJA ＝ 40 °C/W。把它直接拿來算你自己電路板上的晶片溫度，可靠嗎？", a: "不可靠。RθJA 是在標準測試板上量的，會隨電路板設計、氣流而變，適合比較不同封裝，不適合直接預測實際系統。" },
    { q: "矽晶片焊在有機基板上，升溫後哪一邊伸長得多？", a: "有機基板。矽的熱膨脹係數約 2.6 ppm/°C，有機基板約 15 ppm/°C，差異由錫球承受。" },
    { q: "測試覆蓋率 100% 代表不會有壞晶片出貨嗎？", a: "不代表。覆蓋率是針對某一種故障模型算的，例如 stuck-at；模型沒描述到的缺陷仍可能漏掉。" }
  ],
  terms: [
    { en: "fan-out packaging", m: "/ˈfæn aʊt ˌpækɪdʒɪŋ/", zh: "扇出型封裝", d: "把接點用重佈線層拉到晶粒範圍之外的封裝。", col: "fan-out wafer-level packaging (FOWLP)", ex: "Fan-out packaging spreads the connections beyond the die edge, so a small die can still have hundreds of solder balls.", exZh: "扇出型封裝把接點拉到晶粒邊緣之外，所以小晶粒也能有幾百顆錫球。", core: true },
    { en: "thermal resistance", m: "/ˈθɝːməl rɪˈzɪstəns/", zh: "熱阻", d: "每消耗 1 W 造成的溫度差，單位 °C/W，越小越好散熱。", col: "junction-to-ambient thermal resistance／lower the thermal resistance", ex: "The thermal resistance from junction to case is only 0.1 degrees per watt, so most of the temperature drop is elsewhere.", exZh: "從接面到外殼的熱阻只有每瓦 0.1 度，所以大部分的溫差落在別的地方。", core: true },
    { en: "CTE mismatch", m: "/ˌsiː tiː ˈiː ˈmɪsmætʃ/", zh: "熱膨脹係數不匹配", d: "兩種相接材料受熱伸長量不同，在介面產生應力。", col: "a large CTE mismatch／stress from CTE mismatch", ex: "CTE mismatch between the silicon die and the organic substrate bends the package every time the power goes on and off.", exZh: "矽晶粒與有機基板的熱膨脹係數不匹配，每次開關電源都會讓封裝彎曲。", core: true },
    { en: "solder fatigue", m: "/ˈsɑːdɚ fəˈtiːɡ/", zh: "錫球疲勞（焊點疲勞）", d: "溫度反覆升降，焊點來回受剪，裂縫逐漸長大到斷開。", col: "solder joint fatigue life／thermal cycling fatigue", ex: "Solder fatigue usually starts at the corner balls, because they sit farthest from the center of the package.", exZh: "錫球疲勞通常從角落的錫球開始，因為它們離封裝中心最遠。", core: true },
    { en: "bond pitch", m: "/ˈbɑːnd ˌpɪtʃ/", zh: "接合間距", d: "相鄰兩個接點的中心到中心距離。", col: "a 40 µm bond pitch／shrink the bond pitch", ex: "Cutting the bond pitch in half gives us four times as many connections in the same area.", exZh: "接合間距縮小一半，同樣面積內的連線數就變成四倍。", core: true },
    { en: "signal integrity", m: "/ˈsɪɡnəl ɪnˈtɛɡrəti/", zh: "訊號完整性", d: "訊號經過通道之後，仍能被正確判讀的程度。", col: "a signal integrity issue／signal integrity simulation", ex: "Poor signal integrity on this trace forces us to run the link at a lower data rate than we planned.", exZh: "這條走線的訊號完整性不佳，迫使我們把連線速率降到原先規劃以下。", core: true },
    { en: "design for test", m: "/dɪˌzaɪn fɚ ˈtɛst/", zh: "可測試性設計（DFT）", d: "設計時就加入測試電路，讓製造缺陷容易被找出來。", col: "DFT logic／insert DFT structures", ex: "Design for test adds a few percent of area, but it saves far more by catching bad dies before packaging.", exZh: "可測試性設計會多用百分之幾的面積，但能在封裝前抓出壞晶粒，省下的更多。", core: true },
    { en: "scan chain", m: "/ˈskæn ˌtʃeɪn/", zh: "掃描鏈", d: "測試模式下把正反器串成移位暫存器，用來送入並讀出測試值。", col: "stitch flip-flops into a scan chain／a broken scan chain", ex: "Each scan chain lets the tester load known values into thousands of flip-flops through a single input pin.", exZh: "每一條掃描鏈都讓測試機能從單一輸入腳，把已知的值載入幾千個正反器。", core: true },
    { en: "test coverage", m: "/ˈtɛst ˌkʌvərɪdʒ/", zh: "測試覆蓋率", d: "某種故障模型的所有故障中，測試圖樣能偵測到的比例。", col: "stuck-at coverage of 99%／improve test coverage", ex: "Test coverage went from 95 to 99 percent after we added two hundred patterns for the memory interface.", exZh: "我們為記憶體介面增加兩百組圖樣之後，測試覆蓋率從 95% 提高到 99%。", core: true },
    { en: "shmoo plot", m: "/ˈʃmuː ˌplɑːt/", zh: "Shmoo 圖", d: "掃描兩個條件（常為電壓與頻率），標出通過與失效範圍的圖。", col: "run a shmoo plot／the edge of the shmoo plot", ex: "The shmoo plot shows that this part passes at 2.5 GHz only when the supply is above 0.85 volts.", exZh: "Shmoo 圖顯示，這顆零件只有在電源高於 0.85 伏特時，才能在 2.5 GHz 通過。", core: true },
    { en: "speed binning", m: "/ˈspiːd ˌbɪnɪŋ/", zh: "速度分級", d: "依測得的最高頻率把晶片分成不同等級出售。", col: "speed bins／bin the parts by speed", ex: "Speed binning lets us sell slower dies as a lower-priced product instead of throwing them away.", exZh: "速度分級讓我們能把較慢的晶粒當成低價產品出售，而不是丟掉。", core: true },
    { en: "test escape", m: "/ˈtɛst ɪˌskeɪp/", zh: "漏測（測試逃逸）", d: "其實有缺陷，卻通過所有測試而出貨的零件。", col: "reduce test escapes／a test escape rate in DPPM", ex: "One test escape at a data center customer can cost more than testing the whole lot for another minute.", exZh: "在資料中心客戶那裡出現一次漏測，代價可能比整批貨多測一分鐘還高。", core: true },
    { en: "epoxy molding compound", m: "/ɪˈpɑːksi ˈmoʊldɪŋ ˌkɑːmpaʊnd/", zh: "環氧樹脂封裝材料（EMC）", d: "包覆晶粒、提供保護與支撐的塑膠，填有氧化矽顆粒。", col: "epoxy molding compound (EMC)／cure the molding compound", ex: "The epoxy molding compound shrinks as it cures, which pulls the wafer into a bowl shape before the next step.", exZh: "環氧樹脂封裝材料在固化時收縮，下一站之前就把晶圓拉成碗狀。" },
    { en: "reconstituted wafer", m: "/ˌriːˈkɑːnstəˌtuːtɪd ˈweɪfɚ/", zh: "重組晶圓", d: "把切好的好晶粒重新排列、用封膠固定成的圓片。", col: "mold a reconstituted wafer／reconstituted wafer warpage", ex: "Only tested good dies are placed on the reconstituted wafer, and the gaps between them are filled with molding compound.", exZh: "只有測過的好晶粒會放到重組晶圓上，晶粒之間的空隙用封膠填滿。" },
    { en: "junction temperature", m: "/ˈdʒʌŋkʃən ˈtɛmprətʃɚ/", zh: "接面溫度", d: "電晶體所在位置的溫度，決定壽命與漏電，寫作 T_J。", col: "the maximum junction temperature／keep the junction temperature below 105 °C", ex: "We estimate a junction temperature of 98 degrees at full load, which leaves only seven degrees of margin.", exZh: "我們估計滿載時的接面溫度是 98 度，只剩七度的餘裕。" },
    { en: "heat spreader", m: "/hiːt ˈsprɛdɚ/", zh: "均熱片", d: "蓋在晶粒上的金屬片，把熱點攤開到較大面積。", col: "an integrated heat spreader／attach the heat spreader", ex: "The copper heat spreader moves heat sideways, so the hot spot above the processor core is much less sharp.", exZh: "銅製的均熱片把熱往旁邊帶，所以處理器核心上方的熱點緩和許多。" },
    { en: "reflow", m: "/ˈriːfloʊ/", zh: "迴焊", d: "加熱到焊料熔點以上，讓焊料熔化並形成接點。", col: "a reflow oven／the peak reflow temperature", ex: "During reflow, the package can warp enough to lift the corner balls off the board and leave them open.", exZh: "迴焊時，封裝可能翹曲到讓角落的錫球離開電路板，形成斷路。" },
    { en: "intermetallic compound", m: "/ˌɪntɚməˈtælɪk ˈkɑːmpaʊnd/", zh: "介金屬化合物（IMC）", d: "焊料與銅反應生成的層，例如 Cu₆Sn₅，太厚會變脆。", col: "an intermetallic compound layer／IMC growth", ex: "A thin intermetallic compound layer proves that the joint has bonded, but it keeps growing whenever the part runs hot.", exZh: "一層薄的介金屬化合物證明焊點已經接合，但只要零件持續高溫運作，它就會一直變厚。" },
    { en: "eye diagram", m: "/aɪ ˈdaɪəˌɡræm/", zh: "眼圖", d: "把許多位元的波形疊在一起，中間張開的區域代表餘裕。", col: "an open eye diagram／eye height and eye width", ex: "The eye diagram is almost closed at the receiver, so we need either a shorter channel or stronger equalization.", exZh: "接收端的眼圖幾乎閉合，所以我們需要更短的通道，或更強的等化。" },
    { en: "insertion loss", m: "/ɪnˈsɝːʃən lɔːs/", zh: "插入損耗", d: "訊號通過通道後減弱的量，以 dB 表示，頻率越高通常越大。", col: "insertion loss at the Nyquist frequency／an insertion loss of 8 dB", ex: "Insertion loss rises with frequency, which is why the same cable works at 4 gigabits but fails at 9.", exZh: "插入損耗隨頻率上升，所以同一條纜線在 4 Gb/s 能用，到 9 Gb/s 就不行。" },
    { en: "built-in self-test", m: "/ˌbɪlt ɪn ˌsɛlf ˈtɛst/", zh: "內建自我測試（BIST）", d: "晶片內的電路自己產生測試圖樣並檢查結果。", col: "memory BIST／run built-in self-test at power-on", ex: "Built-in self-test checks every memory block at full speed without sending the data out to an expensive tester.", exZh: "內建自我測試能以全速檢查每一塊記憶體，不必把資料送到昂貴的測試機。" },
    { en: "stuck-at fault", m: "/ˈstʌk æt fɔːlt/", zh: "固定型故障", d: "假設某個節點永遠卡在 0 或 1 的故障模型。", col: "a stuck-at-0 fault／the stuck-at fault model", ex: "The stuck-at fault model is simple, but it does not describe a transistor that switches correctly and too slowly.", exZh: "固定型故障模型很簡單，但它描述不了「切換正確、只是太慢」的電晶體。" },
    { en: "guard band", m: "/ɡɑːrd bænd/", zh: "防護帶（測試餘裕）", d: "把測試界限訂得比規格更嚴，用來抵銷量測誤差與老化。", col: "add a 5% guard band／tighten the guard band", ex: "We test at 2.6 GHz and sell at 2.5 GHz, so the guard band covers tester error and aging.", exZh: "我們用 2.6 GHz 測試、以 2.5 GHz 出售，防護帶用來涵蓋測試機誤差與老化。" },
    { en: "system-level test", m: "/ˈsɪstəm ˌlɛvəl tɛst/", zh: "系統級測試（SLT）", d: "讓晶片在接近實際系統的環境執行真實軟體的測試。", col: "run system-level test／an SLT-only failure", ex: "System-level test boots a real operating system, and that is how it finds failures that scan patterns never trigger.", exZh: "系統級測試會啟動真正的作業系統，因此能找到掃描圖樣從來不會觸發的失效。" }
  ],
  practice: {
    intro: "你負責一顆運算晶片的封裝與測試計畫。以下數據都是練習用數字，並已寫明每題採用的簡化。",
    items: [
      { q: R`晶片功耗 200 W，環境溫度 40 °C。熱從接面到外殼、經導熱材料、再由散熱器到空氣，熱阻依序是 0.10、0.05、0.15 °C/W。假設熱全部走這條路，接面溫度是幾 °C？`, a: 100, tol: 0.5, hint: "熱阻串聯直接相加，溫升 ＝ 功率 × 總熱阻。", explain: R`總熱阻 $0.10+0.05+0.15=0.30$ °C/W，溫升 $200\times0.30=60$ °C，$T_J=40+60=100$ °C。散熱器占了一半的溫升，所以先改善它最有效。這是穩態、功率均勻分布的估計，實際熱點會更高。` },
      { q: R`一個扇出型封裝焊在電路板上，最外側錫球離中心 $L_D=8$ mm，錫球高度 $h=0.25$ mm，兩邊熱膨脹係數差 10 ppm/°C，溫度循環範圍 100 °C。用 $\Delta\gamma\approx\dfrac{L_D}{h}\Delta\alpha\,\Delta T$，剪應變範圍是幾 %？`, a: 3.2, tol: 0.05, hint: "10 ppm ＝ 10 × 10⁻⁶。先算長度比 8／0.25。", explain: R`$8/0.25=32$；$\Delta\alpha\,\Delta T=10\times10^{-6}\times100=10^{-3}$；$\Delta\gamma=0.032=3.2\%$。此式假設封裝不彎曲、沒有底部填膠、位移全由錫球承受，所以是偏高的一階估計。要降低應變，可以縮小封裝、加高錫球，或減少 CTE 差。` },
      { q: R`晶粒良率 $Y=80\%$，故障覆蓋率 $T=99\%$。用 Williams–Brown 模型 $DL=1-Y^{1-T}$，出貨品中有缺陷的比例約是多少 ppm？`, a: 2229, tol: 25, hint: "指數 1 − T ＝ 0.01。算出比例後乘以 10⁶。", explain: R`$0.8^{0.01}=\exp(0.01\times\ln0.8)=\exp(-0.0022314)=0.997771$，$DL=0.002229$，約 2,229 ppm，也就是每一百萬顆約 2,200 顆。覆蓋率只有 95% 時約 11,100 ppm；提高到 99.9% 則約 223 ppm。` },
      { q: "一顆晶片有 200 萬個掃描正反器，平均分成 500 條掃描鏈，要跑 5,000 組圖樣，移位時脈 50 MHz。假設載入新圖樣與送出上一筆結果同時進行，並忽略擷取週期，掃描測試約需幾秒？", a: 0.4, tol: 0.01, hint: "一組圖樣需要的週期數 ＝ 每條鏈的長度。", explain: R`每條鏈長 $2{,}000{,}000/500=4{,}000$ 個正反器，一組圖樣要 4,000 個週期。總週期 $4{,}000\times5{,}000=2\times10^7$，除以 $50\times10^6$ Hz 得 0.4 秒。鏈的數量加倍，每條就減半，時間也減半；測試壓縮用的就是這個道理。` }
    ]
  },
  notes: [
    { h: "晶粒太小，接點擺不下：扇出型封裝", b: "<p>晶粒縮小了，要接出去的訊號卻沒有變少。一般的晶圓級封裝只能把錫球放在晶粒正下方，位置不夠用。扇出型封裝（fan-out packaging）的解法是把地盤做大：</p><ol><li>先切割，挑出測過的好晶粒。</li><li>拉開距離，重新排在載板上，用環氧樹脂封裝材料（EMC）灌成一片圓形的重組晶圓（reconstituted wafer）。</li><li>在上面做重佈線層（RDL），把接點往外拉到晶粒範圍之外。</li><li>植球、切割。</li></ol><p>以上是先放晶粒的 die-first；也有先做 RDL、最後才接晶粒的 die-last。兩者最頭痛的都是翹曲：一篇 2022 年的研究採用的數值，矽是 2.8 ppm/°C、EMC 在玻璃轉移溫度以下 7、以上 22 ppm/°C，加上固化收縮，整片就會彎。常用的說法是 <i>Warpage is driven by the CTE mismatch between the mold compound and silicon.</i></p>" },
    { h: "接合間距：縮一半，密度變四倍", b: R`<p>接合間距（bond pitch）是中心到中心的距離。正方形排列時，每 mm² 的接點數是 $1/p^2$（$p$ 以 mm 計）：間距 40 µm 約 625 個，10 µm 約 10,000 個。間距除以 4，密度乘以 16。</p><p>用焊料的接點要經過迴焊（reflow）。常用的錫銀銅焊料約在 217 °C 開始熔化，峰值溫度要再高一些。間距太小時，熔化的焊料會被擠到隔壁造成短路，這是微凸塊縮小的主要障礙。hybrid bonding 改成銅對銅直接接合，不用焊料，才能往更小走。依 Tom's Hardware 的整理，截至 2026 年 9 月，台積電 SoIC 的接合間距由 2023 年的 9 µm 縮到 2025 年的 6 µm。</p><p>焊料和銅會反應成介金屬化合物（intermetallic compound），主要是 Cu₆Sn₅ 與 Cu₃Sn。薄薄一層表示有接合好；高溫下它會繼續長厚，焊點就變脆。所以它的英文說明常是 <i>necessary but harmful if too thick</i>。</p>` },
    { h: "熱阻：把散熱當成電路來算", b: R`<p>熱阻（thermal resistance）和電阻很像：功率是電流，溫差是電壓。串聯相加，所以</p><p>$$T_J=T_A+P\,R_{\theta JA}$$</p><ul><li>$T_J$：接面溫度（junction temperature），°C。</li><li>$T_A$：環境溫度，°C。</li><li>$P$：消耗的功率，W。</li><li>$R_{\theta JA}$：接面到環境的總熱阻，°C/W。</li></ul><p>成立條件是穩態，而且所有的熱都走同一條路。最常見的誤用，是把資料表的 $R_{\theta JA}$ 直接套進自己的系統。德州儀器的應用文件明白指出，它不是封裝本身的常數：靜止空氣中的標準測試，70%–95% 的熱是從測試板散掉的，板子一換，數字就變。它適合比較封裝，不適合預測實際溫度。</p><p>均熱片（heat spreader）並不會讓熱消失，它把小面積的熱點攤大，讓後面的導熱材料與散熱器更有效率。英文說 <i>spread the heat</i>，不是 <i>remove the heat</i>。</p>` },
    { h: "熱脹冷縮怎麼把錫球扯裂", b: R`<p>矽約 2.6 ppm/°C，銅約 17 ppm/°C，有機基板約 15 ppm/°C。溫度一變，兩邊伸長量不同，這就是 CTE mismatch（熱膨脹係數不匹配），中間的錫球被來回剪切。剪應變的一階估計是</p><p>$$\Delta\gamma\approx\frac{L_D}{h}\,\Delta\alpha\,\Delta T$$</p><p>$L_D$ 是錫球離封裝中心（中性點）的距離，$h$ 是錫球高度，兩者單位要相同；$\Delta\alpha$ 是熱膨脹係數差（1/°C），$\Delta T$ 是溫度變化（°C）。它假設封裝不彎曲，也沒有底部填膠，所以是用來比較設計的一階估計，不是精確應力分析。</p><p>三個結論可以直接讀出來：離中心最遠的角落錫球最先壞；封裝越大越危險；錫球越矮應變越大。</p><p>錫球疲勞（solder fatigue）是反覆累積的結果。Coffin–Manson 型的模型說，壽命和塑性應變的次方成反比，所以應變減半，壽命會增加不只一倍。填入底部填膠（underfill）能把應力分散到整個面，錫球就不必單獨承受。</p>` },
    { h: "訊號完整性：眼睛要張得開", b: R`<p>速率提高後，走線不再只是導線。介電損耗和導體損耗都隨頻率上升，通道像低通濾波器：高頻成分先被吃掉，位元的邊緣變鈍，前一個位元的尾巴拖進下一個。</p><p><b>插入損耗</b>（insertion loss）用 dB 表示減弱多少。電壓比是 $10^{-\mathrm{dB}/20}$：損失 6 dB 剩約一半，12 dB 剩約四分之一。通常看 Nyquist 頻率，也就是 NRZ 資料率的一半：8 Gb/s 看 4 GHz。</p><p><b>眼圖</b>（eye diagram）把許多位元疊起來，中間的開口就是餘裕：高度是電壓餘裕，寬度是時間餘裕。Teledyne LeCroy 用一條 20 吋的 FR-4 走線示範，−4 dB 時幾乎沒影響，約 −12 dB 時眼睛只剩一條縫；它因此把 −12 dB 當成沒有等化時的實用極限。那是一個例子的經驗值，不是規格。</p><p>訊號完整性（signal integrity）不好時，解法有三類：縮短通道、換低損耗材料、在兩端加等化。先進封裝把晶粒靠近，做的就是第一種。</p>` },
    { h: "看不到裡面，怎麼測：DFT 與掃描鏈", b: "<p>晶片有幾億個節點，外面只有幾百到幾千個接腳。可測試性設計（design for test）在設計時就留好通道，最核心的是掃描鏈（scan chain）：</p><ol><li>測試模式下，正反器串成一條長長的移位暫存器，把已知的值一個一個送進去。</li><li>切回正常模式，跑一個時脈，讓邏輯算出結果。</li><li>再切回掃描模式，把結果移出來和預期值比對。</li></ol><p>鏈越長，移位越久，所以會切成很多條同時進行。記憶體則常用內建自我測試（built-in self-test）：晶片自己產生圖樣、自己比對，只回報通過與否。</p><p>圖樣要抓什麼，得先有故障模型。最基本的是 stuck-at fault：假設某個節點永遠是 0 或 1。測試覆蓋率（test coverage）就是「抓得到的故障數 ÷ 模型中的故障總數」。所以看到 99%，第一個要問的是 <i>Coverage of which fault model?</i> stuck-at 很高，不代表抓得到太慢的電晶體。有些工具另把「扣除無法測的故障」後的比例稱為 test coverage，和 fault coverage 分開，引用時要說明定義。</p>" },
    { h: "漏測率：覆蓋率與良率一起決定", b: R`<p>測試逃逸（test escape）是有缺陷卻通過測試的零件。Williams–Brown 模型估計出貨品的不良比例：$DL=1-Y^{1-T}$，$Y$ 是良率，$T$ 是故障覆蓋率，都用 0 到 1 的小數。它假設各故障出現機率相同、彼此獨立，而且缺陷都符合故障模型，所以是粗估。</p><table><tr><th>良率</th><th>覆蓋率</th><th>估計不良（ppm）</th></tr><tr><td>80%</td><td>95%</td><td>約 11,100</td></tr><tr><td>80%</td><td>99%</td><td>約 2,230</td></tr><tr><td>80%</td><td>99.9%</td><td>約 220</td></tr></table><p>Shmoo 圖（shmoo plot）掃描電壓和頻率，看通過的範圍離工作點有多遠。速度分級（speed binning）依最高頻率分等出售。防護帶（guard band）則把測試條件訂得比規格嚴：留太少，邊緣品會溜出去；留太多，會誤殺好晶片，這是漏測與良率的取捨。</p><p>掃描測不到的互動問題，要靠系統級測試（system-level test）跑真實軟體來抓。它每顆可能要好幾分鐘，也很難算出覆蓋率，所以是補充，不是取代。</p>` },
    { h: "英文用法：對比、因果、後續", b: "<p>測試會議最常講三件事：</p><ul><li><b>對比</b>：<i>All ten parts passed scan, whereas two of them failed system-level test.</i> whereas 比 but 更適合並列數據。</li><li><b>因果</b>：<i>The corner balls cracked first because they are farthest from the center.</i>／<i>The higher loss leads to a smaller eye opening.</i> lead to 後面接結果。</li><li><b>後續</b>：<i>We'll add a delay test to screen for slow paths.</i> screen for 是「篩出」；<i>screen out</i> 是「篩掉」。</li></ul><p>說「裕度」用 margin：<i>We have seven degrees of margin.</i> 說「在……條件下」用 at：<i>at 0.85 volts, at 105 degrees</i>。</p><p>易混淆字：<b>coverage</b>（測得到多少故障）不是 <b>yield</b>（多少是好的）。<b>guard band</b>（測試餘裕）不是上一集的 <b>guard ring</b>（防閂鎖的保護環）。<b>solder</b> 的 l 在美式英文不發音，唸 /ˈsɑːdɚ/。<b>DPPM</b> 是 defective parts per million，唸字母。</p>" }
  ],
  parse: [
    {
      src: "Test report｜漏測分析報告",
      en: "Three of the five returned units passed every scan pattern but failed at low voltage in the shmoo plot, which suggests a resistive defect that the stuck-at model does not cover.",
      chunks: [
        { en: "Three of the five returned units ", zh: "五顆退貨中的三顆", role: "subject" },
        { en: "passed ", zh: "通過了", role: "verb" },
        { en: "every scan pattern ", zh: "每一組掃描圖樣", role: "object" },
        { en: "but ", zh: "但是", role: "connector" },
        { en: "failed ", zh: "失效", role: "verb" },
        { en: "at low voltage in the shmoo plot, ", zh: "在 shmoo 圖的低電壓區", role: "modifier" },
        { en: "which suggests a resistive defect that the stuck-at model does not cover.", zh: "這暗示有一種 stuck-at 模型涵蓋不到的電阻性缺陷", role: "modifier" }
      ],
      zh: "五顆退貨中有三顆通過了每一組掃描圖樣，但在 shmoo 圖的低電壓區失效，這暗示有一種 stuck-at 模型涵蓋不到的電阻性缺陷。",
      tip: "一個主詞帶兩個動詞：passed … but failed …。逗號後的 which 指的是前面整件事，不是 plot。suggests 是「數據指向」，還沒證實；that the stuck-at model does not cover 修飾 defect。"
    },
    {
      src: "Package datasheet｜封裝規格書",
      en: "The junction-to-ambient thermal resistance listed in Table 2 was measured on a standard test board in still air and should not be used to predict the junction temperature in your system.",
      chunks: [
        { en: "The junction-to-ambient thermal resistance ", zh: "接面到環境的熱阻", role: "subject" },
        { en: "listed in Table 2 ", zh: "列在表 2 的", role: "modifier" },
        { en: "was measured ", zh: "是量測得到的", role: "verb" },
        { en: "on a standard test board in still air ", zh: "在靜止空氣中的標準測試板上", role: "modifier" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "should not be used ", zh: "不應該用來", role: "verb" },
        { en: "to predict the junction temperature in your system.", zh: "預測你系統中的接面溫度", role: "modifier" }
      ],
      zh: "表 2 所列的接面到環境熱阻，是在靜止空氣中的標準測試板上量得的，不應該用來預測你系統中的接面溫度。",
      tip: "listed in Table 2 是過去分詞片語，修飾主詞，不是主要動詞；真正的動詞是 was measured 和 should not be used。規格書的 should not 是強烈建議，讀到時要回頭找它的測試條件。"
    }
  ],
  dialog: [
    { who: "Leo", en: "The customer sent back five parts. All of them passed our final test. They look like test escapes.", zh: "客戶退回五顆零件，全都通過我們的最終測試。看起來是漏測。" },
    { who: "Mia", en: "Our test coverage is 99 percent, though. How did they get through?", zh: "可是我們的測試覆蓋率有 99%，它們是怎麼過關的？" },
    { who: "Leo", en: "Ninety-nine percent of stuck-at faults. What about parts that are just too slow?", zh: "那是 stuck-at 故障的 99%。那些只是太慢的零件呢？" },
    { who: "Mia", en: "Right. I ran a shmoo plot last night, and three units fail below 0.8 volts at full speed.", zh: "對。我昨晚跑了 shmoo 圖，有三顆在全速、低於 0.8 伏特時失效。" },
    { who: "Leo", en: "And the other two?", zh: "另外兩顆呢？" },
    { who: "Mia", en: "They only fail when they're hot. I suspect a cracked corner joint, maybe solder fatigue.", zh: "只有變熱才失效。我懷疑是角落的焊點裂了，可能是錫球疲勞。" },
    { who: "Leo", en: "That would fit. The package is large, and the CTE mismatch is worst at the corners.", zh: "這說得通。封裝很大，角落的熱膨脹不匹配最嚴重。" },
    { who: "Mia", en: "So we have two different problems. Those three low-voltage failures are test escapes, so I'll add a delay test to the scan chain patterns.", zh: "所以有兩個不同的問題。低電壓失效的那三顆是漏測，我會在掃描鏈圖樣裡加入延遲測試。" },
    { who: "Leo", en: "Good. For the second one, ask the packaging team for a cross-section, and check the thermal resistance on the customer's board.", zh: "好。第二個，請封裝團隊做切片，並確認客戶板子上的熱阻。" },
    { who: "Mia", en: "Will do. I'll keep the two groups separate in the report so nobody mixes up the causes.", zh: "沒問題。報告裡我會把兩組分開寫，免得大家把原因混在一起。" }
  ],
  drill: [
    { s: "The corner joints cracked after eight hundred cycles because of solder ____.", a: ["fatigue"], zh: "因為錫球疲勞，角落的焊點在八百次循環後裂開。", hint: "反覆受力之後的「疲勞」，f 開頭" },
    { s: "The larger the CTE ____, the higher the stress in the joint.", a: ["mismatch", "difference"], zh: "熱膨脹係數差得越多，焊點的應力越高。", hint: "不匹配，match 加字首" },
    { s: "Lower thermal ____ means a cooler chip at the same power.", a: ["resistance", "resistances"], zh: "熱阻越低，同樣功率下晶片越涼。", hint: "和電路裡的 R 同一個字" },
    { s: "The flip-flops are connected into a long scan ____.", a: ["chain", "chains"], zh: "正反器被串成一條長長的掃描鏈。", hint: "「鏈條」" },
    { s: "A defective part that passes every test is called a test ____.", a: ["escape"], zh: "有缺陷卻通過所有測試的零件，稱為漏測。", hint: "字面意思是「逃走」" },
    { s: "The ____ diagram shows how much voltage and timing margin is left.", a: ["eye"], zh: "眼圖顯示還剩下多少電壓與時間餘裕。", hint: "臉上的器官" },
    { s: "Let's run a ____ plot to see how low the voltage can go.", a: ["shmoo"], zh: "我們來跑一張 shmoo 圖，看電壓能降到多低。", hint: "名字來自漫畫角色，sh 開頭" },
    { s: "With hybrid bonding, the bond ____ can shrink below ten micrometers.", a: ["pitch"], zh: "用 hybrid bonding，接合間距可以縮到十微米以下。", hint: "中心到中心的距離" },
    { s: "Parts that miss the top speed go into a lower speed ____.", a: ["bin", "bins", "grade"], zh: "達不到最高速度的零件，會歸到較低的速度等級。", hint: "原意是「箱子、桶子」，三個字母" },
    { s: "We need better signal ____ before we can raise the data rate.", a: ["integrity"], zh: "要先改善訊號完整性，才能提高資料率。", hint: "「完整性」，i 開頭" }
  ],
  quiz: [
    { q: "Which statement about the junction-to-ambient value in a datasheet is correct?", o: ["It is a fixed property of the silicon die.", "It depends on the test board and the airflow.", "It equals the junction temperature divided by the ambient temperature.", "It becomes zero when a heat spreader is added."], a: 1, w: "RθJA 是整個系統的數值，換電路板或氣流就會變。資料表的數字是在標準測試板上量的，適合比較，不適合直接預測。" },
    { q: "接合間距從 40 µm 縮到 20 µm，同樣面積內的接點數變成幾倍？", o: ["2 倍", "8 倍", "16 倍", "4 倍"], a: 3, w: "正方形排列時，密度和間距的平方成反比：$(40/20)^2=4$。" },
    { q: "Two products have the same 99% fault coverage. Product A yields 90% and product B yields 60%. Which ships more defective parts, according to the Williams–Brown model?", o: ["Product B", "Product A", "Both ship the same number", "Neither ships any"], a: 0, w: "$DL=1-Y^{1-T}$：Y ＝ 0.9 時約 1,050 ppm，Y ＝ 0.6 時約 5,100 ppm。良率越低，混進來的壞晶粒越多，同樣的覆蓋率會漏掉更多。" },
    { q: "Which solder ball usually cracks first in temperature cycling without underfill?", o: ["The one at the center of the package", "The one closest to the power supply", "The one at the corner of the package", "All of them crack at the same time"], a: 2, w: "剪應變和離中性點的距離成正比，角落最遠，應變最大。" },
    { q: "插入損耗 12 dB，訊號電壓大約剩下原來的多少？", o: ["1/2", "1/4", "1/12", "1/8"], a: 1, w: "電壓比是 $10^{-12/20}=0.25$。每 6 dB 約減半，12 dB 就是兩次減半。" },
    { q: "Why does system-level test find failures that scan test misses?", o: ["It has a higher measured stuck-at coverage.", "It takes less time per part.", "It is done before the wafer is diced.", "It runs real software under conditions close to actual use."], a: 3, w: "SLT 以真實軟體和接近實際的條件操作，能觸發各區塊之間的互動。它的覆蓋率其實很難量化，每顆花的時間也比較長。" },
    { q: "“We tightened the guard band.” 這樣做最可能的代價是？", o: ["漏測會增加", "錫球會更容易疲勞", "一些其實合格的晶片會被判失效", "掃描鏈會變長"], a: 2, w: "防護帶加嚴，漏測會減少，但邊緣的好晶片也會被淘汰，良率下降。" },
    { q: "In fan-out packaging, what holds the dies in place on the reconstituted wafer?", o: ["Epoxy molding compound", "Gold bonding wires", "The original silicon wafer", "A heat spreader"], a: 0, w: "晶粒切開後重新排列，用環氧樹脂封裝材料灌封成新的圓片；原本的矽晶圓早已切開。" }
  ],
  next: "技術都會了，最後一步是讓別人點頭。下一集練習用英文報告數據、分清百分比與百分點、說清楚相關和因果，再把建議推到簽核。",
  refs: [
    { t: "Materials (MDPI) / PMC8911451: Warpage for Multi-Die Fan-Out Wafer-Level Packaging（流程與 CTE 數值，2022）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8911451/" },
    { t: "Texas Instruments SPRA953D: Semiconductor and IC Package Thermal Metrics（RθJA 的意義與誤用，2024 年修訂）", url: "https://www.ti.com/lit/pdf/spra953" },
    { t: "Wikipedia: Solder fatigue（Engelmaier 剪應變式與 Coffin–Manson，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Solder_fatigue" },
    { t: "Wikipedia: Coefficient of thermal expansion（矽與銅的數值，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Coefficient_of_thermal_expansion" },
    { t: "Wikipedia: Solder（錫銀銅共晶 217 °C 與介金屬化合物，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Solder" },
    { t: "Tom's Hardware: The current state of Hybrid Bonding in 2026（SoIC 接合間距，2026 年 9 月）", url: "https://tomshardware.com/tech-industry/semiconductors/hybrid-bonding-roadmap-examined" },
    { t: "Teledyne LeCroy: How Much Transmission-Line Loss is Too Much?（插入損耗與眼圖模擬，2018）", url: "https://blog.teledynelecroy.com/2018/06/how-much-transmission-line-loss-is-too.html" },
    { t: "Wikipedia: Scan chain（掃描測試步驟，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Scan_chain" },
    { t: "Y. Nakamura, NAIST 博士論文: Studies on Defect Level…（Williams–Brown 公式：良率、覆蓋率與不良水準，2006）", url: "https://naist.repo.nii.ac.jp/record/10310/files/R003829.pdf" },
    { t: "UMBC CMPE 418 講義: Test Economics（考慮缺陷群聚的不良水準模型，2004）", url: "https://www.csee.umbc.edu/courses/undergraduate/CMPE418/Fall04/cpatel2/lectures/chap3_lect03_economics.pdf" },
    { t: "US Patent 7964444（有機基板熱膨脹係數約 15 ppm/°C、底部填膠的作用，2026 年查閱）", url: "https://patents.google.com/patent/US7964444" },
    { t: "Polian et al.: Exploring the Mysteries of System-Level Test（SLT 的角色與限制，2021）", url: "https://arxiv.org/pdf/2103.06656" },
    { t: "Wikipedia: Shmoo plot（定義與名稱由來，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Shmoo_plot" },
    { t: "Chen 等人，ECTC（BT／玻纖基板熱膨脹係數實測 15.86 ppm/°C，2005）", url: "https://scholars.lib.ntu.edu.tw/bitstreams/e8f1bab0-0555-4a02-b66a-7bba45757bdc/download" },
    { t: "Zhang 等人：On-Chip Structures for Fmax Binning, Sensors（依最高頻率做速度分級，2022）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8963108" }
  ]
},
// ---------------------------------------------------------- a12
{
  no: 12, id: "a12", phase: 6, tier: "會議｜從數據到決定",
  title: "用英文報告數據與推動決定",
  hook: "良率從 88% 到 91%。你要說上升 3%、3 個百分點，還是損失少了四分之一？",
  goals: [
    "能分清 percent 與 percentage point，並算出相對變化、差異的信賴區間與期望損失",
    "能分辨 correlate with 與 cause，指出可能的干擾因子，並說明怎麼排除一個假設",
    "能用英文說出一段 90 秒的報告：結論、證據、但書、風險與需要對方做的決定"
  ],
  tags: "executive summary、百分點、趨勢圖、相關與因果、干擾因子、風險評估、備案、簽核",
  formula: R`\Delta_{\mathrm{point}}=p_2-p_1,\qquad \Delta_{\mathrm{relative}}=\frac{p_2-p_1}{p_1}\times100\%`,
  pre: [
    { q: "良率從 80% 升到 84%，用 percentage point 和 percent 各怎麼說？", a: "up 4 percentage points（絕對差），或 a 5 percent relative increase（4 ÷ 80 ＝ 5%）。兩個數字都對，但意思不同。" },
    { q: "“Yield correlates with humidity.” 能不能推論濕度造成良率下降？", a: "不能。相關只表示兩者一起變動，可能有共同原因、方向相反，或只是巧合。要靠受控實驗才能支持因果。" },
    { q: "主管只給你兩分鐘，第一句話該說什麼？", a: "先說結論和你需要的決定，例如 I recommend releasing the lot today，再講最關鍵的一兩個證據。" }
  ],
  terms: [
    { en: "executive summary", m: "/ɪɡˌzɛkjətɪv ˈsʌməri/", zh: "執行摘要（主管摘要）", d: "放在報告最前面，讓決策者只讀這段就能行動。", col: "a one-page executive summary／write the executive summary last", ex: "The executive summary should fit on one slide and state the problem, the evidence, and the decision you need.", exZh: "執行摘要應該放得進一張投影片，寫出問題、證據，以及你需要的決定。", core: true },
    { en: "hypothesis", m: "/haɪˈpɑːθəsɪs/", zh: "假設", d: "可以用數據支持或推翻的解釋；複數是 hypotheses。", col: "a working hypothesis／test a hypothesis", ex: "Our working hypothesis is that the new slurry lot caused the scratches, and we can test it by Thursday.", exZh: "我們目前的假設是新批號的研磨液造成刮痕，星期四前就能驗證。", core: true },
    { en: "quantify", m: "/ˈkwɑːntəˌfaɪ/", zh: "量化", d: "用數字說明影響多大，而不是只說「很多」。", col: "quantify the impact／hard to quantify", ex: "Before we ask for more budget, we have to quantify how much yield this defect actually costs us each month.", exZh: "在要求更多預算之前，我們必須先量化這種缺陷每個月實際損失多少良率。", core: true },
    { en: "correlate with", m: "/ˈkɔːrəˌleɪt wɪð/", zh: "與……相關", d: "兩個量一起變動；只描述關聯，不代表因果。", col: "strongly correlate with／a weak correlation with", ex: "Particle counts correlate with the number of wafers since the last clean, but that alone does not prove the cause.", exZh: "微粒數與上次清潔後跑過的片數相關，但只憑這點還不能證明原因。", core: true },
    { en: "rule out", m: "/ˌruːl ˈaʊt/", zh: "排除（可能性）", d: "用證據證明某個原因不可能，把它從名單上刪掉。", col: "rule out a cause／cannot rule out", ex: "We cannot rule out the etch chamber yet, because two of the bad lots went through it on the same day.", exZh: "我們還不能排除蝕刻腔體，因為有兩批壞的在同一天經過它。", core: true },
    { en: "trend chart", m: "/ˈtrɛnd ˌtʃɑːrt/", zh: "趨勢圖", d: "把同一個量依時間畫出來，看走向與轉折點。", col: "a weekly trend chart／mark the change on the trend chart", ex: "The trend chart shows a clear step down in week 23, right after the filter was replaced.", exZh: "趨勢圖在第 23 週出現明顯的階梯下降，就在更換濾網之後。", core: true },
    { en: "risk assessment", m: "/ˈrɪsk əˌsɛsmənt/", zh: "風險評估", d: "列出可能出錯的事，評估機率、影響與對策。", col: "carry out a risk assessment／a preliminary risk assessment", ex: "The risk assessment lists three ways this change could go wrong and names one person responsible for each of them.", exZh: "風險評估列出這項變更可能出錯的三種情況，並為每一種指定一位負責人。", core: true },
    { en: "contingency plan", m: "/kənˈtɪndʒənsi ˌplæn/", zh: "應變計畫（備案）", d: "事先寫好的第二方案，說明什麼情況下啟動。", col: "have a contingency plan in place", ex: "Our contingency plan is to switch back to the old recipe if yield falls below 88 percent for two lots.", exZh: "我們的備案是，如果連續兩批良率低於 88%，就切回舊配方。", core: true },
    { en: "lessons learned", m: "/ˌlɛsənz ˈlɝːnd/", zh: "經驗教訓", d: "專案或事件結束後，整理下次要保留或改掉的做法。", col: "a lessons-learned session／share lessons learned", ex: "Please add this to the lessons learned document so that the next team does not repeat the same mistake.", exZh: "請把這件事加進經驗教訓文件，讓下一個團隊不要重蹈覆轍。", core: true },
    { en: "push back", m: "/ˌpʊʃ ˈbæk/", zh: "提出異議、婉拒", d: "有理由地不同意要求、期限或結論。", col: "push back on the deadline／push back politely", ex: "I had to push back on the Friday deadline because the reliability test alone takes seven full days.", exZh: "我必須對星期五的期限提出異議，因為光是可靠度測試就要整整七天。", core: true },
    { en: "recommendation", m: "/ˌrɛkəmɛnˈdeɪʃən/", zh: "建議", d: "根據證據，具體說明誰該做什麼、何時做。", col: "make a recommendation／a clear recommendation", ex: "My recommendation is to release the lot today and to tighten the inspection on the next five lots.", exZh: "我的建議是今天放行這批貨，並加嚴接下來五批的檢查。", core: true },
    { en: "sign off", m: "/ˌsaɪn ˈɔːf/", zh: "簽核、正式同意", d: "有權限的人確認並批准；常寫成 sign off on。", col: "sign off on the change／get final sign-off", ex: "The quality manager will not sign off on the change until she sees data from at least three lots.", exZh: "品質經理要看到至少三批的數據，才會簽核這項變更。", core: true },
    { en: "key takeaway", m: "/kiː ˈteɪkəˌweɪ/", zh: "最重要的重點", d: "你希望聽眾離開會議後仍記得的那一句。", col: "the key takeaway from this slide", ex: "If you remember only one thing, the key takeaway is that the loss comes from the wafer edge.", exZh: "如果只能記住一件事，最重要的重點就是：損失來自晶圓邊緣。" },
    { en: "bottom line", m: "/ˌbɑːtəm ˈlaɪn/", zh: "結論、最終底線", d: "去掉細節後，最重要的事實或結果。", col: "the bottom line is that…／get to the bottom line", ex: "The bottom line is that we can ship on time, but only if the vendor delivers the masks by Monday.", exZh: "結論是我們能準時出貨，但前提是廠商在星期一前交付光罩。" },
    { en: "caveat", m: "/ˈkæviˌæt/", zh: "但書、附帶條件", d: "使用這個結論時要一起知道的限制。", col: "one important caveat／with the caveat that…", ex: "The result looks good, with one caveat: all of the wafers came from a single chamber.", exZh: "結果看起來不錯，但有一個但書：所有晶圓都來自同一個腔體。" },
    { en: "confounding factor", m: "/kənˈfaʊndɪŋ ˈfæktɚ/", zh: "干擾因子（混淆因子）", d: "同時影響原因和結果，讓兩者看似相關的第三個因素。", col: "control for confounding factors", ex: "Product mix is a confounding factor here, because Tool B happened to run most of the difficult parts.", exZh: "產品組合在這裡是干擾因子，因為機台 B 剛好跑了大部分難做的產品。" },
    { en: "drill down", m: "/ˌdrɪl ˈdaʊn/", zh: "往下細看", d: "從總數一層層拆到批、片、位置等細節。", col: "drill down into the data", ex: "When we drill down by chamber, almost all of the loss turns out to come from chamber C.", exZh: "我們依腔體往下細看，發現幾乎所有損失都來自腔體 C。" },
    { en: "backup slide", m: "/ˈbækʌp slaɪd/", zh: "備用投影片", d: "放在結尾之後，被問到細節時才打開的頁面。", col: "move it to a backup slide", ex: "The raw data are on backup slide twelve in case anyone wants to check how we removed the outliers.", exZh: "原始數據放在第十二張備用投影片，以防有人想確認我們怎麼排除離群值。" },
    { en: "mitigate", m: "/ˈmɪtəˌɡeɪt/", zh: "減輕、緩解", d: "降低風險發生的機率或影響，不一定完全消除。", col: "mitigate the risk／mitigation plan", ex: "Adding one more inspection step will mitigate the risk, although it will not remove the root cause.", exZh: "多加一道檢查能減輕風險，但不會消除根本原因。" },
    { en: "go/no-go decision", m: "/ˌɡoʊ ˈnoʊ ɡoʊ dɪˌsɪʒən/", say: "go no go decision", zh: "做或不做的決定", d: "在關卡依事先訂好的條件，決定繼續還是停止。", col: "make a go/no-go decision／go/no-go criteria", ex: "We need a go/no-go decision by noon, because the tool has to be booked for the whole weekend.", exZh: "我們中午前需要決定做或不做，因為機台必須預約整個週末。" },
    { en: "buy-in", m: "/ˈbaɪ ɪn/", zh: "認同與支持", d: "相關的人真心同意並願意配合，不只是口頭答應。", col: "get buy-in from operations／early buy-in", ex: "Get buy-in from the night shift first, since they are the ones who will run the new procedure.", exZh: "先取得夜班的認同，因為實際執行新程序的是他們。" },
    { en: "decision maker", m: "/dɪˈsɪʒən ˌmeɪkɚ/", zh: "決策者", d: "有權限拍板的人，不一定是會議中職位最高的人。", col: "the key decision maker", ex: "Find out who the decision maker is before the meeting, and send that person your summary the day before.", exZh: "會議前先弄清楚誰是決策者，並在前一天把摘要寄給對方。" },
    { en: "percentage point", m: "/pɚˈsɛntɪdʒ pɔɪnt/", zh: "百分點", d: "兩個百分比直接相減的單位，例如 88% 到 91% 是 3 個百分點。", col: "up three percentage points", ex: "Yield rose from 88 to 91 percent, which is three percentage points and not a three percent increase.", exZh: "良率從 88% 升到 91%，是三個百分點，不是增加 3%。" },
    { en: "level off", m: "/ˌlɛvəl ˈɔːf/", zh: "趨於平穩", d: "上升或下降一段時間後，變化停下來、保持差不多。", col: "level off at about 91 percent", ex: "Defect density dropped quickly in the first month and then started to level off at about 0.08 per square centimeter.", exZh: "缺陷密度在第一個月快速下降，之後大約在每平方公分 0.08 個趨於平穩。" }
  ],
  practice: {
    intro: "你要在星期五向主管報告新配方。以下是整理好的數據（練習用數字），請先算清楚再開口。",
    items: [
      { q: "舊配方良率 88.0%，新配方 91.0%。良率上升了 3 個百分點；那麼「良率損失」（100% 減良率）相對減少了幾 %？", a: 25, tol: 0.2, hint: "損失從 12.0% 變成 9.0%，相對變化要除以原來的損失。", explain: R`$(12.0-9.0)/12.0=25\%$。同一件事有三種說法：良率上升 3 個百分點、良率相對增加 $3/88=3.4\%$、損失減少 25%。三個都對，但報告時一定要講清楚分母，否則聽眾會以為良率上升了 25%。` },
      { q: "機台 A 測了產品 P 800 顆（760 顆良品）和產品 Q 200 顆（160 顆良品）；機台 B 測了 P 200 顆（190 顆良品）和 Q 800 顆（640 顆良品）。把兩種產品合在一起算，A 的良率比 B 高幾個百分點？", a: 9, tol: 0.05, hint: "先各自加總良品數與總顆數。算完再分產品比一次。", explain: R`A：$(760+160)/1000=92.0\%$；B：$(190+640)/1000=83.0\%$，差 9.0 個百分點。但分開看，產品 P 在兩台都是 95%，產品 Q 在兩台都是 80%，<b>完全沒有差別</b>。9 個百分點全部來自產品組合：B 剛好多跑難做的 Q。這就是干擾因子。` },
      { q: R`舊配方 1,000 顆有 880 顆良品，新配方 1,000 顆有 910 顆良品。差異的標準誤 $SE=\sqrt{\dfrac{p_1(1-p_1)}{n_1}+\dfrac{p_2(1-p_2)}{n_2}}$。差異的 95% 信賴區間（±1.96 SE）下限是幾個百分點？`, a: 0.32, tol: 0.05, hint: "0.88 × 0.12 ＝ 0.1056，0.91 × 0.09 ＝ 0.0819，各除以 1000 再相加開根號。", explain: R`$SE=\sqrt{0.0001056+0.0000819}=0.01369$，即 1.369 個百分點。$1.96\times1.369=2.68$，區間是 $3.00\pm2.68$，也就是 0.32 到 5.68。下限大於零，差異在 5% 水準下顯著，但真正的改善可能很小。這裡假設每顆晶粒互相獨立；實際上缺陷會成群，區間應該更寬，最好以晶圓或批為單位再算一次。` },
      { q: "直接出貨有 8% 的機率出事，損失 1,200 千美元；多做篩選要花 30 千美元，可把機率降到 2%。只看期望值，篩選方案的總期望成本是幾千美元？", a: 54, tol: 0.1, hint: "期望成本 ＝ 固定花費 ＋ 機率 × 損失。", explain: R`篩選：$30+0.02\times1200=54$ 千美元。直接出貨：$0.08\times1200=96$ 千美元。如果第三個選項是延後出貨、固定損失 60 千美元，篩選仍是最低。期望值不是唯一標準：損失如果涉及安全或重要客戶，就算期望成本相近，也要選風險低的。` }
    ]
  },
  notes: [
    { h: "先給結論：一頁讓人能做決定", b: "<p>技術人習慣照時間順序講：先說背景、再說實驗、最後才是結論。決策者（decision maker）的順序相反：先問結論，再決定要不要聽細節。</p><p>執行摘要（executive summary）放在最前面，四句話就夠：</p><ol><li><b>建議</b>：<i>I recommend releasing the new recipe on Tool 5.</i></li><li><b>證據</b>：<i>Yield rose by three percentage points across 1,000 dies.</i></li><li><b>但書</b>：<i>One caveat: all the data come from one chamber.</i></li><li><b>需要什麼</b>：<i>I need your decision by Friday.</i></li></ol><p>建議（recommendation）要具體到誰、做什麼、什麼時候。科羅拉多州立大學的寫作指引也把「明確的行動建議」列為執行摘要的核心。原始數據、排除離群值的方法放在備用投影片（backup slide），被問到再打開。<b>bottom line</b> 是最後的結論，<b>key takeaway</b> 是希望聽眾記住的那一句；兩者常常是同一句，但語氣不同。</p>" },
    { h: "percent 還是 percentage point", b: R`<p>良率從 88% 到 91%，有三種正確說法：</p><table><tr><th>說法</th><th>算法</th><th>英文</th></tr><tr><td>上升 3 個百分點</td><td>91 − 88</td><td>up three percentage points</td></tr><tr><td>相對增加 3.4%</td><td>3 ÷ 88</td><td>a 3.4 percent relative increase</td></tr><tr><td>損失減少 25%</td><td>3 ÷ 12</td><td>yield loss fell by 25 percent</td></tr></table><p>百分點（percentage point）是兩個百分比直接相減；percent 是和原本的值相比。說 <i>Yield went up three percent</i> 會讓人不確定是哪一種，正式報告要避免。口語可以說 <i>up three points</i>。</p><p>量化（quantify）還有兩個要求：說出分母，以及說出不確定度。「25%」聽起來比「3 個百分點」大得多，但它們是同一件事。只挑好聽的那個說，被追問時會失去信任。介系詞也會改變意思：<i>rose <b>by</b> three points</i> 是增加了 3，<i>rose <b>to</b> 91 percent</i> 是升到 91%。</p>` },
    { h: "讀一張趨勢圖：先說形狀，再說事件", b: "<p>趨勢圖（trend chart）不要從左到右逐點唸。照「看什麼 → 整體走向 → 轉折點 → 可能原因」說：</p><p><i>This chart shows weekly yield since March. It climbed steadily until week 20, dropped sharply in week 23, and has leveled off at about 88 percent since then. The drop came right after the filter change.</i></p><table><tr><th>走向</th><th>動詞</th><th>副詞</th></tr><tr><td>上升</td><td>rise, climb, increase</td><td>steadily, gradually</td></tr><tr><td>下降</td><td>fall, drop, decline</td><td>sharply, slightly</td></tr><tr><td>持平</td><td>level off, stay flat, hold steady</td><td></td></tr><tr><td>來回跳</td><td>fluctuate, bounce around</td><td>between 85 and 90</td></tr></table><p>時態跟著時間走：已經結束的用過去式，從過去延續到現在的用現在完成式（<i>has leveled off</i>）。</p><p>最後一句特別小心。<i>right after</i> 只說時間先後，沒有說因果；如果改成 <i>because of the filter change</i>，就要拿得出證據。</p><p>開口前也先看縱軸：良率從 88 畫到 91 的圖，視覺上像暴漲，實際只差 3 個百分點。軸不是從零開始時，主動說一句 <i>Note that the axis starts at 85 percent.</i>；製程有變更的那一天，也要在圖上標出來。</p>" },
    { h: "一起變動，不等於誰造成誰", b: R`<p>correlate with 只說兩個量一起動。看到相關，至少有四種可能：甲造成乙、乙造成甲、第三個因素同時影響兩者（confounding factor），或只是巧合。證據強弱要配上不同的動詞：</p><table><tr><th>手上有什麼</th><th>可以怎麼說</th></tr><tr><td>歷史資料、散布圖</td><td>is correlated with／is associated with</td></tr><tr><td>時間吻合，加上合理的機制</td><td>may be caused by／is consistent with</td></tr><tr><td>隨機化的受控實驗，且能重現</td><td>caused／led to</td></tr></table><p>看練習第 2 題：合計良率機台 A 贏 9 個百分點，但每種產品分開看都一樣。真正的差別是產品組合。所以比較兩台機台之前，先往下細看（drill down）：依產品、時間、腔體分組，再比一次。</p><p>相關係數也常被誇大。$r=0.6$ 時 $r^2=0.36$，直線模型只解釋了 36% 的變異，而且這個「解釋」是統計用語，不是「造成」。</p>` },
    { h: "假設要能被推翻，才排除得掉", b: "<p>假設（hypothesis）是一個可以檢驗的解釋。<i>Something is wrong with the tool</i> 不算，因為沒有任何結果能推翻它。<i>Chamber C adds particles at the wafer edge</i> 才算：換到腔體 A 跑，如果邊緣微粒還在，它就錯了。</p><p>排除（rule out）的步驟：</p><ol><li>列出所有還活著的假設。</li><li>每個假設寫下「如果它是對的，應該看到什麼」。</li><li>先做能一次淘汰最多假設的實驗。</li></ol><p>英文要分清三種強度：</p><ul><li><i>We ruled out the slurry.</i>：有直接證據，已經排除。</li><li><i>The slurry is unlikely to be the cause.</i>：證據傾向不是。</li><li><i>We cannot rule out the slurry.</i>：還不能排除，<b>不是</b>「就是它」。</li></ul><p>常見誤解是把「沒看到差異」當成排除。如果只量了兩片，可能只是樣本太少，看不出來。這時應該說 <i>We saw no evidence of a difference, but the sample was small.</i></p>" },
    { h: "風險評估：把擔心變成數字和動作", b: R`<p>風險評估（risk assessment）回答三件事：會出什麼事、多可能、多嚴重。最簡單的比較方式是期望成本：機率 × 損失。練習第 4 題中，直接出貨是 $0.08\times1200=96$ 千美元，加上篩選後是 $30+0.02\times1200=54$ 千美元。</p><p>很多公司用 FMEA 替風險打分數。舊的做法是把嚴重度、發生率、偵測度相乘得到 RPN；2019 年 AIAG 與 VDA 的新版手冊改用行動優先度（Action Priority），以嚴重度為重，因為相乘會讓「很嚴重但少見」的風險被低分掩蓋。</p><p>對策有兩種，英文要分清：</p><ul><li><b>mitigate</b>：事前降低機率或影響，例如加一道檢查。</li><li><b>contingency plan</b>：事情真的發生了才啟動的備案，要寫明觸發條件：<i>If yield falls below 88 percent for two lots, we switch back.</i></li></ul><p>到了關卡，用事先寫好的條件做 go/no-go decision。條件如果在看到結果之後才訂，等於沒有訂。</p>` },
    { h: "推動決定：認同、異議、簽核", b: "<p>好的數據不會自己變成決定。會議前先找會受影響的人談，取得他們的認同（buy-in）；會議上才第一次聽到壞消息的人，本能就是反對。</p><p>提出異議（push back）是工作的一部分，做法是「認同目標 → 說出事實 → 給替代方案」：</p><p><i>I understand why Friday matters. The reliability test takes seven days, so we can't have full data by then. What I can offer is a 48-hour result on Friday and the final report next Wednesday.</i></p><p>這段話沒有說 no，但清楚交代了做不到什麼，以及能給什麼。對事不對人：說 <i>I see a risk in this plan</i>，不說 <i>You're wrong</i>。</p><p>簽核（sign off）是有權限的人正式同意，後面接 <i>on</i>：<i>She signed off on the change.</i> 名詞寫 <i>sign-off</i>。口頭說 <i>looks good</i> 不算簽核，會後要寄信確認。案子結束後整理 lessons learned；NASA 對它的定義是「從經驗得到的知識或理解」，成功和失敗的經驗都算。</p>" },
    { h: "英文用法：90 秒報告的骨架", b: "<p>把前面的小節接起來，就是一段可以照著講的稿：</p><ol><li><b>結論</b>：<i>The bottom line is that the new recipe is better, and I recommend releasing it on Tool 5.</i></li><li><b>證據</b>：<i>Yield rose by three points, with a confidence interval of 0.3 to 5.7 points.</i></li><li><b>原因</b>：<i>As a result of the shorter over-etch, we see fewer edge defects.</i></li><li><b>但書</b>：<i>That said, all the data come from one chamber.</i></li><li><b>風險與備案</b>：<i>If yield drops, we can switch back within one shift.</i></li><li><b>請求</b>：<i>Could you sign off on this by Friday?</i></li></ol><p>轉折用 <i>that said</i>、<i>however</i>；因果用 <i>as a result of</i>（後接原因）與 <i>as a result</i>（後接結果），兩者只差一個 of，方向相反。被問倒時說 <i>I don't have that number with me. I'll send it by three o'clock.</i>，不要猜。</p><p>易混淆字：<b>hypothesis</b> 是要檢驗的解釋，<b>assumption</b> 是先當作成立的前提。<b>push back</b> 是提出異議，<b>push out</b> 是把日期往後延。</p>" }
  ],
  parse: [
    {
      src: "Executive summary｜主管摘要",
      en: "We recommend releasing the new recipe on Tool 5 this week because it raised yield by three percentage points, although the result needs confirmation on a second chamber.",
      chunks: [
        { en: "We ", zh: "我們", role: "subject" },
        { en: "recommend ", zh: "建議", role: "verb" },
        { en: "releasing the new recipe on Tool 5 this week ", zh: "這週在 Tool 5 釋出新配方", role: "object" },
        { en: "because ", zh: "因為", role: "connector" },
        { en: "it ", zh: "它", role: "subject" },
        { en: "raised ", zh: "提高了", role: "verb" },
        { en: "yield ", zh: "良率", role: "object" },
        { en: "by three percentage points, ", zh: "三個百分點", role: "modifier" },
        { en: "although the result needs confirmation on a second chamber.", zh: "不過結果還要在第二個腔體上確認", role: "modifier" }
      ],
      zh: "我們建議這週在 Tool 5 釋出新配方，因為它讓良率提高了三個百分點，不過結果還要在第二個腔體上確認。",
      tip: "一句話裝了建議、理由、但書三層。recommend 後面接動名詞（releasing），不接 to release。by three percentage points 是「增加了多少」；although 之後是限制，不是反對自己的建議。"
    },
    {
      src: "Technical report｜異常分析報告",
      en: "Although edge defects correlate with chamber pressure, product mix changed during the same period, so we cannot rule out a confounding factor until the split lots are finished next week.",
      chunks: [
        { en: "Although edge defects correlate with chamber pressure, ", zh: "雖然邊緣缺陷與腔體壓力相關", role: "modifier" },
        { en: "product mix ", zh: "產品組合", role: "subject" },
        { en: "changed ", zh: "改變了", role: "verb" },
        { en: "during the same period, ", zh: "在同一段期間", role: "modifier" },
        { en: "so ", zh: "因此", role: "connector" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "cannot rule out ", zh: "不能排除", role: "verb" },
        { en: "a confounding factor ", zh: "有干擾因子", role: "object" },
        { en: "until the split lots are finished next week.", zh: "在下週分組批次完成之前", role: "modifier" }
      ],
      zh: "雖然邊緣缺陷與腔體壓力相關，但產品組合在同一段期間也變了，因此在下週分組批次完成之前，我們不能排除有干擾因子。",
      tip: "correlate with 只說相關，作者刻意沒有寫 caused by。cannot rule out … until … 是「要等到……才能排除」，不是說一定有干擾因子。Although 引出已知的事實，主句才是作者的重點。"
    }
  ],
  dialog: [
    { who: "Leo", en: "You're presenting to the director tomorrow. What's your opening line?", zh: "你明天要向處長報告。第一句話是什麼？" },
    { who: "Mia", en: "I was going to start with the background and the test setup.", zh: "我本來想從背景和測試設定開始。" },
    { who: "Leo", en: "Flip it. Open with your recommendation, and put the setup on a backup slide.", zh: "倒過來。先講你的建議，把設定放到備用投影片。" },
    { who: "Mia", en: "Okay. \"I recommend releasing the new recipe. Yield is up three percent.\"", zh: "好。「我建議釋出新配方，良率上升 3%。」" },
    { who: "Leo", en: "Three percent, or three percentage points? He'll ask.", zh: "是 3%，還是 3 個百分點？他一定會問。" },
    { who: "Mia", en: "Points. From 88 to 91. I'll also quantify the uncertainty, because it could be as low as 0.3.", zh: "百分點，從 88 到 91。我也會把不確定度量化，因為有可能低到只有 0.3。" },
    { who: "Leo", en: "Nice. Can you say the shorter over-etch caused it?", zh: "很好。你能說這是縮短過蝕刻造成的嗎？" },
    { who: "Mia", en: "Yes, because we randomized the split. In last month's data, yield also seemed to correlate with humidity, but that was only product mix.", zh: "可以，因為我們做了隨機分組。上個月的資料裡，良率看起來也和濕度相關，但那只是產品組合造成的。" },
    { who: "Leo", en: "Good catch. What if he pushes back on the risk?", zh: "抓得好。如果他對風險提出異議呢？" },
    { who: "Mia", en: "I have a contingency plan. If two lots in a row fall below 88, we go back to the old recipe within one shift.", zh: "我有備案。如果連續兩批低於 88，我們在一個班之內就切回舊配方。" },
    { who: "Leo", en: "Then finish with the ask. What do you want him to do?", zh: "那最後要提出請求。你希望他做什麼？" },
    { who: "Mia", en: "Sign off on Tool 5 by Friday. Everything else can wait for the second chamber.", zh: "星期五前簽核 Tool 5。其他的可以等第二個腔體的結果。" }
  ],
  drill: [
    { s: "Yield went from 70 to 77 percent, an increase of seven percentage ____.", a: ["points"], zh: "良率從 70% 升到 77%，增加了七個百分點。", hint: "百分「點」，要用複數" },
    { s: "The temperature data ____ with the defect count, but we have not proved the cause.", a: ["correlate", "correlates", "correlated"], zh: "溫度數據和缺陷數相關，但我們還沒有證明原因。", hint: "只說一起變動，c 開頭" },
    { s: "We swapped the pump and nothing changed, so we can rule it ____.", a: ["out"], zh: "我們換了幫浦，結果沒有變化，所以可以排除它。", hint: "片語動詞的第二個字" },
    { s: "The curve rose for six weeks and then leveled ____.", a: ["off", "out"], zh: "曲線上升了六週，之後趨於平穩。", hint: "片語動詞，level 後面的小字" },
    { s: "Who has the authority to sign ____ on this document?", a: ["off"], zh: "誰有權限簽核這份文件？", hint: "片語動詞，sign 後面的小字" },
    { s: "If the shipment is late, our ____ plan is to borrow masks from the other site.", a: ["contingency", "backup"], zh: "如果貨晚到，我們的備案是向另一個廠區借光罩。", hint: "應變計畫，c 開頭" },
    { s: "Can you ____ the impact in wafers per day?", a: ["quantify"], zh: "你能用每天幾片晶圓來量化影響嗎？", hint: "變成數字，q 開頭" },
    { s: "Put the conclusion in the ____ summary, not on page nine.", a: ["executive"], zh: "把結論放在執行摘要，不要放在第九頁。", hint: "給主管看的那一種摘要" },
    { s: "It is only a ____ at this point; we need an experiment to test it.", a: ["hypothesis"], zh: "這目前只是假設，我們需要實驗來驗證。", hint: "可以被推翻的解釋，h 開頭" },
    { s: "Let's hold a lessons ____ meeting while everyone still remembers the details.", a: ["learned", "learnt"], zh: "趁大家還記得細節，我們來開一次經驗教訓會議。", hint: "learn 的過去分詞" }
  ],
  quiz: [
    { q: "Yield went from 80% to 84%. Which statement is correct?", o: ["Yield increased by 4 percent.", "Yield loss fell by 4 percent.", "Yield increased by 4 percentage points.", "Yield increased by 20 percentage points."], a: 2, w: "兩個百分比相減是 4 個百分點；相對增加是 4 ÷ 80 ＝ 5%；損失從 20% 降到 16%，相對減少 20%。" },
    { q: "Ice cream sales and tool alarms both rise in summer. What is the best conclusion?", o: ["They are correlated, and temperature may drive both.", "Ice cream causes the alarms.", "The alarms cause people to buy ice cream.", "The data must be wrong."], a: 0, w: "兩者一起上升只是相關，夏天的高溫可能同時影響兩者，也就是干擾因子（confounding factor）。" },
    { q: "“We cannot rule out the etch chamber.” 這句話的意思是？", o: ["蝕刻腔體已證實是原因", "蝕刻腔體確定沒有問題", "蝕刻腔體不能停機", "蝕刻腔體仍可能是原因"], a: 3, w: "cannot rule out 是「還不能排除」，既沒有說是它，也沒有說不是它。" },
    { q: "兩台機台的合計良率差 9 個百分點，但每種產品分開看都沒有差別。最合理的下一步是？", o: ["停掉良率低的機台", "在報告中說明差異來自產品組合", "只報告 9 個百分點的合計差異", "請廠商更換良率低的機台零件"], a: 1, w: "分層後差異消失，代表產品組合是干擾因子。機台本身沒有問題，停機或換零件都是浪費。" },
    { q: "Which is the best first sentence for a busy decision maker?", o: ["Let me walk you through the history of this tool.", "We used a two-level design with eight runs.", "I recommend stopping Tool 5 today, and I need your approval.", "There are many interesting results in this study."], a: 2, w: "先給建議和需要的決定，對方才知道要用什麼角度聽後面的證據。其他三句都沒有說出結論。" },
    { q: "Your manager wants the full report in two days, but the test takes seven. Which reply pushes back politely?", o: ["That's impossible. Ask someone else.", "Sure, no problem.", "I'll try my best, maybe.", "I can give you interim data in two days and the full report in eight."], a: 3, w: "說清楚做不到什麼、能提供什麼，並給出日期。直接答應或含糊帶過，兩天後會更難收拾。" },
    { q: "“Yield rose by three points to 91 percent.” 原本的良率是多少？", o: ["88%", "94%", "91%", "3%"], a: 0, w: "by 後面接增加的量，to 後面接到達的值：91 − 3 ＝ 88。" },
    { q: "Which item belongs in a contingency plan rather than in risk mitigation?", o: ["Add an inspection step before shipping.", "If two lots fail, switch back to the old recipe.", "Train the operators before the launch.", "Lower the chamber pressure to reduce particles."], a: 1, w: "備案寫的是「事情發生了怎麼辦」，要有觸發條件。其他三項都是事前降低機率或影響，屬於 mitigation。" }
  ],
  next: "進階級 12 集都讀完了。把每集的核心公式和 144 個必背字再複習一輪，接著可以進入專業高階級：讀論文、質疑模型假設，並用更精準的語氣表達證據強弱。",
  refs: [
    { t: "Wikipedia: Percentage point（與 percent 的差別，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Percentage_point" },
    { t: "JMP Statistics Knowledge Portal: Correlation vs. Causation（相關、因果與干擾因子，2026 年查閱）", url: "https://www.jmp.com/en/statistics-knowledge-portal/what-is-correlation/correlation-vs-causation" },
    { t: "Virginia Tech, Significant Statistics: Inference for Two-Sample Proportions（兩比例差的信賴區間，2026 年查閱）", url: "https://pressbooks.lib.vt.edu/significantstatistics/chapter/inference-for-two-sample-proportions/" },
    { t: "Colorado State University Writing Guide: Executive Summaries（結構與行動建議，2026 年查閱）", url: "https://writing.colostate.edu/guides/pdfs/guide76.pdf" },
    { t: "PTC Windchill: FMEA（2019 年 AIAG & VDA 手冊以 Action Priority 取代 RPN，2026 年查閱）", url: "https://support.ptc.com/help/wrr/r12.0.3.0/en/wrr/PractitionersGuide/FMEA.html" },
    { t: "GAO-02-195: NASA—Better Mechanisms Needed for Sharing Lessons Learned（lessons learned 的定義，2002）", url: "https://www.govinfo.gov/content/pkg/GAOREPORTS-GAO-02-195/html/GAOREPORTS-GAO-02-195.htm" }
  ]
},
];
const SECS = {"a01": [{"t": 12, "title": "情境考題"}, {"t": 53, "title": "座位乘上入座率"}, {"t": 121, "title": "能帶彎多急"}, {"t": 179, "title": "矽為什麼不愛發光"}, {"t": 231, "title": "電子活多久"}, {"t": 328, "title": "摻太重的時候"}, {"t": 416, "title": "讀懂真英文"}, {"t": 474, "title": "回想測驗與重聽"}], "a02": [{"t": 12, "title": "情境考題"}, {"t": 49, "title": "先把能帶拉平"}, {"t": 121, "title": "一條曲線，三種表面"}, {"t": 205, "title": "算得出來，量不到"}, {"t": 285, "title": "平移，還是變斜？"}, {"t": 362, "title": "來回與快慢"}, {"t": 426, "title": "讀懂真英文"}, {"t": 489, "title": "回想測驗與重聽"}], "a03": [{"t": 12, "title": "情境考題"}, {"t": 53, "title": "電子也有速限"}, {"t": 119, "title": "誰動了臨界電壓"}, {"t": 192, "title": "走在底下的漏電"}, {"t": 251, "title": "穿過去的電子"}, {"t": 326, "title": "把速度救回來"}, {"t": 399, "title": "讀懂真英文"}, {"t": 469, "title": "回想測驗與重聽"}], "a04": [{"t": 12, "title": "情境考題"}, {"t": 46, "title": "三段路，先熱後冷"}, {"t": 112, "title": "疊起來、隔開、占好位子"}, {"t": 178, "title": "先砌牆，再長兩端"}, {"t": 235, "title": "拆掉虛擬閘極，放開通道"}, {"t": 321, "title": "接線：縮一點，擠很多"}, {"t": 392, "title": "短路在哪裡？讀整合報告"}, {"t": 466, "title": "回想測驗與重聽"}], "a05": [{"t": 12, "title": "情境考題"}, {"t": 42, "title": "很小很小的訊號"}, {"t": 111, "title": "會忘，也會被吵"}, {"t": 185, "title": "門開多大才好"}, {"t": 249, "title": "越擠越密"}, {"t": 332, "title": "真正的原因"}, {"t": 415, "title": "讀懂真英文"}, {"t": 459, "title": "回想測驗與重聽"}], "a06": [{"t": 12, "title": "情境考題"}, {"t": 52, "title": "線條最密能印到多密"}, {"t": 118, "title": "故意印壞的晶圓"}, {"t": 191, "title": "換個角度打光"}, {"t": 261, "title": "光罩先畫歪"}, {"t": 326, "title": "光阻裡的小動作"}, {"t": 386, "title": "數光子，讀真英文"}, {"t": 470, "title": "回想測驗與重聽"}], "a07": [{"t": 12, "title": "情境考題"}, {"t": 51, "title": "看不見的加速跑道"}, {"t": 115, "title": "兩個旋鈕"}, {"t": 183, "title": "撞不撞，待多久"}, {"t": 242, "title": "牆為什麼不倒"}, {"t": 314, "title": "截面辦案"}, {"t": 412, "title": "讀懂真英文"}, {"t": 454, "title": "回想測驗與重聽"}], "a08": [{"t": 12, "title": "情境考題"}, {"t": 37, "title": "膜是怎麼長出來的"}, {"t": 121, "title": "把一條窄溝填滿"}, {"t": 179, "title": "磨平，和磨過頭"}, {"t": 246, "title": "跟著電子走一趟"}, {"t": 331, "title": "另一半是電容"}, {"t": 398, "title": "讀懂整合報告"}, {"t": 469, "title": "回想測驗與重聽"}], "a09": [{"t": 12, "title": "情境考題"}, {"t": 46, "title": "同一條線，三種看法"}, {"t": 121, "title": "看不見的，也量得到"}, {"t": 196, "title": "第一關：量具自己晃多少"}, {"t": 271, "title": "後兩關：是碰巧嗎？夠大嗎？"}, {"t": 350, "title": "兩個旋鈕，一起轉"}, {"t": 422, "title": "讀懂真英文"}, {"t": 469, "title": "回想測驗與重聽"}], "a10": [{"t": 12, "title": "一千小時，憑什麼說十年"}, {"t": 44, "title": "氧化層：陷阱一顆一顆長"}, {"t": 125, "title": "電晶體：老在哪裡"}, {"t": 180, "title": "金屬線：有電流，沒電流"}, {"t": 239, "title": "用熱，換時間"}, {"t": 314, "title": "一瞬間的傷害"}, {"t": 388, "title": "讀懂真英文"}, {"t": 428, "title": "回想，然後回信"}], "a11": [{"t": 12, "title": "五顆退貨"}, {"t": 50, "title": "接點擺不下"}, {"t": 121, "title": "變熱，為什麼會裂"}, {"t": 211, "title": "訊號與速度"}, {"t": 300, "title": "看不到裡面，怎麼測"}, {"t": 383, "title": "結案：五顆都一樣嗎"}, {"t": 436, "title": "讀懂真英文"}, {"t": 483, "title": "回想測驗與重聽"}], "a12": [{"t": 12, "title": "兩分鐘，一個決定"}, {"t": 53, "title": "先說結論，再說多少"}, {"t": 122, "title": "一張會騙人的圖"}, {"t": 190, "title": "讓嫌疑犯自己洗清"}, {"t": 266, "title": "把擔心變成數字"}, {"t": 342, "title": "做不到時，給出路"}, {"t": 410, "title": "讀懂真英文"}, {"t": 446, "title": "回想、重聽、簽下去"}]};
window.UNITS.forEach(u => { u.status = "planned"; u.segWord = "小節"; u.estDur = ""; u.sections = SECS[u.id]; });

// 三級切換與跨級連結（build.py 產生）
window.LEVEL = "advanced"; window.SITE_ROOT = "../";
window.LEVELS = [{"id": "basic", "name": "入門", "path": "", "ep": "EP", "who": "一般人、轉職者、大一大二。不必先學過物理。", "can": "聽懂產線上的關鍵字，答得出面試基本題。", "pick": "看到 yield、threshold voltage 還要查中文。", "key": "semi-english-v1"}, {"id": "advanced", "name": "進階", "path": "advanced/", "ep": "A", "who": "學過入門，或本科大三以上、準備或剛進外商的工程師。", "can": "看懂製程整合文件與數據圖，在會議上說明趨勢和原因。", "pick": "知道 inversion 是什麼，但還沒辦法用英文解釋一張 C–V 曲線。", "key": "semi-english-adv-v1"}, {"id": "pro", "name": "專業高階", "path": "pro/", "ep": "P", "who": "碩博士、在職工程師、技術主管。", "can": "讀懂會議論文與模型假設，寫報告、做技術辯護、對客戶說明。", "pick": "看得懂數據圖，想進一步讀論文、守住自己的論點。", "key": "semi-english-pro-v1"}];
window.XREF = {"a01": {"need": [{"ep": "EP02", "title": "能帶：電子為什麼過不去？", "href": "#u02"}, {"ep": "EP03", "title": "PN 接面：單行道是怎麼蓋的", "href": "#u03"}], "more": [{"ep": "P01", "title": "量子傳輸與奈米尺度電晶體", "href": "pro/#p01"}, {"ep": "P08", "title": "TCAD 與模型校準", "href": "pro/#p08"}]}, "a02": {"need": [{"ep": "EP04", "title": "MOSFET：一個電壓控制的水龍頭", "href": "#u04"}], "more": []}, "a03": {"need": [{"ep": "EP02", "title": "能帶：電子為什麼過不去？", "href": "#u02"}, {"ep": "EP04", "title": "MOSFET：一個電壓控制的水龍頭", "href": "#u04"}, {"ep": "EP05", "title": "FinFET、GAA 與記憶體：往上長的電晶體", "href": "#u05"}], "more": [{"ep": "P01", "title": "量子傳輸與奈米尺度電晶體", "href": "pro/#p01"}, {"ep": "P02", "title": "微縮極限與新架構", "href": "pro/#p02"}, {"ep": "P03", "title": "功率與化合物半導體", "href": "pro/#p03"}]}, "a04": {"need": [{"ep": "EP05", "title": "FinFET、GAA 與記憶體：往上長的電晶體", "href": "#u05"}, {"ep": "EP09", "title": "佈植、退火與銅導線：讓電流有路可走", "href": "#u09"}], "more": [{"ep": "P02", "title": "微縮極限與新架構", "href": "pro/#p02"}, {"ep": "P06", "title": "設計與製程協同最佳化", "href": "pro/#p06"}]}, "a05": {"need": [{"ep": "EP05", "title": "FinFET、GAA 與記憶體：往上長的電晶體", "href": "#u05"}], "more": [{"ep": "P04", "title": "新興記憶體與記憶體內運算", "href": "pro/#p04"}]}, "a06": {"need": [{"ep": "EP07", "title": "微影：用光刻字", "href": "#u07"}], "more": [{"ep": "P05", "title": "High-NA EUV 與計算微影", "href": "pro/#p05"}]}, "a07": {"need": [{"ep": "EP08", "title": "沉積與蝕刻：原子級的加法與減法", "href": "#u08"}], "more": []}, "a08": {"need": [{"ep": "EP08", "title": "沉積與蝕刻：原子級的加法與減法", "href": "#u08"}, {"ep": "EP09", "title": "佈植、退火與銅導線：讓電流有路可走", "href": "#u09"}], "more": []}, "a09": {"need": [{"ep": "EP06", "title": "無塵室與晶圓：比手術室乾淨一萬倍？", "href": "#u06"}, {"ep": "EP10", "title": "良率與可靠度：一顆灰塵值多少錢", "href": "#u10"}], "more": [{"ep": "P07", "title": "良率學習與智慧製造", "href": "pro/#p07"}, {"ep": "P10", "title": "讀懂與寫出會議論文", "href": "pro/#p10"}]}, "a10": {"need": [{"ep": "EP10", "title": "良率與可靠度：一顆灰塵值多少錢", "href": "#u10"}], "more": []}, "a11": {"need": [{"ep": "EP11", "title": "封裝與測試：把小晶片拼成大晶片", "href": "#u11"}], "more": [{"ep": "P09", "title": "AI 晶片與系統級封裝", "href": "pro/#p09"}]}, "a12": {"need": [{"ep": "EP12", "title": "進外商：交班、開會、面試全英文", "href": "#u12"}], "more": [{"ep": "P10", "title": "讀懂與寫出會議論文", "href": "pro/#p10"}, {"ep": "P11", "title": "專利、合約與供應鏈法遵", "href": "pro/#p11"}, {"ep": "P12", "title": "外商技術領導與談判", "href": "pro/#p12"}]}};
