// 《半導體英文》專業高階，由 _site_src/build.py 合併產生；請改 _site_src/pro/ 下的來源檔
const R = String.raw;

window.SERIES = {
  title: "半導體英文：專業高階", short: "半導體英文 專業高階",
  brand: "Semi<b>English</b><span class=\"long\"> 半導體英文</span>",
  storeKey: "semi-english-pro-v1", ep: "P", lot: "SP", side: true, numberNotes: true, zoom: 30, film: 610,
  heroTitle: "讀懂論文，<span class=\"hl\">守住論點</span>",
  lead: "專業高階 12 集、288 個術語，從量子傳輸讀到客戶談判。",
  license: "© 2026 半導體英文製作團隊。內容以 CC BY-NC-SA 4.0 授權",
  contact: "https://github.com/rangching/semiconductor-english/issues",
  symLabel: "音標", cast: "Leo 和 Mia 是同事，會互相質疑假設與證據。",
  heroLabel: "可旋轉的 300 mm 晶圓：表面顏色由薄膜干涉計算得到，點晶粒會出現一個英文關鍵字",
  footer: "公司名稱與商標屬各權利人所有；本站為個人製作的學習教材，與任何公司無關。",
  description: "半導體英文專業高階：12 集網頁課程，讀懂會議論文與模型假設，練習技術辯護、報告與談判英文，背下 288 個專業術語。",
  routeIntro: "建議一週一集：先答前測、讀 8 個小節的講義並推一次公式，再拆解論文語氣的長句，最後練對話。每集開頭列出「建議先會」的集數；有年份的產業現況，請以參考文獻的查閱日期為準。",
  before: [
    { h: "讀論文的限定語氣", b: "suggest、is likely due to、within experimental error 各代表多強的主張，句子拆解會逐塊說明。" },
    { h: "先問模型的假設", b: "每個公式都註明在什麼條件下成立，練習題附逐步解答。" },
    { h: "練習回答質疑", b: "對話用設計審查、客戶會議和論文討論。試著先遮住英文，自己回答一次再聽。" }
  ],
  phases: [
    { id: 1, c: 2, name: "A 元件前沿", range: "P01–P03", desc: "量子傳輸、新架構與寬能隙功率元件。" },
    { id: 2, c: 4, name: "B 記憶體與微影前沿", range: "P04–P05", desc: "新興記憶體、High-NA EUV 與計算微影。" },
    { id: 3, c: 3, name: "C 設計、良率與模擬", range: "P06–P08", desc: "DTCO、智慧製造與 TCAD 校準。" },
    { id: 4, c: 5, name: "D 系統整合", range: "P09", desc: "AI 晶片的記憶體、供電與散熱。" },
    { id: 5, c: 1, name: "E 論文與法遵", range: "P10–P11", desc: "寫論文、讀專利與合約用語。" },
    { id: 6, c: 6, name: "F 領導與談判", range: "P12", desc: "在外商帶團隊、談條件、處理危機。" }
  ]
};

window.UNITS = [
// ---------------------------------------------------------- p01
{
  no: 1, id: "p01", phase: 1, tier: "元件｜量子傳輸與模擬假設",
  title: "量子傳輸與奈米尺度電晶體",
  hook: "審稿人問「Is your device really ballistic, or does your model simply assume it?」，你要拿什麼證據回答？",
  goals: [
    "能寫出 Landauer 公式與準彈道電流式，並說明自旋、谷簡併與低溫小偏壓等成立條件",
    "能判斷 NEGF、DFT、緊束縛與 k·p 各自適合回答的問題，指出模擬結論的適用邊界",
    "能用英文說出彈道比率的證據強弱，正確使用 suggest、be consistent with、within experimental error"
  ],
  tags: "彈道傳輸、Landauer、注入速度、量子電容、散射、NEGF、DFT",
  formula: R`G=\frac{2q^2}{h}\sum_n T_n,\qquad \frac{I_{D,\mathrm{sat}}}{W}=Q_i\,v_{\mathrm{inj}}\,\frac{1-r}{1+r}`,
  pre: [
    { q: "一條完全沒有散射的理想通道，電阻會是零嗎？", a: "不會。通道只有有限個模態，和有無限多模態的接觸端相接，仍有量子化的接觸電阻。每個自旋簡併的模態最多貢獻 $2q^2/h\\approx 77.5\\ \\mathrm{\\mu S}$，換成電阻約 12.9 kΩ。" },
    { q: "閘極氧化層一直做薄，反轉層電容就會等比例變大嗎？", a: "不會。通道的能態密度有限，等於串聯一個量子電容；氧化層越薄、有效質量越小，它的影響越明顯。" },
    { q: "用一般的半局域泛函算出矽的能隙約 0.69 eV，代表實驗值 1.17 eV 量錯了嗎？", a: "不是。這是密度泛函理論常用近似的已知限制，會系統性低估能隙，不能直接拿來預測漏電。" }
  ],
  terms: [
    { en: "wave function", m: "/ˈweɪv ˌfʌŋkʃən/", zh: "波函數", d: "描述粒子量子狀態的函數，絕對值平方是機率密度。", col: "wave function penetration／the envelope wave function", ex: "Because the wave function peaks about a nanometer away from the gate oxide, a classical charge-sheet model tends to overestimate the gate capacitance in this ultrathin-body device.", exZh: "由於波函數的峰值離閘極氧化層約 1 奈米，古典的電荷薄片模型往往會高估這個超薄本體元件的閘極電容。", core: true },
    { en: "transmission probability", m: "/trænzˈmɪʃən ˌprɑːbəˈbɪləti/", zh: "穿透機率", d: "載子從源極端射入、能抵達汲極端的機率，介於 0 與 1。", col: "a mode-resolved transmission probability", ex: "The calculated transmission probability stays close to unity above the barrier top, which suggests that quantum reflection plays only a minor role at this channel length.", exZh: "計算得到的穿透機率在能障頂端以上都接近 1，顯示在這個通道長度下，量子反射只扮演次要角色。", core: true },
    { en: "ballistic transport", m: "/bəˈlɪstɪk ˈtrænspɔːrt/", zh: "彈道傳輸", d: "通道遠短於平均自由程，載子途中不發生散射的傳輸。", col: "the ballistic limit／near-ballistic transport", ex: "Our data do not prove ballistic transport; they only show that the extracted resistance becomes nearly independent of channel length below about twenty nanometers.", exZh: "我們的數據並未證明彈道傳輸，只顯示通道短於約 20 奈米後，萃取出的電阻幾乎不再隨通道長度改變。", core: true },
    { en: "Landauer formula", m: "/ˈlændaʊɚ ˌfɔːrmjələ/", zh: "Landauer 公式", d: "把電導寫成各模態穿透機率總和的公式。", col: "apply the Landauer formula／the Landauer limit", ex: "We used the Landauer formula with spin and valley degeneracy included, so the quoted resistance represents the total for both contacts rather than for one.", exZh: "我們使用的 Landauer 公式已計入自旋與谷簡併，因此引用的電阻是兩個接觸的總和，不是單一接觸的值。", core: true },
    { en: "injection velocity", m: "/ɪnˈdʒɛkʃən vəˌlɑːsəti/", zh: "注入速度", d: "載子在源極能障頂端朝汲極方向的平均速度。", col: "extract the injection velocity／thermal injection velocity", ex: "The higher on-current is likely due to a higher injection velocity, although a small reduction in series resistance could explain part of the observed gain.", exZh: "導通電流較高，很可能來自較高的注入速度，不過串聯電阻略為下降也可能解釋部分的增幅。", core: true },
    { en: "valley splitting", m: "/ˈvæli ˌsplɪtɪŋ/", zh: "谷分裂", d: "原本等能量的能谷因侷限、介面或應變而分開的能量差。", col: "a large valley splitting／measure valley splitting", ex: "At millikelvin temperatures the measured valley splitting increases almost linearly with electron density, in agreement with theory for a nearly ideal semiconductor–oxide interface.", exZh: "在毫凱爾文溫度下，量到的谷分裂幾乎隨電子密度線性增加，與接近理想的半導體／氧化層介面理論相符。", core: true },
    { en: "subband", m: "/ˈsʌbˌbænd/", zh: "次能帶", d: "通道被侷限後，由連續能帶分裂出的分立能帶。", col: "the lowest subband／subband occupancy", ex: "Below a body thickness of five nanometers, most electrons occupy the lowest subband, so intersubband scattering is expected to contribute little to the total rate.", exZh: "本體厚度低於 5 奈米時，大多數電子占據最低次能帶，因此預期次能帶間散射對總散射率的貢獻很小。", core: true },
    { en: "quantum capacitance", m: "/ˈkwɑːntəm kəˈpæsɪtəns/", zh: "量子電容", d: "有限能態密度造成、與氧化層電容串聯的等效電容。", col: "the quantum capacitance limit／degrade by quantum capacitance", ex: "In light-mass channels, the quantum capacitance can become comparable to the oxide capacitance, so further oxide scaling yields a much smaller gain in charge.", exZh: "在有效質量很輕的通道中，量子電容可能和氧化層電容相當，因此繼續微縮氧化層，電荷增加的幅度會小很多。", core: true },
    { en: "phonon scattering", m: "/ˈfoʊnɑːn ˌskætərɪŋ/", zh: "聲子散射", d: "載子被晶格振動偏折，溫度越高越強。", col: "phonon-limited mobility／acoustic phonon scattering", ex: "The mobility rises steadily on cooling from 300 K to 100 K, consistent with phonon scattering being the dominant mechanism at moderate effective fields.", exZh: "從 300 K 降溫到 100 K 時遷移率持續上升，與中等有效電場下由聲子散射主導的說法一致。", core: true },
    { en: "surface roughness scattering", m: "/ˈsɝːfəs ˈrʌfnəs ˌskætərɪŋ/", zh: "表面粗糙度散射", d: "載子被貼緊的介面起伏偏折，高電場時最明顯。", col: "roughness-limited mobility／interface roughness", ex: "Surface roughness scattering probably limits the high-field mobility, because the two splits diverge only when the carriers are pushed strongly against the oxide interface.", exZh: "高電場遷移率很可能受表面粗糙度散射限制，因為只有在載子被用力推向氧化層介面時，兩組實驗才出現差異。", core: true },
    { en: "non-equilibrium Green's function", m: "/ˌnɑːn ˌiːkwɪˈlɪbriəm ˈɡriːnz ˌfʌŋkʃən/", say: "non equilibrium Green's function", zh: "非平衡格林函數（NEGF）", d: "處理開放邊界元件在偏壓下量子傳輸的計算架構。", col: "an NEGF simulation／NEGF with phonon self-energies", ex: "The non-equilibrium Green's function simulations assume coherent transport, and they should therefore be read as an upper bound on current rather than a prediction.", exZh: "這些非平衡格林函數模擬假設同調傳輸，因此應該解讀為電流的上限，而不是預測值。", core: true },
    { en: "density functional theory", m: "/ˈdɛnsəti ˈfʌŋkʃənəl ˈθɪri/", zh: "密度泛函理論（DFT）", d: "以電子密度為基本變數求解多電子系統基態的理論。", col: "DFT calculations／the DFT band gap", ex: "Because standard density functional theory underestimates the band gap, we compare trends across the four interfaces and avoid quoting absolute leakage currents from these calculations.", exZh: "標準的密度泛函理論會低估能隙，所以我們只比較四種介面的趨勢，不從這些計算引用漏電流的絕對值。", core: true },
    { en: "Schrödinger equation", m: "/ˈʃroʊdɪŋɚ ɪˌkweɪʒən/", say: "Schrodinger equation", zh: "薛丁格方程式", d: "決定波函數與能階的基本方程式。", col: "solve the Schrödinger equation self-consistently", ex: "We solve the Schrödinger equation self-consistently with the Poisson equation, so the subband energies already reflect the band bending produced by the inversion charge.", exZh: "我們把薛丁格方程式和 Poisson 方程式自洽求解，因此次能帶能量已反映反轉電荷造成的能帶彎曲。" },
    { en: "Hamiltonian", m: "/ˌhæməlˈtoʊniən/", zh: "哈密頓算符", d: "代表系統總能量的算符，決定可能的能階。", col: "an effective-mass Hamiltonian／build the Hamiltonian", ex: "The device Hamiltonian contains roughly two hundred thousand orbitals, which is why inelastic scattering was included only for the shortest channel in this study.", exZh: "這個元件的哈密頓算符約含 20 萬個軌域，所以本研究只在最短的通道納入非彈性散射。" },
    { en: "conductance quantum", m: "/kənˈdʌktəns ˌkwɑːntəm/", zh: "電導量子", d: "一個自旋簡併模態完全穿透時的電導，約 77.5 µS。", col: "in units of the conductance quantum", ex: "The measured conductance steps are close to integer multiples of the conductance quantum, which supports the interpretation that only a few modes carry current.", exZh: "量到的電導階梯接近電導量子的整數倍，支持只有少數幾個模態在導電的解釋。" },
    { en: "quasi-ballistic", m: "/ˌkwɑːzi bəˈlɪstɪk/", zh: "準彈道的", d: "通道長度與平均自由程相近，仍有少量散射的狀態。", col: "the quasi-ballistic regime", ex: "Most production transistors are better described as quasi-ballistic, because a finite fraction of injected carriers is still scattered back into the source.", exZh: "大多數量產電晶體用準彈道來描述比較恰當，因為仍有一部分注入的載子會被散射回源極。" },
    { en: "virtual source", m: "/ˈvɝːtʃuəl sɔːrs/", zh: "虛擬源極", d: "源極側能障的頂端，用來定義注入電荷與速度的位置。", col: "the virtual-source model／charge at the virtual source", ex: "The velocity extracted at the virtual source is a fitting parameter of the compact model, and it need not equal the true carrier velocity there.", exZh: "在虛擬源極萃取到的速度是精簡模型的擬合參數，不一定等於該處載子的真實速度。" },
    { en: "backscattering coefficient", m: "/ˈbækˌskætərɪŋ ˌkoʊəˈfɪʃənt/", zh: "背向散射係數", d: "注入的載子中，被散射回源極的比例 r。", col: "extract the backscattering coefficient", ex: "Different extraction methods give backscattering coefficients that vary by up to forty percent, so we report the method alongside every number in this table.", exZh: "不同的萃取方法得到的背向散射係數可差到四成，所以這張表的每個數字旁都註明了方法。" },
    { en: "self-energy", m: "/ˌsɛlf ˈɛnɚdʒi/", zh: "自能", d: "在格林函數中代表接觸或散射影響的項。", col: "a contact self-energy／scattering self-energy", ex: "The contacts enter the calculation through a self-energy term, which lets us treat an open system without simulating the entire source and drain regions.", exZh: "接觸透過自能項進入計算，讓我們能處理開放系統，不必模擬整個源極與汲極區域。" },
    { en: "tight-binding model", m: "/ˌtaɪt ˈbaɪndɪŋ ˌmɑːdəl/", zh: "緊束縛模型", d: "以原子軌域與鄰近耦合參數描述電子結構的模型。", col: "an empirical tight-binding model", ex: "The tight-binding model was fitted to bulk band structures, so its accuracy for a two-nanometer sheet with rough surfaces remains to be verified.", exZh: "這個緊束縛模型是以塊材能帶結構擬合的，因此用在表面粗糙的 2 奈米薄片時，準確度仍待驗證。" },
    { en: "exchange-correlation functional", m: "/ɪksˈtʃeɪndʒ ˌkɔːrəˈleɪʃən ˈfʌŋkʃənəl/", zh: "交換關聯泛函", d: "DFT 中需要近似的項，選擇會影響能隙等結果。", col: "a hybrid exchange-correlation functional", ex: "The predicted band offset shifts noticeably with the choice of exchange-correlation functional, so we treat the spread between functionals as part of our uncertainty.", exZh: "預測的能帶偏移會隨交換關聯泛函的選擇明顯變動，所以我們把不同泛函之間的差距視為不確定度的一部分。" },
    { en: "source-to-drain tunneling", m: "/ˌsɔːrs tə ˈdreɪn ˈtʌnəlɪŋ/", zh: "源汲極直接穿隧", d: "載子直接穿過通道能障，造成閘極關不掉的漏電。", col: "suppress source-to-drain tunneling", ex: "If source-to-drain tunneling dominates the leakage, the subthreshold swing should become nearly independent of temperature, and that is a test we can run.", exZh: "如果漏電由源汲極直接穿隧主導，次臨界擺幅應該幾乎不隨溫度改變，而這是我們做得到的檢驗。" },
    { en: "remote Coulomb scattering", m: "/rɪˈmoʊt ˈkuːlɑːm ˌskætərɪŋ/", zh: "遠端庫侖散射", d: "閘極堆疊內的電荷隔著介面層偏折通道載子。", col: "remote Coulomb scattering from high-k charge", ex: "Mobility loss in the thinnest interfacial layer may come from remote Coulomb scattering, but remote phonons cannot be excluded without temperature-dependent data.", exZh: "最薄介面層的遷移率損失可能來自遠端庫侖散射，但沒有變溫數據，就無法排除遠端聲子的影響。" },
    { en: "k·p method", say: "k dot p method", m: "/ˌkeɪ dɑːt ˈpiː ˌmɛθəd/", zh: "k·p 方法", d: "從能帶極值附近展開、以少數參數描述能帶的方法。", col: "a six-band k·p method", ex: "The six-band k·p method captures strain effects near the valence band edge, but it becomes unreliable for states far from the zone center.", exZh: "六能帶的 k·p 方法能描述價帶邊緣附近的應變效應，但遠離布里淵區中心的狀態就不可靠。" }
  ],
  parse: [
    {
      src: "論文討論段｜通道長度縮短後的電阻",
      en: "Although the weak length dependence of the total resistance is consistent with near-ballistic transport, the present data cannot rule out a dominant contribution from contact resistance, which was not measured independently on the same wafer.",
      chunks: [
        { en: "Although ", zh: "雖然", role: "connector" },
        { en: "the weak length dependence of the total resistance ", zh: "總電阻隨長度變化不大這件事", role: "subject" },
        { en: "is consistent with ", zh: "與……相符", role: "verb" },
        { en: "near-ballistic transport, ", zh: "近彈道傳輸", role: "object" },
        { en: "the present data ", zh: "目前的數據", role: "subject" },
        { en: "cannot rule out ", zh: "無法排除", role: "verb" },
        { en: "a dominant contribution from contact resistance, ", zh: "接觸電阻占主導的可能", role: "object" },
        { en: "which was not measured independently on the same wafer.", zh: "（這項電阻）並未在同一片晶圓上獨立量測", role: "modifier" }
      ],
      zh: "雖然總電阻隨長度變化不大，與近彈道傳輸相符，但目前的數據無法排除接觸電阻占主導的可能，而接觸電阻並未在同一片晶圓上獨立量測。",
      tip: "主張強度：be consistent with 只說「不矛盾」，比 demonstrate 弱很多。cannot rule out 主動承認另一種解釋，後面的 which 子句指出缺哪一項實驗。這種寫法不是示弱，而是把下一步講清楚。"
    },
    {
      src: "審稿意見回覆｜NEGF 模擬的假設",
      en: "We agree that our simulations likely overestimate the on-current because phonon scattering was neglected, and we have therefore revised the text to present these values as an upper bound rather than as a prediction of measured performance.",
      chunks: [
        { en: "We ", zh: "我們", role: "subject" },
        { en: "agree ", zh: "同意", role: "verb" },
        { en: "that our simulations likely overestimate the on-current ", zh: "我們的模擬很可能高估導通電流", role: "object" },
        { en: "because phonon scattering was neglected, ", zh: "因為忽略了聲子散射", role: "modifier" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "have therefore revised ", zh: "因此已修改", role: "verb" },
        { en: "the text ", zh: "內文", role: "object" },
        { en: "to present these values as an upper bound ", zh: "把這些數值呈現為上限", role: "modifier" },
        { en: "rather than as a prediction of measured performance.", zh: "而不是對實測性能的預測", role: "modifier" }
      ],
      zh: "我們同意，由於忽略了聲子散射，我們的模擬很可能高估導通電流；因此已修改內文，把這些數值呈現為上限，而不是對實測性能的預測。",
      tip: "likely 表示方向有把握、幅度沒算過。回覆審稿時先寫同意哪一點，再寫改了什麼。把 prediction 降為 upper bound，是縮小主張範圍，不是撤回結果。"
    }
  ],
  dialog: [
    { who: "Leo", en: "Your abstract says the device shows ballistic transport. What is the evidence?", zh: "你的摘要說這個元件呈現彈道傳輸。證據是什麼？" },
    { who: "Mia", en: "The resistance stops scaling with length below twenty nanometers, and the extracted backscattering coefficient is about 0.2.", zh: "長度低於 20 奈米後，電阻就不再隨長度變化，而且萃取出的背向散射係數約 0.2。" },
    { who: "Leo", en: "With r equal to 0.2, the ballistic ratio is only about two thirds. I would call that quasi-ballistic.", zh: "r 等於 0.2 時，彈道比率大約只有三分之二。我會說那是準彈道。" },
    { who: "Mia", en: "Fair point. I can say the data are consistent with operation close to the ballistic limit.", zh: "有道理。我可以改寫成：數據與接近彈道極限的操作相符。" },
    { who: "Leo", en: "Also, is the injection velocity measured, or does it come from the virtual-source fit?", zh: "另外，注入速度是量測值，還是來自虛擬源極模型的擬合？" },
    { who: "Mia", en: "From the fit. The gate charge was measured, but I assumed the quantum capacitance of a single subband.", zh: "來自擬合。閘極電荷是量測的，但我假設只有單一次能帶的量子電容。" },
    { who: "Leo", en: "Then a second occupied subband would change your velocity. How sensitive is the result?", zh: "那麼，如果第二條次能帶也有電子，你的速度就會改變。結果有多敏感？" },
    { who: "Mia", en: "About eight percent in the worst case, which is within our wafer-to-wafer variation.", zh: "最差情況約 8%，在我們晶圓間的變異範圍內。" },
    { who: "Leo", en: "Good. And the simulated current is higher than the data because surface roughness scattering is not included?", zh: "好。模擬電流比數據高，是因為沒有納入表面粗糙度散射嗎？" },
    { who: "Mia", en: "That is our best guess. I will add a low-temperature split to separate it from phonon scattering.", zh: "這是我們目前最合理的推測。我會加做低溫量測，把它和聲子散射分開。" },
    { who: "Leo", en: "Then write “likely,” not “because,” until you have that split.", zh: "那在拿到那組數據之前，請寫 likely，不要寫 because。" }
  ],
  drill: [
    { s: "In the ____ limit, no carrier is scattered between the source and the drain.", a: ["ballistic"], zh: "在彈道極限下，沒有任何載子在源極與汲極之間被散射。", hint: "原本形容子彈飛行的字" },
    { s: "The ____ formula relates conductance to the transmission of each mode.", a: ["Landauer"], zh: "Landauer 公式把電導和每個模態的穿透率連結起來。", hint: "物理學家的姓，L 開頭" },
    { s: "Confinement splits the conduction band into several ____.", a: ["subbands", "sub-bands"], zh: "侷限效應把導帶分裂成數條次能帶。", hint: "sub＋能帶，用複數" },
    { s: "A low density of states leads to a small ____ capacitance.", a: ["quantum"], zh: "能態密度低，會造成很小的量子電容。", hint: "這一集的主題字，q 開頭" },
    { s: "____ scattering becomes weaker as the sample is cooled.", a: ["Phonon", "Lattice", "Acoustic phonon"], zh: "樣品降溫後，聲子散射會變弱。", hint: "晶格振動的量子" },
    { s: "At high effective fields, mobility is usually limited by surface ____ scattering.", a: ["roughness"], zh: "在高有效電場下，遷移率通常受表面粗糙度散射限制。", hint: "rough 的名詞" },
    { s: "The carrier ____ velocity at the barrier top sets the ballistic on-current for a given charge.", a: ["injection"], zh: "在給定電荷下，能障頂端的載子注入速度決定彈道導通電流。", hint: "inject 的名詞" },
    { s: "Standard density ____ theory tends to underestimate the band gap.", a: ["functional"], zh: "標準的密度泛函理論往往低估能隙。", hint: "不是 function，字尾多兩個字母" },
    { s: "The square of the wave ____ gives the probability density.", a: ["function"], zh: "波函數絕對值的平方是機率密度。", hint: "也有「功能」的意思" },
    { s: "The two lowest states are separated by a small ____ splitting.", a: ["valley"], zh: "最低的兩個狀態之間有很小的谷分裂。", hint: "本義是山谷" }
  ],
  practice: {
    intro: "以下都是練習用數字。常數取 $q=1.602\\times10^{-19}$ C、$2q^2/h=77.48\\ \\mathrm{\\mu S}$，模態數已含谷簡併，自旋簡併含在 $2q^2/h$ 的 2 裡。",
    items: [
      { q: "某短通道在低溫、小偏壓下有 20 個自旋簡併的模態，每個模態的穿透機率都是 0.8。依 Landauer 公式，總電阻是多少？（單位 Ω）", a: 807, tol: 6, hint: "先把 20 × 0.8 乘上 77.48 µS，再取倒數。", explain: R`$G=77.48\times20\times0.8=1239.7\ \mathrm{\mu S}$，$R=1/G=806.7\ \Omega$，約 807 Ω。如果 $T=1$，電阻仍有 645 Ω，這就是量子化接觸電阻。` },
      { q: R`二維通道的自旋簡併 $g_s=2$、谷簡併 $g_v=2$，電子密度 $n=1\times10^{13}\ \mathrm{cm^{-2}}$。用 $k_F=\sqrt{4\pi n/(g_sg_v)}$ 與每單位寬度模態數 $M/W=g_vk_F/\pi$，求完全彈道時整個元件（兩個接觸合計）的電阻乘寬度。（單位 Ω·µm）`, a: 36.2, tol: 0.6, hint: "先把密度換成 1×10¹⁷ m⁻²，算出 k_F 約 5.6×10⁸ m⁻¹。", explain: R`$k_F=\sqrt{\pi\times10^{17}}=5.605\times10^8\ \mathrm{m^{-1}}$，$M/W=2\times5.605\times10^8/\pi=3.568\times10^8\ \mathrm{m^{-1}}$，即每微米 356.8 個模態。$R W=12906/356.8=36.2\ \Omega\cdot\mathrm{\mu m}$。這是總電阻，單一接觸要拿一半來比。` },
      { q: R`某元件的能障頂端電子密度 $8\times10^{12}\ \mathrm{cm^{-2}}$，注入速度 $1.2\times10^{7}$ cm/s，飽和區背向散射係數 $r=0.25$。每微米寬度的飽和電流是多少？（單位 mA/µm）`, a: 0.923, tol: 0.012, hint: "彈道比率是 (1 − r)/(1 + r)。電荷乘速度的單位是 A/cm，1 A/cm = 0.1 mA/µm。", explain: R`$B=0.75/1.25=0.6$；$Q_i=8\times10^{12}\times1.602\times10^{-19}=1.282\times10^{-6}\ \mathrm{C/cm^2}$；$I/W=1.282\times10^{-6}\times1.2\times10^{7}\times0.6=9.23\ \mathrm{A/cm}=0.923\ \mathrm{mA/\mu m}$。` },
      { q: R`某通道 $m^*=0.041m_0$、$g_v=1$，只占據一條次能帶且完全簡併，量子電容為 $2.74\ \mathrm{\mu F/cm^2}$；氧化層電容 $4.32\ \mathrm{\mu F/cm^2}$（EOT 約 0.8 nm）。忽略電荷重心效應，串聯後的總電容是多少？（單位 µF/cm²）`, a: 1.68, tol: 0.02, hint: "兩個電容串聯：相乘除以相加。", explain: R`$C=\dfrac{4.32\times2.74}{4.32+2.74}=1.68\ \mathrm{\mu F/cm^2}$，只剩氧化層電容的 39%。同樣條件下，矽的 $m^*=0.19m_0$、$g_v=2$，量子電容約 $25.4\ \mathrm{\mu F/cm^2}$，串聯後約 3.69，還保有約 85%。` }
    ]
  },
  notes: [
    { h: "現象：通道變短，電阻為什麼不再跟著變小", b: R`<p>長通道的電阻和長度成正比，遷移率是描述它的好參數。通道縮到和<b>平均自由程</b>相近時，總電阻會趨近一個與長度無關的定值。這時繼續用長通道公式萃取遷移率，得到的「視在遷移率」會隨長度一起下降，這不代表材料變差。</p><p>載子途中完全不散射，叫做 <b>ballistic transport</b>；仍有少量散射，叫做 <b>quasi-ballistic</b>。較早的文獻常說，實測的導通電流大約是彈道極限的一半，差距來自背向散射；實際比例要看元件世代、偏壓與萃取方法。</p><p>英文說法：<i>The resistance becomes nearly independent of channel length.</i> 這是現象；<i>The device is ballistic.</i> 則是解釋。論文裡兩者要分開寫，因為接觸電阻主導時，也會看到電阻幾乎不隨長度改變。</p>` },
    { h: "原因：波函數被關進薄片，能帶裂成次能帶", b: R`<p>電子的狀態由 <b>wave function</b> 描述，它是 Schrödinger 方程式 $\hat H\psi=E\psi$ 的解，$|\psi|^2$ 是機率密度；$\hat H$ 是 Hamiltonian，代表總能量。通道只有幾奈米厚時，垂直方向的波被關住，只剩幾個允許的能量，每個能量對應一條 <b>subband</b>。厚度越薄，次能帶之間的間距越大。</p><p>(100) 矽的六個導帶能谷會先分成兩組：兩重的能谷較低，四重的能谷較高，因為兩組在垂直方向的有效質量不同。剩下兩重能谷之間的微小差距，才是狹義的 <b>valley splitting</b>。Lodari 等人在低溫下量到矽 MOS 的數值約 3.7–8.2 meV，並隨密度增加；其中 8.2 meV 對應的密度是 6.8×10¹² cm⁻²。</p><p>常見誤解：有些 CMOS 論文把兩組能谷的分離也叫 valley splitting，量級可能大得多。讀論文時先確認作者指的是哪一種。室溫的熱能約 25.9 meV，幾 meV 的分裂在室溫幾乎被熱能抹平，對低溫量子元件卻很重要。</p>` },
    { h: "Landauer 公式：把電導看成「幾條路、多容易通過」", b: R`<p><b>Landauer formula</b> 的完整形式是 $I=\dfrac{2q}{h}\displaystyle\int \bar T(E)\,[f_S(E)-f_D(E)]\,dE$。$q$ 是基本電荷（C），$h$ 是普朗克常數（J·s），$f_S$、$f_D$ 是源極與汲極的費米分布，$\bar T(E)$ 是所有模態 <b>transmission probability</b> 的總和，沒有單位。前面的 2 是自旋簡併，<b>谷簡併則要算進模態數</b>。</p><p>在低溫、小偏壓下，它簡化成 $G=\dfrac{2q^2}{h}\sum_n T_n$。$2q^2/h$ 稱為 <b>conductance quantum</b>，等於 77.48 µS，倒數是 12.9 kΩ。成立條件有三：兩端接觸是理想的熱平衡儲存庫、傳輸同調或散射可用穿透率吸收、每個自旋的貢獻相同。</p><p>簡併數用錯，極限值就跟著錯。Akinwande 等人在 2025 年指出，文獻中二維電晶體的量子接觸電阻至少有三種不同算式；單層 MoS₂ 應取兩個能谷，密度 10¹³ cm⁻² 時約 36 Ω·µm。這是<b>整個元件的總值</b>，應該和 $2R_c$ 比，拿單一接觸的 $R_c$ 來比，會看起來好兩倍。</p>` },
    { h: "注入速度與背向散射：準彈道電流的兩個旋鈕", b: R`<p>把觀察點放在源極側能障的頂端，也就是 <b>virtual source</b>。汲極偏壓夠大時，汲極幾乎不會有載子注入回來，電流可寫成 $\dfrac{I_{D,\mathrm{sat}}}{W}=Q_i\,v_{\mathrm{inj}}\,\dfrac{1-r}{1+r}$。$Q_i$ 是該處的反轉電荷（C/cm²），由閘極電壓決定；$v_{\mathrm{inj}}$ 是 <b>injection velocity</b>（cm/s）；$r$ 是背向散射係數，沒有單位。</p><p>分子 $1-r$ 是淨流出的比例，分母 $1+r$ 是因為返回的載子也占用了固定的電荷額度。因此 $r=0.1$ 時電流是彈道極限的 82%，不是 90%；$r=0.2$ 時是 67%。線性區兩端都會注入，不能直接套這個式子。</p><p>非簡併時，$v_{\mathrm{inj}}=\sqrt{2k_BT/\pi m^*}$；取 $m^*=0.19m_0$、300 K，約 $1.2\times10^{7}$ cm/s。高密度時電子填到較高能量，速度會再增加。有效質量越輕，速度越快。</p><p>反面證據：Giusi 等人用 Monte Carlo 模擬檢查，認為上式假設往返速度相同，會把 $r$ 高估達 40%。所以引用 $r$ 時要附上萃取方法。</p>` },
    { h: "量子電容：輕質量通道的代價", b: R`<p>要在通道多放一個電子，就得把費米能階往上推。能態密度越低，推得越多，閘極電壓就有一部分花在這裡。這個效應等同在氧化層電容後面串聯一個 <b>quantum capacitance</b>：$C_Q=q^2\,\dfrac{g_v m^*}{\pi\hbar^2}$，單位常用 µF/cm²。</p><p>公式的條件是：二維拋物線能帶、只占據一條次能帶、完全簡併（費米能階高出次能帶底部數個 $k_BT$）。式中已含自旋簡併 2。次臨界區不滿足簡併條件，$C_Q$ 會小很多。</p><p>矽取 $m^*=0.19m_0$、$g_v=2$，約 25 µF/cm²，遠大於 EOT 0.8 nm 的 4.3 µF/cm²；$m^*=0.041m_0$、單一能谷時只有約 2.7 µF/cm²，反而小於氧化層電容。</p><p>這就是輕質量材料的取捨：注入速度高，電荷卻少。說 <i>lighter mass gives higher current</i> 太簡單，完整說法是 <i>the velocity gain is partly offset by the lower density of states</i>。另外，波函數重心離開介面也會增加等效氧化層厚度，是另一個獨立的損失。</p>` },
    { h: "三種散射怎麼分辨：看電場，也看溫度", b: R`<table><tr><th>機制</th><th>主導的有效電場</th><th>降溫時的遷移率</th></tr><tr><td>庫侖散射（含 remote Coulomb scattering）</td><td>低：反轉電荷少，遮蔽不足</td><td>通常不升，甚至下降</td></tr><tr><td><b>phonon scattering</b></td><td>中等</td><td>明顯上升</td></tr><tr><td><b>surface roughness scattering</b></td><td>高：載子被推向介面</td><td>變化小</td></tr></table><p>TU Wien 整理的模型中，表面聲學聲子限制的遷移率約與有效電場的 $-1/3$ 次方成正比；粗糙度限制的遷移率下降得更快，指數還會隨反轉電荷改變。所以只量一條遷移率曲線，不足以判定機制，變溫量測才是比較有力的證據。</p><p>高介電常數閘極堆疊的遷移率損失，文獻有兩派說法：有的歸因於堆疊內電荷的遠端庫侖散射，有的強調遠端聲子。介面層厚度與製程不同，結論可能不同，寫論文時不要只引用支持自己的那一派。</p><p>常見誤解：把各機制的遷移率倒數相加（Matthiessen 定則）只是近似，各機制的散射率隨能量變化不同時會有誤差。</p>` },
    { h: "模擬工具各管一段：DFT、緊束縛、k·p 與 NEGF", b: R`<table><tr><th>方法</th><th>適合回答</th><th>主要限制</th></tr><tr><td><b>density functional theory</b></td><td>新介面、缺陷、能帶趨勢</td><td>常用泛函低估能隙；原子數受限</td></tr><tr><td>tight-binding model</td><td>數萬原子的奈米結構</td><td>參數由塊材擬合，換環境要重新驗證</td></tr><tr><td>k·p method</td><td>能帶邊緣、應變</td><td>遠離展開點就失準</td></tr><tr><td><b>non-equilibrium Green's function</b></td><td>有偏壓、有接觸的量子傳輸</td><td>加入散射後計算量大增</td></tr></table><p>前三者提供 Hamiltonian，NEGF 用它算電流，接觸以 self-energy 代入。矽的能隙是檢查 DFT 的好例子：PBE 泛函約 0.69 eV，實驗約 1.17 eV；換成混成的 exchange-correlation functional 會接近實驗，但也可能高估。</p><p>通道極短時，要考慮 <b>source-to-drain tunneling</b>。以能障 0.3 eV、$m^*=0.19m_0$ 的方形能障估算（練習用數字），穿透機率在 10 nm 約 $2\times10^{-11}$，5 nm 約 $5\times10^{-6}$，3 nm 約 $7\times10^{-4}$。Sandia 在 2014 年的量子傳輸模擬推論，閘極長度約 5 nm 時，各種通道材料的場效電晶體都會遇到難以接受的錯誤率。這是模擬結論，不是實測。</p>` },
    { h: "限定語氣：主張要和證據一樣強", b: R`<table><tr><th>強度</th><th>說法</th><th>什麼時候用</th></tr><tr><td>強</td><td>demonstrate、show</td><td>直接量到，且排除了其他解釋</td></tr><tr><td>中</td><td>suggest、indicate</td><td>證據指向這個方向，仍有假設</td></tr><tr><td>弱</td><td>be consistent with</td><td>不矛盾而已，別的解釋也可能成立</td></tr><tr><td>保留</td><td>cannot rule out</td><td>主動指出還沒排除的原因</td></tr></table><p><b>likely due to</b> 表示原因有根據但未證實，<b>due to</b> 則是肯定句，差一個字，審稿人的要求就不同。<b>within experimental error</b> 要能說出誤差是多少，例如 <i>The two values agree within experimental error, which is plus or minus five percent.</i></p><p>模擬結果的動詞也要小心。模擬可以 <i>predict</i> 或 <i>estimate</i>，不能 <i>observe</i> 或 <i>measure</i>。可以寫 <i>The simulation reproduces the measured trend</i>，但「重現趨勢」不等於「證明機制」，因為不同的參數組合可能得到同一條曲線。</p><p>回答質疑時，先說證據，再說限制，最後說下一個實驗：<i>We see X. We have not separated A from B. The low-temperature split will do that.</i></p>` }
  ],
  quiz: [
    { q: "A device has a backscattering coefficient of 0.1 in saturation. What fraction of the ballistic current does it deliver in this model?", o: ["About 90 percent", "About 82 percent", "About 99 percent", "About 45 percent"], a: 1, w: "$(1-0.1)/(1+0.1)=0.818$。閘極決定總電荷，返回的載子也占用額度，所以分母是 $1+r$，不是只扣掉 10%。" },
    { q: "Which statement about a perfectly ballistic channel is correct?", o: ["Its resistance is exactly zero.", "Its resistance grows linearly with length.", "Its mobility must be infinite in every experiment.", "It still has a finite contact resistance."], a: 3, w: "模態數有限，每個自旋簡併模態最多貢獻 $2q^2/h$，所以完全沒有散射仍有電阻，而且與長度無關。" },
    { q: "為什麼有效質量很輕的通道，氧化層再變薄，電荷的增加會越來越少？", o: ["量子電容小，和氧化層電容串聯後成為瓶頸", "輕質量會讓氧化層的介電常數明顯下降", "輕質量的電子不受閘極電場影響", "量子電容和氧化層電容並聯，互相抵消"], a: 0, w: "能態密度正比於有效質量。質量輕，量子電容小；兩個電容串聯，總電容受較小的那個限制。" },
    { q: "“The data are consistent with phonon-limited transport.” How strong is this claim?", o: ["It proves that phonons are the only mechanism.", "It says phonons were ruled out by the data.", "It says the data do not contradict that picture.", "It reports a direct measurement of phonon energy."], a: 2, w: "be consistent with 只表示不矛盾，其他機制仍可能成立。要加強主張，就要補變溫等能區分機制的實驗。" },
    { q: "低溫小偏壓下的 $G=\\dfrac{2q^2}{h}\\sum_n T_n$，前面的 2 代表什麼？", o: ["源極與汲極各一個接觸", "矽的兩個等價能谷各一份", "自旋向上與向下兩種狀態", "電子與電洞兩種載子"], a: 2, w: "2 是自旋簡併。谷簡併要另外算進模態數；混淆兩者，量子接觸電阻會差到 $\\sqrt2$ 倍或更多。" },
    { q: "Why should a purely coherent NEGF current usually be treated as an upper bound?", o: ["Because phonon and roughness scattering are left out", "Because the method cannot include any contacts", "Because it always uses the wrong effective mass", "Because it ignores the applied drain voltage"], a: 0, w: "同調計算不含非彈性散射，實際元件有背向散射，電流通常較低。NEGF 可以納入散射，只是計算量大很多。" },
    { q: "想區分聲子散射和表面粗糙度散射，哪一項實驗最直接？", o: ["在同一溫度下多量幾顆相同的元件", "在不同溫度下比較高電場的遷移率", "只提高汲極電壓，觀察飽和電流", "只改變探針卡，重新量測漏電流"], a: 1, w: "聲子數量隨溫度下降而減少，粗糙度是固定的介面形貌，幾乎不隨溫度改變，因此變溫是有效的區分方法。" },
    { q: "A reviewer notes that your DFT band gap for silicon is 0.69 eV. What is the best reply?", o: ["The experiment must be wrong, so no change is needed.", "The value is measured, so it cannot be questioned.", "We will delete the entire simulation section and submit again.", "This functional underestimates gaps, so we compare trends only."], a: 3, w: "PBE 類泛函低估能隙是已知限制。說明限制並把主張縮小到趨勢比較，是合理的回覆；也可以補做混成泛函的計算。" }
  ],
  next: "通道物理接近極限後，產業改從結構下手。下一集看 CFET、forksheet、背面供電與二維材料，並學會分辨已量產、已宣布與研究階段。",
  refs: [
    { t: "NIST：Conductance quantum（CODATA 2022 建議值，2026 年查閱）", url: "https://physics.nist.gov/cgi-bin/cuu/Value?conqu2e2sh" },
    { t: "Akinwande、Biswas、Jena，Nature Electronics 評論（二維電晶體量子接觸電阻的算式與谷簡併，2025）", url: "https://djena.engineering.cornell.edu/papers-new/2025/akinwande2025quantum.pdf" },
    { t: "Giusi、Iannaccone、Crupi，arXiv:1012.5976（背向散射模型、彈道比率與高估幅度，2010）", url: "https://arxiv.org/abs/1012.5976" },
    { t: "Liu 等人，Purdue e-Pubs（虛擬源極速度不一定等於能障頂端速度，2012）", url: "https://docs.lib.purdue.edu/nanopub/1096" },
    { t: "Lodari 等人，arXiv:2112.05032（矽 MOS 谷分裂 3.7–8.2 meV，2021）", url: "https://arxiv.org/abs/2112.05032" },
    { t: "TU Wien 博士論文 Dhar（反轉層遷移率的三種散射區間，2026 年查閱）", url: "https://iue.tuwien.ac.at/phd/dhar/node25.html" },
    { t: "Remote phonon scattering 回顧論文摘要（高介電常數閘極的遠端聲子，2023，2026 年查閱）", url: "https://pure.bit.edu.cn/en/publications/review-on-remote-phonon-scattering-in-transistors-with-metal-oxid" },
    { t: "Wikipedia：Quantum capacitance（二維電子氣公式與 Luryi 1988，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Quantum_capacitance" },
    { t: "Hu、Lin、Yang，arXiv:1707.09141（矽的 PBE 能隙 0.69 eV 與實驗 1.17 eV，2017）", url: "https://arxiv.org/abs/1707.09141" },
    { t: "Sandia 報告：The ultimate downscaling limits of FETs（約 5 nm 閘極長度的模擬極限，2014）", url: "https://www.osti.gov/servlets/purl/1160288" }
  ]
},
// ---------------------------------------------------------- p02
{
  no: 2, id: "p02", phase: 1, tier: "元件｜新架構與量產狀態",
  title: "微縮極限與新架構",
  hook: "客戶問「Is CFET in production yet?」，你能不能一句話分清楚已量產、已宣布和還在研究？",
  goals: [
    "能依年月說明 CFET、forksheet、背面供電與二維材料各自處於已量產、已宣布或研究階段",
    "能用波茲曼極限、寄生電容與功率密度，解釋微縮為什麼從縮尺寸轉向改結構",
    "能用英文說出一項新技術的證據等級，並禮貌質疑「陡斜率」這類有爭議的宣稱"
  ],
  tags: "CFET、forksheet、背面供電、二維半導體、費米能階釘札、陡斜率、功率密度",
  formula: R`SS=\ln 10\,\frac{k_BT}{q}\left(1+\frac{C_{\mathrm{dep}}}{C_{\mathrm{ox}}}\right),\qquad \frac{P}{A}\approx \alpha\,\frac{C}{A}\,V_{DD}^2\,f`,
  pre: [
    { q: "把供電線搬到晶圓背面，主要解決什麼問題？", a: "正面的細金屬線同時要走訊號和電源，會互相搶位置。電源搬到背面後，可以用較寬、電阻較低的線，減少 IR drop，也讓正面的訊號繞線較不擁擠。" },
    { q: "室溫下，一般 MOSFET 的次臨界擺幅最低約多少？", a: "約 60 mV/dec（300 K 時是 59.5）。載子靠熱能越過能障，分布的尾巴由溫度決定；溫度越高，極限值越大。" },
    { q: "論文發表了一個能動的元件，是不是代表幾年內就會量產？", a: "不一定。單一元件、環形振盪器、SRAM 陣列、完整良率與可靠度是不同等級的證據，很多技術停在前兩步。" }
  ],
  terms: [
    { en: "complementary FET", m: "/ˌkɑːmpləˈmɛntəri ˌɛf iː ˈtiː/", zh: "互補式場效電晶體（CFET）", d: "把 n 型與 p 型電晶體上下疊在一起的結構。", col: "a monolithic CFET／stacked complementary FETs", ex: "Recent demonstrations of the complementary FET include working ring oscillators and SRAM cells, but reported data on yield and long-term reliability are still limited.", exZh: "近期的互補式場效電晶體展示已包含能運作的環形振盪器與 SRAM 單元，但良率與長期可靠度的公開數據仍然有限。", core: true },
    { en: "forksheet", m: "/ˈfɔːrkʃiːt/", zh: "叉型片電晶體", d: "以介電牆隔開相鄰奈米片、縮小元件間距的結構。", col: "an inner-wall forksheet／an outer-wall forksheet", ex: "The forksheet was proposed to shrink the spacing between neighboring devices, and its advantage therefore depends more on cell layout than on channel electrostatics.", exZh: "提出叉型片電晶體是為了縮小相鄰元件的間距，因此它的優勢主要來自單元布局，而不是通道的靜電控制。", core: true },
    { en: "backside power delivery", m: "/ˈbæksaɪd ˈpaʊɚ dɪˌlɪvəri/", zh: "背面供電", d: "把電源網路移到晶圓背面，正面留給訊號線。", col: "a backside power delivery network", ex: "Backside power delivery reduces supply noise in our simulations, yet the benefit shrinks when the design is limited by hot spots rather than by voltage drop.", exZh: "在我們的模擬中，背面供電能降低電源雜訊；但當設計受限於熱點而不是壓降時，好處就會縮小。", core: true },
    { en: "buried power rail", m: "/ˈbɛrid ˈpaʊɚ reɪl/", zh: "埋入式電源軌", d: "埋在電晶體下方、淺溝槽隔離與基板裡的電源線。", col: "a ruthenium buried power rail", ex: "The buried power rail is formed before the transistors, so its metal must survive every high-temperature step that follows without diffusing into the channel.", exZh: "埋入式電源軌在電晶體之前完成，因此它的金屬必須承受之後所有高溫步驟，而且不能擴散進通道。", core: true },
    { en: "two-dimensional semiconductor", m: "/ˌtuː dɪˈmɛnʃənəl ˌsɛmikənˈdʌktɚ/", zh: "二維半導體", d: "厚度只有一到數個原子層、仍可當通道的半導體。", col: "a monolayer two-dimensional semiconductor", ex: "A two-dimensional semiconductor keeps its mobility at sub-nanometer thickness, but forming low-resistance contacts to it at wafer scale remains an open problem.", exZh: "二維半導體在不到 1 奈米的厚度下仍能維持遷移率，但在整片晶圓上做出低電阻接觸，仍是未解的問題。", core: true },
    { en: "Schottky barrier", m: "/ˈʃɑːtki ˌbæriɚ/", zh: "蕭特基能障", d: "金屬與半導體接面上，載子必須越過或穿過的能障。", col: "Schottky barrier height／a Schottky contact", ex: "The apparent mobility is probably underestimated, because a residual Schottky barrier at the source limits the current at low gate overdrive in these devices.", exZh: "視在遷移率很可能被低估，因為在低閘極過驅動下，源極殘留的蕭特基能障會限制這些元件的電流。", core: true },
    { en: "Fermi level pinning", m: "/ˈfɛrmi ˌlɛvəl ˈpɪnɪŋ/", zh: "費米能階釘札", d: "介面態把費米能階固定，使能障幾乎不隨金屬改變。", col: "strong Fermi level pinning／depinning", ex: "Changing the contact metal shifted the barrier by only fifty millielectron volts, which strongly suggests Fermi level pinning rather than an ideal metal–semiconductor interface.", exZh: "更換接觸金屬只讓能障移動 50 毫電子伏特，強烈顯示有費米能階釘札，而不是理想的金屬／半導體介面。", core: true },
    { en: "steep-slope device", m: "/ˈstiːp sloʊp dɪˌvaɪs/", zh: "陡斜率元件", d: "室溫次臨界擺幅可低於 60 mV/dec 的元件。", col: "claim steep-slope operation", ex: "To qualify as a useful steep-slope device, it should stay below the thermal limit over several decades of current and without noticeable hysteresis.", exZh: "要算是有用的陡斜率元件，它應該在好幾個數量級的電流範圍內都低於熱極限，而且沒有明顯的遲滯。", core: true },
    { en: "parasitic capacitance", m: "/ˌpærəˈsɪtɪk kəˈpæsɪtəns/", zh: "寄生電容", d: "閘極、接觸與導線之間不想要、卻要一起充放電的電容。", col: "gate-to-contact parasitic capacitance", ex: "The gain in drive current was largely offset by higher parasitic capacitance, so the ring oscillator delay improved by less than two percent.", exZh: "驅動電流的增益大多被較高的寄生電容抵消，因此環形振盪器的延遲只改善不到 2%。", core: true },
    { en: "dipole engineering", m: "/ˈdaɪpoʊl ˌɛndʒɪˈnɪrɪŋ/", zh: "偶極工程", d: "在閘極介電層介面引入偶極，用來調整臨界電壓。", col: "lanthanum dipole engineering／a dipole-first flow", ex: "Dipole engineering offers several threshold voltages without thicker metal, which matters because the space between stacked sheets is already almost completely filled.", exZh: "偶極工程不必加厚金屬就能提供多種臨界電壓，這點很重要，因為堆疊薄片之間的空間幾乎已經填滿。", core: true },
    { en: "monolithic 3D integration", m: "/ˌmɑːnəˈlɪθɪk ˌθriː ˈdiː ˌɪntəˈɡreɪʃən/", zh: "單片式三維整合", d: "在同一片晶圓上，依序做出一層以上的主動元件。", col: "low-temperature monolithic 3D integration", ex: "In monolithic 3D integration, the upper transistors must be processed at low temperature, so their performance often lags behind that of the bottom tier.", exZh: "在單片式三維整合中，上層電晶體必須以低溫製作，因此性能往往落後底層元件。", core: true },
    { en: "power density", m: "/ˈpaʊɚ ˌdɛnsəti/", zh: "功率密度", d: "單位面積消耗的功率，單位常用 W/cm²。", col: "local power density／a power density limit", ex: "Stacking the devices nearly halves the cell footprint, so unless switching energy falls as well, the local power density will rise and may limit frequency.", exZh: "把元件疊起來，單元面積幾乎減半；除非切換能量也下降，否則局部功率密度會上升，並可能限制頻率。", core: true },
    { en: "dielectric wall", m: "/ˌdaɪəˈlɛktrɪk wɔːl/", zh: "介電牆", d: "叉型片電晶體中隔開相鄰元件的絕緣牆。", col: "a thin dielectric wall", ex: "Moving the dielectric wall to the cell boundary allows a thicker wall, which should relax the patterning requirements according to the published layout study.", exZh: "依據已發表的布局研究，把介電牆移到單元邊界可以使用較厚的牆，應能放寬圖形化的要求。" },
    { en: "nano-TSV", m: "/ˈnænoʊ ˌtiː ɛs ˈviː/", zh: "奈米矽穿孔", d: "穿過減薄的矽、連接背面金屬與正面元件的微小導孔。", col: "land a nano-TSV on the rail", ex: "Each nano-TSV must land on a rail only about thirty nanometers wide, so overlay after wafer bonding becomes one of the tightest budgets.", exZh: "每個奈米矽穿孔都要落在寬度只有約 30 奈米的電源軌上，所以晶圓接合後的疊對成為最緊的預算之一。" },
    { en: "wafer thinning", m: "/ˈweɪfɚ ˌθɪnɪŋ/", zh: "晶圓減薄", d: "從背面磨除並蝕刻矽，留下很薄的元件層。", col: "extreme wafer thinning", ex: "Extreme wafer thinning removes most of the silicon that used to spread heat, which may raise the temperature of small hot spots during operation.", exZh: "極度的晶圓減薄移除了原本負責散熱的大部分矽，運作時可能使小型熱點的溫度升高。" },
    { en: "sequential integration", m: "/sɪˈkwɛnʃəl ˌɪntəˈɡreɪʃən/", zh: "依序整合", d: "先完成下層元件，再接合並製作上層元件的做法。", col: "a sequential CFET flow", ex: "Sequential integration lets each tier use its own channel material, but every added bonding step introduces wafer distortion that the scanner has to correct.", exZh: "依序整合讓每一層都能使用自己的通道材料，但每多一次接合，就會帶來掃描機必須修正的晶圓變形。" },
    { en: "tunnel FET", m: "/ˈtʌnəl ˌɛf iː ˈtiː/", zh: "穿隧場效電晶體", d: "以能帶間穿隧取代熱發射來開關的電晶體。", col: "a heterojunction tunnel FET", ex: "The tunnel FET shows a swing below the thermal limit only at very low current, so its advantage at circuit-relevant drive levels is still unproven.", exZh: "穿隧場效電晶體只在極低電流時擺幅才低於熱極限，因此在電路需要的驅動電流下，優勢仍未獲證實。" },
    { en: "negative capacitance", m: "/ˈnɛɡətɪv kəˈpæsɪtəns/", zh: "負電容", d: "電荷增加、壓降反而減小的效應；能否用於電晶體仍有爭議。", col: "the negative capacitance debate", ex: "Whether stable negative capacitance explains the reported steep slopes is still debated, since transient polarization switching can produce a similar signature in fast measurements.", exZh: "穩定的負電容能否解釋已發表的陡斜率仍有爭論，因為在快速量測中，暫態的極化翻轉也會產生類似的特徵。" },
    { en: "Boltzmann limit", m: "/ˈboʊltsmən ˌlɪmɪt/", zh: "波茲曼極限", d: "熱發射元件次臨界擺幅的下限，300 K 約 60 mV/dec。", col: "beat the Boltzmann limit", ex: "Quoting sixty millivolts per decade as the Boltzmann limit is correct only near room temperature; at operating temperature the limit is noticeably higher than that.", exZh: "把每十倍 60 毫伏當成波茲曼極限，只有在接近室溫時才正確；在實際工作溫度下，極限值明顯更高。" },
    { en: "transition metal dichalcogenide", m: "/trænˈzɪʃən ˈmɛtəl daɪˈkælkədʒəˌnaɪd/", zh: "過渡金屬二硫族化物（TMD）", d: "如 MoS₂、WSe₂，一層金屬夾在兩層硫族原子之間。", col: "a monolayer transition metal dichalcogenide", ex: "The study used one transition metal dichalcogenide for the n-type channel and another for the p-type channel, which complicates growth, transfer, and contact formation.", exZh: "該研究的 n 型與 p 型通道使用不同的過渡金屬二硫族化物，使成長、轉移與接觸製作都變得更複雜。" },
    { en: "van der Waals gap", m: "/ˌvæn dɚ ˈwɑːlz ɡæp/", zh: "凡德瓦間隙", d: "層與層之間沒有共價鍵、只靠弱作用力相吸的空隙。", col: "tunneling across the van der Waals gap", ex: "Carriers entering the channel must tunnel across the van der Waals gap, which adds resistance even when the Schottky barrier itself is close to zero.", exZh: "進入通道的載子必須穿隧通過凡德瓦間隙，即使蕭特基能障本身接近零，也會增加電阻。" },
    { en: "dark silicon", m: "/ˌdɑːrk ˈsɪlɪkən/", zh: "暗矽", d: "受功率或散熱限制，不能同時全速開啟的電路面積。", col: "a dark silicon budget", ex: "Early forecasts of dark silicon assumed general-purpose cores, so they may overstate the problem for chips built largely from specialized accelerators and large memories.", exZh: "早期對暗矽的預測以通用核心為前提，因此對於以專用加速器和大容量記憶體為主的晶片，可能高估了問題。" },
    { en: "middle dielectric isolation", m: "/ˈmɪdəl ˌdaɪəˈlɛktrɪk ˌaɪsəˈleɪʃən/", zh: "中間介電隔離", d: "CFET 上下元件之間的絕緣層，讓兩者可分別調整。", col: "insert middle dielectric isolation", ex: "Middle dielectric isolation separates the top and bottom gates, so the threshold voltage of each device can in principle be tuned without affecting the other.", exZh: "中間介電隔離把上下閘極分開，因此原則上可以分別調整每個元件的臨界電壓，而不影響另一個。" },
    { en: "routing congestion", m: "/ˈruːtɪŋ kənˌdʒɛstʃən/", zh: "繞線擁塞", d: "可用的金屬走線不足，單元無法排得更密的狀況。", col: "relieve routing congestion", ex: "Most of the area gain appears to come from relieved routing congestion, because the transistor footprint itself did not change between the two test chips.", exZh: "大部分的面積增益似乎來自繞線擁塞的紓解，因為兩顆測試晶片的電晶體占用面積並沒有改變。" }
  ],
  parse: [
    {
      src: "技術評估報告｜CFET 成熟度",
      en: "While the reported ring oscillators and SRAM cells indicate that complementary FETs can be integrated at circuit level, the published results do not yet include yield or reliability data that would support a firm production date.",
      chunks: [
        { en: "While ", zh: "雖然", role: "connector" },
        { en: "the reported ring oscillators and SRAM cells ", zh: "已發表的環形振盪器與 SRAM 單元", role: "subject" },
        { en: "indicate ", zh: "顯示", role: "verb" },
        { en: "that complementary FETs can be integrated at circuit level, ", zh: "互補式場效電晶體可以整合到電路層級", role: "object" },
        { en: "the published results ", zh: "已公開的結果", role: "subject" },
        { en: "do not yet include ", zh: "尚未包含", role: "verb" },
        { en: "yield or reliability data ", zh: "良率或可靠度數據", role: "object" },
        { en: "that would support a firm production date.", zh: "足以支持明確量產日期的", role: "modifier" }
      ],
      zh: "雖然已發表的環形振盪器與 SRAM 單元顯示，互補式場效電晶體可以整合到電路層級，但公開結果尚未包含足以支持明確量產日期的良率或可靠度數據。",
      tip: "While 帶出「承認什麼」，主句才是真正的重點。indicate 比 prove 弱；not yet 表示目前沒有，不代表做不到。would support 用假設語氣：如果有這種數據，才支持得了日期。"
    },
    {
      src: "客戶問答信｜背面供電的好處與代價",
      en: "Our simulations suggest that backside power delivery could reduce the worst-case voltage drop substantially, but this estimate assumes ideal alignment and does not account for the additional self-heating that thinner silicon may cause under heavy load.",
      chunks: [
        { en: "Our simulations ", zh: "我們的模擬", role: "subject" },
        { en: "suggest ", zh: "顯示（語氣保留）", role: "verb" },
        { en: "that backside power delivery could reduce the worst-case voltage drop substantially, ", zh: "背面供電可能大幅降低最差情況的壓降", role: "object" },
        { en: "but ", zh: "但是", role: "connector" },
        { en: "this estimate ", zh: "這個估計", role: "subject" },
        { en: "assumes ", zh: "假設", role: "verb" },
        { en: "ideal alignment ", zh: "理想的對準", role: "object" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "does not account for ", zh: "沒有計入", role: "verb" },
        { en: "the additional self-heating ", zh: "額外的自發熱", role: "object" },
        { en: "that thinner silicon may cause under heavy load.", zh: "較薄的矽在重載時可能造成的", role: "modifier" }
      ],
      zh: "我們的模擬顯示，背面供電可能大幅降低最差情況的壓降；但這個估計假設理想對準，也沒有計入較薄的矽在重載時可能造成的額外自發熱。",
      tip: "suggest＋could 是雙重保留，適合只有模擬、沒有矽驗證時。substantially 沒給數字，讀者一定會追問，信中最好附上百分比。assumes 和 does not account for 是交代模型邊界的固定寫法。"
    }
  ],
  dialog: [
    { who: "Mia", en: "The customer wants one slide on what comes after nanosheets. Can I say the complementary FET is next?", zh: "客戶想要一張投影片，說明奈米片之後是什麼。我可以說下一個是互補式場效電晶體嗎？" },
    { who: "Leo", en: "You can say it is the leading candidate. As of December 2026, it is still a research result, not a product.", zh: "你可以說它是領先的候選。截至 2026 年 12 月，它仍是研究成果，不是產品。" },
    { who: "Mia", en: "What about the forksheet? The slides I found show it as a bridge between the two.", zh: "那叉型片電晶體呢？我找到的投影片把它畫成兩者之間的橋梁。" },
    { who: "Leo", en: "That is one institute's proposal. Label it that way, and do not imply that every foundry has adopted it.", zh: "那是一家研究機構的提案。請照實標示，不要暗示每家代工廠都採用了。" },
    { who: "Mia", en: "And backside power delivery? I have seen both “in production” and “in development.”", zh: "背面供電呢？我看到有人寫「量產中」，也有人寫「開發中」。" },
    { who: "Leo", en: "Both can be true for different companies. Put the company, the node, and the date on every line.", zh: "對不同公司來說，兩者可能都對。每一行都要寫上公司、節點和日期。" },
    { who: "Mia", en: "One paper claims a steep-slope device at forty millivolts per decade. Should we include it?", zh: "有一篇論文宣稱陡斜率元件達到每十倍 40 毫伏。我們要放進去嗎？" },
    { who: "Leo", en: "Check the current range and the hysteresis first. A minimum value over one decade tells us very little.", zh: "先看電流範圍和遲滯。只在一個數量級內取到的最小值，參考價值很低。" },
    { who: "Mia", en: "It is a sweep in one direction only, and the lowest point is near the noise floor.", zh: "它只掃了一個方向，而且最低點接近雜訊底。" },
    { who: "Leo", en: "Then leave it out. The real story for this customer is power density and parasitic capacitance.", zh: "那就別放。對這位客戶來說，真正的重點是功率密度和寄生電容。" },
    { who: "Mia", en: "Understood. I will add a column called “evidence level” so nobody confuses a demo with a ramp.", zh: "了解。我會加一欄「證據等級」，免得有人把展示和量產爬坡混為一談。" }
  ],
  drill: [
    { s: "A ____ FET stacks the n-type device on top of the p-type device, or the reverse.", a: ["complementary"], zh: "互補式場效電晶體把 n 型元件疊在 p 型元件上，或反過來。", hint: "CMOS 裡的 C" },
    { s: "The ____ uses a dielectric wall to bring neighboring devices closer together.", a: ["forksheet", "fork-sheet", "forksheet transistor"], zh: "叉型片電晶體用介電牆讓相鄰元件靠得更近。", hint: "餐具＋薄片" },
    { s: "Moving the supply lines to the ____ of the wafer frees the front for signal wires.", a: ["backside", "back", "back side"], zh: "把供電線移到晶圓背面，正面就能留給訊號線。", hint: "正面的相反" },
    { s: "The power rail is ____ below the transistors, next to the isolation trenches.", a: ["buried"], zh: "電源軌埋在電晶體下方，緊鄰隔離溝槽。", hint: "bury 的過去分詞" },
    { s: "Fermi level ____ makes the barrier almost independent of the metal.", a: ["pinning"], zh: "費米能階釘札使能障幾乎與金屬無關。", hint: "像用圖釘固定住" },
    { s: "Carriers must cross a ____ barrier at the metal contact.", a: ["Schottky"], zh: "載子在金屬接觸處必須越過蕭特基能障。", hint: "德國物理學家的姓" },
    { s: "At 300 K, a ____-slope device needs less than 60 mV of gate voltage per decade of current.", a: ["steep"], zh: "在 300 K，陡斜率元件每十倍電流所需的閘極電壓低於 60 mV。", hint: "形容山坡很斜" },
    { s: "Lanthanum forms a ____ at the oxide interface and shifts the threshold voltage.", a: ["dipole"], zh: "鑭在氧化層介面形成偶極，使臨界電壓偏移。", hint: "di＋pole，兩個極" },
    { s: "Shorter cells bring the gate and contacts closer, which adds ____ capacitance.", a: ["parasitic", "stray"], zh: "單元變矮，閘極與接觸靠得更近，會增加寄生電容。", hint: "來自「寄生蟲」這個字" },
    { s: "Heat removal becomes harder as power ____ goes up.", a: ["density"], zh: "功率密度上升，散熱就更困難。", hint: "每單位面積的量" }
  ],
  practice: {
    intro: "以下都是練習用數字，用來感受量級，不代表任何公司的製程。",
    items: [
      { q: R`晶片工作溫度為 85 °C。假設 $C_{\mathrm{dep}}\approx0$，熱發射 MOSFET 的次臨界擺幅下限是多少？（單位 mV/dec，取 $k_B/q=8.617\times10^{-5}$ V/K）`, a: 71.1, tol: 0.4, hint: "溫度要換成絕對溫度 358.15 K，ln 10 約 2.303。", explain: R`$SS=2.3026\times8.617\times10^{-5}\times358.15=0.0711\ \mathrm{V/dec}$，約 71.1 mV/dec。60 mV/dec 只適用於室溫附近。` },
      { q: "新架構讓單位面積的切換電容變成原來的 1.6 倍，電源電壓由 0.75 V 降到 0.70 V，頻率和活動率不變。動態功率密度變成原來的幾倍？", a: 1.394, tol: 0.01, hint: "動態功率密度正比於（單位面積電容）×（電壓的平方）。", explain: R`$1.6\times(0.70/0.75)^2=1.6\times0.8711=1.394$ 倍。電壓只降 7%，抵不掉密度增加 60%。` },
      { q: R`埋入式電源軌寬 30 nm、深 100 nm，等效電阻率 $20\ \mathrm{\mu\Omega\cdot cm}$，從奈米矽穿孔到取電點的距離是 1 µm，電流 50 µA 全部由末端取用。壓降是多少？（單位 mV）`, a: 3.33, tol: 0.05, hint: "20 µΩ·cm 等於 2×10⁻⁷ Ω·m；先用 R = ρL/A。", explain: R`$R=\dfrac{2\times10^{-7}\times10^{-6}}{30\times10^{-9}\times100\times10^{-9}}=66.7\ \Omega$，$V=66.7\times50\times10^{-6}=3.33\ \mathrm{mV}$。穿孔間距加倍，這一段的電阻和壓降也加倍。` },
      { q: "二維通道元件的單一接觸電阻 123 Ω·µm，工作電流 1 mA/µm，電源電壓 0.7 V。源極與汲極兩個接觸合計的壓降，占電源電壓的多少？（單位 %）", a: 35.1, tol: 0.4, hint: "123 Ω·µm × 1 mA/µm = 0.123 V，記得有兩個接觸。", explain: R`$2\times0.123=0.246\ \mathrm{V}$，$0.246/0.7=35.1\%$。若降到 42 Ω·µm，占比是 12.0%。這說明接觸電阻為什麼是二維材料的主要關卡。` }
    ]
  },
  notes: [
    { h: "現象：不再只縮尺寸，而是改結構", b: R`<p>奈米片電晶體的閘極已四面包住通道，再縮小間距時，先遇到的往往不是通道漏電，而是三件事：n 與 p 元件之間要留空隙、接觸與閘極太近使 <b>parasitic capacitance</b> 變大、細金屬線的電阻讓供電掉太多。</p><p>所以新架構各自針對一個瓶頸：<b>forksheet</b> 縮小元件間的空隙，<b>complementary FET</b> 把 n 與 p 疊起來，<b>backside power delivery</b> 把供電搬到背面，<b>two-dimensional semiconductor</b> 處理極薄通道的問題。</p><p>英文說法：<i>The benefit comes mainly from the cell layout, not from a better channel.</i> 先說清楚好處來自哪裡，審查會議會少很多誤會。</p><p>常見誤解：把這些技術排成一條「誰取代誰」的直線。背面供電可以和奈米片搭配，也可以和 CFET 搭配；它們是不同面向的選擇。</p>` },
    { h: "forksheet 與 CFET：介電牆、上下堆疊與隔離層", b: R`<p>內牆型 forksheet 在 n 與 p 元件之間放一道 dielectric wall。imec 說明，要做到 90 nm 的單元高度，內牆只能有 8–10 nm，製造困難；2025 年 6 月改提<b>外牆型</b>，把牆移到單元邊界、介於兩個同型元件之間，厚度可放寬到約 15 nm。這項結果以 TCAD 模擬與布局評估為主。</p><p><b>CFET</b> 有兩條路：monolithic CFET 一次刻出上下結構，上下對準好，但深寬比高；sequential CFET 先做一層，再接合、製作另一層，要翻轉晶圓，會產生變形與對準誤差。上下閘極之間的 middle dielectric isolation 讓兩個元件的臨界電壓可以分開調。</p><p>易混淆：<b>monolithic 3D integration</b> 通常指在同一片晶圓上<b>依序</b>做出多層元件，做法其實接近 sequential；但在 CFET 的語境裡，monolithic 和 sequential 是相反的兩條路。看到 monolithic，先問對方是在講哪一種。</p>` },
    { h: "背面供電：三種接法，好處與代價", b: R`<p>正面供電時，電流要穿過十幾層越來越細的金屬。搬到背面後可以用粗線，正面的 routing congestion 也會紓解。接法有三種：接到 <b>buried power rail</b>；用 nano-TSV 接到元件旁的接觸；直接從背面接觸源極或汲極。第三種面積最省，製程也最難。</p><p>imec 2022 年整理的數字可以當量級參考：埋入式電源軌寬約 30 nm、間距約 100 nm；示範的 nano-TSV 間距 200 nm、深約 320 nm；矽減薄到剩幾百 nm，疊對要優於 10 nm。與 Arm 合作的 2019 年 CPU 模擬中，只用埋入式電源軌約可把 IR drop 降為 1/1.7，加上背面供電約為 1/7。</p><p>代價是散熱：wafer thinning 拿掉了幫忙橫向散熱的矽，熱點溫度可能上升。imec 的初步模型認為背面金屬可以彌補一大部分，但也註明需要更詳細的模擬。引用時，要連同「這是模擬」一起寫。</p>` },
    { h: "量產狀態表：截至 2026 年 12 月 23 日查閱", b: R`<table><tr><th>技術</th><th>分類</th><th>公開依據</th></tr><tr><td>背面供電：Intel 18A（PowerVia）</td><td><b>已量產</b></td><td>Intel 2025 年報說明 18A（含 PowerVia）已在 2025 年進入量產爬坡；2026 年 1 月新聞稿宣布，搭載的電腦自 1 月 27 日起全球上市；2026 年 3 月媒體報導，良率仍低於可獲利的水準</td></tr><tr><td>背面供電：台積電 A16（Super Power Rail）</td><td><b>已宣布</b></td><td>兩種說法並存：台積電 2025 年報與 2026 年股東常會文件寫 2026 年下半年量產；2026 年 4 月技術論壇的路線圖（由媒體刊出）列在 2027 年。本站未查到已量產的公開確認</td></tr><tr><td>背面供電：三星 SF2Z</td><td><b>已宣布，時程不明</b></td><td>二手報導：2024 年 6 月宣布 2027 年量產；2026 年 7 月，新路線圖上沒有這個名稱。本站未查到目前有效的官方說法</td></tr><tr><td>forksheet</td><td><b>研究階段</b></td><td>內牆型在 2021 年已展示可運作的元件，外牆型仍以模擬評估為主；imec 建議用於 A10 世代</td></tr><tr><td>CFET</td><td><b>研究階段</b></td><td>台積電在 2025 年 12 月 IEDM 發表 101 級環形振盪器與 SRAM；imec 預期最可能從 A7 世代開始</td></tr><tr><td>二維材料通道</td><td><b>研究階段</b></td><td>2026 年 6 月 imec、ASML、台積電展示 300 mm 晶圓上 50 nm 閘極間距的 n 型與 p 型元件</td></tr></table><p>這張表會過時，引用前請重新查證。「已宣布」是公司的計畫，不是事實結果，英文用 <i>is scheduled for</i> 或 <i>is targeted for</i>，不要寫成 <i>will be</i>。</p>` },
    { h: "二維材料：通道很好，接觸是難關", b: R`<p>矽薄到 2–3 nm 以下，表面粗糙度會讓遷移率大幅下降。transition metal dichalcogenide（例如 MoS₂、WSe₂）天生就是原子級平整的薄層，表面沒有懸鍵，薄到單層仍能維持遷移率。</p><p>難處在接觸。金屬靠上來時會產生能隙中的介面態，把費米能階固定，這就是 <b>Fermi level pinning</b>。用釘札因子 $S$ 描述：$\Delta\phi_B=S\,\Delta\phi_M$，$\phi_B$ 是 <b>Schottky barrier</b> 高度、$\phi_M$ 是金屬功函數，單位都是 eV。$S=1$ 是理想情況；$S=0.1$ 時，功函數換掉 0.5 eV，能障只動 0.05 eV。此外，載子還要穿過 van der Waals gap。</p><p>進展：2021 年用半金屬鉍，單層 MoS₂ 的接觸電阻達 123 Ω·µm；2023 年用銻達 42 Ω·µm。這些是單一接觸、特定載子密度下的研究數據，不能直接當成整片晶圓的平均值。2026 年 6 月的 300 mm 展示有 94% 的元件開關比超過 10⁵，薄膜仍靠轉移製程，p 型接觸、摻雜與可靠度都還在開發。</p>` },
    { h: "波茲曼極限與陡斜率：哪些已證實，哪些有爭議", b: R`<p>MOSFET 靠熱能把載子送過能障，次臨界擺幅 $SS=\ln10\,\dfrac{k_BT}{q}\left(1+\dfrac{C_{\mathrm{dep}}}{C_{\mathrm{ox}}}\right)$。$C_{\mathrm{dep}}$、$C_{\mathrm{ox}}$ 是空乏區與氧化層單位面積電容。這式子假設載子以熱發射越過能障，且沒有介面陷阱；括號最小是 1，所以 300 K 下限約 60 mV/dec，85 °C 約 71 mV/dec。</p><p><b>steep-slope device</b> 有兩種思路。tunnel FET 用能帶間穿隧避開熱分布的尾巴，實驗已量到低於 60 mV/dec，但多在很小的電流下，導通電流不足。negative capacitance 則想讓括號內小於 1。</p><p>負電容<b>仍有爭議</b>。支持者指出，鐵電層與介電層匹配時可以放大內部電壓。反對的證據包括：Cao 與 Banerjee（2020）分析，靜電控制良好的 MOSFET 幾乎得不到好處，許多低擺幅數據可能來自暫態或極化翻轉；Eliseev 等人（2022）的計算找不到能在準穩態突破熱極限的參數。中立的寫法是 <i>The origin of the reported steep slope remains under debate.</i></p>` },
    { h: "功率密度、偶極工程與暗矽：疊起來之後的帳", b: R`<p>動態 <b>power density</b> 約為 $\alpha\,(C/A)\,V_{DD}^2 f$：$\alpha$ 是活動率（無單位），$C/A$ 是單位面積的切換電容，$V_{DD}$ 是電源電壓（V），$f$ 是頻率（Hz）。把元件疊起來，面積縮小，如果電壓和電容沒跟著降，功率密度就上升。式子不含漏電，漏電高的晶片要另外加上。</p><p>電壓難降的原因就是上一節的熱極限：臨界電壓太低，關閉漏電會指數上升。所以同一顆晶片要準備多種臨界電壓。薄片之間沒有空間塞不同厚度的金屬，於是用 <b>dipole engineering</b>：例如鑭在 SiO₂／HfO₂ 介面形成偶極，把 nFET 的臨界電壓往下調，幾乎不占體積。imec 在 2026 年 9 月說明的 dipole-middle 流程，示範約 30 mV 的偏移。</p><p>散熱不足以讓所有電路同時全速運作，閒置的部分叫 dark silicon。2011 年曾有研究推估，8 nm 世代可能有五成到八成。那是以當時的假設做的<b>推估</b>，實際比例取決於架構、冷卻與工作負載。</p>` },
    { h: "專業英文：替「證據等級」選對動詞", b: R`<table><tr><th>你手上的證據</th><th>建議說法</th><th>不要寫</th></tr><tr><td>只有模擬</td><td>Simulations suggest that …</td><td>The device achieves …</td></tr><tr><td>單一元件</td><td>A functional device was demonstrated.</td><td>The technology is ready.</td></tr><tr><td>電路展示</td><td>Circuit-level operation has been reported.</td><td>It is in production.</td></tr><tr><td>公司計畫</td><td>Production is scheduled for 2027.</td><td>It will ship in 2027.</td></tr><tr><td>已出貨產品</td><td>is in volume production as of …</td><td>省略日期</td></tr></table><p>質疑別人時，問條件，不要直接說對方錯：<i>Over how many decades of current was that slope measured?</i>／<i>Is that a median or a best-case number?</i>／<i>Was the comparison made at the same off-current?</i></p><p>三個容易誇大的字：<b>breakthrough</b>（留給媒體用）、<b>record</b>（要寫明比較條件與日期）、<b>first</b>（加上 <i>to our knowledge</i>）。to our knowledge 的意思是「就我們所知」，承認可能有沒看到的文獻。</p><p>實際寫一句看看：手上只有一個元件的數據，就寫 <i>A functional device was demonstrated at a gate pitch of 50 nm; yield was not reported.</i> 分號後面主動交代缺少的資訊，讀者就不會自行往好的方向猜，日後也不必收回說過的話。</p>` }
  ],
  quiz: [
    { q: "As of December 2026, which description of the CFET is best supported by public evidence?", o: ["It ships in most new smartphones.", "It was abandoned by the industry after the first papers.", "It has circuit-level demos but no volume production.", "It exists only as a theoretical proposal on paper."], a: 2, w: "公開資料有環形振盪器與 SRAM 展示，但沒有量產。說成產品或純理論都不對。" },
    { q: "“Production is scheduled for 2027.” What does this sentence report?", o: ["A production ramp that is already complete", "A plan announced by the company", "A measured yield result", "A cancelled product line"], a: 1, w: "be scheduled for 是計畫。寫報告時要歸在「已宣布」，不能歸在「已量產」。" },
    { q: "換了功函數相差 0.5 eV 的金屬，蕭特基能障只變 0.05 eV。最合理的解釋是？", o: ["兩種金屬的電阻率剛好相同", "通道太厚，閘極失去控制", "凡德瓦間隙消失了", "費米能階被介面態釘札"], a: 3, w: "釘札因子 $S=0.05/0.5=0.1$，遠小於理想值 1，表示能障主要由介面態決定。" },
    { q: "A paper reports a minimum swing of 45 mV/dec at 300 K, swept in one direction only. What should you ask first?", o: ["How many decades it covers and whether there is hysteresis", "Whether the authors used a full 300 mm wafer for the measurement", "How much the measurement equipment cost", "Whether the gate metal was deposited by sputtering"], a: 0, w: "單點最小值可能來自雜訊、陷阱或極化暫態。電流範圍與正反向掃描是判斷陡斜率是否成立的基本條件。" },
    { q: "背面供電最可能帶來哪一項新的疑慮？", o: ["正面訊號線變得更擁擠", "電源線一定要改用比正面更細的金屬", "矽減薄後，熱點的橫向散熱變差", "電晶體無法再使用奈米片結構"], a: 2, w: "減薄拿掉了幫忙散熱的矽。正面擁擠反而會紓解，背面可以用較粗的線，也能和奈米片搭配。" },
    { q: "Cell area is halved, while energy per switch and frequency stay the same. What happens to dynamic power density?", o: ["It roughly doubles.", "It stays the same.", "It falls by half.", "It drops to one quarter."], a: 0, w: "同樣的功率集中在一半的面積，功率密度約加倍。所以堆疊結構要同時降低切換能量。" },
    { q: "關於負電容電晶體，哪一種寫法最符合目前的證據？", o: ["已證實可在室溫穩定突破熱極限，準備量產", "陡斜率的成因仍有爭論，暫態效應也可能造成類似結果", "負電容違反熱力學，所以所有數據都是假的", "只要加上鐵電層，任何電晶體都會變快"], a: 1, w: "文獻有支持也有反對，部分數據可能來自暫態極化翻轉。中立說法是「仍在爭論」，全盤肯定或全盤否定都超出證據。" },
    { q: "In the CFET context, what is the main difference between the monolithic and sequential flows?", o: ["Only the sequential flow uses silicon at all", "The monolithic flow has no gate dielectric", "The sequential flow stacks memory cells rather than logic", "Whether both tiers are patterned together or in turn"], a: 3, w: "monolithic CFET 一次刻出上下結構；sequential CFET 先完成一層，再接合並製作另一層。" }
  ],
  next: "邏輯元件拚的是低電壓，功率元件要面對的是幾百到上千伏特。下一集看 SiC 與 GaN 怎麼用臨界電場換低電阻，又各自會怎麼壞。",
  refs: [
    { t: "Intel 2025 年報 Form 10-K：18A 與 PowerVia 進入量產爬坡（2026 年公布）", url: "https://www.sec.gov/Archives/edgar/data/50863/000005086326000011/intc-20251227.htm" },
    { t: "Intel 新聞稿：Core Ultra Series 3 上市，採用 Intel 18A（2026 年 1 月 5 日）", url: "https://www.intc.com/news-events/press-releases/detail/1757/intel-core-ultra-series-3-debuts-as-first-built" },
    { t: "台積電 2025 年報致股東報告書：A16 排定 2026 年下半年量產（2026 年公布）", url: "https://investor.tsmc.com/static/annualReports/2025/english/pdf/2025_tsmc_ar_e_ch1.pdf" },
    { t: "Tom's Hardware：Intel 路線圖整理（18A 出貨與良率，2026 年 3 月）", url: "https://www.tomshardware.com/tech-industry/semiconductors/intel-chip-roadmap-2026-2028" },
    { t: "Semiconductor Engineering：TSMC 2026 技術論壇數字整理（A16 路線圖移到 2027，2026 年 4 月）", url: "https://semiengineering.com/tsmc-tech-symposium-2026-by-the-numbers/" },
    { t: "Semiconductor Engineering：A16 的背面源汲極接觸與面積比較（2024）", url: "https://semiengineering.com/tsmc-uncorks-a16-with-super-power-rail" },
    { t: "TrendForce：三星 SF2Z 背面供電規劃 2027 年量產（2024）", url: "https://www.trendforce.com/news/2024/06/14/news-samsung-unveils-next-gen-2nm-node-roadmap-sf2z-with-backside-power-delivery-to-enter-production-in-2027/" },
    { t: "SamMobile：三星 2026 年路線圖未列 SF2Z（2026 年 7 月）", url: "https://www.sammobile.com/?p=16664461" },
    { t: "imec：外牆型 forksheet（牆厚、單元高度、世代定位，2025）", url: "https://www.imec-int.com/en/articles/outer-wall-forksheet-bridge-nanosheet-and-cfet-device-architectures-logic-technology" },
    { t: "imec：CFET 整合模組與偶極流程（2026 年 9 月）", url: "https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell" },
    { t: "imec：How to power chips from the backside（埋入式電源軌與 nano-TSV 尺寸，2022）", url: "https://www.imec-int.com/en/articles/how-power-chips-backside" },
    { t: "IEDM 2025 節目表：imec 論文 2-3，A7 CFET 的占地比 N2 奈米片少 46%（模擬評估，2025）", url: "https://static1.squarespace.com/static/67a3eee4385dfb3390804f02/t/692722bf0dad5d330cf60d98/1764172479207/IEDM+2025+Final+Program-v5.pdf" },
    { t: "PC Watch：IEDM 2025 台積電 CFET 環形振盪器與 SRAM（2025 年 12 月）", url: "https://pc.watch.impress.co.jp/docs/column/semicon/2070592.html" },
    { t: "Tom's Hardware：300 mm 晶圓上的 n 型與 p 型二維電晶體（2026 年 6 月）", url: "https://www.tomshardware.com/tech-industry/semiconductors/imec-asml-and-tsmc-build-complementary-2d-material-transistors-at-50nm-pitch-on-a-300mm-wafer" },
    { t: "Kavli ENSI：鉍接觸單層 MoS₂，123 Ω·µm（2021）", url: "https://kavli.berkeley.edu/publications/ultralow-contact-resistance-between-semimetal-and-monolayer-semiconductors" },
    { t: "Nature 613 摘要：銻接觸 42 Ω·µm（2023）", url: "https://ideas.repec.org/a/nat/nature/v613y2023i7943d10.1038_s41586-022-05431-4.html" },
    { t: "Cao、Banerjee，Nature Communications：負電容電晶體是否為陡斜率開關（2020）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6954266" },
    { t: "Eliseev 等人，arXiv:2208.13187（鐵電閘極能否突破熱極限，2022）", url: "https://arxiv.org/abs/2208.13187" },
    { t: "Wikipedia：Tunnel field-effect transistor（擺幅與導通電流限制，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Tunnel_field-effect_transistor" },
    { t: "Wikipedia：Dark silicon（2011 年的推估，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Dark_silicon" }
  ]
},
// ---------------------------------------------------------- p03
{
  no: 3, id: "p03", phase: 1, tier: "元件｜SiC、GaN 與可靠度",
  title: "功率與化合物半導體",
  hook: "車廠客戶問「Can your GaN device survive an avalanche event?」，直接回答 yes 會出什麼問題？",
  goals: [
    "能推導單極元件的比導通電阻極限，並說明 Baliga 優值的假設與不適用的情況",
    "能分開說明 SiC 與 GaN 各自的主要失效機制，不把一種材料的問題套到另一種",
    "能用英文說出規格的測試條件，回答客戶對短路、雪崩與動態導通電阻的質疑"
  ],
  tags: "寬能隙、SiC、GaN、Baliga 優值、電流崩塌、雙極性劣化、短路、雪崩",
  formula: R`R_{on,sp}=\frac{4\,BV^2}{\varepsilon_s\,\mu_n\,E_c^3},\qquad \mathrm{BFOM}=\varepsilon_s\,\mu_n\,E_c^3`,
  pre: [
    { q: "SiC 的電子遷移率比矽低，為什麼高壓元件的導通電阻反而小很多？", a: "關鍵是臨界電場約為矽的 10 倍。同樣的耐壓下，漂移層可以薄到約十分之一、摻雜高約 80 倍，效果遠超過遷移率的損失。" },
    { q: "GaN HEMT 的通道電子從哪裡來？需要摻雜嗎？", a: "主要來自 AlGaN 與 GaN 的極化差異在介面留下的正電荷，不需要刻意摻雜，所以沒加閘極電壓時就已經導通。" },
    { q: "元件規格寫 650 V，代表瞬間超過 650 V 會安全地崩潰、再恢復嗎？", a: "不一定。矽和 SiC 的 MOSFET 通常設計成能承受有限的雪崩能量；一般商用橫向 GaN HEMT 沒有這種能力，只靠預留的耐壓餘裕。" }
  ],
  terms: [
    { en: "wide bandgap", m: "/ˌwaɪd ˈbændˌɡæp/", zh: "寬能隙（的）", d: "能隙明顯大於矽，能承受更高的電場與溫度。", col: "wide-bandgap semiconductors", ex: "A wide bandgap raises the critical field and lowers intrinsic carrier density, but it does not by itself guarantee lower losses in a practical converter.", exZh: "寬能隙會提高臨界電場並降低本質載子濃度，但光憑這一點，並不保證實際的轉換器損耗較低。", core: true },
    { en: "high-electron-mobility transistor", m: "/ˌhaɪ ɪˈlɛktrɑːn moʊˈbɪləti trænˈzɪstɚ/", zh: "高電子遷移率電晶體（HEMT）", d: "以異質接面的二維電子氣作為通道的電晶體。", col: "a lateral GaN HEMT／a p-GaN gate HEMT", ex: "The lateral high-electron-mobility transistor switches quickly because its charge is small, yet its blocking voltage depends mainly on the gate-to-drain spacing rather than on epitaxial thickness alone.", exZh: "橫向高電子遷移率電晶體的電荷量小，所以切換很快；但它的耐壓主要取決於閘極到汲極的距離，而不只是磊晶厚度。", core: true },
    { en: "two-dimensional electron gas", m: "/ˌtuː dɪˈmɛnʃənəl ɪˈlɛktrɑːn ɡæs/", zh: "二維電子氣（2DEG）", d: "被侷限在異質接面薄層內、可沿平面移動的電子。", col: "the 2DEG density／deplete the electron gas", ex: "Because the two-dimensional electron gas forms without intentional doping, ionized impurity scattering is weak and the sheet resistance stays low at room temperature.", exZh: "由於二維電子氣不需要刻意摻雜就會形成，游離雜質散射很弱，室溫的片電阻可以維持在低值。", core: true },
    { en: "specific on-resistance", m: "/spəˈsɪfɪk ˌɑːn rɪˈzɪstəns/", zh: "比導通電阻", d: "導通電阻乘以主動面積，單位 mΩ·cm²，越小越好。", col: "specific on-resistance at rated voltage", ex: "When you compare specific on-resistance between suppliers, check whether the area includes the edge termination, because the difference can exceed twenty percent for small dies.", exZh: "比較不同供應商的比導通電阻時，要確認面積有沒有包含邊緣終端，因為小晶粒的差異可能超過 20%。", core: true },
    { en: "figure of merit", m: "/ˌfɪɡjɚ əv ˈmɛrɪt/", zh: "優值", d: "用一個數字比較材料或元件優劣的指標。", col: "the Baliga figure of merit", ex: "The Baliga figure of merit ranks materials for conduction loss only, so it says little about switching performance, thermal resistance, or long-term reliability.", exZh: "Baliga 優值只針對導通損耗替材料排名，對切換性能、熱阻或長期可靠度幾乎沒有說明力。", core: true },
    { en: "current collapse", m: "/ˈkɝːənt kəˌlæps/", zh: "電流崩塌", d: "高壓關閉後，電荷被陷阱抓住，使導通電流暫時下降。", col: "suppress current collapse", ex: "The recovery time constant suggests that buffer traps contribute to the observed current collapse, although surface states near the gate edge may also play a role.", exZh: "回復的時間常數顯示，緩衝層陷阱對觀察到的電流崩塌有貢獻，不過閘極邊緣附近的表面態也可能有影響。", core: true },
    { en: "dynamic on-resistance", m: "/daɪˈnæmɪk ˌɑːn rɪˈzɪstəns/", zh: "動態導通電阻", d: "剛從高壓關閉切換到導通時量到的電阻。", col: "dynamic on-resistance after 400 V stress", ex: "Dynamic on-resistance should be quoted together with the blocking voltage, the off-state time, and the delay before measurement, since each of them changes the value.", exZh: "引用動態導通電阻時，應同時註明阻斷電壓、關閉時間與量測前的延遲，因為每一項都會改變數值。", core: true },
    { en: "normally-off", m: "/ˌnɔːrməli ˈɔːf/", zh: "常關型的", d: "閘極沒有電壓時不導通，也叫增強型。", col: "a normally-off device／normally-off operation", ex: "Most converter designers insist on normally-off switches, because a depletion-mode device could short the bus if the gate driver loses its supply during a fault.", exZh: "多數轉換器設計者堅持使用常關型開關，因為故障時如果閘極驅動失去電源，空乏型元件可能讓匯流排短路。", core: true },
    { en: "field plate", m: "/ˈfiːld pleɪt/", zh: "場板", d: "延伸在漂移區上方的金屬，用來分散電場尖峰。", col: "a source-connected field plate", ex: "Adding a second field plate lowered the peak field near the gate edge, but it also increased the output capacitance and hence part of the switching loss.", exZh: "加上第二片場板降低了閘極邊緣的電場尖峰，但也增加輸出電容，因此部分切換損耗跟著上升。", core: true },
    { en: "bipolar degradation", m: "/baɪˈpoʊlɚ ˌdɛɡrəˈdeɪʃən/", zh: "雙極性劣化", d: "SiC 中電子電洞復合使疊差擴展，導致電阻上升。", col: "screen for bipolar degradation", ex: "Devices that passed body-diode screening showed no measurable bipolar degradation afterward, which is consistent with a defect-driven mechanism rather than uniform wear-out.", exZh: "通過本體二極體篩選的元件，後續沒有量到雙極性劣化，這與缺陷驅動的機制相符，而不是均勻的磨耗。", core: true },
    { en: "short-circuit withstand time", m: "/ˌʃɔːrt ˈsɝːkɪt wɪðˈstænd taɪm/", zh: "短路耐受時間", d: "元件在短路下能撐多久而不損壞，單位 µs。", col: "extend the short-circuit withstand time", ex: "The short-circuit withstand time drops sharply as the bus voltage rises, so a value measured at 400 V must not be applied to an 800 V system.", exZh: "短路耐受時間會隨匯流排電壓上升而急遽縮短，所以在 400 V 量到的數值不可套用到 800 V 系統。", core: true },
    { en: "avalanche ruggedness", m: "/ˈævəˌlæntʃ ˈrʌɡɪdnəs/", zh: "雪崩耐受能力", d: "元件進入雪崩崩潰時，能吸收能量而不損壞的能力。", col: "single-pulse avalanche ruggedness", ex: "Vertical devices with a well-designed junction can show avalanche ruggedness, whereas most commercial lateral GaN transistors rely on voltage margin instead of energy absorption.", exZh: "接面設計良好的垂直元件可以具備雪崩耐受能力，而多數商用橫向 GaN 電晶體靠的是電壓餘裕，不是吸收能量。", core: true },
    { en: "silicon carbide", m: "/ˌsɪlɪkən ˈkɑːrbaɪd/", zh: "碳化矽（SiC）", d: "能隙約 3.26 eV（4H 型）的化合物，常用於高壓元件。", col: "a 1200 V silicon carbide MOSFET", ex: "Silicon carbide allows a kilovolt-class unipolar switch, so the tail current that slows a silicon bipolar device is essentially absent during turn-off.", exZh: "碳化矽能做出千伏等級的單極開關，因此關斷時幾乎沒有拖慢矽雙極元件的拖尾電流。" },
    { en: "gallium nitride", m: "/ˌɡæliəm ˈnaɪtraɪd/", zh: "氮化鎵（GaN）", d: "能隙約 3.4 eV，常長在矽基板上製成橫向 HEMT。", col: "gallium nitride on silicon", ex: "Gallium nitride devices are attractive for high-frequency power supplies, but the layout must keep stray inductance low enough to avoid damaging voltage overshoot.", exZh: "氮化鎵元件很適合高頻電源供應器，但布局必須把雜散電感壓得夠低，以避免造成損壞的電壓過衝。" },
    { en: "critical electric field", m: "/ˈkrɪtɪkəl ɪˈlɛktrɪk fiːld/", zh: "臨界電場", d: "材料發生雪崩崩潰時的電場，會隨摻雜改變。", col: "a critical electric field of 3 MV/cm", ex: "Published values of the critical electric field for GaN scatter widely, partly because devices with different doping and field profiles are compared without any correction.", exZh: "已發表的 GaN 臨界電場數值很分散，部分原因是把摻雜與電場分布不同的元件直接比較，而沒有修正。" },
    { en: "drift layer", m: "/ˈdrɪft ˌleɪɚ/", zh: "漂移層", d: "承受阻斷電壓的輕摻雜厚層，也是主要電阻來源。", col: "a lightly doped drift layer", ex: "At 1200 V the drift layer no longer dominates the total resistance of a modern SiC MOSFET, so channel mobility has become an equally important target.", exZh: "在 1200 V 等級，漂移層已不再主導現代 SiC MOSFET 的總電阻，因此通道遷移率成為同樣重要的改善目標。" },
    { en: "superjunction", m: "/ˈsuːpɚˌdʒʌŋkʃən/", zh: "超接面", d: "以交錯的 p、n 柱互相空乏，突破一維電阻極限的結構。", col: "a silicon superjunction MOSFET", ex: "A superjunction device can fall below the one-dimensional silicon limit, which does not violate physics but simply breaks the uniform-doping assumption behind that line.", exZh: "超接面元件可以低於一維的矽極限線，這並不違反物理，只是打破了那條線背後的均勻摻雜假設。" },
    { en: "insulated-gate bipolar transistor", m: "/ˈɪnsəˌleɪtɪd ɡeɪt baɪˈpoʊlɚ trænˈzɪstɚ/", zh: "絕緣閘雙極電晶體（IGBT）", d: "以 MOS 閘極控制、靠少數載子降低電阻的功率開關。", col: "a 1200 V silicon IGBT", ex: "The insulated-gate bipolar transistor remains competitive at high current and low switching frequency, where its conductivity modulation outweighs the extra turn-off energy.", exZh: "在大電流、低切換頻率的場合，絕緣閘雙極電晶體仍有競爭力，因為它的電導調變好處大於多出的關斷能量。" },
    { en: "body diode", m: "/ˈbɑːdi ˌdaɪoʊd/", zh: "本體二極體", d: "MOSFET 結構內建的 pn 二極體，反向時會導通。", col: "body diode conduction／the third quadrant", ex: "To limit body diode conduction, we shortened the dead time, although doing so increases the risk of shoot-through if the gate signals are skewed.", exZh: "為了限制本體二極體導通，我們縮短了空滯時間，不過閘極訊號若有偏移，這會提高上下臂直通的風險。" },
    { en: "basal plane dislocation", m: "/ˈbeɪsəl pleɪn ˌdɪsloʊˈkeɪʃən/", zh: "基面差排", d: "躺在 SiC 基面上的線缺陷，是疊差擴展的起點。", col: "convert basal plane dislocations", ex: "Most basal plane dislocations are converted into threading edge dislocations early in epitaxy, so the remaining risk comes mainly from those left inside the substrate.", exZh: "大多數基面差排在磊晶初期就轉換成貫穿刃差排，所以剩下的風險主要來自留在基板裡的那些。" },
    { en: "spontaneous polarization", m: "/spɑːnˈteɪniəs ˌpoʊlərəˈzeɪʃən/", zh: "自發極化", d: "晶體沒有外加電場或應變時就存在的極化。", col: "spontaneous and piezoelectric polarization", ex: "The sheet charge follows from the difference in spontaneous polarization plus a strain-related term, so it changes with both aluminum content and barrier thickness.", exZh: "片電荷來自自發極化的差值，再加上與應變有關的項，所以會隨鋁含量與阻障層厚度改變。" },
    { en: "switching loss", m: "/ˈswɪtʃɪŋ lɔːs/", zh: "切換損耗", d: "每次開關過程中，電壓與電流重疊消耗的能量。", col: "turn-on switching loss", ex: "Switching loss was measured with a double-pulse test at 25 degrees Celsius, so it probably underestimates the loss at the junction temperature reached in service.", exZh: "切換損耗是在 25 °C 以雙脈衝測試量得，因此很可能低估了實際使用接面溫度下的損耗。" },
    { en: "safe operating area", m: "/ˌseɪf ˈɑːpəˌreɪtɪŋ ˌɛriə/", zh: "安全工作區（SOA）", d: "元件可安全工作的電壓、電流與時間範圍。", col: "within the safe operating area", ex: "The inrush event lies outside the safe operating area for a ten-millisecond pulse, even though its average power is well below the thermal rating.", exZh: "這次湧浪事件落在 10 毫秒脈衝的安全工作區之外，儘管它的平均功率遠低於熱額定值。" },
    { en: "heteroepitaxy", m: "/ˌhɛtəroʊˈɛpɪˌtæksi/", zh: "異質磊晶", d: "在不同材料的基板上成長單晶薄膜。", col: "heteroepitaxy of GaN on silicon", ex: "Heteroepitaxy of GaN on silicon needs a strain-management buffer, because the mismatch in lattice constant and thermal expansion would otherwise crack the film on cooling.", exZh: "在矽上異質磊晶 GaN 需要管理應變的緩衝層，否則晶格常數與熱膨脹的不匹配會讓薄膜在降溫時裂開。" }
  ],
  parse: [
    {
      src: "可靠度報告｜GaN 動態導通電阻",
      en: "The increase in dynamic on-resistance after high-voltage blocking is likely due to electron trapping in the buffer, because the recovery is thermally activated, although a contribution from surface traps near the gate cannot be excluded at present.",
      chunks: [
        { en: "The increase in dynamic on-resistance after high-voltage blocking ", zh: "高壓阻斷後動態導通電阻的上升", role: "subject" },
        { en: "is likely due to ", zh: "很可能起因於", role: "verb" },
        { en: "electron trapping in the buffer, ", zh: "緩衝層中的電子捕獲", role: "object" },
        { en: "because the recovery is thermally activated, ", zh: "因為回復過程是熱活化的", role: "modifier" },
        { en: "although ", zh: "不過", role: "connector" },
        { en: "a contribution from surface traps near the gate ", zh: "閘極附近表面陷阱的貢獻", role: "subject" },
        { en: "cannot be excluded ", zh: "無法排除", role: "verb" },
        { en: "at present.", zh: "就目前而言", role: "modifier" }
      ],
      zh: "高壓阻斷後動態導通電阻的上升，很可能起因於緩衝層中的電子捕獲，因為回復過程是熱活化的；不過，目前仍無法排除閘極附近表面陷阱的貢獻。",
      tip: "一句話有三層：現象、最可能的原因＋理由、還沒排除的原因。likely due to 後面接 because，把推論的依據講出來，主張才站得住。at present 暗示之後會補實驗。"
    },
    {
      src: "客戶信｜短路規格的適用條件",
      en: "Please note that the stated withstand time was measured at a bus voltage of 600 V and a starting temperature of 25 degrees Celsius, and it should not be assumed to apply under the harsher conditions described in your request.",
      chunks: [
        { en: "Please note ", zh: "請注意", role: "verb" },
        { en: "that ", zh: "（引出內容）", role: "connector" },
        { en: "the stated withstand time ", zh: "所列的耐受時間", role: "subject" },
        { en: "was measured ", zh: "是量測得到的", role: "verb" },
        { en: "at a bus voltage of 600 V and a starting temperature of 25 degrees Celsius, ", zh: "在匯流排電壓 600 V、起始溫度 25 °C 的條件下", role: "modifier" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "it ", zh: "這個數值", role: "subject" },
        { en: "should not be assumed to apply ", zh: "不應假設適用於", role: "verb" },
        { en: "under the harsher conditions described in your request.", zh: "您的需求中所描述的更嚴苛條件", role: "modifier" }
      ],
      zh: "請注意，所列的耐受時間是在匯流排電壓 600 V、起始溫度 25 °C 下量測的，不應假設它適用於您的需求中所描述的更嚴苛條件。",
      tip: "Please note that 禮貌但有份量，用來劃清規格範圍。should not be assumed 用被動語態，指出錯的是「假設」，不是客戶。後面最好接著提出可以加測的條件，避免只有拒絕。"
    }
  ],
  dialog: [
    { who: "Mia", en: "The automotive customer asked whether our GaN part has avalanche ruggedness. Sales wants to answer yes.", zh: "車用客戶問我們的 GaN 元件有沒有雪崩耐受能力。業務想回答有。" },
    { who: "Leo", en: "What is that based on? A lateral GaN transistor normally has no junction that can absorb the energy.", zh: "依據是什麼？橫向 GaN 電晶體通常沒有能吸收這股能量的接面。" },
    { who: "Mia", en: "On a test where it survived 750 volts for a short pulse.", zh: "依據一項測試，它在 750 伏特的短脈衝下存活。" },
    { who: "Leo", en: "That shows voltage margin, not avalanche capability. Those are two different claims.", zh: "那顯示的是電壓餘裕，不是雪崩能力。這是兩個不同的主張。" },
    { who: "Mia", en: "Published tests did show avalanche capability in vertical GaN devices. Should we mention them?", zh: "已發表的測試確實顯示垂直 GaN 元件有雪崩能力。我們要提嗎？" },
    { who: "Leo", en: "Not for this product. Ours is a lateral device with a different structure, and it is not our data.", zh: "這項產品不要提。我們的是橫向元件，結構不同，那也不是我們的數據。" },
    { who: "Mia", en: "They will also ask about current collapse. Our dynamic on-resistance is thirty percent above the static value.", zh: "他們也會問電流崩塌。我們的動態導通電阻比靜態值高 30%。" },
    { who: "Leo", en: "At what blocking voltage, and how long after turn-on? Without that, the number means nothing.", zh: "在多少阻斷電壓下？導通後多久量的？沒有這些條件，數字沒有意義。" },
    { who: "Mia", en: "At 400 volts, two microseconds after turn-on. A longer field plate brought it down from fifty percent.", zh: "400 伏特，導通後 2 微秒。加長場板之後，從 50% 降下來的。" },
    { who: "Leo", en: "Good, state all of that. And for the silicon carbide option, be ready for questions on bipolar degradation.", zh: "很好，全部寫出來。至於碳化矽的方案，要準備回答雙極性劣化的問題。" },
    { who: "Mia", en: "I have the body-diode screening data. The short-circuit withstand time is shorter than that of their old IGBT, though.", zh: "我有本體二極體的篩選數據。不過短路耐受時間比他們舊的 IGBT 短。" },
    { who: "Leo", en: "Then say so, and propose a faster protection circuit. Customers forgive limits, not surprises.", zh: "那就直說，並提出更快的保護電路。客戶可以接受限制，不能接受意外。" }
  ],
  drill: [
    { s: "SiC and GaN are both wide-____ semiconductors.", a: ["bandgap", "band-gap", "band gap"], zh: "SiC 和 GaN 都是寬能隙半導體。", hint: "能帶之間的間隙" },
    { s: "The Baliga ____ of merit compares materials for conduction loss.", a: ["figure"], zh: "Baliga 優值用來比較材料的導通損耗。", hint: "也有「數字」「圖」的意思" },
    { s: "In an AlGaN/GaN structure, a two-dimensional electron ____ forms at the interface.", a: ["gas"], zh: "在 AlGaN/GaN 結構中，介面會形成二維電子氣。", hint: "固體、液體之外的狀態" },
    { s: "Trapped electrons cause current ____ after the device blocks a high voltage.", a: ["collapse"], zh: "元件阻斷高壓之後，被捕獲的電子造成電流崩塌。", hint: "建築物倒塌也用這個字" },
    { s: "A p-GaN gate makes the transistor normally-____.", a: ["off"], zh: "p-GaN 閘極使電晶體成為常關型。", hint: "on 的相反" },
    { s: "The field ____ spreads the electric field away from the gate edge.", a: ["plate"], zh: "場板把電場從閘極邊緣分散開來。", hint: "也是「盤子」" },
    { s: "Expanding stacking faults in SiC cause ____ degradation.", a: ["bipolar"], zh: "SiC 中擴展的疊差造成雙極性劣化。", hint: "bi＋pole，兩種載子都參與" },
    { s: "The short-circuit ____ time must be longer than the response time of the protection circuit.", a: ["withstand"], zh: "短路耐受時間必須長於保護電路的反應時間。", hint: "with＋stand，承受" },
    { s: "Multiply the resistance by the active area to get the ____ on-resistance.", a: ["specific"], zh: "把電阻乘上主動面積，就得到比導通電阻。", hint: "也有「特定的」意思" },
    { s: "Most lateral GaN transistors lack ____ ruggedness, so leave enough voltage margin.", a: ["avalanche"], zh: "多數橫向 GaN 電晶體缺乏雪崩耐受能力，所以要留足電壓餘裕。", hint: "雪山上會發生的災害" }
  ],
  practice: {
    intro: R`材料參數採用 Mitsubishi Electric 技術講義的表列值：4H-SiC 的 $\varepsilon_r=10$、$\mu_n=1200\ \mathrm{cm^2/V\cdot s}$、$E_c=3$ MV/cm；矽的 $\varepsilon_r=12$、$\mu_n=1500$、$E_c=0.3$ MV/cm。$\varepsilon_0=8.854\times10^{-14}$ F/cm。元件條件是練習用數字。`,
    items: [
      { q: R`均勻摻雜、剛好在崩潰時完全空乏的單邊接面，漂移層厚度 $W=2BV/E_c$。1200 V 的 4H-SiC 需要多厚？（單位 µm）`, a: 8, tol: 0.1, hint: "電場是三角形分布，面積等於電壓。3 MV/cm = 300 V/µm。", explain: R`$W=2\times1200/300=8\ \mathrm{\mu m}$。矽的 $E_c$ 是十分之一，需要 80 µm。實際產品會留耐壓餘裕，並用穿透型設計，厚度會不同。` },
      { q: R`承上題，用 $R_{on,sp}=4BV^2/(\varepsilon_s\mu_nE_c^3)$ 計算 1200 V 的 4H-SiC 漂移層理想比導通電阻。（單位 mΩ·cm²）`, a: 0.201, tol: 0.005, hint: "全部用 cm 制：E_c = 3×10⁶ V/cm，算出來是 Ω·cm²，再乘 1000。", explain: R`分母 $=8.854\times10^{-13}\times1200\times(3\times10^6)^3=2.869\times10^{10}$，分子 $=4\times1200^2=5.76\times10^6$，相除得 $2.01\times10^{-4}\ \Omega\cdot\mathrm{cm^2}=0.201\ \mathrm{m\Omega\cdot cm^2}$。同式用矽得 133.9，相差 667 倍，就是兩者 BFOM 的比值。` },
      { q: R`某 GaN HEMT 的二維電子氣密度 $n_s=1\times10^{13}\ \mathrm{cm^{-2}}$，遷移率 $1800\ \mathrm{cm^2/V\cdot s}$。片電阻是多少？（單位 Ω/sq）`, a: 347, tol: 3, hint: "片電阻 = 1 /（q × n_s × µ）。", explain: R`$R_{sh}=\dfrac{1}{1.602\times10^{-19}\times10^{13}\times1800}=346.8\ \Omega/\mathrm{sq}$，約 347 Ω/sq。` },
      { q: "一顆元件靜態導通電阻 50 mΩ，動態導通電阻是靜態的 1.3 倍，導通時有效電流 20 A（已含工作週期）；每週期切換能量 60 µJ，頻率 100 kHz。總損耗是多少？（單位 W）", a: 32, tol: 0.4, hint: "導通損耗用動態電阻算；切換損耗 = 能量 × 頻率。", explain: R`導通：$20^2\times0.05\times1.3=26\ \mathrm{W}$；切換：$60\times10^{-6}\times10^{5}=6\ \mathrm{W}$；合計 32 W。若誤用靜態電阻，只會算出 26 W，低估約 19%。` }
    ]
  },
  notes: [
    { h: "現象：耐壓越高，電阻漲得越快", b: R`<p>功率元件關閉時，靠一層輕摻雜的 drift layer 撐住電壓；導通時，電流又得穿過同一層。耐壓要高，這層就得更厚、摻雜更輕，電阻因此上升。在均勻摻雜的理想模型裡，電阻正比於耐壓的<b>平方</b>：耐壓加倍，電阻變 4 倍。</p><p>比較不同大小的晶粒時，用 <b>specific on-resistance</b>，也就是導通電阻乘以主動面積，單位 mΩ·cm²。單位不是 mΩ，也不是 mΩ/cm²，這是常見的筆誤。</p><p><b>wide bandgap</b> 材料的價值就在這裡：能承受更高的電場，同樣的耐壓只需要很薄的漂移層。英文可以說 <i>For the same blocking voltage, the drift layer is about ten times thinner.</i> 記得把 <i>for the same blocking voltage</i> 說出來，沒有這個前提，比較就沒有意義。</p>` },
    { h: "Baliga 優值：公式怎麼來，什麼時候不能用", b: R`<p>單邊接面剛好在崩潰時空乏到底，電場呈三角形，所以厚度 $W=2BV/E_c$，摻雜 $N_D=\varepsilon_sE_c^2/(2q\,BV)$。代入 $R_{on,sp}=W/(q\mu_nN_D)$，得到 $R_{on,sp}=\dfrac{4BV^2}{\varepsilon_s\mu_nE_c^3}$。$BV$ 是崩潰電壓（V），$\varepsilon_s$ 是介電係數（F/cm），$\mu_n$ 是電子遷移率（cm²/V·s），$E_c$ 是臨界電場（V/cm）。分母就是 Baliga <b>figure of merit</b>。</p><table><tr><th>材料</th><th>能隙（eV）</th><th>$E_c$（MV/cm）</th><th>$\mu_n$</th><th>BFOM（矽＝1）</th></tr><tr><td>Si</td><td>1.12</td><td>0.3</td><td>1500</td><td>1</td></tr><tr><td>4H-SiC</td><td>3.26</td><td>3</td><td>1200</td><td>667</td></tr><tr><td>GaN</td><td>3.42</td><td>3</td><td>1500</td><td>833</td></tr></table><p>（Mitsubishi Electric 技術講義的數值。）</p><p>適用邊界：<b>垂直、單極、均勻摻雜、非穿透</b>的元件，只看漂移層。superjunction 用電荷平衡打破均勻摻雜，IGBT 靠少數載子調變，都可以低於這條線。$E_c$ 又隨摻雜改變，文獻中 GaN 元件的實測值約從 1.9 到 3.9 MV/cm；三次方會把差異放大，$E_c$ 差 30%，優值就差約 2 倍。</p>` },
    { h: "GaN HEMT：沒有摻雜，電子從哪裡來", b: R`<p>GaN 晶體本身就有 spontaneous polarization，AlGaN 與 GaN 的極化強度不同，再加上應變造成的壓電極化，介面會留下淨正電荷，約 0.01–0.03 C/m²，換算成每平方公分 6×10¹² 到 1.9×10¹³ 個基本電荷。電子被吸引過來，形成 <b>two-dimensional electron gas</b>，這就是 <b>high-electron-mobility transistor</b> 的通道。</p><p>好處是沒有摻雜雜質擋路，遷移率高；代價是閘極不加電壓就已導通。電源設計要的是 <b>normally-off</b>，因此常見兩種做法：在閘極下加 p 型 GaN，把通道空乏；或把常開型 GaN 與低壓矽 MOSFET 串成疊接（cascode）結構。</p><p>功率 GaN 多半以 heteroepitaxy 長在矽基板上，電流沿表面橫向流動，耐壓靠閘極到汲極的距離。所以<b>垂直元件的 BFOM 不能直接拿來預測橫向 HEMT 的電阻</b>；此時片電阻與橫向尺寸更有用。</p>` },
    { h: "GaN 的弱點之一：電流崩塌與動態導通電阻", b: R`<p>元件在高壓下關閉時，電子會被緩衝層、表面或閘極附近的陷阱抓住。切回導通的瞬間，這些負電荷還沒放掉，通道被部分空乏，電阻就比直流量到的高。電流下降的現象叫 <b>current collapse</b>，換成電阻來說就是 <b>dynamic on-resistance</b>，兩個詞談的是同一件事的兩面。</p><p>緩衝層摻碳或鐵是為了絕緣，但也帶來陷阱。<b>field plate</b> 壓低閘極邊緣的電場尖峰，可以減少熱電子注入與捕獲，代價是增加電容。Padova 大學與 ON Semiconductor 的研究還發現，汲極電壓超過某個程度後，電阻反而部分回復，因為緩衝層另有正電荷累積。所以電阻不一定隨電壓單調上升。</p><p>常見誤解：拿資料表的靜態電阻算損耗。要問三個條件：阻斷電壓、關閉多久、導通後多久量測。英文：<i>Was that value taken two microseconds or two seconds after turn-on?</i></p>` },
    { h: "SiC 的弱點：雙極性劣化與閘極氧化層", b: R`<p>SiC MOSFET 的 body diode 導通時，電子與電洞在漂移層復合。如果晶體裡有 basal plane dislocation，復合釋放的能量會推動部分差排滑移，單層疊差隨之擴大。疊差像一片高電阻的牆，使導通電阻與二極體順向電壓上升，這就是 <b>bipolar degradation</b>。</p><p>這是<b>缺陷驅動</b>的問題：沒有這種差排的晶粒就不會發生，所以可以靠磊晶轉換差排、加復合增強緩衝層、出廠前對本體二極體加壓篩選來降低風險。現在的磊晶片多半在成長初期就把差排轉成貫穿刃差排，剩下的來源主要在基板。</p><p>另一個弱點在 SiO₂ 與 SiC 的介面：缺陷密度高，會降低通道遷移率，也讓臨界電壓在長期偏壓下漂移。</p><p>不要張冠李戴：雙極性劣化是 4H-SiC 的問題；一般 GaN HEMT 沒有本體 pn 二極體，不會用這個機制劣化。反過來，電流崩塌是 GaN HEMT 的典型問題，不是 SiC 的主要失效模式。</p>` },
    { h: "短路與雪崩：兩種不同的意外", b: R`<table><tr><th>元件</th><th>短路耐受時間（量級）</th><th>雪崩</th></tr><tr><td>矽 IGBT</td><td>約 10 µs</td><td>視設計與規格而定</td></tr><tr><td>SiC MOSFET</td><td>約 2–7 µs，隨電壓下降</td><td>通常可承受規格內的能量</td></tr><tr><td>650 V 級 GaN HEMT</td><td>約 350 V 以上常低於 1 µs</td><td>一般商用橫向元件不具備</td></tr></table><p>（整理自 2025 年兩篇論文；數值與電壓、閘極驅動、溫度強烈相關。）</p><p><b>short-circuit withstand time</b>：負載短路時，元件同時承受高電壓與大電流，熱量來不及散。SiC 晶粒小、電流密度高，所以比 IGBT 短。同型號的 1.7 kV SiC 元件，400 V 時撐 32 µs，1100 V 時只剩 4 µs（每個電壓只測一顆）。</p><p><b>avalanche ruggedness</b>：電感把電壓推高到崩潰，元件要能吸收這股能量。橫向 GaN 沒有合適的 pn 接面讓電洞流走，過壓往往直接造成永久損壞。</p><p>反面證據也要知道：2022 年的一篇論文整理了垂直 GaN 元件的測試，其中有元件展示出雪崩能力，因為它的結構有 pn 接面可以讓電洞流走。所以準確的說法是 <i>most commercial lateral GaN HEMTs</i>，不是 <i>all GaN devices</i>。</p>` },
    { h: "怎麼選，以及產業現況（截至 2026 年 12 月）", b: R`<p>粗略的分工：GaN HEMT 多用在 650 V 等級以下（含）、頻率高的電源；SiC MOSFET 多用在 650 V 以上到數千伏特，例如車用逆變器；矽 IGBT 在大電流、低頻率與成本敏感的場合仍有位置。界線會移動，也有重疊，最後要用總損耗比：導通損耗＋switching loss，再加上散熱與可靠度。</p><table><tr><th>項目</th><th>分類</th><th>公開依據</th></tr><tr><td>SiC MOSFET、650 V 級 GaN HEMT</td><td>已量產</td><td>多家供應商有商用產品</td></tr><tr><td>200 mm SiC 晶圓</td><td>已商業供應</td><td>Wolfspeed 於 2025 年 9 月宣布對市場全面供應</td></tr><tr><td>300 mm GaN 大量生產廠</td><td>已宣布</td><td>Infineon 於 2026 年 10 月宣布在奧地利 Villach 建置，預定 2027 年底前開始生產</td></tr></table><p>晶圓由 200 mm 換成 300 mm，Infineon 說每片晶片數約為 2.3 倍，略高於面積比 2.25，因為邊緣損失比例較小。這是切割數，不是成本或良率。</p>` },
    { h: "專業英文：把規格說準，把限制說清楚", b: R`<p>功率元件的對話，爭議多半出在<b>條件沒說</b>。固定句型是「數值＋<i>at</i> 電壓＋<i>at</i> 溫度＋<i>for</i> 時間」：<i>The part withstood a short circuit for 3 microseconds at 800 V and 150 degrees Celsius.</i></p><table><tr><th>說法</th><th>承諾的程度</th></tr><tr><td>typical value</td><td>典型值，不保證</td></tr><tr><td>maximum rating</td><td>不可超過，不是建議工作點</td></tr><tr><td>guaranteed by design</td><td>由設計保證，出廠不逐顆測</td></tr><tr><td>tested in production</td><td>出廠逐顆測試</td></tr></table><p>談失效原因時，先分清楚<b>現象</b>與<b>機制</b>：<i>The on-resistance increased by 12 percent</i> 是現象；<i>This is likely due to stacking fault expansion</i> 是推論，要用光致發光影像等證據支持。</p><p>不要把 <i>robust</i>、<i>rugged</i>、<i>reliable</i> 混用。rugged 指承受突發的過壓、過流；reliable 指長期正常工作；robust 是泛稱，寫進規格書等於沒說。</p>` }
  ],
  quiz: [
    { q: "Why does SiC achieve a much lower ideal drift resistance than silicon at 1200 V?", o: ["Its critical electric field is about ten times higher", "Its electron mobility is about ten times higher", "Its permittivity is about ten times higher than silicon", "Its drift layer needs no doping whatsoever"], a: 0, w: "電阻反比於臨界電場的三次方。SiC 的遷移率與介電係數其實都略低於矽。" },
    { q: "某材料的 $E_c$ 是原本的 2 倍，遷移率與介電係數不變，理想比導通電阻變成多少？", o: ["二分之一", "四分之一", "十六分之一", "八分之一"], a: 3, w: "$R_{on,sp}\\propto 1/E_c^3$，$2^3=8$。" },
    { q: "A silicon superjunction MOSFET lies below the one-dimensional silicon limit. What is the best explanation?", o: ["The measurement must contain a serious error.", "The charge-balanced columns break the uniform-doping assumption.", "The device secretly uses silicon carbide in its drift region instead.", "The silicon crystal has a wider bandgap in this structure."], a: 1, w: "一維極限假設漂移層均勻摻雜。p、n 柱互相空乏後可以用高摻雜導通，前提變了，極限線就不適用。" },
    { q: "一顆 GaN HEMT 直流導通電阻 50 mΩ，從 400 V 切換後立刻量到 65 mΩ，幾秒後恢復。最合理的解釋是？", o: ["金屬導線因電遷移而永久變細", "基面差排使疊差擴大", "被捕獲的電荷暫時空乏部分通道", "接觸電阻被焊錫短路"], a: 2, w: "可回復、且與高壓關閉有關，是電荷捕獲造成的動態導通電阻。疊差擴大是 SiC 的雙極性劣化，不會幾秒就恢復。" },
    { q: "Which failure mechanism is specific to 4H-SiC MOSFETs rather than lateral GaN HEMTs?", o: ["Stacking fault growth driven by body-diode conduction", "Buffer trapping after a long high-voltage off-state period", "Depletion of a polarization-induced electron gas", "Overshoot caused by stray loop inductance"], a: 0, w: "雙極性劣化需要基面差排與電子電洞復合。緩衝層捕獲與二維電子氣是 GaN HEMT 的議題；雜散電感過衝兩者都會遇到。" },
    { q: "“The part withstood 800 V for a short pulse.” What can you conclude about avalanche ruggedness?", o: ["It is proven for all pulse lengths at any temperature.", "It is proven, but only for negative voltages.", "Nothing yet, because this only shows voltage margin.", "It is better than that of every silicon device."], a: 2, w: "沒有進入雪崩、沒有給出吸收的能量，就只能說有電壓餘裕。雪崩能力要用能量與電流條件來驗證。" },
    { q: "短路耐受時間在 400 V 量得 32 µs。客戶系統是 1100 V，應該怎麼回答？", o: ["直接引用 32 µs，因為是同一顆元件", "電壓較高時電流會變小，所以會更久", "改用雪崩能量換算即可，不必測試", "高電壓下會明顯縮短，需要在該條件下另外量測"], a: 3, w: "同型號 1.7 kV 元件的公開數據（每個電壓測一顆）從 400 V 的 32 µs 掉到 1100 V 的 4 µs。功率約等於電壓乘電流，電壓越高越快過熱。" },
    { q: "Which sentence states a specification most precisely?", o: ["The device is extremely robust in short-circuit events.", "It survives 3 microseconds at 800 V and 150 degrees Celsius.", "The device usually survives a short circuit in most real systems.", "Short-circuit performance is among the best in the industry."], a: 1, w: "有時間、電壓、溫度三個條件，讀者才能判斷是否適用。robust、usually、among the best 都無法驗證。" }
  ],
  next: "能關住高壓之後，下一個問題是怎麼記住資料。下一集看鐵電、電阻式、相變與磁性記憶體，以及把運算搬進陣列的難處。",
  refs: [
    { t: "Mitsubishi Electric：SiC Lecture Series 4（材料參數表與 BFOM，2026 年查閱）", url: "https://www.mitsubishielectric.com/cn/semiconductors/powerdevices/topics/sic/lecture_series/04_e.pdf" },
    { t: "Kaplar 等人，Sandia 簡報 SAND2019-12493C（臨界電場與摻雜修正，2019）", url: "https://www.osti.gov/servlets/purl/1642836" },
    { t: "Scientific Reports：SiC PiN 二極體的疊差擴展與雙極性劣化（2022）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9637098/" },
    { t: "Electronics 14, 2875：GaN 短路偵測與保護回顧（短路時間、無雪崩能力，2025）", url: "https://www.mdpi.com/2079-9292/14/14/2875" },
    { t: "Micromachines 16, 102：1.7 kV SiC MOSFET 短路測試（2025）", url: "https://mdpi.com/2072-666X/16/1/102" },
    { t: "Zhang 等人，IEEE Transactions on Power Electronics：p 型閘極 GaN HEMT 的突波能量與過電壓耐受，靠共振而不是雪崩吸收能量（2020）", url: "https://www.osti.gov/biblio/2346016" },
    { t: "Zhang 等人，ECS Transactions：垂直 GaN 的雪崩與短路能力（2022）", url: "https://par.nsf.gov/servlets/purl/10396731" },
    { t: "Canato 等人，arXiv:2107.05934（p-GaN HEMT 關閉狀態捕獲與導通電阻部分回復，2021）", url: "https://arxiv.org/abs/2107.05934" },
    { t: "Wikipedia：High-electron-mobility transistor（極化電荷與常開、常關型，2026 年查閱）", url: "https://en.wikipedia.org/wiki/High-electron-mobility_transistor" },
    { t: "Semiconductor Today：Infineon 300 mm GaN 量產廠（2026 年 10 月）", url: "https://semiconductor-today.com/news_items/2026/oct/infineon-271026.shtml" },
    { t: "Wolfspeed 新聞稿：200 mm SiC 材料全面供應（2025）", url: "https://www.wolfspeed.com/company/news-events/news/wolfspeed-announces-the-commercial-launch-of-200mm-silicon-carbide-materials-portfolio-unlocking-the-industrys-ability-to-manufacture-at-scale/" }
  ]
},
// ---------------------------------------------------------- p04
{
  no: 4, id: "p04", phase: 2, tier: "記憶體｜鐵電、電阻式、相變、磁性",
  title: "新興記憶體與記憶體內運算",
  hook: "簡報寫著「TMR is 60 percent」，另一組說同一顆元件是 150 percent，誰算錯了？",
  goals: [
    "能比較鐵電、電阻式、相變與磁性記憶體的儲存機制、讀寫方式與主要失效模式",
    "能用 TMR 定義、V/2 偏壓與漂移公式做量級估算，判斷陣列規模的限制",
    "能用英文說出各種記憶體的成熟度，分清楚商用產品、公司計畫與研究展示"
  ],
  tags: "鐵電、HZO、RRAM、PCM、MRAM、選擇器、交叉陣列、記憶體內運算",
  formula: R`\mathrm{TMR}=\frac{R_{AP}-R_P}{R_P},\qquad G(t)=G(t_0)\left(\frac{t}{t_0}\right)^{-\nu},\qquad I_j=\sum_i G_{ij}V_i`,
  pre: [
    { q: "鐵電記憶體裡面有鐵嗎？為什麼斷電後資料還在？", a: "名稱來自和鐵磁性相似的遲滯行為，常用材料不含鐵。資料存在晶體的極化方向裡，移除電場後仍保留剩餘極化，所以斷電不會消失。" },
    { q: "把電阻式記憶體排成沒有電晶體的交叉陣列，讀取時會遇到什麼問題？", a: "電流會繞過目標單元，從鄰近的低阻單元流過，稱為潛行路徑。陣列越大，讀錯的機會越高，所以每個單元要串聯選擇器。" },
    { q: "磁性穿隧接面的兩個電阻是 2 kΩ 和 5 kΩ，磁阻比是多少？", a: "依常用定義，分母是平行態的低電阻：(5 − 2)／2 = 150%。如果誤除以 5 kΩ，會得到 60%。" }
  ],
  terms: [
    { en: "ferroelectric", m: "/ˌfɛroʊɪˈlɛktrɪk/", zh: "鐵電的、鐵電體", d: "具有可由外加電場翻轉、且能保留的自發極化。", col: "a ferroelectric capacitor／a ferroelectric thin film", ex: "The film is probably ferroelectric, but a hysteresis loop alone is not conclusive, because leakage and charge trapping can produce a similar shape.", exZh: "這層薄膜很可能是鐵電的，但單憑遲滯曲線還不能定論，因為漏電與電荷捕獲也會產生類似的形狀。", core: true },
    { en: "remnant polarization", m: "/ˈrɛmnənt ˌpoʊlərəˈzeɪʃən/", zh: "剩餘極化", d: "電場歸零後仍保留的極化，單位 µC/cm²。", col: "measure remnant polarization／high remnant polarization", ex: "The remnant polarization was extracted from pulsed measurements that subtract the non-switching charge, so it should be less affected by leakage than a simple loop.", exZh: "剩餘極化是用扣除非翻轉電荷的脈衝量測取得的，因此應比單純的遲滯曲線更不受漏電影響。", core: true },
    { en: "coercive field", m: "/koʊˈɝːsɪv fiːld/", zh: "矯頑電場", d: "使極化回到零所需的反向電場，單位 MV/cm。", col: "a high coercive field", ex: "Because the coercive field of hafnia films is about one megavolt per centimeter, the operating field sits uncomfortably close to the breakdown field of the material.", exZh: "由於氧化鉿薄膜的矯頑電場約為每公分 1 百萬伏特，操作電場離材料的崩潰電場相當近。", core: true },
    { en: "wake-up effect", m: "/ˈweɪk ʌp ɪˌfɛkt/", zh: "喚醒效應", d: "鐵電膜經初期反覆翻轉後，剩餘極化上升的現象。", col: "a wake-up-free film", ex: "The wake-up effect is often attributed to the redistribution of oxygen vacancies, although a field-induced phase transition has also been proposed to explain the data.", exZh: "喚醒效應常被歸因於氧空缺重新分布，不過也有人提出由電場引發的相變來解釋這些數據。", core: true },
    { en: "conductive filament", m: "/kənˈdʌktɪv ˈfɪləmənt/", zh: "導電細絲", d: "氧化層中由氧空缺或金屬原子形成的細小導電路徑。", col: "form a conductive filament／rupture the filament", ex: "The weak area dependence of the low-resistance state suggests that current flows through a single conductive filament rather than uniformly across the electrode area.", exZh: "低阻態幾乎不隨面積改變，顯示電流是經由單一導電細絲流過，而不是均勻通過整個電極面積。", core: true },
    { en: "forming voltage", m: "/ˈfɔːrmɪŋ ˌvoʊltɪdʒ/", zh: "成形電壓", d: "第一次產生導電細絲所需的電壓，通常高於設定電壓。", col: "lower the forming voltage／a forming-free cell", ex: "The forming voltage must stay below the rating of the access transistor, which is one reason why forming-free stacks attract so much interest for embedded use.", exZh: "成形電壓必須低於存取電晶體的額定電壓，這是免成形堆疊在嵌入式應用中備受關注的原因之一。", core: true },
    { en: "phase-change memory", m: "/ˈfeɪz tʃeɪndʒ ˌmɛməri/", zh: "相變記憶體（PCM）", d: "以結晶態低阻、非晶態高阻儲存資料的記憶體。", col: "embedded phase-change memory", ex: "Phase-change memory writes by heating, so its reset current, rather than its read margin, usually sets the minimum size of the access device.", exZh: "相變記憶體靠加熱寫入，所以決定存取元件最小尺寸的，通常是重置電流，而不是讀取裕度。", core: true },
    { en: "magnetic tunnel junction", m: "/mæɡˈnɛtɪk ˈtʌnəl ˌdʒʌŋkʃən/", zh: "磁性穿隧接面（MTJ）", d: "兩層磁性電極夾著超薄絕緣層的結構。", col: "a perpendicular magnetic tunnel junction", ex: "In a magnetic tunnel junction the barrier is only about one nanometer thick, so small thickness variation translates into a large spread in resistance across the wafer.", exZh: "磁性穿隧接面的能障層只有約 1 奈米厚，因此微小的厚度變異就會造成整片晶圓上很大的電阻分布。", core: true },
    { en: "spin-transfer torque", m: "/ˈspɪn ˈtrænsfɚ tɔːrk/", zh: "自旋轉移力矩（STT）", d: "自旋極化電流把角動量交給自由層，使它翻轉。", col: "spin-transfer torque switching", ex: "With spin-transfer torque, the write current passes through the tunnel barrier itself, which creates a direct trade-off between write speed and barrier endurance.", exZh: "採用自旋轉移力矩時，寫入電流會通過穿隧能障本身，因此寫入速度與能障的耐久度直接互相取捨。", core: true },
    { en: "selector", m: "/səˈlɛktɚ/", zh: "選擇器", d: "低電壓時幾乎不導電、高電壓才導通的雙端元件。", col: "a two-terminal selector／one-selector one-resistor", ex: "The selector must pass the full write current when it is on, yet it must also keep the total half-select leakage below the sensing limit.", exZh: "選擇器導通時必須能通過完整的寫入電流，同時還要讓半選漏電的總和低於感測極限。", core: true },
    { en: "crossbar array", m: "/ˈkrɔːsbɑːr əˌreɪ/", zh: "交叉陣列", d: "字線與位元線垂直相交、每個交點放一個單元。", col: "a 256 by 256 crossbar array", ex: "Results from isolated cells should not be extrapolated to a large crossbar array, because line resistance and leakage paths change the voltage that each cell receives.", exZh: "單一元件的結果不應外推到大型交叉陣列，因為導線電阻與漏電路徑會改變每個單元實際得到的電壓。", core: true },
    { en: "in-memory computing", m: "/ɪn ˈmɛməri kəmˌpjuːtɪŋ/", zh: "記憶體內運算", d: "直接在記憶體陣列中做運算，減少資料搬移。", col: "analog in-memory computing", ex: "In-memory computing reduces data movement, but the reported efficiency often excludes the converters and digital logic that a complete system would still require.", exZh: "記憶體內運算能減少資料搬移，但發表的效率常常沒有計入完整系統仍需要的轉換器與數位邏輯。", core: true },
    { en: "hafnium zirconium oxide", m: "/ˈhæfniəm zɝːˈkoʊniəm ˈɑːksaɪd/", zh: "氧化鉿鋯（HZO）", d: "與 CMOS 相容、薄到約 10 nm 仍有鐵電性的氧化物。", col: "a 10 nm hafnium zirconium oxide film", ex: "Hafnium zirconium oxide is attractive mainly because it is compatible with CMOS processing, whereas conventional perovskite ferroelectrics are difficult to scale and raise contamination concerns.", exZh: "氧化鉿鋯受到重視，主要是因為與 CMOS 製程相容；傳統的鈣鈦礦鐵電材料則不易微縮，也有汙染疑慮。" },
    { en: "polarization switching", m: "/ˌpoʊlərəˈzeɪʃən ˌswɪtʃɪŋ/", zh: "極化翻轉", d: "外加電場使極化方向反轉的過程。", col: "nucleation-limited polarization switching", ex: "Polarization switching slows down markedly at low fields, so a cell that looks robust at microsecond pulses may fail to write within ten nanoseconds.", exZh: "極化翻轉在低電場下明顯變慢，所以在微秒脈衝下看似穩健的單元，可能無法在 10 奈秒內完成寫入。" },
    { en: "imprint", m: "/ˈɪmprɪnt/", zh: "印記效應", d: "遲滯曲線沿電場軸偏移，使某一狀態較難寫入。", col: "imprint after a high-temperature bake", ex: "After the bake, the loop shifted toward positive fields, and this imprint would make one of the two states harder to write in later cycles.", exZh: "烘烤之後，遲滯曲線往正電場方向偏移，這種印記效應會讓兩個狀態之一在後續循環中更難寫入。" },
    { en: "resistive RAM", m: "/rɪˈzɪstɪv ræm/", zh: "電阻式記憶體（RRAM）", d: "以氧化層電阻的高低儲存資料的非揮發記憶體。", col: "embedded resistive RAM", ex: "Resistive RAM needs few extra masks and fits into the metal layers, which makes it a candidate for replacing embedded flash at nodes where flash is hard to scale.", exZh: "電阻式記憶體只需少數額外光罩，又能放進金屬層，因此在快閃記憶體難以微縮的節點，是取代嵌入式快閃的候選。" },
    { en: "oxygen vacancy", m: "/ˈɑːksɪdʒən ˈveɪkənsi/", zh: "氧空缺", d: "氧化物晶格中缺少氧原子的位置，可移動並協助導電。", col: "oxygen vacancy migration", ex: "Oxygen vacancies help stabilize the ferroelectric phase at moderate density, but too many of them increase leakage and accelerate fatigue, so the optimum is narrow.", exZh: "適量的氧空缺有助於穩定鐵電相，但太多會增加漏電並加速疲勞，因此最佳範圍很窄。" },
    { en: "compliance current", m: "/kəmˈplaɪəns ˌkɝːənt/", zh: "限流值", d: "寫入時允許的最大電流，用來控制細絲粗細。", col: "set the compliance current", ex: "Lowering the compliance current saves energy, but it produces a thinner filament, and the resistance spread from cell to cell usually becomes larger.", exZh: "降低限流值可以省能，但形成的細絲較細，單元之間的電阻分布通常會變大。" },
    { en: "threshold switching", m: "/ˈθrɛʃhoʊld ˌswɪtʃɪŋ/", zh: "閾值切換", d: "電壓超過門檻時突然導通、移除後又恢復的可逆現象。", col: "ovonic threshold switching", ex: "Threshold switching is volatile, whereas memory switching leaves a lasting change, and confusing the two terms can make a selector paper very hard to follow.", exZh: "閾值切換是揮發性的，記憶切換則會留下持久改變；把這兩個詞搞混，會讓選擇器的論文很難讀懂。" },
    { en: "resistance drift", m: "/rɪˈzɪstəns drɪft/", zh: "電阻漂移", d: "非晶態相變材料的電阻隨時間緩慢上升的現象。", col: "a resistance drift coefficient", ex: "Global scaling can remove the average resistance drift, but it cannot correct for the fact that each device drifts at a slightly different rate.", exZh: "整體縮放可以消除平均的電阻漂移，但無法修正每個元件漂移速率略有不同的事實。" },
    { en: "tunneling magnetoresistance", m: "/ˈtʌnəlɪŋ mæɡˌniːtoʊrɪˈzɪstəns/", zh: "穿隧磁阻（TMR）", d: "反平行與平行態電阻差，除以平行態電阻的比值。", col: "a tunneling magnetoresistance ratio", ex: "The tunneling magnetoresistance was measured near zero bias, so the read margin at the actual sensing voltage will be smaller than this headline number suggests.", exZh: "這個穿隧磁阻是在接近零偏壓下量測的，因此在實際感測電壓下，讀取裕度會比這個亮眼的數字小。" },
    { en: "sneak path current", m: "/ˈsniːk pæθ ˌkɝːənt/", zh: "潛行路徑電流", d: "在交叉陣列中繞過選定單元、從其他單元流過的電流。", col: "suppress sneak path current", ex: "Without a selector, sneak path current through neighboring low-resistance cells can hide a high-resistance cell completely, even in an array of modest size.", exZh: "沒有選擇器時，流經鄰近低阻單元的潛行路徑電流，即使在規模不大的陣列中，也可能完全掩蓋一個高阻單元。" },
    { en: "multiply-accumulate operation", m: "/ˈmʌltɪplaɪ əˈkjuːmjəleɪt ˌɑːpəˌreɪʃən/", zh: "乘加運算（MAC）", d: "把多組輸入與權重相乘再加總，是神經網路的核心。", col: "energy per multiply-accumulate operation", ex: "Each analog multiply-accumulate operation is cheap, but digitizing the summed current is not, and the converter may dominate the energy at higher precision.", exZh: "每次類比乘加運算都很省能，但把加總後的電流數位化並不便宜，精度較高時，轉換器可能主導能耗。" },
    { en: "conductance variability", m: "/kənˈdʌktəns ˌvɛriəˈbɪləti/", zh: "電導變異", d: "相同寫入條件下，元件或循環之間的電導差異。", col: "cycle-to-cycle conductance variability", ex: "We separate cycle-to-cycle from device-to-device conductance variability, because only the second kind can be reduced by calibrating every cell once after programming.", exZh: "我們把循環間與元件間的電導變異分開，因為只有後者能靠寫入後對每個單元做一次校正來降低。" }
  ],
  parse: [
    {
      src: "論文討論段｜喚醒效應的機制",
      en: "The gradual increase in remnant polarization during the first thousand cycles may reflect the redistribution of oxygen vacancies, but our electrical data alone cannot distinguish this mechanism from a field-induced phase transition, which would require structural characterization.",
      chunks: [
        { en: "The gradual increase in remnant polarization during the first thousand cycles ", zh: "剩餘極化在前一千次循環中逐漸上升", role: "subject" },
        { en: "may reflect ", zh: "可能反映了", role: "verb" },
        { en: "the redistribution of oxygen vacancies, ", zh: "氧空缺的重新分布", role: "object" },
        { en: "but ", zh: "但是", role: "connector" },
        { en: "our electrical data alone ", zh: "單憑我們的電性數據", role: "subject" },
        { en: "cannot distinguish ", zh: "無法區分", role: "verb" },
        { en: "this mechanism ", zh: "這個機制", role: "object" },
        { en: "from a field-induced phase transition, ", zh: "與電場引發的相變", role: "modifier" },
        { en: "which would require structural characterization.", zh: "（要區分）需要結構分析", role: "modifier" }
      ],
      zh: "剩餘極化在前一千次循環中逐漸上升，可能反映氧空缺的重新分布；但單憑我們的電性數據，無法區分這個機制與電場引發的相變，要區分就需要結構分析。",
      tip: "may 是最弱的一級，表示「有這個可能」。alone 很關鍵：不是說數據沒用，而是說只靠它不夠。distinguish A from B 是討論競爭機制的固定搭配，句尾直接指出缺哪種實驗。"
    },
    {
      src: "技術評估信｜類比運算晶片的比較基準",
      en: "Although the reported energy efficiency appears impressive, we recommend comparing the two chips at equal effective weight precision, because an analog array that behaves like a three-bit engine should not be benchmarked directly against an eight-bit digital design.",
      chunks: [
        { en: "Although ", zh: "雖然", role: "connector" },
        { en: "the reported energy efficiency ", zh: "所報告的能源效率", role: "subject" },
        { en: "appears impressive, ", zh: "看起來很亮眼", role: "verb" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "recommend ", zh: "建議", role: "verb" },
        { en: "comparing the two chips at equal effective weight precision, ", zh: "在相同的有效權重精度下比較這兩顆晶片", role: "object" },
        { en: "because ", zh: "因為", role: "connector" },
        { en: "an analog array that behaves like a three-bit engine ", zh: "行為相當於 3 位元引擎的類比陣列", role: "subject" },
        { en: "should not be benchmarked directly ", zh: "不應直接拿來評比", role: "verb" },
        { en: "against an eight-bit digital design.", zh: "與 8 位元的數位設計", role: "modifier" }
      ],
      zh: "雖然所報告的能源效率看起來很亮眼，但我們建議在相同的有效權重精度下比較這兩顆晶片，因為行為相當於 3 位元引擎的類比陣列，不應直接和 8 位元的數位設計評比。",
      tip: "appears 比 is 保留，暗示「看起來如此，但還有條件」。recommend 後面接動名詞（comparing），不接 to。because 子句提供理由，讓建議不像挑剔。"
    }
  ],
  dialog: [
    { who: "Leo", en: "Your summary says ferroelectric memory is ready for the 22 nanometer platform. Ready in what sense?", zh: "你的摘要說鐵電記憶體已經準備好用在 22 奈米平台。是哪一種「準備好」？" },
    { who: "Mia", en: "A research group showed a working array in June 2026. I should have called it a demonstration.", zh: "有研究團隊在 2026 年 6 月展示了能運作的陣列。我應該稱它為展示。" },
    { who: "Leo", en: "Yes. And did they report the wake-up effect, or only the best cycle?", zh: "對。他們有報告喚醒效應嗎？還是只給最好的那次循環？" },
    { who: "Mia", en: "They reported wake-up-free behavior for the tall capacitors, but I found no full-array retention data.", zh: "他們報告高深寬比電容沒有喚醒現象，但我沒找到完整陣列的保存數據。" },
    { who: "Leo", en: "Then write exactly that. Now the magnetic tunnel junction page: why is the ratio only sixty percent?", zh: "那就照實寫。接著看磁性穿隧接面那一頁：比值怎麼只有 60%？" },
    { who: "Mia", en: "Two kilo-ohms and five kilo-ohms. Oh, I divided by the high resistance. It should be 150 percent.", zh: "2 kΩ 和 5 kΩ。啊，我除以高電阻了。應該是 150%。" },
    { who: "Leo", en: "Common mistake. For the crossbar array, what selector leakage did you assume?", zh: "這是常見的錯誤。交叉陣列的部分，你假設的選擇器漏電是多少？" },
    { who: "Mia", en: "One nanoamp at half voltage. With a thousand lines on each side, that adds up to about two microamps.", zh: "半電壓時 1 奈安。兩邊各一千條線，加起來大約 2 微安。" },
    { who: "Leo", en: "Fine for reading, but does it hold at 85 degrees? Leakage usually grows quickly with temperature.", zh: "讀取還可以，但在 85 度成立嗎？漏電通常隨溫度快速增加。" },
    { who: "Mia", en: "I only have room-temperature data. I will mark the in-memory computing estimate as preliminary.", zh: "我只有室溫數據。我會把記憶體內運算的估計標成初步結果。" },
    { who: "Leo", en: "Good. And include the converters in the energy number, or a reviewer will do it for you.", zh: "好。能耗數字要把轉換器算進去，不然審稿人會替你算。" }
  ],
  drill: [
    { s: "A ____ film keeps its polarization after the electric field is removed.", a: ["ferroelectric"], zh: "鐵電薄膜在移除電場後仍保留極化。", hint: "ferro＋electric" },
    { s: "The polarization that remains at zero field is called ____ polarization.", a: ["remnant", "remanent"], zh: "電場為零時留下的極化稱為剩餘極化。", hint: "和 remain 同源" },
    { s: "The ____ field is the field needed to bring the polarization back to zero.", a: ["coercive"], zh: "矯頑電場是讓極化回到零所需的電場。", hint: "本義是「強制的」" },
    { s: "The first, one-time step that creates the filament is called ____.", a: ["forming", "electroforming"], zh: "第一次、只做一次的細絲產生步驟稱為成形。", hint: "form 的 -ing 形" },
    { s: "The low-resistance state comes from a conductive ____ in the oxide.", a: ["filament"], zh: "低阻態來自氧化層中的導電細絲。", hint: "燈泡裡的「燈絲」也是這個字" },
    { s: "Phase-____ memory stores data in the crystalline or amorphous state.", a: ["change"], zh: "相變記憶體以結晶態或非晶態儲存資料。", hint: "改變" },
    { s: "A magnetic tunnel ____ has a thin barrier between two magnetic layers.", a: ["junction"], zh: "磁性穿隧接面在兩層磁性層之間有一層薄能障。", hint: "p-n 接面也用這個字" },
    { s: "In STT-MRAM, a spin-polarized current applies a ____ that flips the free layer.", a: ["torque"], zh: "在 STT-MRAM 中，自旋極化電流施加力矩，使自由層翻轉。", hint: "力乘以力臂" },
    { s: "Each cell in the array needs a ____ to block current from half-selected neighbors.", a: ["selector"], zh: "陣列中每個單元都需要選擇器，擋住半選鄰居的電流。", hint: "select＋人或物" },
    { s: "Word lines and bit lines cross at right angles in a ____ array.", a: ["crossbar", "cross-bar", "crosspoint", "cross-point"], zh: "在交叉陣列中，字線與位元線垂直相交。", hint: "cross＋橫桿" }
  ],
  practice: {
    intro: "以下都是練習用數字，用來估算量級。",
    items: [
      { q: "鐵電薄膜厚 8 nm，矯頑電場 1.2 MV/cm。使極化回到零需要多少電壓？（單位 V，忽略介面層壓降）", a: 0.96, tol: 0.01, hint: "1.2 MV/cm = 0.12 V/nm。", explain: R`$V_c=E_c\,t=0.12\times8=0.96\ \mathrm{V}$。實際寫入要更高的電壓，才能在很短的時間內完全翻轉。` },
      { q: "磁性穿隧接面平行態電阻 2.0 kΩ，反平行態電阻 5.0 kΩ。依常用定義，TMR 是多少？（單位 %）", a: 150, tol: 1, hint: "分母是平行態的電阻。", explain: R`$\mathrm{TMR}=(5.0-2.0)/2.0=1.5=150\%$。除以 5.0 會得到 60%，那是另一種較少用的定義，永遠小於 100%。` },
      { q: "1024 × 1024 的交叉陣列採 V/2 偏壓法。讀取電流 20 µA，希望所有半選單元的漏電總和不超過它的 10%。每個半選單元最多可漏多少電流？（單位 nA）", a: 0.978, tol: 0.012, hint: "半選單元在選定的那一列與那一行上，共 2 ×（1024 − 1）個。", explain: R`半選單元 $2\times1023=2046$ 個；允許總漏電 $20\ \mathrm{\mu A}\times10\%=2000\ \mathrm{nA}$；$2000/2046=0.978\ \mathrm{nA}$。邊長加倍，允許值約減半。` },
      { q: R`相變單元的電導依 $G(t)=G(t_0)(t/t_0)^{-\nu}$ 漂移，$\nu=0.05$，$t_0=1$ 秒。一天（86,400 秒）後，電導剩下原來的多少？（單位 %）`, a: 56.6, tol: 0.5, hint: "先算 ln 86400 約 11.37，再乘 −0.05 取指數。", explain: R`$86400^{-0.05}=e^{-0.05\times11.367}=e^{-0.568}=0.566$，約 56.6%。若 $\nu=0.1$，只剩 32.1%。如果所有單元的 $\nu$ 都一樣，可以用一個係數補回來；麻煩在於每個單元不同。` }
    ]
  },
  notes: [
    { h: "四種記憶體，四種記住的方法", b: R`<p>DRAM 靠電荷，快閃靠困在絕緣層裡的電子。新興記憶體改用材料的<b>狀態</b>：</p><table><tr><th>類型</th><th>0 與 1 存在哪裡</th><th>怎麼寫</th><th>主要煩惱</th></tr><tr><td>FeRAM（鐵電）</td><td>極化方向</td><td>電場</td><td>喚醒、疲勞、印記</td></tr><tr><td>RRAM</td><td>細絲接上或斷開</td><td>電壓＋限流</td><td>成形電壓、隨機變異</td></tr><tr><td>PCM</td><td>結晶或非晶</td><td>電流加熱</td><td>寫入電流、電阻漂移</td></tr><tr><td>STT-MRAM</td><td>兩層磁化平行或反平行</td><td>自旋極化電流</td><td>讀取窗口小、寫入電流</td></tr></table><p>四種都是非揮發性，但沒有一種在速度、密度、耐久、成本上同時勝過 DRAM 與快閃，所以多半先用在嵌入式或特定用途。</p><p>英文說法：<i>It is a candidate to replace embedded flash</i>，不要說 <i>It will replace DRAM</i>。這兩句話的證據要求差很多。</p>` },
    { h: "鐵電：剩餘極化、矯頑電場與讀取方式", b: R`<p><b>ferroelectric</b> 材料的極化會隨電場畫出遲滯曲線。電場歸零時留下的是 <b>remnant polarization</b> $P_r$（µC/cm²），決定訊號大小；把極化拉回零要的反向電場是 <b>coercive field</b> $E_c$（MV/cm），決定寫入電壓。</p><p>傳統材料 PZT 不易微縮，也有汙染疑慮。2011 年發表的氧化鉿系鐵電薄膜和 CMOS 相容，hafnium zirconium oxide 因此成為主流研究材料。量級參考：盧森堡 LIST 團隊以溶液法製作的 HZO 薄膜，$P_r$ 約 9 µC/cm²，$E_c$ 約 1.2 MV/cm。原子層沉積的薄膜數值會不同。</p><p>以 $2P_r=18$ µC/cm²、電容 100 nm × 100 nm 估算，翻轉電荷只有 1.8 fC，約 1.1 萬個電子。所以面積再縮，就得做成立體電容。FeRAM 讀取時會把極化翻掉，讀完要寫回，屬於<b>破壞性讀取</b>。</p><p>易混淆：鐵電記憶體利用的是<b>穩定的兩個極化狀態</b>；想用鐵電層的 negative capacitance 降低電晶體擺幅則是另一回事，後者是否成立仍有爭議，不能拿 FeRAM 的成功當佐證。</p>` },
    { h: "喚醒、疲勞、印記：同一條曲線的三種變化", b: R`<table><tr><th>現象</th><th>遲滯曲線怎麼變</th><th>常見解釋</th></tr><tr><td><b>wake-up effect</b></td><td>原本縮腰，循環後打開，$P_r$ 上升</td><td>氧空缺重新分布、非極性相轉為鐵電相</td></tr><tr><td>fatigue（疲勞）</td><td>循環更多次後，$P_r$ 下降</td><td>缺陷累積、疇壁被釘住、介面劣化</td></tr><tr><td>imprint</td><td>沿<b>電場軸</b>左右偏移</td><td>電荷或氧空缺在一側堆積，產生內建偏壓</td></tr></table><p>三者會互相影響。2026 年的一篇回顧整理：印記使電場不對稱、翻轉不完全，又促進缺陷產生，疲勞因此加速；實驗上，10⁵ 到 10⁸ 次循環後會同時看到縮腰與偏移。</p><p>氧空缺是雙面刃：適量可以穩定鐵電相，過多則增加漏電。因此只說 <i>reduce oxygen vacancies</i> 不夠精確，應該說 <i>control the density and distribution of oxygen vacancies</i>。</p><p>常見誤解：把喚醒當成好事，因為訊號變大。對產品來說，特性隨使用次數改變就是問題，所以才會追求 <i>wake-up-free</i>。</p>` },
    { h: "RRAM：細絲、成形電壓與限流", b: R`<p>resistive RAM 是金屬／氧化層／金屬的三明治。第一次加較高的電壓，氧離子被拉走，留下的 oxygen vacancy 連成 <b>conductive filament</b>，這一步叫 forming，所需的電壓就是 <b>forming voltage</b>。之後用較低的電壓讓細絲斷開（RESET，變高阻）或重新接上（SET，變低阻）。</p><p>成形是受控的軟崩潰，如果不限流，就會變成永久的硬崩潰。compliance current 就是這道保險，通常由串聯的電晶體提供。限流越高，細絲越粗、越穩定，但寫入能量也越高；限流越低，單元之間的變異越大。量測時要注意，寄生電容會讓瞬間電流超過設定值，稱為 overshoot。</p><p>成形電壓和氧化層厚度、面積、材料有關，回顧論文列出的範圍很寬，從免成形到數伏特都有。單一元件的數字不能代表這種技術。</p><p>細絲只由少量缺陷構成，形成與斷裂本質上是隨機的，所以循環之間的差異無法完全靠製程均勻度消除。</p>` },
    { h: "PCM 與 MTJ：加熱改結構，自旋改方向", b: R`<p><b>phase-change memory</b> 用電流加熱硫族化合物。RESET：熔化後急冷，變成非晶態，高阻；SET：在熔點以下、結晶溫度以上停留較久，變成結晶態，低阻。非晶態會慢慢鬆弛，電阻以冪次律上升，這就是 resistance drift，非晶態的指數常見約 0.1。</p><p><b>magnetic tunnel junction</b> 由固定層、超薄絕緣層與自由層構成。磁化平行時電阻低 $R_P$，反平行時電阻高 $R_{AP}$，磁阻比定義為 $\mathrm{TMR}=(R_{AP}-R_P)/R_P$。以 Jullière 模型估算，兩側自旋極化率都是 0.6 時約 113%。CoFeB／MgO 接面在 2008 年於室溫達到 604%，那是為了追求高磁阻的研究結構，產品還要兼顧電阻、熱預算與寫入電流，數值低得多。</p><p>寫入靠 <b>spin-transfer torque</b>：電流先被固定層極化，再把角動量交給自由層。自由層的能障與熱能之比 $\Delta$ 越大，保存越久；以 1 ns 的嘗試時間估算，單一位元 $\Delta=40$ 約撐 7 年，但 $\Delta$ 越大，寫入電流也越大。</p>` },
    { h: "交叉陣列：為什麼一定要有選擇器", b: R`<p><b>crossbar array</b> 每個單元只占兩線交點，密度最高。問題是電流不只走你要的那條路。舉例：目標單元是 1 MΩ 的高阻，旁邊三個 10 kΩ 的低阻單元串成一條繞路，並聯後看到的只有約 29 kΩ，會被誤判成低阻。這就是 sneak path current。</p><p>解法是每個單元串一個 <b>selector</b>。V/2 偏壓法把選定單元加上全電壓，同一列與同一行的單元只有一半電壓，選擇器在一半電壓時要幾乎不導電。N × N 陣列有 2(N − 1) 個半選單元，所以選擇器漏電決定陣列能做多大。</p><p>常見的選擇器是 ovonic threshold switch，利用非晶硫族化合物的 threshold switching：超過門檻就突然導通，移除電壓又恢復，屬於<b>揮發性</b>。3D XPoint 用的就是這種選擇器。也有團隊讓同一層材料同時負責選擇與儲存，稱為 selector-only memory。</p><p>用電晶體當開關（1T1R）漏電最低，但面積較大。英文要分清楚 <i>one-transistor one-resistor</i> 與 <i>one-selector one-resistor</i>。</p>` },
    { h: "記憶體內運算：物理幫你做乘加，也帶來誤差", b: R`<p>神經網路最常做的是 multiply-accumulate operation。把權重存成電導 $G_{ij}$（S），輸入寫成電壓 $V_i$（V），依歐姆定律與克希荷夫電流定律，每條位元線的電流就是 $I_j=\sum_iG_{ij}V_i$（A）。這就是類比式的 <b>in-memory computing</b>。公式成立的條件是：單元電流與電壓成正比、導線壓降可忽略、讀取時電導不變。</p><p>現實中三項都不完全成立，還有 conductance variability、漂移與轉換器誤差。IBM 的 64 核心 PCM 晶片（14 nm CMOS，論文 2023 年刊出）尖峰為 63.1 TOPS、9.76 TOPS/W；作者自己也說明，矩陣乘法的精度相當於 3 到 4 位元權重的數位引擎。</p><p>評估時問三件事：有沒有算進 ADC 與數位電路？精度相同嗎？權重多久要重寫？用專用數位電路放在記憶體旁邊的做法，也叫 in-memory 或 near-memory，比較前先確認對方指哪一種。</p><p>反面觀點：如果工作負載的權重常常更新，寫入能量與耐久度可能吃掉省下的搬移能量。</p>` },
    { h: "成熟度與限定語氣（截至 2026 年 12 月 23 日查閱）", b: R`<table><tr><th>技術</th><th>分類</th><th>公開依據</th></tr><tr><td>PZT 系 FeRAM</td><td>已量產</td><td>1990 年代起商用，容量較小</td></tr><tr><td>新一代 FeRAM（HZO 等）</td><td>研究，另有公司宣布計畫</td><td>CEA-Leti 2026 年 6 月發表 22 nm HZO 陣列；Kepler 宣稱其 3D 堆疊 FeRAM 於 2027 年投產，媒體指出良率尚未證實</td></tr><tr><td>嵌入式 STT-MRAM</td><td>已量產</td><td>三星 2019 年開始 28 nm 商業生產；NXP 16 nm 車用 MCU 於 2025 年 3 月發表，預定當年第三季送樣</td></tr><tr><td>嵌入式 PCM</td><td>已導入產品</td><td>ST 已用於 28 nm 車用晶片；18 nm 版 2024 年宣布，當時規劃 2025 年下半年生產</td></tr><tr><td>3D XPoint</td><td>已停止</td><td>Micron 2021 年退出，Intel 2022 年 7 月宣布結束</td></tr><tr><td>嵌入式 RRAM</td><td>代工廠已提供選項</td><td>Infineon 與台積電 2022 年宣布用於 28 nm 車用 MCU；本站未查到出貨量</td></tr></table><p>寫成熟度時，動詞要對應證據：<i>is in volume production</i>、<i>was announced</i>、<i>has been demonstrated</i>、<i>has been proposed</i>，四級不可互換。</p><p>有些事連當事人說法都不同：Intel 曾表示 3D XPoint 不是相變技術，拆解分析卻發現鍺銻碲材料。這時寫 <i>is widely believed to be</i> 或 <i>according to a teardown analysis</i>，把來源交代清楚。</p>` }
  ],
  quiz: [
    { q: "$R_P=3$ kΩ、$R_{AP}=6$ kΩ，依常用定義 TMR 是多少？", o: ["50%", "200%", "100%", "33%"], a: 2, w: "$(6-3)/3=100\\%$。除以反平行態會得到 50%，是常見的錯誤。" },
    { q: "Why does a resistive RAM cell need a compliance current during forming?", o: ["To keep soft breakdown from becoming permanent damage", "To cool the oxide so that no vacancies can ever move", "To magnetize the electrode before the first read", "To crystallize the oxide uniformly across the whole cell area"], a: 0, w: "成形是受控的軟崩潰。不限流，細絲會過度成長，變成無法 RESET 的硬崩潰。" },
    { q: "A hysteresis loop shifts along the electric field axis after baking, with little change in height. What is this called?", o: ["Fatigue", "Wake-up", "Resistance drift", "Imprint"], a: 3, w: "沿電場軸偏移是印記；剩餘極化隨循環上升是喚醒，下降是疲勞；電阻漂移屬於相變材料。" },
    { q: "交叉陣列的邊長由 512 增為 1024，採 V/2 偏壓法，半選單元的總漏電大約怎麼變？", o: ["不變", "變成約 2 倍", "變成約 4 倍", "變成約一半"], a: 1, w: "半選單元數是 $2(N-1)$，與邊長成正比，不是與單元總數成正比。" },
    { q: "Global scaling cannot fully fix drift in a phase-change array. Why?", o: ["Each device drifts at a slightly different rate", "Drift only happens while the power is off", "The array has no digital circuits around it", "Drift changes the sign of every stored weight"], a: 0, w: "單一係數只能補平均值。漂移指數因元件與電導狀態而異，剩下的差異會隨時間變成誤差。" },
    { q: "“The company announced production in 2027.” How should you classify the technology in December 2026?", o: ["In volume production", "Commercially discontinued", "Fully qualified by customers", "Announced, not yet proven"], a: 3, w: "公告是計畫。還沒有出貨與良率證據前，要歸在「已宣布」。" },
    { q: "選擇器的閾值切換（threshold switching）和記憶單元的切換，最重要的差別是？", o: ["閾值切換一定需要磁場才能發生", "閾值切換移除電壓後會恢復原狀", "閾值切換只發生在金屬導線裡", "閾值切換的速度一定比較慢，無法用於陣列"], a: 1, w: "閾值切換是揮發性的，電壓移除就恢復高阻；記憶切換會留下持久的狀態。" },
    { q: "Which conclusion is best supported if remnant polarization rises over the first 1,000 cycles and only electrical data exist?", o: ["Oxygen vacancies are proven to be the only cause.", "The film has already failed because of fatigue.", "Wake-up occurred, but its mechanism remains open.", "The film cannot be ferroelectric under any conditions."], a: 2, w: "極化隨初期循環上升就是喚醒現象。機制可能是氧空缺重新分布或相變，只有電性數據無法分辨。" }
  ],
  next: "再好的記憶單元，也要印得出來。下一集進入 High-NA EUV 與計算微影，看隨機效應怎麼決定線寬的極限。",
  refs: [
    { t: "Hunnestad 等人，arXiv:2606.16512（HfO₂ 鐵電的喚醒、疲勞、印記與氧空缺，2026）", url: "https://arxiv.org/abs/2606.16512" },
    { t: "Mandal 等人，arXiv:2411.08683（HZO 薄膜剩餘極化與矯頑電場數值，2025）", url: "https://arxiv.org/pdf/2411.08683" },
    { t: "MRS Communications 回顧摘要：HfO₂ 系鐵電薄膜與記憶體（2018）", url: "https://www.cambridge.org/core/journals/mrs-communications/article/review-and-perspective-on-ferroelectric-hfo2based-thin-films-for-memory-applications/3DB31D1931EA9955AF5E300BC33891D6" },
    { t: "CEA-Leti 新聞稿：22 nm FeRAM 與 3D HZO 電容（2026 年 6 月）", url: "https://www.cea.fr/cea-tech/leti/english/Pages/What%27s-On/Press%20release/VLSI-Press-Release.aspx" },
    { t: "TrendForce：Kepler 鐵電記憶體 2027 年投產計畫（2026 年 9 月）", url: "https://www.trendforce.com/news/2026/09/14/news-kepler-claims-hbm-alternative-without-euv-using-globalfoundries-28nm-fabs-2027-production/" },
    { t: "Zahoor 等人，Nanoscale Research Letters：RRAM 回顧（成形、限流、變異，2020）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7176808" },
    { t: "Wikipedia：Tunnel magnetoresistance（定義、Jullière 模型、604%，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Tunnel_magnetoresistance" },
    { t: "Wikipedia：Phase-change memory（寫入機制與漂移，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Phase-change_memory" },
    { t: "Wikipedia：3D XPoint（選擇器、材料爭議與停產，2026 年查閱）", url: "https://en.wikipedia.org/wiki/3D_XPoint" },
    { t: "Wikipedia：Ferroelectric RAM（商用歷史與破壞性讀取，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Ferroelectric_RAM" },
    { t: "Wikipedia：Magnetoresistive RAM（三星 28 nm 嵌入式量產，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Magnetoresistive_RAM" },
    { t: "NXP 新聞稿：S32K5 車用 MCU 與 16 nm MRAM（2025 年 3 月）", url: "https://www.nxp.com/company/about-nxp/newsroom/NW-NEW-S32K5-MICROCONTROLLER" },
    { t: "eeNews Europe：ST 18 nm FD-SOI 與嵌入式相變記憶體（2024）", url: "https://www.eenewseurope.com/en/st-microcontrollers-go-to-18nm-fdsoi-with-phase-change-memory/" },
    { t: "eeNews Europe：Infineon 與台積電 28 nm RRAM（2022）", url: "https://www.eenewseurope.com/en/infineons-microcontrollers-to-go-rram-with-tsmc" },
    { t: "eeNews Europe：selector-only memory 研究進展（2024）", url: "https://www.eenewseurope.com/en/selector-only-memory-gains-advocates-including-sk-hynix/" },
    { t: "Le Gallo 等人，arXiv:2212.02872（64 核心 PCM 類比運算晶片，2022）", url: "https://arxiv.org/abs/2212.02872" }
  ]
},
// ---------------------------------------------------------- p05
{
  no: 5, id: "p05", phase: 2, tier: "微影｜解析度的代價",
  title: "High-NA EUV 與計算微影",
  hook: "鏡頭的數值孔徑從 0.33 加大到 0.55，解析度變好了，為什麼曝光場反而少一半，接觸孔還可能無緣無故少一個？",
  goals: [
    "能用角度與倍率說明變形光學為什麼讓曝光場減半，並算出解析度與焦深的變化",
    "能用光子數的 Poisson 統計估計劑量起伏，並說明為什麼不能只用高斯分布外推隨機失效",
    "能用英文說出 High-NA 導入狀態與隨機缺陷數據的主張強度，區分 demonstrated、suggest 與 is expected to"
  ],
  tags: "High-NA、變形光學、隨機失效、邊緣放置誤差、反向微影、曲線光罩、金屬氧化物光阻",
  formula: R`\mathrm{CD}=k_1\frac{\lambda}{NA},\qquad \mathrm{DOF}=k_2\frac{\lambda}{NA^2},\qquad \frac{\sigma_N}{N}=\frac{1}{\sqrt{N}}`,
  pre: [
    { q: "NA 從 0.33 提高到 0.55，在 $k_1$ 相同時，可印的最小尺寸變成原來的幾成？", a: "$0.33/0.55=0.6$，約六成。同時焦深約依 $1/NA^2$ 縮小，只剩約 36%。" },
    { q: "同樣的曝光劑量（mJ/cm²），EUV 的光子數比 193 nm 多還是少？", a: "少，約為十四分之一。一顆 13.5 nm 光子帶 92 eV，能量是 193 nm 光子的 14.3 倍，總能量固定時顆數就少 14.3 倍。" },
    { q: "「The data suggest that dose is the main driver.」和「The data prove …」差在哪裡？", a: "suggest 表示證據指向這個解釋，但還有其他可能；prove 表示已經排除其他可能。工程數據很少撐得起 prove。" }
  ],
  terms: [
    { en: "anamorphic optics", m: "/ˌænəˈmɔrfɪk ˈɑptɪks/", zh: "變形光學", d: "兩個方向縮小倍率不同的光學系統，High-NA EUV 為 4 倍與 8 倍。", col: "adopt anamorphic optics／a 4x/8x anamorphic lens", ex: "Because the anamorphic optics demagnify the scan direction by a factor of eight, mask patterns must be stretched along that axis before the plate is written.", exZh: "由於變形光學在掃描方向縮小 8 倍，寫光罩之前必須先把圖形沿該軸拉長。", core: true },
    { en: "stochastic failure", m: "/stəˈkæstɪk ˈfeɪljɚ/", zh: "隨機失效", d: "因光子與光阻分子的隨機起伏，局部圖形斷線、橋接或缺孔。", col: "stochastic failure rate／suppress stochastic failures", ex: "We cannot attribute every missing contact to stochastic failure until mask defects, particles, and etch residues have been ruled out by independent inspection of the same sites.", exZh: "在用獨立檢測排除同一位置的光罩缺陷、微粒與蝕刻殘留之前，我們不能把每個缺孔都歸因於隨機失效。", core: true },
    { en: "edge placement error", m: "/ˈɛdʒ ˈpleɪsmənt ˈɛrɚ/", zh: "邊緣放置誤差", d: "圖形邊緣的實際位置與設計位置之差，縮寫 EPE。", col: "edge placement error budget／reduce edge placement error", ex: "Our analysis indicates that local variability, rather than scanner overlay, now consumes the largest share of the edge placement error budget at this layer.", exZh: "我們的分析顯示，在這一層占用最多邊緣放置誤差預算的是局部變異，而不是曝光機的疊對。", core: true },
    { en: "inverse lithography", m: "/ɪnˈvɝːs lɪˈθɑɡrəfi/", zh: "反向微影", d: "從想要的晶圓圖形反推光罩圖形的最佳化方法，縮寫 ILT。", col: "inverse lithography technology／run inverse lithography", ex: "In this study, inverse lithography widened the simulated process window, although the benefit measured on wafer was smaller than the model had originally predicted.", exZh: "在這項研究中，反向微影加寬了模擬的製程窗口，但晶圓上量到的效益比模型原先預測的小。", core: true },
    { en: "curvilinear mask", m: "/ˌkɝːvəˈlɪniɚ mæsk/", zh: "曲線光罩", d: "圖形邊界可以是平滑曲線、不限直角的光罩。", col: "write a curvilinear mask／curvilinear mask rules", ex: "The authors argue that a curvilinear mask should be easier to manufacture consistently, since it avoids the sharp corners that no writer can faithfully reproduce.", exZh: "作者主張曲線光罩應該更容易穩定製作，因為它避開了任何寫入機都無法忠實重現的銳角。", core: true },
    { en: "mask 3D effect", m: "/mæsk ˌθriː ˈdiː ɪˈfɛkt/", say: "mask three D effect", zh: "光罩三維效應", d: "光罩吸收層有厚度，斜射光造成陰影、焦點偏移與相位誤差。", col: "mitigate mask 3D effects／mask 3D effects through pitch", ex: "A thinner absorber is expected to weaken the mask 3D effect, but it also leaks more background light and may therefore lower the image contrast.", exZh: "較薄的吸收層預期能減弱光罩三維效應，但也會漏出更多背景光，因此可能降低影像對比。", core: true },
    { en: "metal oxide resist", m: "/ˈmɛtəl ˈɑksaɪd rɪˈzɪst/", zh: "金屬氧化物光阻", d: "含錫等金屬的無機光阻，EUV 吸收較強、膜可以較薄。", col: "spin-on metal oxide resist／metal oxide resist sensitivity", ex: "The metal oxide resist absorbed roughly twice as much EUV light per unit thickness, yet its sensitivity drifted with the delay between exposure and baking.", exZh: "這種金屬氧化物光阻每單位厚度吸收的 EUV 光約為兩倍，但它的感度會隨曝光到烘烤的等待時間漂移。", core: true },
    { en: "dose-to-size", m: "/ˌdoʊs tə ˈsaɪz/", zh: "達標劑量", d: "讓印出的關鍵尺寸等於目標值所需的曝光劑量。", col: "measure the dose-to-size／a low dose-to-size", ex: "Lowering the dose-to-size improves scanner throughput, but any comparison between resists is misleading unless roughness and failure rate are reported at the same pitch.", exZh: "降低達標劑量可以提高曝光機產能，但除非在相同節距下一併回報粗糙度與失效率，否則光阻之間的比較會誤導人。", core: true },
    { en: "source-mask optimization", m: "/sɔrs mæsk ˌɑptəməˈzeɪʃən/", zh: "光源光罩協同最佳化", d: "同時調整照明形狀與光罩圖形以擴大製程窗口，縮寫 SMO。", col: "run source-mask optimization／a source-mask optimization flow", ex: "Source-mask optimization was performed on twelve critical clips, so its conclusions may not hold for layouts that were not represented in that training set.", exZh: "光源光罩協同最佳化只在 12 個關鍵片段上執行，因此結論可能不適用於訓練集沒有涵蓋的布局。", core: true },
    { en: "contrast loss", m: "/ˈkɑntræst lɔs/", zh: "對比流失", d: "亮區與暗區的光強差距變小，邊緣位置更容易受雜訊影響。", col: "contrast loss at tight pitch／recover contrast loss", ex: "The observed contrast loss is likely due to the lateral shift between images formed by opposite illumination poles, although stage vibration cannot be fully excluded.", exZh: "觀察到的對比流失，很可能來自相對照明極所成影像的側向位移，但不能完全排除載台振動。", core: true },
    { en: "directed self-assembly", m: "/dəˈrɛktɪd ˌsɛlf əˈsɛmbli/", zh: "導向自組裝", d: "以預先圖形引導嵌段共聚物排列成規則圖形，縮寫 DSA。", col: "directed self-assembly of block copolymers／pattern rectification by directed self-assembly", ex: "Directed self-assembly may smooth the lines printed by EUV, but it cannot restore a design with arbitrary pitches because the polymer sets its own period.", exZh: "導向自組裝或許能讓 EUV 印出的線條更平滑，但無法還原任意節距的設計，因為週期由聚合物自己決定。", core: true },
    { en: "stitching", m: "/ˈstɪtʃɪŋ/", zh: "拼接", d: "把兩次半場曝光的圖形在邊界精確接起來，形成較大的晶粒。", col: "field stitching／a stitching boundary", ex: "For dies larger than the half field, stitching requires that both exposures agree within a few nanometers wherever a wire crosses the shared boundary.", exZh: "對大於半場的晶粒，只要有導線跨過共用邊界，拼接就要求兩次曝光的誤差在幾奈米以內。", core: true },
    { en: "half-field", m: "/ˈhæf fiːld/", zh: "半場", d: "High-NA 的曝光場，26 mm × 16.5 mm，為一般場的一半。", col: "a half-field exposure／half-field layout", ex: "Moving to a half-field layout doubles the number of exposures per wafer, so stage acceleration becomes a major lever for keeping throughput at an acceptable level.", exZh: "改用半場布局會讓每片晶圓的曝光次數加倍，因此載台加速度成為維持產能的主要手段。" },
    { en: "central obscuration", m: "/ˈsɛntrəl ˌɑbskjəˈreɪʃən/", zh: "中央遮蔽", d: "投影鏡中央開孔，使光瞳中心的光無法通過。", col: "a central obscuration in the pupil／the effect of central obscuration", ex: "The central obscuration blocks part of the diffracted light at certain pitches, which means that image quality does not improve uniformly across all layouts.", exZh: "中央遮蔽在某些節距會擋掉部分繞射光，也就是說影像品質並不會在所有布局上一致改善。" },
    { en: "illumination pupil", m: "/ɪˌluːməˈneɪʃən ˈpjuːpəl/", zh: "照明光瞳", d: "照明光在角度空間的分布形狀，例如雙極或四極。", col: "optimize the illumination pupil／a dipole illumination pupil", ex: "We selected a dipole illumination pupil for the vertical lines and accepted that horizontal features on the same layer would print with a much smaller window.", exZh: "我們為垂直線選用雙極照明光瞳，並接受同一層的水平圖形會有小得多的製程窗口。" },
    { en: "multilayer mirror", m: "/ˈmʌltiˌleɪɚ ˈmɪrɚ/", zh: "多層膜反射鏡", d: "由約 40 對以上鉬／矽薄膜疊成的 EUV 反射鏡。", col: "a molybdenum/silicon multilayer mirror／multilayer mirror reflectivity", ex: "Since each multilayer mirror absorbs roughly a third of the incident EUV light, removing even one reflection from the optical path has a measurable effect on throughput.", exZh: "每面多層膜反射鏡約吸收三分之一的入射 EUV 光，因此光路中即使只少一次反射，對產能也有可量測的影響。" },
    { en: "mask absorber", m: "/mæsk əbˈzɔrbɚ/", zh: "光罩吸收層", d: "光罩上吸收 EUV 的圖形層，常用鉭基材料。", col: "a tantalum-based mask absorber／mask absorber thickness", ex: "Replacing the tantalum-based mask absorber appears promising in simulation; however, etch, cleaning, and repair processes for the alternative material still need to be qualified.", exZh: "以其他材料取代鉭基光罩吸收層在模擬中看來有潛力，但替代材料的蝕刻、清洗與修補製程仍須驗證。" },
    { en: "microbridge", m: "/ˈmaɪkroʊˌbrɪdʒ/", zh: "微橋接", d: "相鄰線條之間殘留的細小連接，可能造成短路。", col: "microbridge density／a microbridge defect", ex: "After the dose was increased, the microbridge density fell by an order of magnitude, whereas the number of broken lines rose slightly at the same pitch.", exZh: "劑量提高後，微橋接密度降低一個數量級，但相同節距下的斷線數略為增加。" },
    { en: "resist blur", m: "/rɪˈzɪst blɝː/", zh: "光阻模糊", d: "電子與化學反應擴散，使光阻內的影像比光學影像模糊。", col: "a resist blur of several nanometers／reduce resist blur", ex: "Assuming a Gaussian resist blur is convenient, but the assumption may break down when the blur length becomes comparable to the half pitch being printed.", exZh: "假設光阻模糊是高斯分布很方便，但當模糊長度接近所印的半節距時，這個假設可能不成立。" },
    { en: "secondary electron", m: "/ˈsɛkənˌdɛri ɪˈlɛktrɑn/", zh: "二次電子", d: "EUV 光子打出的電子再激發的低能電子，引發光阻反應。", col: "secondary electron yield／secondary electron range", ex: "Most of the chemistry in an EUV resist is triggered by secondary electron emission rather than by the photon itself, which adds another source of randomness.", exZh: "EUV 光阻中的化學反應大多由二次電子發射引發，而不是光子本身，這又多了一個隨機來源。" },
    { en: "process variation band", m: "/ˈprɑsɛs ˌvɛriˈeɪʃən bænd/", zh: "製程變異帶", d: "在劑量、焦點等變動下，圖形邊緣可能出現的範圍。", col: "a narrow process variation band／simulate the process variation band", ex: "The process variation band shrank from five to three nanometers in simulation, but this figure excludes stochastic effects and should not be quoted as total variability.", exZh: "模擬中的製程變異帶從 5 nm 縮小到 3 nm，但這個數字不含隨機效應，不應拿來當作總變異引用。" },
    { en: "multi-beam mask writer", m: "/ˌmʌlti ˈbiːm mæsk ˈraɪtɚ/", zh: "多電子束光罩寫入機", d: "用大量電子束同時逐像素寫光罩，寫入時間幾乎不受圖形複雜度影響。", col: "write plates on a multi-beam mask writer／multi-beam mask writer throughput", ex: "With a multi-beam mask writer, write time depends mainly on the exposed area and dose, so complex curved shapes no longer carry a severe time penalty.", exZh: "使用多電子束光罩寫入機時，寫入時間主要取決於曝寫面積與劑量，所以複雜曲線不再需要付出嚴重的時間代價。" },
    { en: "tin droplet", m: "/tɪn ˈdrɑplət/", zh: "錫滴", d: "EUV 光源中被雷射擊中而成為電漿的微小熔融錫珠。", col: "a tin droplet generator／hit each tin droplet", ex: "The source fires a laser at every tin droplet about fifty thousand times per second, and even brief timing errors reduce the dose delivered to the wafer.", exZh: "光源每秒約五萬次以雷射擊中每顆錫滴，即使短暫的時序誤差也會降低送到晶圓的劑量。" },
    { en: "block copolymer", m: "/blɑk koʊˈpɑlɪmɚ/", zh: "嵌段共聚物", d: "兩種不相容高分子鏈段相連而成，會自行分成規則區域。", col: "a lamellar block copolymer／block copolymer period", ex: "The natural period of the block copolymer matched the guiding pattern to within two percent, which probably explains the low density of dislocations in these samples.", exZh: "這種嵌段共聚物的自然週期與導引圖形相差不到 2%，這很可能說明了樣品中差排密度為什麼低。" }
  ],
  parse: [
    {
      src: "Conference paper（模擬）｜隨機失效的討論段落",
      en: "Our results suggest that the failure rate is governed mainly by the number of absorbed photons, although a contribution from resist inhomogeneity cannot be ruled out because composition was not measured on the same wafers.",
      chunks: [
        { en: "Our results ", zh: "我們的結果", role: "subject" },
        { en: "suggest ", zh: "顯示（證據指向，但未證實）", role: "verb" },
        { en: "that the failure rate is governed mainly by the number of absorbed photons, ", zh: "失效率主要由吸收的光子數決定", role: "object" },
        { en: "although ", zh: "不過", role: "connector" },
        { en: "a contribution from resist inhomogeneity ", zh: "光阻不均勻的貢獻", role: "subject" },
        { en: "cannot be ruled out ", zh: "無法排除", role: "verb" },
        { en: "because composition was not measured on the same wafers.", zh: "因為沒有在同一批晶圓上量測成分", role: "modifier" }
      ],
      zh: "我們的結果顯示，失效率主要由吸收的光子數決定；不過由於沒有在同一批晶圓上量測成分，無法排除光阻不均勻的貢獻。",
      tip: "主張強度分兩層：suggest＋mainly 是中等主張，承認還有次要因素；although 之後主動交代沒做的量測。如果把 suggest 改成 demonstrate，就必須先補上成分量測。"
    },
    {
      src: "Customer letter（模擬）｜回覆 High-NA 導入時程",
      en: "Based on the wafers exposed to date, we expect the half-field process to meet the overlay target for this layer, but we would not yet recommend committing product volume before the stitching data have been independently confirmed.",
      chunks: [
        { en: "Based on the wafers exposed to date, ", zh: "根據目前已曝光的晶圓", role: "modifier" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "expect ", zh: "預期", role: "verb" },
        { en: "the half-field process to meet the overlay target for this layer, ", zh: "半場製程能達到這一層的疊對目標", role: "object" },
        { en: "but ", zh: "但是", role: "connector" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "would not yet recommend ", zh: "還不建議", role: "verb" },
        { en: "committing product volume ", zh: "投入產品量產", role: "object" },
        { en: "before the stitching data have been independently confirmed.", zh: "在拼接數據獲得獨立確認之前", role: "modifier" }
      ],
      zh: "根據目前已曝光的晶圓，我們預期半場製程能達到這一層的疊對目標；但在拼接數據獲得獨立確認之前，我們還不建議投入產品量產。",
      tip: "Based on the wafers exposed to date 把主張限制在現有樣本；expect 是預測，不是保證；would not yet recommend 用 would 和 yet 緩和語氣，同時清楚說出條件：等拼接數據被獨立確認。"
    }
  ],
  dialog: [
    { who: "Leo", en: "Your draft says High-NA solves the missing contact problem. I don't think the data support that.", zh: "你的草稿寫 High-NA 解決了缺孔問題。我不認為數據支持這個說法。" },
    { who: "Mia", en: "The failure count dropped from forty to six on the same layout. Isn't that convincing?", zh: "同一個布局的失效數從 40 個降到 6 個，這樣還不夠有說服力嗎？" },
    { who: "Leo", en: "You also raised the dose by twenty percent. How do you separate dose from contrast?", zh: "你同時把劑量提高了 20%。你怎麼把劑量和對比的影響分開？" },
    { who: "Mia", en: "Fair point. I can rerun both tools at their own dose-to-size and compare stochastic failure at matched dose as well.", zh: "有道理。我可以讓兩台機器各自用自己的達標劑量重跑，另外也在相同劑量下比較隨機失效。" },
    { who: "Leo", en: "Good. And how many contacts did you inspect? Six failures give a very wide confidence interval.", zh: "很好。你檢查了多少個接觸孔？只有 6 個失效，信賴區間會很寬。" },
    { who: "Mia", en: "About two hundred million per condition. I'll report the interval, not just the ratio.", zh: "每個條件約兩億個。我會寫出區間，不只寫倍數。" },
    { who: "Leo", en: "What about the metal oxide resist? The customer will ask whether the gain comes from the resist or the optics.", zh: "金屬氧化物光阻呢？客戶會問改善是來自光阻還是光學。" },
    { who: "Mia", en: "The resist was identical in both splits, so I'd say the improvement is probably optical, with contrast loss as the main suspect on the old tool.", zh: "兩組實驗的光阻相同，所以我會說改善很可能來自光學，舊機台的主要嫌疑是對比流失。" },
    { who: "Leo", en: "Then write \"consistent with lower contrast loss.\" We never measured contrast directly.", zh: "那就寫「與對比流失較小的解釋一致」。我們從來沒有直接量測對比。" },
    { who: "Mia", en: "Agreed. I'll also state that stitching and full edge placement error were outside the scope of this study.", zh: "同意。我也會註明拼接和完整的邊緣放置誤差不在這次研究的範圍內。" }
  ],
  drill: [
    { s: "The ____ optics shrink the mask by 4x in one direction and 8x in the other.", a: ["anamorphic"], zh: "變形光學在一個方向縮小 4 倍，另一個方向縮小 8 倍。", hint: "形容詞，字根 morph 是「形狀」" },
    { s: "A missing contact with no particle and no mask defect may be a ____ failure.", a: ["stochastic", "random"], zh: "既沒有微粒也沒有光罩缺陷的缺孔，可能是隨機失效。", hint: "s 開頭，統計學的「隨機」" },
    { s: "Overlay, CD variation, and roughness all add to the edge ____ error.", a: ["placement"], zh: "疊對、線寬變異和粗糙度都會增加邊緣放置誤差。", hint: "EPE 的 P" },
    { s: "____ lithography starts from the target wafer pattern and solves for the mask.", a: ["Inverse"], zh: "反向微影從目標晶圓圖形出發，反解出光罩。", hint: "ILT 的第一個字" },
    { s: "The curved shapes were written on a ____ mask.", a: ["curvilinear"], zh: "這些曲線圖形寫在曲線光罩上。", hint: "curve 加上 linear" },
    { s: "Light hits the reticle at an angle, so a thick absorber casts a ____.", a: ["shadow"], zh: "光斜射在光罩上，所以厚的吸收層會投下陰影。", hint: "太陽斜照時，物體旁邊會出現的暗區" },
    { s: "The energy needed to print the target CD is called the dose-to-____.", a: ["size"], zh: "印出目標線寬所需的能量，叫做達標劑量。", hint: "英文字面是「劑量到尺寸」" },
    { s: "Two half-field exposures must be joined by ____ to form one large die.", a: ["stitching", "field stitching"], zh: "兩次半場曝光必須經由拼接才能形成一顆大晶粒。", hint: "原本是縫紉用語" },
    { s: "If the image has low ____, small dose errors move the edge a lot.", a: ["contrast"], zh: "如果影像對比低，小小的劑量誤差就會讓邊緣移動很多。", hint: "亮暗差距" },
    { s: "The result is ____ with photon noise, but it does not prove that photon noise is the cause.", a: ["consistent", "compatible"], zh: "這個結果與光子雜訊的解釋一致，但不能證明光子雜訊就是原因。", hint: "論文常用：be ____ with" }
  ],
  practice: {
    intro: "某一層要在 0.55 NA、波長 13.5 nm 的機台上曝光。以下的 $k_1$、劑量與吸收率都是練習用數字，不代表任何公司的製程條件。",
    items: [
      { q: "取 $k_1=0.33$，可印的最小半節距是多少 nm？", a: 8.1, tol: 0.05, hint: "用 $\\mathrm{CD}=k_1\\lambda/NA$，λ 用 13.5 nm。", explain: "$\\mathrm{CD}=0.33\\times13.5/0.55=4.455/0.55=8.1$ nm。單次曝光的 $k_1$ 理論下限是 0.25，0.33 已經很接近極限。" },
      { q: "$k_2$ 與波長不變，0.55 NA 的焦深是 0.33 NA 的百分之幾？（單位 %）", a: 36, tol: 0.5, hint: "焦深和 NA 的平方成反比，先算 0.33 除以 0.55。", explain: "$\\mathrm{DOF}\\propto1/NA^2$，比值 $(0.33/0.55)^2=0.6^2=0.36$，剩下 36%。這是小角度近似，用來看趨勢；實際窗口要用完整模擬。" },
      { q: "劑量 30 mJ/cm²，一顆 EUV 光子能量 $1.471\\times10^{-17}$ J。平均每 nm² 有幾顆入射光子？", a: 20.4, tol: 0.2, hint: "先算每 cm² 的光子數，再用 1 cm² 等於 $10^{14}$ nm² 換算。", explain: "$30\\times10^{-3}/(1.471\\times10^{-17})=2.04\\times10^{15}$ 顆／cm²，除以 $10^{14}$，得 20.4 顆／nm²。" },
      { q: "承上題，光阻吸收 20% 的光子。在 10 nm × 10 nm 的面積內，吸收光子數的 3σ 相對起伏是多少？（單位 %）", a: 14.9, tol: 0.2, hint: "先算平均吸收幾顆 N，相對標準差是 $1/\\sqrt{N}$，再乘 3。", explain: "$N=20.4\\times100\\times0.20=408$ 顆；$1/\\sqrt{408}=4.95\\%$；3σ 為 $3\\times4.95\\%=14.9\\%$。條件是每顆光子獨立被吸收（Poisson 統計），還沒有加上二次電子與光阻分子的隨機性。" }
    ]
  },
  notes: [
    { h: "尺寸縮四成，焦深少六成", b: R`<p>微影的最小尺寸寫成 $\mathrm{CD}=k_1\lambda/NA$：λ 是波長（EUV 為 13.5 nm），NA 是數值孔徑（沒有單位），$k_1$ 是製程難度係數，單次曝光的理論下限是 0.25。NA 由 0.33 提高到 0.55，在 $k_1$ 相同時尺寸縮小為 60%；ASML 對 0.55 NA 機台標示的解析度是 8 nm。</p><p>代價在焦深。$\mathrm{DOF}=k_2\lambda/NA^2$，同樣條件下只剩 36%。光阻必須更薄，晶圓必須更平。這個式子來自小角度近似，拿來看趨勢可以，不能直接當作製程窗口。</p><p>另一個限制是光很珍貴。光源每秒約五萬次用雷射擊中 <b>tin droplet</b>，把錫變成電漿來發出 EUV；光再經過好幾面 <b>multilayer mirror</b>，每面的反射率理論上限約 75%，連乘下來到達晶圓的只剩一小部分。這是第 4 則隨機失效的背景。</p><p>英文裡 <i>improve resolution</i> 指能印的尺寸變小。不要寫 increase the resolution to 8 nm，讀者會分不清數字是變大還是變小；寫 <i>improve the resolution to 8 nm</i> 比較清楚。</p>` },
    { h: "變形光學：為了角度，犧牲一半的場", b: R`<p>EUV 光罩是反射式，光必須斜射，主光線角為 6°。NA 變大時，光罩端的光錐也變大：在 4 倍縮小下，0.33 NA 的半角約 4.7°，0.55 NA 約 7.9°。後者超過 6°，入射與反射的光錐會重疊；若把主光線角加大到 9°，陰影效應又會嚴重破壞影像。</p><p>解法是 <b>anamorphic optics</b>：只在光傾斜的掃描方向改成縮小 8 倍（半角降到約 3.9°），另一個方向維持 4 倍。6 吋光罩的大小不變，所以掃描方向的場長減半，曝光場由 26 mm × 33 mm 變成 <b>half-field</b> 的 26 mm × 16.5 mm，面積從 858 mm² 降到 429 mm²。</p><p>大於半場的晶粒要用兩張光罩做 <b>stitching</b>，或在布局時避開邊界。另外，投影鏡中央開了孔（<b>central obscuration</b>），用來降低鏡面上的入射角並提高穿透率；代價是某些節距的繞射光會被擋掉，造成與節距有關的對比流失。</p>` },
    { h: "對比怎麼流失：光罩不是一張平面圖", b: R`<p>光罩吸收層的厚度是數十奈米，和 13.5 nm 的波長相比並不薄。斜射光照上去會有陰影，水平線與垂直線印出的尺寸不同，最佳焦點還會隨節距移動，這些合稱 <b>mask 3D effect</b>。</p><p><b>contrast loss</b> 的一個主要機制是：雙極照明的左右兩極各自成像，但兩個影像的位置略有偏移，相加之後亮暗差距變小。選擇 <b>illumination pupil</b> 的形狀，或改用折射率與吸收率不同的 <b>mask absorber</b>，都是在處理這件事。</p><p>常見誤解是「NA 變大，對比一定變差」。相反地，在同一個節距下，較大的 NA 收得到更多繞射光；ASML 的說法是 0.55 NA 系統比 0.33 NA 系統多 40% 的成像對比。會變差的是接近新極限的那些節距。</p>` },
    { h: "隨機失效：光子數決定的底線", b: R`<p>EUV 光子能量約 92 eV，是 193 nm 光子的 14.3 倍，所以相同劑量下光子少 14.3 倍。光子到達是獨立事件，某面積內吸收的光子數 N 服從 Poisson 分布，相對起伏為 $\sigma_N/N=1/\sqrt{N}$。劑量加倍，起伏只降為 $1/\sqrt{2}$，也就是減少約 29%，不是減半。</p><p>起伏大到讓局部影像越過臨界值，就出現 <b>microbridge</b>、斷線、缺孔或相鄰孔合併，稱為 <b>stochastic failure</b>。重點在數量：一層若有 $10^{10}$ 個接觸孔，每孔失效率 $10^{-10}$，平均就會壞 1 個，整層全好的機率只有約 37%（假設各孔獨立）。</p><p>適用邊界：$1/\sqrt{N}$ 只算光子，還要加上二次電子、光阻分子分布與顯影。imec 的量測顯示失效機率隨線寬變化非常陡，過小與過大各有一道「懸崖」，有些情況還會停在一個不為零的底線。所以不能只量線寬的 σ，再用高斯分布外推到 $10^{-10}$。</p>` },
    { h: "光阻：吸收、模糊與達標劑量的取捨", b: R`<p>EUV 光子被吸收後打出光電子，再產生一連串 <b>secondary electron</b>，真正引發化學反應的多半是它們。電子會走幾奈米，加上化學擴散，形成 <b>resist blur</b>。模糊可以平均掉一些雜訊，卻也會抹平影像，因此有最佳值，不是越小越好。</p><p><b>metal oxide resist</b> 含有吸收 EUV 較強的金屬。Fallica 等人的量測中，含錫光阻的線性吸收係數約 11–14.7 µm⁻¹，是傳統有機光阻的兩到三倍。相同膜厚能吸收更多光子，也就能做得更薄，配合縮小的焦深。</p><p><b>dose-to-size</b> 是把線寬印到目標值所需的劑量，越低，產能越高。但兩支光阻若只比較這個數字，不看粗糙度與失效率，結論沒有意義：低劑量往往只是把成本轉移到隨機缺陷。</p>` },
    { h: "計算微影：把光罩當成未知數來解", b: R`<table><tr><th>方法</th><th>調整什麼</th><th>限制</th></tr><tr><td>OPC</td><td>依規則或模型移動圖形邊緣</td><td>形狀受限於初始布局</td></tr><tr><td>source-mask optimization</td><td>照明光瞳與光罩一起調整</td><td>只對選中的關鍵片段最佳化</td></tr><tr><td>inverse lithography</td><td>由目標圖形反推整張光罩</td><td>計算量大，結果常是曲線</td></tr></table><p>反推出來的最佳光罩通常是曲線。過去用可變矩形電子束寫光罩，曲線要拆成大量小矩形，寫入時間很長。<b>multi-beam mask writer</b> 逐像素寫入，時間幾乎不受圖形複雜度影響，<b>curvilinear mask</b> 才變得實際。</p><p>判斷成效時看 <b>process variation band</b>：在劑量與焦點變動下，邊緣會落在多寬的範圍。它是模型算出來的，通常不含隨機效應，引用時要寫清楚。</p><p>晶圓端的總帳是 <b>edge placement error</b>。只看單層的一個邊，若各項獨立：$\mathrm{EPE}=\sqrt{\mathrm{OVL}^2+(\mathrm{CDU}/2)^2+\mathrm{LER}^2}$（都用 3σ）。線寬誤差由兩個邊分攤，所以除以 2。以練習用數字 1.5、1.2、1.5 nm 代入，得 2.2 nm。這是教學用的簡化式，各公司的預算表會再加上系統項。</p>` },
    { h: "導入狀態：同一項技術，三種選擇", b: R`<table><tr><th>公司</th><th>公開資訊（截至 2026 年 12 月查閱）</th></tr><tr><td>Intel</td><td>2026 年 9 月宣布已用 High-NA 處理超過 100 萬片晶圓（含機台測試、研發與選定層量產）；量產用在 Intel 18A 的部分 Core Ultra Series 3 處理器</td></tr><tr><td>台積電</td><td>2026 年 4 月的報導指出，預定 2029 年的 A13、A12 預期不需要 High-NA</td></tr><tr><td>三星</td><td>2026 年 9 月宣布計畫在 2028 年前把 High-NA 用於 DRAM 量產；邏輯代工的量產導入尚未確認</td></tr><tr><td>SK 海力士</td><td>2025 年 9 月在利川 M16 廠裝設 EXE:5200B</td></tr></table><p>「用於選定層」不等於「整顆晶片都用」，「已裝機」也不等於「已量產」。各家的差別主要在成本與成熟度的判斷：半場、拼接與機台價格，要和 0.33 NA 多次曝光的成本相比。</p><p>另一條補充路線是 <b>directed self-assembly</b>。對稱的 <b>block copolymer</b> 在 $\chi N$ 大於約 10.5 時會分成層狀區域（χ 是兩鏈段的不相容程度，N 是聚合度；這是平均場理論的結果），可用來修整 EUV 印出的粗糙線條。它的週期由分子長度決定，適合規則圖形，不能取代曝光。</p>` },
    { h: "英文用法：讓動詞配得上證據", b: R`<table><tr><th>寫法</th><th>需要的證據</th></tr><tr><td><i>We demonstrate that …</i></td><td>直接量測，而且有對照組</td></tr><tr><td><i>The data suggest that …</i></td><td>趨勢一致，但還有其他解釋</td></tr><tr><td><i>… is consistent with …</i></td><td>不矛盾而已，是最弱的支持</td></tr><tr><td><i>… is likely due to …</i></td><td>有機制與部分佐證</td></tr><tr><td><i>… is expected to …</i></td><td>預測或規劃，還沒有發生</td></tr></table><p>談失效率時要交代分母：<i>zero failures in 10 million contacts</i> 不等於 <i>failure-free</i>。沒看到失效時，95% 信賴上限約為 3／N，也就是約 $3\times10^{-7}$，離 $10^{-10}$ 還很遠。</p><p>易混淆：<b>stochastic</b>（隨機，來自機率過程）與 <b>systematic</b>（系統性，每次在同一處發生）。缺陷若總是出現在相同布局，先查光罩與 OPC，不要急著說 stochastic。</p><p>寫產業現況時也一樣：<i>has been used on select layers</i> 是已發生的事實，<i>plans to introduce</i> 是計畫，兩者不可互換，並且要附上年月。</p>` }
  ],
  quiz: [
    { q: "Why does a 0.55 NA EUV scanner use 8x reduction in the scan direction?", o: ["To double the exposure field on the wafer", "To make the mask smaller and cheaper to write", "To keep the angles at the reflective mask small enough", "To increase the depth of focus back to its old value"], a: 2, w: "NA 變大後，若維持 4 倍縮小，光罩端的入射與反射光錐會重疊；在傾斜方向改成 8 倍，角度就降下來。代價是場長減半。" },
    { q: "劑量從 30 提高到 60 mJ/cm²，其他條件不變。吸收光子數的相對起伏會怎麼變？", o: ["約為原來的 71%", "約為原來的 50%", "約為原來的 25%", "不變，因為光阻相同"], a: 0, w: "光子數加倍，相對起伏依 $1/\\sqrt{N}$ 變為 $1/\\sqrt{2}=0.71$ 倍。" },
    { q: "Which statement about a half-field is correct?", o: ["It halves the wafer diameter that can be exposed.", "It measures 26 mm by 16.5 mm at the wafer.", "It is caused by the central obscuration of the mirrors.", "It only applies to memory products with small dies."], a: 1, w: "半場是晶圓端 26 mm × 16.5 mm，來自掃描方向 8 倍縮小與 6 吋光罩大小不變，和中央遮蔽、產品種類無關。" },
    { q: "同一批晶圓，缺孔每次都出現在相同的布局位置。最合理的第一個判斷是什麼？", o: ["典型的光子雜訊，應提高劑量", "二次電子模糊過大，應換光阻", "光源錫滴不穩，應檢查光源", "偏系統性，先查光罩與 OPC"], a: 3, w: "隨機失效的位置每次不同；固定在相同布局重複出現，代表系統性原因，先查光罩缺陷、OPC 與製程窗口。" },
    { q: "\"The improvement is consistent with lower contrast loss.\" What does this sentence claim?", o: ["Contrast was measured directly and it improved.", "Contrast loss has been excluded as an explanation.", "The data do not contradict this explanation.", "Lower contrast loss is the only possible cause."], a: 2, w: "consistent with 只表示「不矛盾」，是很弱的支持。沒有說已經量測，也沒有排除其他原因。" },
    { q: "為什麼多電子束光罩寫入機讓曲線光罩變得實際？", o: ["它的寫入時間幾乎不隨圖形複雜度增加", "它可以直接在晶圓上曝光，不需要光罩", "它的電子束比較粗，可以把直角磨圓", "它用 EUV 光寫光罩，所以解析度較高"], a: 0, w: "可變矩形電子束要把曲線拆成大量矩形，時間隨圖形變長；多電子束逐像素寫入，時間主要由面積與劑量決定。" },
    { q: "A test shows zero failures in 10 million contacts. What can you safely write?", o: ["The process is free of stochastic failures.", "The failure rate is below one in ten billion.", "The failure rate must be exactly zero at this dose.", "The failure rate is probably below about 3 in 10 million."], a: 3, w: "零失效時，95% 信賴上限約為 3／N，也就是 $3\\times10^{-7}$。樣本只有一千萬個，不能宣稱到百億分之一。" },
    { q: "導向自組裝為什麼不能單獨取代 EUV 曝光？", o: ["它的線條一定比 EUV 印的更粗糙", "圖形週期由聚合物決定，仍需導引圖形", "嵌段共聚物無法在晶圓上塗布", "它只能在 193 nm 的光源下反應"], a: 1, w: "嵌段共聚物的週期由分子長度決定，只適合規則圖形，而且需要先有導引圖形來定位，所以是補充而不是取代。" }
  ],
  next: "圖形印得出來，還要設計用得上。下一集談 DTCO：標準單元的高度、時序與電壓降，怎麼和製程一起決定。",
  refs: [
    { t: "Carl Zeiss SMT（Heil et al.）2015 EUVL Symposium：變形光學、半場 26 × 16.5 mm、中央遮蔽與對比流失", url: "https://euvlsymposium.lbl.gov/pdf/2015/Oral_Wednesday/Session9_EUV%20Lithography%20Extendibility/S9.2_Heil.pdf" },
    { t: "Erdmann et al., Adv. Opt. Technol. 2017：光罩三維效應、6° 主光線角、對比流失與變形系統", url: "https://frontiersin.org/journals/advanced-optical-technologies/articles/10.1515/aot-2017-0019/full" },
    { t: "ASML TWINSCAN EXE:5000 產品頁（NA 0.55、解析度 8 nm、對比多 40%，2026 年查閱）", url: "https://www.asml.com/en/products/euv-lithography-systems/twinscan-exe-5000" },
    { t: "imec magazine 2019：EUV 隨機失效的「懸崖」、失效類型與底線", url: "https://imec-int.com/en/imec-magazine/imec-magazine-july-2019/euv-lithography-sailing-along-the-stochastic-cliffs" },
    { t: "Fallica et al., SPIE 2017：含錫、鋯、鉿光阻的 EUV 線性吸收係數", url: "https://pure.uva.nl/ws/files/22045144/Absorption.pdf" },
    { t: "Semiconductor Engineering 2017：邊緣放置誤差的定義與組成", url: "https://semiengineering.com/patterning-problems-pile-up" },
    { t: "IMS Nanofabrication 產品頁（多電子束光罩寫入機與曲線 ILT，2026 年查閱）", url: "https://www.ims.co.at/en/products/" },
    { t: "Intel／ASML 新聞稿 2026 年 9 月 8 日：High-NA 處理超過 100 萬片晶圓、用於 18A 選定層", url: "https://www.intc.com/news-events/press-releases/detail/1781/intel-foundry-and-asml-collaborate-to-accelerate-industry-readiness-for-high-na-euv" },
    { t: "TrendForce 2026 年 4 月 23 日：台積電 A13、A12 預期不需要 High-NA", url: "https://www.trendforce.com/news/2026/04/23/news-tsmc-unveils-latest-roadmap-a12-a13-set-for-2029-without-high-na-euv-a16-volume-production-delayed-to-2027/" },
    { t: "TrendForce 2026 年 7 月 17 日：三星 High-NA 裝機與代工量產狀態", url: "https://www.trendforce.com/news/2026/07/17/news-samsung-reportedly-holds-back-high-na-euv-mass-production-to-contain-costs-ahead-of-foundry-turnaround/" },
    { t: "Samsung Newsroom 2026 年 9 月 8 日：與 ASML 合作，2028 年前把 High-NA 用於 DRAM 量產", url: "https://news.samsung.com/global/samsung-electronics-and-asml-expand-strategic-collaboration-for-next-generation-semiconductor-manufacturing" },
    { t: "TrendForce 2025 年 9 月 3 日：SK 海力士 M16 廠裝設 EXE:5200B", url: "https://www.trendforce.com/news/2025/09/03/news-sk-hynix-leads-the-pack-to-introduce-asmls-high-na-euv-system-for-memory-production/" },
    { t: "Wikipedia: Extreme ultraviolet lithography（錫滴頻率、多層膜與光子能量，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Extreme_ultraviolet_lithography" },
    { t: "Wikipedia: Copolymer（嵌段共聚物相分離條件 χN > 10.5，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Copolymer" }
  ]
},
// ---------------------------------------------------------- p06
{
  no: 6, id: "p06", phase: 3, tier: "設計｜和製程一起算帳",
  title: "設計與製程協同最佳化",
  hook: "電晶體變快 10%，晶片卻沒有變快。是電晶體的錯、導線的錯，還是餘裕留太多？",
  goals: [
    "能用軌數與節距算出標準單元面積，並說明縮減軌數要付出什麼代價",
    "能寫出 setup 與 hold 的檢查式，判斷時脈偏移的方向，並算出 slack 與 IR drop",
    "能用英文說出 PPA 改善的比較基準與限定條件，不把模擬結果講成矽晶片實測"
  ],
  tags: "DTCO、PPA、標準單元、軌高、時序收斂、IR drop、自熱、設計餘裕",
  formula: R`\begin{aligned}S_{\mathrm{setup}}&=T+t_{\mathrm{skew}}-t_u-(t_{cq}+t_{\mathrm{logic}}+t_{su})_{\max}\\ S_{\mathrm{hold}}&=(t_{cq}+t_{\mathrm{logic}})_{\min}-t_h-t_{\mathrm{skew}}-t_u\end{aligned}`,
  pre: [
    { q: "把時脈放慢，可以修好 hold violation 嗎？", a: "不行。hold 檢查比較的是同一個時脈邊緣，檢查式裡沒有週期 T，要靠在短路徑加延遲或減少時脈偏移來修。" },
    { q: "標準單元「6-track」的 track 指什麼？", a: "水平金屬導線的軌道。單元高度等於軌數乘以金屬節距，例如 6 軌 × 24 nm 等於 144 nm（練習用數字）。" },
    { q: "「15% faster」這句話少了什麼資訊？", a: "少了比較基準與條件：和哪一代比、是同功耗還是同漏電、在哪個電壓、是模擬還是矽晶片實測。" }
  ],
  terms: [
    { en: "design-technology co-optimization", m: "/dɪˈzaɪn tɛkˈnɑlədʒi koʊ ˌɑptəməˈzeɪʃən/", zh: "設計與製程協同最佳化", d: "設計規則、單元架構與製程同時調整以改善整體 PPA，縮寫 DTCO。", col: "a DTCO study／design-technology co-optimization loop", ex: "The density gain reported here comes largely from design-technology co-optimization, since the metal pitch itself was reduced by only a few percent between the two generations.", exZh: "這裡回報的密度提升大多來自設計與製程協同最佳化，因為兩代之間金屬節距本身只縮小了幾個百分點。", core: true },
    { en: "power performance area", m: "/ˈpaʊɚ pɚˈfɔrməns ˈɛriə/", zh: "功耗、效能與面積", d: "比較製程與設計的三個指標，縮寫 PPA，常再加上成本。", col: "power performance area targets／a PPA trade-off", ex: "Any power performance area claim should state the reference node, the supply voltage, and whether the numbers were simulated or measured on silicon.", exZh: "任何功耗、效能與面積的宣稱，都應說明參考節點、供應電壓，以及數字是模擬還是在矽晶片上量測。", core: true },
    { en: "standard cell", m: "/ˈstændɚd sɛl/", zh: "標準單元", d: "預先設計好、高度一致的邏輯電路積木，例如反相器與 NAND。", col: "a standard cell library／standard cell height", ex: "We evaluated four versions of the standard cell library and found that the smallest cells did not always produce the smallest block after routing.", exZh: "我們評估了四個版本的標準單元庫，發現最小的單元在繞線之後，並不總是產生最小的區塊。", core: true },
    { en: "track height", m: "/træk haɪt/", zh: "軌高", d: "以水平金屬軌數表示的標準單元高度，例如 6T、5T。", col: "reduce the track height／a five-track cell", ex: "Reducing the track height from six to five leaves fewer routing resources inside each cell, so the block-level gain is usually smaller than the cell-level gain.", exZh: "把軌高從 6 軌減為 5 軌，每個單元內部的繞線資源變少，因此區塊層級的效益通常小於單元層級。", core: true },
    { en: "compact model", m: "/ˈkɑmpækt ˈmɑdəl/", zh: "精簡模型", d: "以解析式描述元件電性、供電路模擬使用的模型。", col: "a compact model for circuit simulation／extract a compact model", ex: "The compact model reproduces the measured drain current within three percent, but it has not been validated for the low-temperature range the customer is asking about.", exZh: "這個精簡模型能在 3% 以內重現量測的汲極電流，但在客戶詢問的低溫範圍還沒有經過驗證。", core: true },
    { en: "process design kit", m: "/ˈprɑsɛs dɪˈzaɪn kɪt/", zh: "製程設計套件", d: "晶圓廠提供的模型、規則與元件庫檔案，縮寫 PDK。", col: "release a process design kit／PDK version 0.9", ex: "Results obtained with an early process design kit should be treated as provisional, because both the rules and the device targets may still change before release.", exZh: "用早期製程設計套件得到的結果應視為暫定，因為正式釋出前規則與元件目標都可能變動。", core: true },
    { en: "parasitic extraction", m: "/ˌpærəˈsɪtɪk ɪkˈstrækʃən/", zh: "寄生參數萃取", d: "由布局計算導線與接觸的寄生電阻、電容。", col: "run parasitic extraction／post-layout parasitic extraction", ex: "Once parasitic extraction was included, the simulated speed advantage dropped by half, suggesting that contact resistance rather than channel mobility limits this cell.", exZh: "納入寄生參數萃取之後，模擬的速度優勢少了一半，顯示限制這個單元的是接觸電阻，而不是通道遷移率。", core: true },
    { en: "process corner", m: "/ˈprɑsɛs ˈkɔrnɚ/", zh: "製程角", d: "製程偏移的幾種代表組合，例如 SS、FF、TT。", col: "the slow process corner／sign off at every process corner", ex: "The design passes at the typical process corner; nevertheless, we recommend delaying tape-out until the slow, low-voltage condition has been simulated with extracted wires.", exZh: "這個設計在典型製程角通過；儘管如此，我們仍建議延後下線，等到以萃取後的導線模擬過慢角、低電壓的條件。", core: true },
    { en: "timing closure", m: "/ˈtaɪmɪŋ ˈkloʊʒɚ/", zh: "時序收斂", d: "反覆修改設計，直到所有路徑都符合時序要求。", col: "achieve timing closure／a timing closure problem", ex: "The team reached timing closure only after removing excess margin, which raises a fair question about how much of the original guard band was justified.", exZh: "團隊是在拿掉多餘的餘裕之後才達成時序收斂，這也讓人合理質疑原本的保護帶有多少是必要的。", core: true },
    { en: "IR drop", m: "/ˌaɪ ˈɑr drɑp/", zh: "電壓降", d: "電流流過供電網路電阻造成的電壓損失。", col: "static IR drop／dynamic IR drop", ex: "Static analysis showed an acceptable IR drop, whereas the dynamic simulation revealed a much deeper local dip when neighboring blocks switched in the same cycle.", exZh: "靜態分析顯示電壓降可以接受，但動態模擬顯示，當相鄰區塊在同一週期切換時，局部電壓會下陷得深得多。", core: true },
    { en: "self-heating", m: "/ˌsɛlf ˈhiːtɪŋ/", zh: "自熱", d: "元件自身功耗造成的升溫，窄小通道的散熱路徑較差。", col: "self-heating in nanosheet devices／self-heating effect", ex: "Because pulsed measurements are too short for the channel to warm up, the difference between pulsed and steady-state current gives an indirect estimate of self-heating.", exZh: "脈衝量測時間太短，通道來不及升溫，因此脈衝與穩態電流的差異可以間接估計自熱。", core: true },
    { en: "design margin", m: "/dɪˈzaɪn ˈmɑrdʒɪn/", zh: "設計餘裕", d: "為變異、老化與模型誤差預留的安全空間。", col: "add design margin／excess design margin", ex: "Stacking a worst-case value for every effect produces a design margin that is safe but probably unrealistic, because these extremes rarely occur at the same time.", exZh: "把每個效應的最壞值全部疊加，得到的設計餘裕很安全，但可能不切實際，因為這些極端很少同時發生。", core: true },
    { en: "netlist", m: "/ˈnɛtˌlɪst/", zh: "網表", d: "列出元件與連接關係的電路描述檔。", col: "a post-layout netlist／extract a netlist", ex: "Unless stated otherwise, all delays in this report were simulated from the post-layout netlist, so they should not be compared directly with earlier schematic-level estimates.", exZh: "除非另有說明，本報告的延遲都由布局後網表模擬得到，因此不應與先前電路圖階段的估計直接比較。" },
    { en: "place and route", m: "/pleɪs ænd raʊt/", zh: "擺置與繞線", d: "把單元放到定位並自動連線的實體設計步驟。", col: "a place and route tool／after place and route", ex: "We repeated place and route with ten different seeds, and the spread in block area was comparable to the improvement claimed for the new cell architecture.", exZh: "我們用 10 個不同的亂數種子重跑擺置與繞線，區塊面積的離散程度和新單元架構宣稱的改善幅度差不多。" },
    { en: "static timing analysis", m: "/ˈstætɪk ˈtaɪmɪŋ əˈnæləsɪs/", zh: "靜態時序分析", d: "不跑輸入向量，直接計算所有路徑延遲的時序檢查，縮寫 STA。", col: "run static timing analysis／sign off with static timing analysis", ex: "Static timing analysis covers every path without test vectors, but it cannot tell us whether a reported path would ever be exercised in real operation.", exZh: "靜態時序分析不需要測試向量就能涵蓋每一條路徑，但它無法告訴我們報告中的路徑在實際運作中是否真的會被用到。" },
    { en: "critical path", m: "/ˈkrɪtɪkəl pæθ/", zh: "關鍵路徑", d: "延遲最長、決定最高時脈頻率的路徑。", col: "shorten the critical path／the critical path delay", ex: "After the critical path was fixed, another path with almost the same delay took its place, so the net frequency gain was less than two percent.", exZh: "修好關鍵路徑之後，另一條延遲幾乎相同的路徑取而代之，因此淨頻率提升不到 2%。" },
    { en: "setup time", m: "/ˈsɛtˌʌp taɪm/", zh: "建立時間", d: "時脈邊緣之前，資料必須先保持穩定的最短時間。", col: "meet the setup time／a setup time violation", ex: "Lowering the supply voltage increases both logic delay and setup time, so the maximum frequency falls faster than a simple gate-delay estimate would suggest.", exZh: "降低供應電壓會同時增加邏輯延遲與建立時間，因此最高頻率下降得比單純用閘延遲估計的更快。" },
    { en: "hold violation", m: "/hoʊld ˌvaɪəˈleɪʃən/", zh: "保持時間違規", d: "新資料太早到達，蓋掉同一時脈邊緣正要存入的舊資料。", col: "fix a hold violation／a hold violation on a short path", ex: "Unlike a setup failure, a hold violation cannot be avoided by slowing the clock, which is why we treat even marginal cases as blocking issues.", exZh: "和建立時間失效不同，保持時間違規無法靠放慢時脈避開，因此即使只差一點，我們也視為必須先解決的問題。" },
    { en: "pin access", m: "/pɪn ˈæksɛs/", zh: "接腳可及性", d: "繞線能不能順利接到單元輸入輸出接腳的難易程度。", col: "limited pin access／improve pin access", ex: "The router left many cells unconnected in dense regions, which indicates that pin access, not cell area, has become the bottleneck for this architecture.", exZh: "繞線工具在密集區留下許多未連接的單元，顯示這個架構的瓶頸已經是接腳可及性，而不是單元面積。" },
    { en: "layout versus schematic", m: "/ˈleɪˌaʊt ˈvɝːsəs skiːˈmætɪk/", zh: "布局與電路圖比對", d: "確認布局的連接與電路圖一致的檢查，縮寫 LVS。", col: "a layout versus schematic check／LVS clean", ex: "A clean layout versus schematic result confirms connectivity only; it says nothing about whether the wires are wide enough to carry the expected current.", exZh: "布局與電路圖比對無誤，只能確認連接關係正確，並不表示導線寬到足以承受預期的電流。" },
    { en: "design rule check", m: "/dɪˈzaɪn ruːl tʃɛk/", zh: "設計規則檢查", d: "確認布局符合線寬、間距等製程限制的檢查，縮寫 DRC。", col: "a design rule check violation／pass the design rule check", ex: "Passing the design rule check is necessary but not sufficient, since several yield-limiting patterns found on silicon were fully compliant with the released rules.", exZh: "通過設計規則檢查是必要條件而非充分條件，因為矽晶片上找到的幾個限制良率的圖形，都完全符合已釋出的規則。" },
    { en: "Monte Carlo simulation", m: "/ˌmɑnti ˈkɑrloʊ ˌsɪmjəˈleɪʃən/", zh: "蒙地卡羅模擬", d: "依機率分布隨機抽樣參數、重複模擬以估計分布的方法。", col: "run a Monte Carlo simulation／one thousand Monte Carlo samples", ex: "One thousand Monte Carlo simulation samples can estimate the standard deviation well, but they cannot directly verify a failure rate of one in a billion.", exZh: "一千個蒙地卡羅模擬樣本能很好地估計標準差，但無法直接驗證十億分之一的失效率。" },
    { en: "scaling booster", m: "/ˈskeɪlɪŋ ˈbuːstɚ/", zh: "微縮助力技術", d: "不靠縮小節距也能縮小單元的結構改變，例如埋入式電源軌。", col: "introduce a scaling booster／scaling boosters such as buried power rails", ex: "Each scaling booster saves area on paper, yet the added process steps may raise defect density enough to cancel part of the cost benefit.", exZh: "每項微縮助力技術在紙上都能省面積，但增加的製程步驟可能使缺陷密度上升，抵銷一部分成本效益。" },
    { en: "local layout effect", m: "/ˈloʊkəl ˈleɪˌaʊt ɪˈfɛkt/", zh: "局部布局效應", d: "元件特性受周圍圖形影響的現象，例如應力與井的距離。", col: "model the local layout effect／layout-dependent variation", ex: "Two transistors with identical dimensions differed by several percent in current, which we tentatively attribute to a local layout effect caused by neighboring diffusion breaks.", exZh: "兩顆尺寸相同的電晶體電流相差幾個百分點，我們暫時歸因於鄰近擴散區切斷造成的局部布局效應。" }
  ],
  parse: [
    {
      src: "Conference paper（模擬）｜單元架構比較的結論",
      en: "Although the five-track library reduces cell area by about seventeen percent, our block-level results indicate that the actual saving is closer to ten percent, presumably because limited pin access forces the router to leave more empty space.",
      chunks: [
        { en: "Although ", zh: "雖然", role: "connector" },
        { en: "the five-track library ", zh: "5 軌單元庫", role: "subject" },
        { en: "reduces ", zh: "縮小", role: "verb" },
        { en: "cell area by about seventeen percent, ", zh: "單元面積約 17%", role: "object" },
        { en: "our block-level results ", zh: "我們的區塊層級結果", role: "subject" },
        { en: "indicate ", zh: "顯示", role: "verb" },
        { en: "that the actual saving is closer to ten percent, ", zh: "實際節省比較接近 10%", role: "object" },
        { en: "presumably because limited pin access forces the router to leave more empty space.", zh: "推測是因為接腳可及性受限，迫使繞線工具留下更多空白", role: "modifier" }
      ],
      zh: "雖然 5 軌單元庫讓單元面積縮小約 17%，我們的區塊層級結果顯示實際節省比較接近 10%；推測是因為接腳可及性受限，迫使繞線工具留下更多空白。",
      tip: "indicate 用在有數據支撐的結果；presumably 用在沒有直接驗證的原因。同一句裡，結果的語氣比原因強，這是論文常見的安全寫法。數字為教學虛構。"
    },
    {
      src: "Design review report（模擬）｜時序簽核建議",
      en: "The remaining hold violations appear to be limited to scan paths and could probably be fixed with delay cells, but we recommend rerunning the analysis at the fast corner before treating this block as ready for tape-out.",
      chunks: [
        { en: "The remaining hold violations ", zh: "剩下的保持時間違規", role: "subject" },
        { en: "appear to be limited to scan paths ", zh: "看來只出現在掃描路徑", role: "verb" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "could probably be fixed ", zh: "很可能可以修好", role: "verb" },
        { en: "with delay cells, ", zh: "用延遲單元", role: "modifier" },
        { en: "but ", zh: "但是", role: "connector" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "recommend ", zh: "建議", role: "verb" },
        { en: "rerunning the analysis at the fast corner ", zh: "在快角重跑分析", role: "object" },
        { en: "before treating this block as ready for tape-out.", zh: "再把這個區塊視為可以下線", role: "modifier" }
      ],
      zh: "剩下的保持時間違規看來只出現在掃描路徑，很可能可以用延遲單元修好；但我們建議先在快角重跑分析，再把這個區塊視為可以下線。",
      tip: "appear to 與 could probably 是兩層保留：範圍還沒完全確認，修法也還沒驗證。真正的要求在 but 之後，用 recommend＋動名詞，禮貌但明確。"
    }
  ],
  dialog: [
    { who: "Mia", en: "The five-track cell looks great. Area is down seventeen percent, so I'd like to freeze the track height today.", zh: "5 軌單元看起來很好。面積少了 17%，我想今天就把軌高定下來。" },
    { who: "Leo", en: "That's the cell. What happens to the block after place and route?", zh: "那是單元的數字。擺置與繞線之後，區塊變成怎樣？" },
    { who: "Mia", en: "About ten percent. We ran out of pin access in the dense regions.", zh: "約 10%。密集區的接腳可及性不夠用了。" },
    { who: "Leo", en: "And performance? Fewer tracks usually means a narrower device and higher resistance.", zh: "效能呢？軌數變少，通常代表元件變窄、電阻變高。" },
    { who: "Mia", en: "Two percent slower at the slow process corner, with parasitic extraction included.", zh: "在慢的製程角慢 2%，已經包含寄生參數萃取。" },
    { who: "Leo", en: "Which version of the process design kit was that? The contact resistance target changed last month.", zh: "那是用哪一版製程設計套件？接觸電阻的目標上個月改過了。" },
    { who: "Mia", en: "The older one. So my number is probably pessimistic, but I can't tell by how much.", zh: "舊的那一版。所以我的數字可能偏悲觀，但我說不出差多少。" },
    { who: "Leo", en: "Then rerun it. I'm also worried about IR drop, because a smaller block means higher current density in the same rails.", zh: "那就重跑。我也擔心電壓降，因為區塊變小，相同電源軌的電流密度就變高。" },
    { who: "Mia", en: "The static result is six percent of supply. The dynamic run isn't finished, so I'd rather not claim timing closure yet.", zh: "靜態結果是供應電壓的 6%。動態模擬還沒跑完，所以我還不想宣稱時序收斂。" },
    { who: "Leo", en: "Good call. And don't hide the risk inside design margin. List each assumption separately.", zh: "這樣判斷是對的。也不要把風險藏在設計餘裕裡，每個假設都分開列出來。" },
    { who: "Mia", en: "Understood. I'll present it as a power performance area trade-off, not as a free area gain.", zh: "了解。我會把它寫成功耗、效能與面積的取捨，而不是免費的面積縮減。" }
  ],
  drill: [
    { s: "Cell height equals the number of ____ times the metal pitch.", a: ["tracks", "metal tracks", "routing tracks"], zh: "單元高度等於軌數乘以金屬節距。", hint: "和火車的「軌道」同一個字，複數" },
    { s: "The foundry released version 1.0 of the process design ____.", a: ["kit"], zh: "晶圓廠釋出了 1.0 版的製程設計套件。", hint: "PDK 的 K" },
    { s: "Slowing the clock can fix a ____ violation, but not a hold violation.", a: ["setup"], zh: "放慢時脈可以修好建立時間違規，但不能修好保持時間違規。", hint: "資料要在時脈邊緣「之前」準備好" },
    { s: "Too much current through a resistive power grid causes ____ drop.", a: ["IR", "voltage"], zh: "太大的電流流過有電阻的供電網路，會造成電壓降。", hint: "歐姆定律右邊的兩個字母" },
    { s: "The circuit simulator uses a ____ model to describe each transistor.", a: ["compact"], zh: "電路模擬器用精簡模型描述每顆電晶體。", hint: "也用來形容小型車、小型相機" },
    { s: "The longest path sets the clock frequency, so we call it the ____ path.", a: ["critical"], zh: "最長的路徑決定時脈頻率，所以稱為關鍵路徑。", hint: "也有「危急的」的意思" },
    { s: "Check the slow and fast process ____ before sign-off.", a: ["corners"], zh: "簽核之前要檢查慢角與快角。", hint: "房間裡兩面牆相交的地方，複數" },
    { s: "The channel is wrapped in oxide, so ____ raises its temperature during operation.", a: ["self-heating", "self heating"], zh: "通道被氧化物包住，所以運作時自熱會讓溫度升高。", hint: "元件「自己」發熱" },
    { s: "After layout, we extract the ____ resistance and capacitance of the wires.", a: ["parasitic"], zh: "布局完成後，我們萃取導線的寄生電阻與電容。", hint: "生物學裡的「寄生」" },
    { s: "The extra guard band is called design ____.", a: ["margin"], zh: "多留的保護帶稱為設計餘裕。", hint: "也指頁面四周的留白" }
  ],
  practice: {
    intro: "你要評估一個新的單元庫與它做出來的區塊。所有節距、延遲、電流與電阻都是練習用數字。時脈偏移 $t_{\\mathrm{skew}}$ 定義為「捕捉端時脈到達時間減去發送端時脈到達時間」。",
    items: [
      { q: "NAND2 單元高 6 軌、金屬節距 24 nm，寬度是 3 個閘極節距（CPP）、每個 48 nm。單元面積是多少 µm²？", a: 0.0207, tol: 0.0003, hint: "先算高與寬（nm），相乘後除以 $10^6$ 換成 µm²。", explain: "高 $6\\times24=144$ nm，寬 $3\\times48=144$ nm；面積 $144\\times144=20736$ nm²，除以 $10^6$ 得 0.0207 µm²。" },
      { q: "週期 500 ps，$t_{cq}$ 40 ps、最長邏輯延遲 380 ps、$t_{su}$ 25 ps，捕捉端時脈晚到 10 ps，時脈不確定度 20 ps。setup slack 是多少 ps？", a: 45, tol: 0.5, hint: "捕捉端晚到，等於多給資料一點時間；不確定度則要扣掉。", explain: "可用時間 $500+10-20=490$ ps，需要時間 $40+380+25=445$ ps，slack $=490-445=45$ ps，為正，通過。" },
      { q: "同一對正反器的短路徑：$t_{cq}$ 最小 25 ps、邏輯最小 10 ps、$t_h$ 15 ps，捕捉端晚到 10 ps，不確定度 15 ps。hold slack 是多少 ps？（可為負）", a: -5, tol: 0.5, hint: "捕捉端晚到對 hold 不利，方向和 setup 相反。式子裡沒有週期。", explain: "$25+10-15-10-15=-5$ ps，為負，違規。至少要在短路徑補 5 ps 延遲，或縮小時脈偏移；改變週期沒有用。" },
      { q: "區塊電流 3 A，電源路徑等效電阻 8 mΩ、接地回路 6 mΩ，供應電壓 0.70 V。總 IR drop 占供應電壓的百分之幾？（單位 %）", a: 6, tol: 0.1, hint: "電流去和回都會產生壓降，兩段電阻要相加。", explain: "$3\\times(8+6)=42$ mV，$42/700=6.0\\%$。這是靜態、集總電阻的估計，沒有包含切換瞬間的動態壓降。" }
    ]
  },
  notes: [
    { h: "節距縮不動時，密度從哪裡來", b: R`<p>過去每一代把節距乘以 0.7，面積就約剩一半。現在節距縮小得慢，密度提升有一大部分要靠 <b>design-technology co-optimization</b>（DTCO）：製程、設計規則與單元架構同時調整。台積電公開的例子是減少每個單元的鰭片數：16 奈米世代的標準單元放 3 根鰭片，到了 7 奈米世代，用較少的鰭片就能達到所需效能，單元因此可以做矮。</p><p>評估的尺是 <b>power performance area</b>（PPA）。動態功耗 $P=\alpha C V^2 f$：α 是切換活動率（無單位），C 是電容（F），V 是電壓（V），f 是頻率（Hz）。電壓從 0.75 V 降到 0.70 V，其他不變，動態功耗就少約 13%。</p><p>誤解：DTCO 不是「請設計配合製程」。真正的做法是在製程還沒定案時，就用模型比較幾種選擇，讓電路結果回頭決定製程目標。</p>` },
    { h: "軌高：單元變矮，誰付出代價", b: R`<p><b>standard cell</b> 像同高度的積木，排成一列一列。高度＝軌數 × 金屬節距，寬度是閘極節距的整數倍。<b>track height</b> 由 6T 降到 5T，單元面積少 1/6，約 17%。</p><p>代價有三項：電源軌要占軌道，留給訊號的變少；元件寬度變窄，驅動電流下降；接腳更密，繞線工具接不到，也就是 <b>pin access</b> 不足。所以單元省 17%，做完 <b>place and route</b> 之後，區塊往往省不到這麼多：Georgia Tech 2023 年的實作從 6T 降到 5T，單元面積平均少 9%，區塊平面規劃只少 7%。UC San Diego 還有一個案例，矮單元的面積較小，做完的區塊反而大 7%。</p><p><b>scaling booster</b> 用結構改變換空間，例如埋入式電源軌與晶背供電。Georgia Tech 的 3 奈米模擬研究以 6T（正面供電）、5T（埋入式電源軌）與 4T（晶背供電）比較，三者的差別正是電源軌占用多少軌道。這是學術模擬，不代表任何量產製程的數字。</p>` },
    { h: "PDK 是一份契約", b: R`<table><tr><th>內容</th><th>回答的問題</th></tr><tr><td>compact model</td><td>這顆電晶體在某個電壓、溫度下的電流多大？</td></tr><tr><td>design rule check（DRC）規則</td><td>這個布局做得出來嗎？</td></tr><tr><td>layout versus schematic（LVS）規則</td><td>布局接的和電路圖一樣嗎？</td></tr><tr><td>萃取規則</td><td>導線的寄生電阻、電容是多少？</td></tr><tr><td>單元庫</td><td>有哪些現成的積木可用？</td></tr></table><p><b>compact model</b> 用解析式代替解微分方程，才能一次模擬大量電晶體。多閘極元件的業界標準之一是 BSIM-CMG，2026 年 4 月的標準版為 112.1.0。它的參數由量測或 TCAD 萃取而來，只在萃取涵蓋的電壓、溫度與尺寸範圍內可信。</p><p><b>process design kit</b> 有版本。0.x 版的規則與模型還會改，拿它算出來的 PPA 要寫清楚版本，並標明是 provisional（暫定）。DRC 與 LVS 都通過，也只代表「可以製造、接線正確」，不代表良率好或速度夠。</p>` },
    { h: "寄生與製程角：先問最壞會怎樣", b: R`<p>先進節點的延遲不只看電晶體。導線越細，電阻越高，接觸面積也變小，所以 <b>parasitic extraction</b> 前後的結果可能差很多。比較兩種製程時，一定要用布局後的 <b>netlist</b>。</p><p><b>process corner</b> 用兩個字母表示 NMOS 與 PMOS 的偏移方向：TT 典型、SS 都慢、FF 都快、SF 與 FS 一慢一快。再加上電壓、溫度與導線的角，就是簽核的條件組合。溫度不能想當然耳：高電壓時高溫通常較慢，因為遷移率下降；低電壓時可能反過來，因為臨界電壓隨溫度升高而降低，這稱為溫度反轉。</p><p>角的假設是整片晶圓一起偏。同一顆晶片內相鄰元件的隨機差異要用 <b>Monte Carlo simulation</b> 估計。一千個樣本足以估計 σ，但要談十億分之一的尾端，必須另用重要性抽樣等方法，不能直接把高斯分布外推了事。</p>` },
    { h: "setup 與 hold：方向相反的兩個檢查", b: R`<p>兩個正反器之間，資料要在下一個時脈邊緣之前到（<b>setup time</b>），又不能太早到、蓋掉同一個邊緣要存的舊資料（<b>hold violation</b>）。令 $t_{\mathrm{skew}}$ 為捕捉端時脈減去發送端時脈的到達時間，$t_u$ 為不確定度：</p><table><tr><th>檢查</th><th>條件（slack 不可為負）</th><th>捕捉端晚到</th><th>加長週期</th></tr><tr><td>setup</td><td>$t_{cq}+t_{\mathrm{logic}}+t_{su}\le T+t_{\mathrm{skew}}-t_u$（用最大延遲）</td><td>有利</td><td>有利</td></tr><tr><td>hold</td><td>$t_{cq}+t_{\mathrm{logic}}\ge t_h+t_{\mathrm{skew}}+t_u$（用最小延遲）</td><td>不利</td><td>無效</td></tr></table><p><b>static timing analysis</b> 不需要輸入向量就能檢查所有路徑，最長的稱為 <b>critical path</b>。setup 通常在慢角最差，hold 通常在快角最差，但晶片內變異與導線的角會改變結論，所以兩者都要在所有簽核條件下檢查。</p><p><b>timing closure</b> 是反覆修改直到所有 slack 都不為負。hold 沒過的晶片，出廠後降頻也救不回來，所以審查會把它當成一定要解決的問題。</p>` },
    { h: "IR drop：電壓在路上就用掉了", b: R`<p>供電網路有電阻，電流流過就掉電壓：$\Delta V=IR$。電源與接地兩段都要算，因為電晶體感受到的是兩端的電壓差。供應電壓只有 0.7 V 左右時，42 mV 就是 6%，會直接拖慢這個區域的電路。</p><p><b>IR drop</b> 分成兩種：靜態用平均電流，早期就能做；動態看許多單元同時切換的瞬間，還要考慮去耦電容與電感，局部會深得多。只報靜態結果就說供電沒問題，是審查時常被質疑的地方。</p><p>前面提到的 Georgia Tech 模擬中，把供電網路移到晶背後，Cortex-A7 案例的最差靜態 IR drop 減少約 87–89%。這個數字有條件：學術模擬、特定平面規劃，而且對照組是該研究自己的正面供電設計，不能直接套到其他產品。</p>` },
    { h: "自熱、布局效應，以及餘裕該留多少", b: R`<p>鰭片與奈米片被低導熱的介電層包圍，熱不容易散出去，這就是 <b>self-heating</b>。明尼蘇達大學的模擬顯示，7 奈米 SOI FinFET 電路的邏輯閘平均升溫約 12 K，5 奈米環繞閘極元件約 17 K（摘要的數字，內文另寫 18 K）；升溫會加速老化並縮短導線的電遷移壽命。模擬對象是 SOI 結構，用在塊材鰭片時要重算，同一篇的塊材鰭片只有約 5 K。也不能由升溫直接推論老化：環繞閘極較熱，自熱造成的平均延遲劣化卻較小（9.9%，SOI 鰭片 12.4%）。</p><p><b>local layout effect</b> 指尺寸相同的元件，因為旁邊的應力、擴散區切斷或井邊界不同，電流就不同。模型若沒有納入，單元放到區塊裡就會和預期不符。</p><p><b>design margin</b> 是為變異、老化、壓降與模型誤差預留的空間。把每一項的最壞值直接相加最保守，但各項隨機又獨立時，同時發生的機率很低，會白白損失面積與功耗；太小又會變成現場失效。隨機、獨立而且信賴水準相同的項目，才能平方相加再開根號；固定的漂移要直接相加。比較好的做法是每項分開列出來源、大小與假設，讓審查者能逐項討論。</p>` },
    { h: "英文用法：PPA 數字要帶著條件走", b: R`<table><tr><th>容易被質疑</th><th>可以辯護</th></tr><tr><td><i>The new cell is 15% faster.</i></td><td><i>At matched leakage and 0.70 V, simulated delay is 15% lower than in the reference library.</i></td></tr><tr><td><i>We saved 17% area.</i></td><td><i>Cell area drops by 17%; block area drops by about 10% after routing.</i></td></tr><tr><td><i>Timing is clean.</i></td><td><i>No setup or hold violations remain at the corners simulated so far.</i></td></tr></table><p>delay 降低 15% 不等於 speed 提高 15%：延遲變成 0.85 倍，速度是 1／0.85＝1.18 倍。寫 <i>faster</i> 之前先確定比的是哪一個。比較基準也要交代三件事：參考的是哪個單元庫或節點、在什麼電壓與漏電條件下、模型是哪一版 PDK。少一項，讀者就無法重算，也無法反駁，審查者通常會直接退回。</p><p>原因的語氣也要分級：<i>presumably</i>（推測，沒有直接證據）、<i>likely</i>（有佐證）、<i>we attribute this to …</i>（願意負責的判斷）、<i>tentatively attribute</i>（暫時這樣解釋）。模擬結果用 <i>simulated</i> 或 <i>projected</i>，矽晶片量到的才用 <i>measured</i>。</p>` }
  ],
  quiz: [
    { q: "The capture clock arrives later than the launch clock. What is the effect on timing slack?", o: ["Setup improves and hold gets worse", "Setup gets worse and hold improves", "Both setup and hold improve", "Neither check is affected by skew"], a: 0, w: "捕捉端晚到，資料多了時間，setup 變好；但同一個邊緣的捕捉也延後，新資料更容易蓋掉舊資料，hold 變差。" },
    { q: "單元從 6 軌改為 5 軌，區塊面積卻只少了約 10%。最可能的原因是什麼？", o: ["金屬節距在繞線時自動變大", "標準單元的寬度一定會加倍", "接腳太密，繞線需要留更多空間", "設計規則檢查會自動放大單元"], a: 2, w: "單元變矮後內部軌道與接腳空間變少，繞線工具必須降低擺置密度，區塊層級的效益就小於單元層級。" },
    { q: "Which claim is best supported by a clean LVS report?", o: ["The chip will meet its target clock frequency.", "The layout connections match the schematic.", "The wires can carry the expected current.", "The layout has no yield-limiting patterns."], a: 1, w: "LVS 只比對布局與電路圖的連接關係，和速度、電流承受力、良率都無關。" },
    { q: "晶片回來後發現一條路徑 hold 違規。哪個做法有機會在不改設計的情況下救回來？", o: ["把時脈頻率降為一半再重新測試", "把時脈週期加長 10% 再出貨", "改用較大的散熱片來降低溫度", "幾乎沒有，hold 與週期無關"], a: 3, w: "hold 檢查式沒有週期 T，降頻無效。改變電壓或溫度偶爾能閃過去，但不是可靠解法，因此下線前一定要清乾淨。" },
    { q: "\"Block delay is 15% lower.\" If the clock is limited only by this delay, how much can the frequency rise?", o: ["About 7.5 percent", "Exactly 15 percent", "About 18 percent", "About 30 percent"], a: 2, w: "頻率與延遲成反比：$1/0.85=1.176$，約提高 18%。延遲降低的百分比不等於頻率提高的百分比。" },
    { q: "靜態 IR drop 是 4%，但某區塊在切換尖峰時仍然時序失效。最應該補做什麼？", o: ["用更多軌數的單元重新設計晶片", "動態 IR drop 分析，看局部瞬間壓降", "再跑一次設計規則檢查", "把平均電流再量一次取更多位數"], a: 1, w: "靜態分析用平均電流，看不到同時切換造成的瞬間壓降。要做動態分析，並檢查去耦電容與供電網路。" },
    { q: "A compact model was fitted to data from 0 to 125 °C. A customer needs −40 °C. What is the best reply?", o: ["The model is not validated there; we would need data first.", "The model is physical, so it works at any temperature.", "Use the 0 °C result, since cold devices behave the same.", "Compact models never include temperature, so ignore it."], a: 0, w: "模型只在萃取涵蓋的範圍內可信。超出範圍屬於外推，要先補低溫量測再下結論。" },
    { q: "把每一項效應的最壞值全部相加，當作設計餘裕，主要問題是什麼？", o: ["會讓晶片在典型條件下無法開機", "會使布局與電路圖比對失敗", "會讓蒙地卡羅模擬無法收斂", "過度保守，會浪費功耗與面積"], a: 3, w: "獨立效應同時處在極端的機率很低，全部相加很安全，但代價是面積、功耗或頻率。應逐項列出假設再合成。" }
  ],
  next: "設計定案、開始投片，良率怎麼從 40% 爬到 90%？下一集談良率學習、缺陷模型與智慧製造的判讀。",
  refs: [
    { t: "TSMC Blog 2022：What is DTCO?（減少鰭片數的例子）", url: "https://www.tsmc.com/english/news-events/blog-article-20220615" },
    { t: "Shaji et al., ISLPED 2023（Georgia Tech）：正面、埋入式與晶背電源軌的軌高與 IR drop 模擬", url: "https://gtcad.gatech.edu/www/papers/islped23-sandra.pdf" },
    { t: "Chidambaram et al.（UC San Diego、Qualcomm）：A Novel Framework for DTCO，單元與區塊面積的關係（2021）", url: "https://vlsicad.ucsd.edu/Publications/Conferences/384/c384.pdf" },
    { t: "Chhabria & Sapatnekar 2019（University of Minnesota）：FinFET 與 GAAFET 自熱對效能與可靠度的影響", url: "https://par.nsf.gov/servlets/purl/10110526" },
    { t: "BSIM Group, UC Berkeley：BSIM-CMG 模型與版本（2026 年查閱）", url: "https://bsim.berkeley.edu/models/bsimcmg/" },
    { t: "Wikipedia: Clock skew（setup 與 hold 不等式、偏移方向，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Clock_skew" },
    { t: "UC San Diego CSE 140 Lecture 10：循序電路時序，setup 與 hold 限制（2019）", url: "https://cseweb.ucsd.edu/classes/sp19/cse140-a/slides/lec10timing.pdf" },
    { t: "Wikipedia: Static timing analysis（slack、製程角與限制，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Static_timing_analysis" },
    { t: "Wikipedia: Process design kit（PDK 的內容，2026 年查閱）", url: "https://en.wikipedia.org/wiki/Process_design_kit" },
    { t: "Synopsys: What is Voltage Drop?（IR drop 的成因與影響，2026 年查閱）", url: "https://www.synopsys.com/glossary/what-is-voltage-drop.html" }
  ]
},
// ---------------------------------------------------------- p07
{
  no: 7, id: "p07", phase: 3, tier: "良率｜從缺陷到決策",
  title: "良率學習與智慧製造",
  hook: "AI 監控系統能抓到 95% 的異常，誤報率只有 1%，為什麼它發出的警報仍有三分之二是假的？",
  goals: [
    "能用負二項模型估算良率，說明群聚參數的意義，並分辨系統性與隨機缺陷",
    "能由良率與測試覆蓋率估算 DPPM，由異常發生率算出 FDC 警報的可信度，並說出模型的假設",
    "能用英文說出相關性與因果關係的差別，在良率審查會議中為根因判斷設定合適的語氣"
  ],
  tags: "良率學習、負二項模型、臨界面積、FDC、虛擬量測、失效分析、DPPM",
  formula: R`Y=\left(1+\frac{A_c D_0}{\alpha}\right)^{-\alpha},\qquad \mathrm{DL}=1-Y^{\,1-T}`,
  pre: [
    { q: "平均每顆晶粒 0.3 個致命缺陷，缺陷成群分布時，良率比隨機均勻分布時高還是低？", a: "高。缺陷擠在少數晶粒上，其他晶粒反而沒事。這就是 Poisson 模型在有群聚時會低估良率的原因。" },
    { q: "兩台蝕刻機中，A 機台的批次良率較低。可以直接說 A 機台是根因嗎？", a: "不行。這只是相關性。還要看產品、配方、時間是否相同，最好再用交換機台或分批實驗來驗證。" },
    { q: "DPPM 100 是多少比例？", a: "每一百萬顆出貨產品有 100 顆不良，也就是 0.01%。" }
  ],
  terms: [
    { en: "yield learning curve", m: "/ˌjiːld ˈlɝːnɪŋ ˌkɝːv/", zh: "良率學習曲線", d: "良率隨時間或累積投片量上升的曲線。", col: "steepen the yield learning curve／a yield learning curve for a new node", ex: "The yield learning curve flattened after week twenty, suggesting that the easy systematic problems had been solved and random defects now set the limit.", exZh: "良率學習曲線在第 20 週之後趨平，顯示容易解決的系統性問題已經處理完，現在由隨機缺陷決定上限。", core: true },
    { en: "systematic defect", m: "/ˌsɪstəˈmætɪk ˈdiːfɛkt/", zh: "系統性缺陷", d: "因設計、製程窗口或機台造成，在固定位置或條件重複出現的缺陷。", col: "a layout-related systematic defect／eliminate systematic defects", ex: "We classify this as a systematic defect because it appears at the same layout location on every die, regardless of which chamber processed the wafer.", exZh: "我們把它歸為系統性缺陷，因為不論晶圓由哪個腔體處理，它都出現在每顆晶粒的相同布局位置。", core: true },
    { en: "random defect", m: "/ˈrændəm ˈdiːfɛkt/", zh: "隨機缺陷", d: "位置無法預測的缺陷，常見來源是微粒。", col: "random defect density／random-defect-limited yield", ex: "If every remaining loss were due to random defect events, larger dies should yield proportionally worse, which is not what the size comparison shows.", exZh: "如果剩下的損失全部來自隨機缺陷，較大的晶粒良率應該按比例更差，但尺寸比較的結果並不是這樣。", core: true },
    { en: "test vehicle", m: "/ˈtɛst ˌviːɪkəl/", zh: "測試載具", d: "專門用來開發製程與找出弱點的測試晶片。", col: "tape out a test vehicle／an SRAM test vehicle", ex: "Yield on the test vehicle may not predict product yield accurately, since its layout is far more regular than that of a typical processor design.", exZh: "測試載具的良率不一定能準確預測產品良率，因為它的布局比一般處理器設計規則得多。", core: true },
    { en: "inline monitor", m: "/ˈɪnˌlaɪn ˈmɑːnɪtɚ/", zh: "線上監控", d: "製程途中的量測或檢測，用來提早發現異常。", col: "add an inline monitor／inline monitor data", ex: "Although no inline monitor went out of control, final test yield dropped by four points, so our current sampling plan evidently misses this failure mode.", exZh: "雖然沒有任何線上監控超出管制，最終測試良率卻掉了 4 個百分點，顯然目前的抽樣計畫漏掉了這種失效模式。", core: true },
    { en: "fault detection and classification", m: "/fɔlt dɪˈtɛkʃən ænd ˌklæsəfəˈkeɪʃən/", zh: "故障偵測與分類", d: "即時分析機台感測訊號，判斷異常並分類原因，縮寫 FDC。", col: "a fault detection and classification system／an FDC alarm", ex: "The fault detection and classification system flagged the pressure spike within seconds, but it assigned the wrong cause because no similar event existed in its history.", exZh: "故障偵測與分類系統在幾秒內就標出壓力突波，但因為歷史資料中沒有類似事件，它判斷的原因是錯的。", core: true },
    { en: "virtual metrology", m: "/ˈvɝːtʃuəl məˈtrɑːlədʒi/", zh: "虛擬量測", d: "用機台感測資料預測量測結果，不必每片都實際量。", col: "a virtual metrology model／virtual metrology prediction error", ex: "Virtual metrology can estimate film thickness for every wafer; however, its accuracy should be rechecked with physical measurements after each maintenance event.", exZh: "虛擬量測可以估計每片晶圓的膜厚，但每次保養之後，都應以實體量測重新確認它的準確度。", core: true },
    { en: "predictive maintenance", m: "/prɪˈdɪktɪv ˈmeɪntənəns/", zh: "預測性維護", d: "依機台健康狀態預測何時該保養，而不是固定週期。", col: "a predictive maintenance program／predictive maintenance alerts", ex: "The vendor claims that predictive maintenance cut downtime by thirty percent, but the comparison period also included a spare-parts upgrade that was not controlled for.", exZh: "廠商宣稱預測性維護讓停機時間減少 30%，但比較期間同時更換了零件，這個因素沒有被控制。", core: true },
    { en: "Pareto analysis", m: "/pəˈreɪtoʊ əˌnæləsɪs/", zh: "柏拉圖分析", d: "把損失依原因由大到小排列，先處理最大的幾項。", col: "a Pareto analysis of failing bins／run a Pareto analysis", ex: "A Pareto analysis of failing bins shows that two mechanisms account for most of the loss, although the ranking changes noticeably between products.", exZh: "對失效分類做柏拉圖分析，顯示兩種機制占了大部分損失，不過排名在不同產品之間有明顯變化。", core: true },
    { en: "electrical failure analysis", m: "/ɪˈlɛktrɪkəl ˈfeɪljɚ əˈnæləsɪs/", zh: "電性失效分析", d: "用電性量測與定位技術找出失效位置，縮寫 EFA。", col: "perform electrical failure analysis／electrical failure analysis localization", ex: "Electrical failure analysis narrowed the fault to a region of about one square micron, which was small enough to justify a destructive cross section.", exZh: "電性失效分析把故障範圍縮小到約 1 平方微米，小到足以進行破壞性的截面分析。", core: true },
    { en: "physical failure analysis", m: "/ˈfɪzɪkəl ˈfeɪljɚ əˈnæləsɪs/", zh: "物性失效分析", d: "去層、切截面並用電子顯微鏡觀察失效點，縮寫 PFA。", col: "submit samples for physical failure analysis／a physical failure analysis report", ex: "Physical failure analysis on three samples revealed the same void, but three samples alone are insufficient to conclude that this void explains the whole population.", exZh: "三個樣品的物性失效分析都看到相同的空洞，但只憑三個樣品，不足以斷定這個空洞能解釋整個母體。", core: true },
    { en: "defective parts per million", m: "/dɪˈfɛktɪv pɑrts pɚ ˈmɪljən/", zh: "每百萬顆不良數", d: "每一百萬顆出貨產品中的不良顆數，縮寫 DPPM。", col: "a target of 10 DPPM／reduce defective parts per million", ex: "With zero returns from fifty thousand units, the data are consistent with fewer than about sixty defective parts per million at ninety-five percent confidence, not with zero.", exZh: "五萬顆零退貨，代表在 95% 信心水準下，數據與每百萬顆不良數低於約 60 相符，而不是等於零。", core: true },
    { en: "critical area", m: "/ˈkrɪtɪkəl ˈɛriə/", zh: "臨界面積", d: "某尺寸缺陷的中心落入後，會造成電路失效的區域面積。", col: "extract the critical area／critical area analysis", ex: "Widening the spacing between long parallel wires reduced the critical area for shorts by a quarter, with almost no change in total block area.", exZh: "加寬長平行導線的間距，使短路的臨界面積減少四分之一，而區塊總面積幾乎不變。" },
    { en: "negative binomial model", m: "/ˈnɛɡətɪv baɪˈnoʊmiəl ˈmɑdəl/", zh: "負二項模型", d: "考慮缺陷群聚的良率模型，比 Poisson 多一個群聚參數。", col: "fit a negative binomial model／the negative binomial yield model", ex: "We adopted the negative binomial model because the wafer maps show clear clustering, yet the fitted parameters should not be transferred to a different fab without checking.", exZh: "因為晶圓圖有明顯群聚，我們採用負二項模型；但擬合出的參數未經確認，不應直接套用到別的晶圓廠。" },
    { en: "short-loop wafer", m: "/ʃɔrt luːp ˈweɪfɚ/", zh: "短流程晶圓", d: "只跑部分製程步驟的測試晶圓，用來縮短學習週期。", col: "run short-loop wafers／a short-loop experiment", ex: "Results from each short-loop wafer arrive within a week, but they cannot reveal interactions with steps that were skipped, so full-flow confirmation is still required.", exZh: "短流程晶圓一週內就有結果，但無法顯示與被略過步驟的交互作用，所以仍需以完整流程確認。" },
    { en: "wafer acceptance test", m: "/ˈweɪfɚ əkˈsɛptəns tɛst/", zh: "晶圓允收測試", d: "出廠前量測切割道測試結構電性的檢查，縮寫 WAT。", col: "pass the wafer acceptance test／wafer acceptance test parameters", ex: "All lots passed the wafer acceptance test, which tells us that the transistors are on target but not that the product circuits are free of defects.", exZh: "所有批次都通過晶圓允收測試，這代表電晶體達到目標，但不代表產品電路沒有缺陷。" },
    { en: "nuisance defect", m: "/ˈnuːsəns ˈdiːfɛkt/", zh: "擾人缺陷", d: "檢測機台有報告，但不影響電性的訊號。", col: "filter out nuisance defects／a high nuisance defect rate", ex: "Raising the inspection sensitivity doubled the defect count, but review showed that most additions were nuisance defect signals caused by harmless color variation.", exZh: "提高檢測靈敏度讓缺陷數加倍，但複檢顯示，多出來的大多是無害顏色變化造成的擾人缺陷訊號。" },
    { en: "commonality analysis", m: "/ˌkɑməˈnæləti əˈnæləsɪs/", zh: "共通性分析", d: "比對不良批次共同經過的機台、腔體或時間。", col: "run a commonality analysis／commonality analysis by chamber", ex: "The commonality analysis points to chamber B, although with only seven bad lots the association could still be a coincidence and needs a controlled split.", exZh: "共通性分析指向 B 腔體，不過只有 7 個不良批次，這個關聯仍可能是巧合，需要對照分批實驗。" },
    { en: "tool matching", m: "/tuːl ˈmætʃɪŋ/", zh: "機台匹配", d: "讓同型機台產生相同的製程結果。", col: "chamber-to-chamber tool matching／a tool matching specification", ex: "Tool matching based on average thickness looked excellent, but a comparison of edge profiles exposed a consistent difference that explained the yield gap between chambers.", exZh: "以平均膜厚做的機台匹配看起來很好，但比較邊緣輪廓後，發現一個穩定的差異，可以解釋腔體間的良率落差。" },
    { en: "false alarm rate", m: "/fɔls əˈlɑrm reɪt/", zh: "誤報率", d: "正常狀態卻發出警報的比例，分母要說清楚。", col: "a low false alarm rate／reduce the false alarm rate", ex: "A one percent false alarm rate sounds acceptable until we consider that true faults are rarer still, so most alarms would send engineers after nothing.", exZh: "1% 的誤報率聽起來可以接受，直到我們想到真正的異常更少見，因此大多數警報會讓工程師白跑一趟。" },
    { en: "concept drift", m: "/ˈkɑnsɛpt drɪft/", zh: "概念漂移", d: "輸入與輸出的關係隨時間改變，使模型逐漸失準。", col: "detect concept drift／concept drift after maintenance", ex: "The model was accurate in March and biased by June, a pattern consistent with concept drift following the replacement of several chamber parts.", exZh: "模型在三月很準，到六月出現偏差，這種型態和更換數個腔體零件之後的概念漂移一致。" },
    { en: "voltage contrast", m: "/ˈvoʊltɪdʒ ˈkɑntræst/", zh: "電壓對比", d: "電子束下，因表面電位不同而出現的明暗差異，用來定位斷路、短路。", col: "passive voltage contrast／voltage contrast imaging", ex: "Under voltage contrast imaging, one contact appeared dark while its neighbors stayed bright, which strongly suggests an open connection somewhere below the exposed surface.", exZh: "在電壓對比影像下，有一個接觸孔呈暗色，鄰近的仍然明亮，這強烈暗示露出表面以下某處有斷路。" },
    { en: "focused ion beam", m: "/ˈfoʊkəst ˈaɪɑn biːm/", zh: "聚焦離子束", d: "用離子束在指定位置切削或沉積材料，縮寫 FIB。", col: "a focused ion beam cross section／prepare a sample by FIB", ex: "Because the focused ion beam removes the evidence as it cuts, we photograph every slice and agree on a stopping point before the work begins.", exZh: "由於聚焦離子束在切削時會移除證據，我們會拍下每一片，並在動工前先約定停止點。" },
    { en: "learning cycle", m: "/ˈlɝːnɪŋ ˈsaɪkəl/", zh: "學習週期", d: "從提出假設、實驗、量測到做出決定所需的一輪時間。", col: "shorten the learning cycle／one learning cycle per month", ex: "Cutting the learning cycle from ten weeks to six probably contributed more to the ramp than any single process change that we introduced during that period.", exZh: "把學習週期從 10 週縮短到 6 週，對良率爬升的貢獻，很可能大於那段期間導入的任何單一製程改變。" }
  ],
  parse: [
    {
      src: "Yield review report（模擬）｜根因判斷段落",
      en: "The commonality analysis shows a strong association between the failing lots and chamber B, but because all of these lots were also processed in the same week, we cannot yet conclude that the chamber caused the loss.",
      chunks: [
        { en: "The commonality analysis ", zh: "共通性分析", role: "subject" },
        { en: "shows ", zh: "顯示", role: "verb" },
        { en: "a strong association between the failing lots and chamber B, ", zh: "不良批次與 B 腔體之間有強烈關聯", role: "object" },
        { en: "but ", zh: "但是", role: "connector" },
        { en: "because all of these lots were also processed in the same week, ", zh: "由於這些批次也都在同一週處理", role: "modifier" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "cannot yet conclude ", zh: "還不能斷定", role: "verb" },
        { en: "that the chamber caused the loss.", zh: "是這個腔體造成損失", role: "object" }
      ],
      zh: "共通性分析顯示不良批次與 B 腔體之間有強烈關聯；但由於這些批次也都在同一週處理，我們還不能斷定是這個腔體造成損失。",
      tip: "association 是關聯，caused 才是因果。because 子句點出混淆因素（同一週），所以主張停在 cannot yet conclude；yet 表示之後可以用實驗補上。"
    },
    {
      src: "Customer letter（模擬）｜品質承諾的範圍",
      en: "Assuming that the stated fault coverage applies to the dominant failure modes, we estimate an outgoing level of roughly five hundred defective parts per million, and we would expect this figure to improve as the process matures.",
      chunks: [
        { en: "Assuming that the stated fault coverage applies to the dominant failure modes, ", zh: "假設所述的測試覆蓋率適用於主要失效模式", role: "modifier" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "estimate ", zh: "估計", role: "verb" },
        { en: "an outgoing level of roughly five hundred defective parts per million, ", zh: "出貨水準約為每百萬顆 500 顆不良", role: "object" },
        { en: "and ", zh: "並且", role: "connector" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "would expect ", zh: "預期", role: "verb" },
        { en: "this figure to improve ", zh: "這個數字會改善", role: "object" },
        { en: "as the process matures.", zh: "隨著製程成熟", role: "modifier" }
      ],
      zh: "假設所述的測試覆蓋率適用於主要失效模式，我們估計出貨水準約為每百萬顆 500 顆不良，並預期這個數字會隨製程成熟而改善。",
      tip: "Assuming that 先亮出假設，estimate 與 roughly 說明是估計值，would expect 比 will 弱，不構成保證。客戶若要承諾值，必須另外談規格，不能從這句推出。"
    }
  ],
  dialog: [
    { who: "Leo", en: "Your summary says chamber B is the root cause. What evidence do you have beyond the commonality analysis?", zh: "你的摘要寫 B 腔體是根因。除了共通性分析，你還有什麼證據？" },
    { who: "Mia", en: "Seven of the eight failing lots went through it, and the inline monitor shows higher particle counts there.", zh: "8 個不良批次中有 7 個經過它，而且線上監控顯示那裡的微粒數較高。" },
    { who: "Leo", en: "How many good lots went through chamber B in the same period?", zh: "同一段時間，有多少良好批次也經過 B 腔體？" },
    { who: "Mia", en: "I haven't counted those. You're right, without them the seven out of eight means very little.", zh: "我還沒有算。你說得對，少了這個數字，8 個中有 7 個就沒什麼意義。" },
    { who: "Leo", en: "Also, is it a random defect signature or a systematic defect? The wafer map should tell you.", zh: "還有，它是隨機缺陷的特徵，還是系統性缺陷？晶圓圖應該看得出來。" },
    { who: "Mia", en: "The losses sit in a ring near the edge, so I lean toward systematic. Electrical failure analysis localized two shorts there.", zh: "損失集中在靠近邊緣的一圈，所以我傾向系統性。電性失效分析也在那裡定位到兩個短路。" },
    { who: "Leo", en: "Then send both to physical failure analysis, and run a split between chambers while you wait.", zh: "那就把兩個都送物性失效分析，等待期間在腔體之間做分批實驗。" },
    { who: "Mia", en: "Should I tell the customer the defective parts per million will go up?", zh: "我要不要告訴客戶每百萬顆不良數會上升？" },
    { who: "Leo", en: "Not as a fact. Say we see a yield loss, the failing dies are screened at test, and we are checking coverage for this mode.", zh: "不要講成事實。就說我們看到良率損失，不良晶粒在測試時會被篩掉，並且正在確認這種模式的測試覆蓋率。" },
    { who: "Mia", en: "And I'll put chamber B at the top of the Pareto analysis as the leading suspect, not the confirmed cause.", zh: "我會在柏拉圖分析中把 B 腔體列為首要嫌疑，而不是已確認的原因。" }
  ],
  drill: [
    { s: "A defect that repeats at the same layout location is a ____ defect.", a: ["systematic"], zh: "在相同布局位置重複出現的缺陷是系統性缺陷。", hint: "system 的形容詞" },
    { s: "A particle that lands anywhere on the wafer causes a ____ defect.", a: ["random"], zh: "落在晶圓任何位置的微粒會造成隨機缺陷。", hint: "擲骰子的結果就是這樣" },
    { s: "We taped out a test ____ to find weak patterns before the product.", a: ["vehicle", "chip"], zh: "我們先下線一個測試載具，在產品之前找出弱點圖形。", hint: "字面意思是「車輛」" },
    { s: "____ metrology predicts film thickness from sensor data.", a: ["Virtual"], zh: "虛擬量測用感測資料預測膜厚。", hint: "VM 的 V" },
    { s: "Predictive ____ replaces parts before they fail.", a: ["maintenance"], zh: "預測性維護在零件失效之前就更換。", hint: "動詞是 maintain" },
    { s: "The ____ analysis ranks loss mechanisms from largest to smallest.", a: ["Pareto"], zh: "柏拉圖分析把損失機制由大到小排列。", hint: "義大利經濟學家的姓氏，80／20 法則" },
    { s: "First we locate the fault electrically; then ____ failure analysis cuts the sample open.", a: ["physical"], zh: "先以電性定位故障，再由物性失效分析切開樣品。", hint: "PFA 的 P" },
    { s: "One hundred defective parts per ____ equals 0.01 percent.", a: ["million"], zh: "每百萬顆 100 顆不良等於 0.01%。", hint: "10 的六次方" },
    { s: "The model lost accuracy over time because of concept ____.", a: ["drift"], zh: "模型因為概念漂移，隨時間失去準確度。", hint: "慢慢飄走，和 drift current 同一個字" },
    { s: "Correlation does not prove ____.", a: ["causation", "causality", "cause"], zh: "相關性不能證明因果關係。", hint: "cause 的名詞形式" }
  ],
  practice: {
    intro: "某產品的臨界面積 $A_c=1.5\\ \\mathrm{cm^2}$、致命缺陷密度 $D_0=0.2\\ \\mathrm{cm^{-2}}$、群聚參數 $\\alpha=2$。這些都是練習用數字，不代表任何公司的實際值。",
    items: [
      { q: "用負二項模型 $Y=(1+A_cD_0/\\alpha)^{-\\alpha}$，隨機缺陷限制的良率是多少？（單位 %）", a: 75.6, tol: 0.2, hint: "先算平均缺陷數 $A_cD_0$，再除以 α。", explain: "$A_cD_0=1.5\\times0.2=0.3$；$Y=(1+0.3/2)^{-2}=1.15^{-2}=0.756$，即 75.6%。若用 Poisson，$e^{-0.3}=74.1\\%$，低估約 1.5 個百分點。" },
      { q: "面積與 α 不變，要讓良率達到 85%，$D_0$ 必須降到多少 cm⁻²？", a: 0.113, tol: 0.002, hint: "把公式反解：$A_cD_0=\\alpha(Y^{-1/\\alpha}-1)$。", explain: "$0.85^{-1/2}=1.0847$；$A_cD_0=2\\times0.0847=0.1693$；$D_0=0.1693/1.5=0.113\\ \\mathrm{cm^{-2}}$，比 0.2 少約 44%。" },
      { q: "另一個產品良率 80%，測試的缺陷覆蓋率 $T=99.5\\%$。用 $\\mathrm{DL}=1-Y^{1-T}$ 估計出貨的 DPPM。", a: 1115, tol: 15, hint: "指數是 $1-0.995=0.005$，最後乘上 $10^6$。", explain: "$0.80^{0.005}=e^{0.005\\ln0.80}=0.998885$；$\\mathrm{DL}=0.001115$，乘 $10^6$ 得約 1115 DPPM。這是 Williams–Brown 模型的估計，前提是各缺陷獨立、機率相同。" },
      { q: "FDC 每天檢查 10,000 次製程，真正異常占 0.5%，偵測率 95%，正常時的誤報率 1%。警報中有百分之幾是真異常？（單位 %）", a: 32.3, tol: 0.5, hint: "分別算真警報與假警報的次數，再相除。", explain: "真異常 50 次，抓到 $50\\times0.95=47.5$ 次；正常 9950 次，誤報 $9950\\times0.01=99.5$ 次。比例 $47.5/(47.5+99.5)=32.3\\%$，約三分之二的警報是假的。" }
    ]
  },
  notes: [
    { h: "良率學習：比的是誰學得快", b: R`<p>新製程的良率通常先快速上升，再慢慢趨平，畫出來就是 <b>yield learning curve</b>。前段靠排除 <b>systematic defect</b>，一次可以拿回好幾個百分點；後段剩下 <b>random defect</b>，只能一點一點降低缺陷密度。</p><p>速度取決於 <b>learning cycle</b>：一次「假設、實驗、量測、決定」要多久。完整流程可能要兩三個月，所以會用 <b>short-loop wafer</b> 只跑相關步驟，並用 <b>test vehicle</b> 把容易出錯的圖形集中在一顆測試晶片上。</p><p>適用邊界要說清楚：短流程看不到與其他步驟的交互作用；測試載具的布局通常比產品規則，兩者良率不能直接換算。常寫成 $Y=Y_{\mathrm{sys}}\times Y_{\mathrm{rand}}$，隱含兩種損失彼此獨立。例如 $Y_{\mathrm{sys}}=95\%$、$Y_{\mathrm{rand}}=75.6\%$，總良率約 71.8%。</p>` },
    { h: "系統性還是隨機：先看圖再算數", b: R`<table><tr><th></th><th>systematic</th><th>random</th></tr><tr><td>位置</td><td>固定布局、固定晶圓區域</td><td>無法預測，但可能成群</td></tr><tr><td>常見來源</td><td>製程窗口不足、邊緣效應、機台差異</td><td>微粒、材料雜質、隨機曝光失效</td></tr><tr><td>對策</td><td>改設計規則、配方或機台</td><td>降低缺陷密度、減少臨界面積</td></tr></table><p>檢查方法之一是面積測試：把相鄰晶粒兩顆、四顆當成一顆計算良率。隨機缺陷會讓良率隨等效面積下降；若面積外插到零時良率仍不到 100%，差額多半是系統性損失。</p><p>常見誤解是把「集中在一區」都當成系統性。一次微粒噴發也會成群，卻不會每片重複。判斷關鍵是跨晶圓、跨批次的 <b>重複性</b>，不是單一片的圖案。</p>` },
    { h: "負二項模型：多一個參數，多一組假設", b: R`<p><b>critical area</b> 是缺陷中心落在裡面就會造成失效的面積，和缺陷尺寸有關：線距 65 nm 時，40 nm 的導電微粒搭不到兩條線，臨界面積是 0；90 nm 的就會造成短路。微粒的尺寸分布常近似 $1/x^3$，越小越多，所以線距縮小時，臨界面積對良率的影響會快速增加。</p><p>Poisson 模型 $Y=e^{-A_cD_0}$ 假設缺陷彼此獨立、密度處處相同。實際上密度會隨位置與批次變動，若假設它服從 gamma 分布，就得到 <b>negative binomial model</b>：$Y=(1+A_cD_0/\alpha)^{-\alpha}$。$A_c$ 單位 cm²，$D_0$ 單位 cm⁻²，α 沒有單位；α 越小群聚越強，α 很大時回到 Poisson。</p><p>文獻常見的 α 約 0.3–7，大於 4 或 5 時已接近 Poisson。它的大面積群聚版本還假設群比晶粒大、群內缺陷均勻。晶粒很大時這可能不成立，所以不能把小晶粒擬合出的 α 直接拿去外推大晶粒。</p>` },
    { h: "縮小嫌疑範圍：監控、排序、比對", b: R`<p><b>inline monitor</b> 在製程途中量測或檢測，早一步發現問題；<b>wafer acceptance test</b>（WAT）在出廠前量切割道上的測試結構。兩者都是抽樣，全部正常也可能漏掉失效。</p><p>檢測靈敏度調高，會多抓到許多 <b>nuisance defect</b>。它們不影響電性，但會占用複檢時間，也會讓缺陷數與良率的關聯變弱。</p><p><b>Pareto analysis</b> 決定先做哪一項。排序要用「損失的晶粒數」，不要用「事件次數」，否則會把常見但影響小的問題排到前面。</p><p><b>commonality analysis</b> 找不良批次的共同機台。一定要同時看良好批次的比例：若 90% 的批次本來就經過 B 腔體，8 個不良批次中有 7 個經過它（88%）根本不算異常。確認之後，再用 <b>tool matching</b> 把腔體調到一致。</p>` },
    { h: "智慧製造：模型很準，警報卻不可信", b: R`<table><tr><th>應用</th><th>輸入 → 輸出</th><th>主要風險</th></tr><tr><td>fault detection and classification</td><td>感測訊號 → 是否異常、哪一類</td><td>異常太少，假警報淹沒真警報</td></tr><tr><td>virtual metrology</td><td>感測訊號 → 預測膜厚、線寬</td><td>保養後失準</td></tr><tr><td>predictive maintenance</td><td>健康指標 → 剩餘壽命</td><td>失效樣本少，效益難以對照</td></tr></table><p>偵測率 95%、<b>false alarm rate</b> 1%，聽起來很好。但異常只占 0.5% 時，警報中只有約 32% 是真的。這是基準率的問題，不是模型壞掉。報告時要同時給偵測率、誤報率與異常發生率，只寫 accuracy 沒有意義：永遠回答「正常」的模型，準確率也有 99.5%。</p><p><b>concept drift</b> 是輸入與輸出的關係改變，例如換零件或感測器老化。NIST 參與的 2025 年研究就把感測漂移列為虛擬量測的主要挑戰，並用模型的不確定度決定哪些晶圓要實際量測。結論是：虛擬量測減少量測，不能取代量測。</p>` },
    { h: "失效分析：先定位，再破壞", b: R`<p><b>electrical failure analysis</b>（EFA）從測試結果出發，用掃描診斷、光學或電子束探測把故障縮到很小的範圍。<b>physical failure analysis</b>（PFA）再去層、切截面，用電子顯微鏡看到實體原因。順序不能反：PFA 是破壞性的，切錯地方就沒有第二次機會。</p><p><b>voltage contrast</b> 是兩者之間常用的線索。電子束照射時，浮接與接地的導體表面電位不同，影像明暗就不同。在常用的低電壓條件下，接觸孔本該接地卻呈暗色，通常代表斷路；但明暗會隨電子能量與接面極性反轉，所以要和正常的鄰居比較，不能只看絕對亮度。</p><p>找到位置後，<b>focused ion beam</b> 切出截面或薄片，再送穿透式電子顯微鏡。晶背供電會擋住從背面進來的光學探測，因此先進製程更依賴電子束方法。</p><p>判讀時要問：看到的異常是原因，還是失效之後的結果？燒熔的金屬常是後者。至少要和一個良品的相同位置比較。</p>` },
    { h: "DPPM：測試篩掉多少，漏掉多少", b: R`<p>良率損失不等於客戶收到壞品，中間隔著測試。Williams–Brown 模型估計出貨不良率：$\mathrm{DL}=1-Y^{1-T}$。Y 是良率，T 是缺陷覆蓋率，兩者都用 0 到 1 的小數；DL 乘以 $10^6$ 就是 <b>defective parts per million</b>。</p><table><tr><th>良率 Y</th><th>覆蓋率 T</th><th>DPPM（估計）</th></tr><tr><td>90%</td><td>90%</td><td>約 10,500</td></tr><tr><td>90%</td><td>99%</td><td>約 1,050</td></tr></table><p>條件有三個：各缺陷獨立且發生機率相同；T 真的代表實際缺陷的覆蓋率；壞品只在出廠當下計算，不含使用後才失效的。若用單一固著故障模型算出的 T 代入，電阻性或時序缺陷可能沒被涵蓋，結果偏樂觀；若缺陷群聚，壞晶粒往往帶多個缺陷、比較容易被抓到，實際值又可能比較低。</p><p>所以這個式子適合比較方案、設定覆蓋率目標，不適合當成對客戶的保證。</p>` },
    { h: "英文用法：相關、懷疑、確認三個階段", b: R`<table><tr><th>階段</th><th>可以說</th><th>還不能說</th></tr><tr><td>只有共通性</td><td><i>is associated with</i>、<i>points to</i></td><td><i>is caused by</i></td></tr><tr><td>有機制與佐證</td><td><i>is the leading suspect</i>、<i>is likely due to</i></td><td><i>is the root cause</i></td></tr><tr><td>分批實驗重現並消除</td><td><i>was confirmed as the root cause</i></td><td><i>is the only cause</i></td></tr></table><p>數字的說法也要準：良率從 80% 升到 84%，是 <i>up four points</i>，或 <i>a five percent relative improvement</i>；寫 <i>up four percent</i> 會有歧義。對客戶說明時，把「看到的現象」「目前的判斷」「下一步與日期」分成三句，判斷那一句才用 likely 或 suspect；這樣即使根因後來改變，前後說法也不會互相矛盾。</p><p>易混淆：<b>defect</b>（製程上的缺陷）、<b>fault</b>（造成電路錯誤的缺陷，或機台異常）、<b>failure</b>（功能失效）。一個 defect 不一定變成 fault，一個 fault 也不一定在測試時表現為 failure。寫報告時不要混用。</p>` }
  ],
  quiz: [
    { q: "In the negative binomial yield model, what does a smaller alpha mean?", o: ["The defects are smaller on average", "The defect density is lower", "The defects are more strongly clustered", "The die has a larger critical area"], a: 2, w: "α 是群聚參數，越小代表群聚越強；α 很大時回到 Poisson。它不代表缺陷大小、密度或臨界面積。" },
    { q: "不良批次 8 批中有 7 批經過 B 腔體。下一步最需要哪個數字？", o: ["同期所有批次經過 B 腔體的比例", "B 腔體的採購價格與使用年數", "不良批次在測試時的平均溫度", "B 腔體下一次定期保養的日期"], a: 0, w: "沒有對照組就無法判斷。若同期大部分批次本來就經過 B 腔體，7／8 可能完全正常。" },
    { q: "True faults are 0.5% of runs. A model that always answers \"normal\" has what accuracy?", o: ["0.5 percent", "50 percent", "95 percent", "99.5 percent"], a: 3, w: "永遠回答正常，99.5% 的次數都對，卻一個異常也抓不到。異常稀少時，accuracy 不是好指標。" },
    { q: "線距 65 nm 的兩條導線，40 nm 的導電微粒落在上面，短路的臨界面積是多少？", o: ["等於兩條線的總面積", "零，微粒搭不到兩條線", "等於微粒本身的面積", "等於整顆晶粒的面積"], a: 1, w: "微粒比線距小，不論落在哪裡都不會同時碰到兩條線，所以這個尺寸的短路臨界面積是零。" },
    { q: "Why is electrical failure analysis usually done before physical failure analysis?", o: ["Because the physical step destroys the sample", "Because electrical results need no equipment", "Because customers never accept images", "Because electron microscopes need live signals"], a: 0, w: "物性失效分析要去層、切截面，不可逆。先用電性方法把位置縮小，才不會切錯地方。" },
    { q: "虛擬量測模型在機台保養後開始偏高 2 nm。最合理的處理是什麼？", o: ["維持模型不變，因為訓練時很準", "把製程目標改低 2 nm 來抵銷偏差", "停用所有實體量測，節省時間", "增加實體量測，更新並重新驗證模型"], a: 3, w: "保養改變了輸入與輸出的關係，屬於概念漂移。要用新的實體量測更新模型，並重新確認誤差範圍。" },
    { q: "Fault coverage rises from 99% to 99.9% at the same yield. What does the Williams-Brown model predict?", o: ["The shipped defect level stays the same.", "The shipped defect level rises slightly.", "The shipped defect level falls about tenfold.", "The shipped defect level falls to exactly zero."], a: 2, w: "DL 很小時約為 $(1-T)\\ln(1/Y)$，與 $1-T$ 成正比。$1-T$ 從 1% 降到 0.1%，DPPM 就約降為十分之一。" },
    { q: "良率損失集中在晶圓邊緣一圈，而且每片、每批都重複。最合適的英文描述是哪一個？", o: ["a purely random defect signature", "a likely systematic edge signature", "a confirmed test program error", "a proven particle contamination event"], a: 1, w: "跨晶圓、跨批次重複的環狀分布，指向系統性的邊緣效應；但根因還沒確認，所以用 likely，不用 confirmed 或 proven。" }
  ],
  next: "實驗貴又慢，能不能先在電腦裡做？下一集拆開 TCAD：方程式、網格、收斂，以及校準和湊數字的差別。",
  refs: [
    { t: "Bogdanov et al., Russian Microelectronics 2003：負二項良率模型、群聚參數範圍與假設", url: "https://arxiv.org/pdf/physics/0303039" },
    { t: "NPTEL Microelectronic Fabrication Lecture 35（缺陷尺寸分布與臨界面積，2026 年查閱）", url: "https://archive.nptel.ac.in/content/storage2/courses/103106075/Courses/Lecture35.html" },
    { t: "MIT OCW 2.830J 2008：良率模型、臨界面積與缺陷群聚的講課逐字稿", url: "https://ocw.mit.edu/courses/2-830j-control-of-manufacturing-processes-sma-6303-spring-2008/0cb41a6481a45e4f995b4adef328970b_0INq0CFpXpo.pdf" },
    { t: "國立臺灣大學 EDA 課程 2014 Lecture 7：缺陷覆蓋率與 defect level 公式、DPM 對照表", url: "https://cc.ee.ntu.edu.tw/~jhjiang/instruction/courses/spring14-eda/lec07.pdf" },
    { t: "Susto et al., ACD 2012（Maynooth University 典藏）：虛擬量測、FDC 與預測性維護回顧", url: "https://mural.maynoothuniversity.ie/id/eprint/4184/1/SMcL_automatic_control.pdf" },
    { t: "Han et al., IEEE Trans. Semicond. Manuf. 2025（NIST）：虛擬量測的漂移與動態抽樣", url: "https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=958452" },
    { t: "Thermo Fisher Scientific 白皮書：先進邏輯元件失效分析（電子束探測、晶背供電的影響，2026 年查閱）", url: "https://assets.thermofisher.com/TFS-Assets/CAD/Reference-Materials/failure-analysis-advanced-logic-devices-wp0035-en.pdf" }
  ]
},
// ---------------------------------------------------------- p08
{
  no: 8, id: "p08", phase: 3, tier: "模擬｜可信到什麼程度",
  title: "TCAD 與模型校準",
  hook: "模擬曲線和量測完全重合，審查委員卻說「這正是我擔心的地方」。他在擔心什麼？",
  goals: [
    "能寫出 Poisson、連續與漂移擴散方程式，並說明每一項的正負號與物理意義",
    "能檢查網格與收斂，算出 Debye 長度與外插到零網格的結果，並分辨數值誤差與模型誤差",
    "能用英文說出校準範圍、驗證方式與不確定度，回答「模型是不是湊出來的」這類質疑"
  ],
  tags: "TCAD、漂移擴散、Poisson 方程式、SRH 復合、網格、收斂、校準、過度擬合",
  formula: R`\begin{aligned}\nabla\cdot(\varepsilon\nabla\psi)&=-q\,(p-n+N_D^+-N_A^-)\\ \frac{\partial n}{\partial t}&=\frac{1}{q}\nabla\cdot\mathbf{J}_n+G-R,\qquad \mathbf{J}_n=q\mu_n n\mathbf{E}+qD_n\nabla n\\ \frac{\partial p}{\partial t}&=-\frac{1}{q}\nabla\cdot\mathbf{J}_p+G-R,\qquad \mathbf{J}_p=q\mu_p p\mathbf{E}-qD_p\nabla p\end{aligned}`,
  pre: [
    { q: "漂移和擴散，各由什麼推動？", a: "漂移由電場推動，擴散由濃度梯度推動。電子帶負電，但電子擴散電流寫成 $+qD_n\\nabla n$，因為負電荷與「往低濃度走」兩個負號相乘變成正號。" },
    { q: "求解器顯示已收斂，代表模擬結果正確嗎？", a: "不代表。收斂只表示離散後的方程式解到容許誤差內；網格太粗、模型選錯或參數不對，照樣會收斂到錯的答案。" },
    { q: "用同一組數據校準又用同一組數據驗證，問題在哪裡？", a: "這只能證明參數夠多、能貼合這組數據，不能證明模型能預測新的情況。驗證要用沒有參與校準的數據。" }
  ],
  terms: [
    { en: "drift-diffusion model", m: "/drɪft dɪˈfjuːʒən ˈmɑdəl/", zh: "漂移擴散模型", d: "以電場漂移與濃度擴散描述載子電流的傳輸模型。", col: "solve the drift-diffusion model／drift-diffusion model limitations", ex: "The drift-diffusion model assumes that carriers remain close to thermal equilibrium, an assumption that becomes questionable when the channel is only a few mean free paths long.", exZh: "漂移擴散模型假設載子接近熱平衡，當通道只有幾個平均自由程長時，這個假設就值得懷疑。", core: true },
    { en: "Poisson equation", m: "/pwɑˈsoʊn ɪˈkweɪʒən/", zh: "Poisson 方程式", d: "由電荷分布求電位的方程式。", col: "solve the Poisson equation／the coupled Poisson equation", ex: "Including interface charge in the Poisson equation shifted the simulated threshold voltage by forty millivolts, enough to explain most of the discrepancy reported last quarter.", exZh: "把介面電荷納入 Poisson 方程式後，模擬的臨界電壓移動了 40 mV，足以解釋上一季回報的大部分差異。", core: true },
    { en: "continuity equation", m: "/ˌkɑntəˈnuːəti ɪˈkweɪʒən/", zh: "連續方程式", d: "載子數守恆：濃度變化等於流入、產生減去復合。", col: "the electron continuity equation／solve both continuity equations", ex: "A quick check on the continuity equation is that, at steady state, the total current entering one contact should equal the total current leaving the others.", exZh: "檢查連續方程式的簡便方法是：在穩態下，流入一個接點的總電流應等於流出其他接點的總電流。", core: true },
    { en: "boundary condition", m: "/ˈbaʊndri kənˈdɪʃən/", zh: "邊界條件", d: "在模擬區域邊緣指定的電位、濃度、通量或溫度。", col: "apply a boundary condition／an ohmic boundary condition", ex: "Reviewers questioned the thermal boundary condition at the substrate, because fixing it at room temperature probably underestimates the lattice temperature in a packaged device.", exZh: "審稿人質疑基板的熱邊界條件，因為把它固定在室溫，很可能低估封裝後元件的晶格溫度。", core: true },
    { en: "mesh refinement", m: "/mɛʃ rɪˈfaɪnmənt/", zh: "網格加密", d: "在變化劇烈處縮小網格間距，以降低離散誤差。", col: "local mesh refinement／a mesh refinement study", ex: "We repeated the simulation with three levels of mesh refinement, and the on-current changed by less than half a percent between the two finest grids.", exZh: "我們用三種網格密度重複模擬，最細的兩種之間，導通電流的變化小於 0.5%。", core: true },
    { en: "convergence", m: "/kənˈvɝːdʒəns/", zh: "收斂", d: "疊代的更新量與殘差降到容許值以下。", col: "reach convergence／poor convergence at high bias", ex: "Convergence at every bias point shows that the discretized equations were solved, but it provides no evidence that the chosen physical models are appropriate.", exZh: "每個偏壓點都收斂，表示離散後的方程式已經解出，但無法證明所選的物理模型是合適的。", core: true },
    { en: "calibration", m: "/ˌkæləˈbreɪʃən/", zh: "校準", d: "調整模型參數，使模擬符合一組已知的量測數據。", col: "calibration against data／calibration against measured data", ex: "The calibration used devices with gate lengths between 20 and 100 nm; predictions below that range should be regarded as extrapolation and treated with caution.", exZh: "校準使用閘極長度 20 到 100 nm 的元件；低於這個範圍的預測應視為外推，要謹慎看待。", core: true },
    { en: "Shockley-Read-Hall recombination", m: "/ˈʃɑkli riːd hɔl ˌriːkɑmbəˈneɪʃən/", zh: "SRH 復合", d: "載子經由能隙中的缺陷能階復合或產生的過程。", col: "a Shockley-Read-Hall recombination lifetime／SRH leakage", ex: "Reverse leakage scales with the intrinsic concentration over this temperature range, which is consistent with Shockley-Read-Hall recombination centers near midgap rather than band-to-band tunneling.", exZh: "在這個溫度範圍，逆向漏電隨本質濃度變化，這與接近能隙中央的 SRH 復合中心一致，而不是能帶間穿隧。", core: true },
    { en: "sensitivity analysis", m: "/ˌsɛnsəˈtɪvəti əˈnæləsɪs/", zh: "敏感度分析", d: "逐一改變輸入，看輸出變化多少，找出最重要的參數。", col: "perform a sensitivity analysis／one-at-a-time sensitivity analysis", ex: "Our sensitivity analysis suggests that fin width matters far more than doping, though parameters were varied one at a time and interactions may have been missed.", exZh: "我們的敏感度分析顯示鰭片寬度遠比摻雜重要，不過參數是一次只變一個，可能漏掉交互作用。", core: true },
    { en: "model validation", m: "/ˈmɑdəl ˌvæləˈdeɪʃən/", zh: "模型驗證", d: "用沒有參與校準的數據，檢查模型的預測能力。", col: "independent model validation／a model validation data set", ex: "For model validation, we withheld two gate lengths and one temperature from the fit, and the prediction error on those cases remained below five percent.", exZh: "為了驗證模型，我們從擬合中保留兩種閘極長度與一個溫度，這些情況的預測誤差仍低於 5%。", core: true },
    { en: "uncertainty", m: "/ʌnˈsɝːtənti/", zh: "不確定度", d: "結果可能偏離真值的範圍，來源含量測、參數與模型。", col: "quantify the uncertainty／parameter uncertainty", ex: "The reported uncertainty includes measurement scatter and parameter spread, but not the error introduced by the choice of mobility model, which could be larger than both.", exZh: "回報的不確定度包含量測離散與參數分布，但不含選擇遷移率模型帶來的誤差，而後者可能比前兩者都大。", core: true },
    { en: "fitting parameter", m: "/ˈfɪtɪŋ pəˈræmətɚ/", zh: "擬合參數", d: "為了貼合數據而調整的參數，不一定有直接的物理意義。", col: "introduce a fitting parameter／the number of fitting parameters", ex: "Saturation velocity was treated as a fitting parameter, so the extracted value should not be interpreted as a measurement of the true carrier velocity.", exZh: "飽和速度被當成擬合參數，因此萃取出的數值不應解讀為真實載子速度的量測結果。", core: true },
    { en: "discretization", m: "/dɪˌskriːtəˈzeɪʃən/", zh: "離散化", d: "把連續方程式改寫成網格點上的代數方程式。", col: "finite-volume discretization／discretization error", ex: "Halving the grid spacing reduced the discretization error by roughly a factor of four, as would be expected from a method that is second-order accurate.", exZh: "網格間距減半，離散化誤差約降為四分之一，符合二階精度方法的預期。" },
    { en: "Newton iteration", m: "/ˈnuːtən ˌɪtəˈreɪʃən/", zh: "牛頓疊代", d: "用切線近似逐步逼近非線性方程組解的方法。", col: "a coupled Newton iteration／limit the number of Newton iterations", ex: "When the Newton iteration oscillated near breakdown, we reduced the bias step instead of loosening the tolerance, since a looser tolerance would only hide the problem.", exZh: "牛頓疊代在接近崩潰時振盪，我們縮小偏壓步階，而不是放寬容許誤差，因為放寬只會把問題藏起來。" },
    { en: "residual error", m: "/rɪˈzɪdʒuəl ˈɛrɚ/", zh: "殘差", d: "把目前的解代回方程式後，左右兩邊的差。", col: "monitor the residual error／residual error below tolerance", ex: "Although the residual error dropped by ten orders of magnitude, the simulated current still depended on the mesh, so the result cannot be considered reliable yet.", exZh: "雖然殘差下降了十個數量級，模擬電流仍然隨網格改變，所以結果還不能算可靠。" },
    { en: "initial guess", m: "/ɪˈnɪʃəl ɡɛs/", zh: "初始猜測", d: "疊代開始時使用的解，影響能否收斂。", col: "a good initial guess／use the previous bias point as the initial guess", ex: "Using the solution from the previous bias point as the initial guess usually restores stability, provided that the voltage step between points is kept small.", exZh: "用前一個偏壓點的解當初始猜測，通常可以恢復穩定，前提是兩點之間的電壓步階要小。" },
    { en: "density-gradient model", m: "/ˈdɛnsəti ˈɡreɪdiənt ˈmɑdəl/", zh: "密度梯度模型", d: "在漂移擴散中加入量子修正電位，描述載子離開介面的現象。", col: "enable the density-gradient model／a density-gradient quantum correction", ex: "The density-gradient model reproduces the shift of the electron peak away from the interface, but its effective masses were tuned to match a more rigorous quantum solution.", exZh: "密度梯度模型能重現電子峰值遠離介面的現象，但它的等效質量是調整過的，用來符合更嚴謹的量子解。" },
    { en: "hydrodynamic model", m: "/ˌhaɪdroʊdaɪˈnæmɪk ˈmɑdəl/", zh: "流體動力學模型", d: "另外求解載子能量平衡，讓載子溫度可以高於晶格。", col: "switch to the hydrodynamic model／hydrodynamic model transport parameters", ex: "The hydrodynamic model predicts a higher on-current than drift-diffusion for this device; without independent data, however, we cannot say which prediction is closer to reality.", exZh: "對這個元件，流體動力學模型預測的導通電流比漂移擴散高；但沒有獨立數據時，我們無法說哪個預測更接近真實。" },
    { en: "impact ionization", m: "/ˈɪmpækt ˌaɪənəˈzeɪʃən/", zh: "撞擊游離", d: "高能載子撞出新的電子電洞對，可引發累增崩潰。", col: "the impact ionization rate／impact ionization coefficients", ex: "Simulated breakdown voltage depends strongly on the impact ionization coefficients, so we list the exact parameter set in the appendix to allow others to reproduce the result.", exZh: "模擬的崩潰電壓與撞擊游離係數密切相關，因此我們在附錄列出完整參數，讓其他人能重現結果。" },
    { en: "process simulation", m: "/ˈprɑsɛs ˌsɪmjəˈleɪʃən/", zh: "製程模擬", d: "模擬佈植、擴散、氧化、蝕刻等步驟，得到結構與摻雜分布。", col: "run process simulation／process simulation of implantation and annealing", ex: "Doping profiles from process simulation were compared with SIMS data, and the agreement was within a factor of two except in the tail region.", exZh: "把製程模擬的摻雜分布與 SIMS 數據比較，除了尾端區域之外，差異在兩倍以內。" },
    { en: "parameter extraction", m: "/pəˈræmətɚ ɪkˈstrækʃən/", zh: "參數萃取", d: "由量測或模擬曲線反求模型參數的程序。", col: "a parameter extraction flow／extraction from low-drain curves", ex: "Parameter extraction followed a fixed order, starting with long-channel devices at low drain bias, so that each step constrained as few unknowns as possible.", exZh: "參數萃取依照固定順序，從低汲極偏壓的長通道元件開始，讓每一步要決定的未知數越少越好。" },
    { en: "overfitting", m: "/ˌoʊvɚˈfɪtɪŋ/", zh: "過度擬合", d: "參數太多，連雜訊也貼合，對新數據反而預測不準。", col: "avoid overfitting／a sign of overfitting", ex: "A fit error far below the measurement noise is a warning sign of overfitting, not a proof of accuracy, particularly when eight parameters describe one curve.", exZh: "擬合誤差遠低於量測雜訊，是過度擬合的警訊，而不是準確的證明，特別是用 8 個參數描述一條曲線的時候。" },
    { en: "goodness of fit", m: "/ˈɡʊdnəs əv fɪt/", zh: "配適度", d: "模型與數據吻合程度的指標，例如約化卡方。", col: "report the goodness of fit／a goodness of fit metric", ex: "Goodness of fit should be reported on both logarithmic and linear scales, because a curve that looks perfect in one can be poor in the other.", exZh: "配適度應該同時以對數與線性尺度回報，因為在一種尺度看來完美的曲線，在另一種可能很差。" },
    { en: "extrapolation", m: "/ɪkˌstræpəˈleɪʃən/", zh: "外推", d: "把模型用到校準數據範圍以外。", col: "extrapolation beyond the calibrated range／avoid extrapolation", ex: "The authors acknowledge that their prediction for the next node is an extrapolation, which makes the conclusion interesting as guidance but weak as evidence.", exZh: "作者承認對下一個節點的預測屬於外推，因此這個結論可以當作方向參考，但作為證據就很薄弱。" }
  ],
  parse: [
    {
      src: "Journal paper（模擬）｜校準與適用範圍",
      en: "After calibration against the long-channel devices, the model reproduces the measured short-channel currents within experimental error, which supports, but does not prove, the assumption that velocity saturation dominates transport in this range.",
      chunks: [
        { en: "After calibration against the long-channel devices, ", zh: "以長通道元件校準之後", role: "modifier" },
        { en: "the model ", zh: "這個模型", role: "subject" },
        { en: "reproduces ", zh: "重現了", role: "verb" },
        { en: "the measured short-channel currents ", zh: "量測到的短通道電流", role: "object" },
        { en: "within experimental error, ", zh: "在實驗誤差範圍內", role: "modifier" },
        { en: "which ", zh: "這一點", role: "connector" },
        { en: "supports, but does not prove, ", zh: "支持但不能證明", role: "verb" },
        { en: "the assumption that velocity saturation dominates transport in this range.", zh: "速度飽和主導此範圍傳輸的假設", role: "object" }
      ],
      zh: "以長通道元件校準之後，這個模型在實驗誤差範圍內重現了量測到的短通道電流；這支持但不能證明「速度飽和主導此範圍的傳輸」這項假設。",
      tip: "within experimental error 表示差異小於量測誤差，用它就必須說出誤差多大。supports, but does not prove 是很好用的分寸：短通道數據沒有參與校準，所以算是真正的驗證，但別的機制也可能給出相同電流。"
    },
    {
      src: "Response to reviewers（模擬）｜回覆參數過多的質疑",
      en: "We agree with the reviewer that two of the five fitting parameters are strongly correlated; we have therefore fixed one of them at its published value, and the revised uncertainty range is now reported alongside each prediction.",
      chunks: [
        { en: "We ", zh: "我們", role: "subject" },
        { en: "agree ", zh: "同意", role: "verb" },
        { en: "with the reviewer that two of the five fitting parameters are strongly correlated; ", zh: "審稿人所說，5 個擬合參數中有 2 個高度相關", role: "object" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "have therefore fixed ", zh: "因此已經固定", role: "verb" },
        { en: "one of them at its published value, ", zh: "其中一個，採用已發表的數值", role: "object" },
        { en: "and ", zh: "並且", role: "connector" },
        { en: "the revised uncertainty range ", zh: "修訂後的不確定度範圍", role: "subject" },
        { en: "is now reported ", zh: "現在列出", role: "verb" },
        { en: "alongside each prediction.", zh: "在每個預測旁邊", role: "modifier" }
      ],
      zh: "我們同意審稿人的意見：5 個擬合參數中有 2 個高度相關；因此我們把其中一個固定為已發表的數值，並在每個預測旁邊列出修訂後的不確定度範圍。",
      tip: "回覆審稿的三步：agree 承認具體問題、have fixed 說明已做的修改（現在完成式）、is now reported 指出改在哪裡。沒有用 slightly 或 only 淡化問題，可信度反而更高。"
    }
  ],
  dialog: [
    { who: "Mia", en: "The simulated curve lies right on top of the data. I think the calibration is finished.", zh: "模擬曲線和數據完全重疊。我想校準已經完成了。" },
    { who: "Leo", en: "How many parameters did you adjust?", zh: "你調了幾個參數？" },
    { who: "Mia", en: "Seven, including mobility, saturation velocity, and contact resistance.", zh: "7 個，包括遷移率、飽和速度和接觸電阻。" },
    { who: "Leo", en: "For one transfer curve? With that many, almost any model would fit. What did you use for model validation?", zh: "只用一條轉移曲線？參數這麼多，幾乎任何模型都貼得上。你用什麼做模型驗證？" },
    { who: "Mia", en: "Nothing yet. I could hold back the shortest gate length and the high-temperature data.", zh: "還沒有。我可以保留最短的閘極長度和高溫數據。" },
    { who: "Leo", en: "Good. Then run a sensitivity analysis and tell me which parameters the data can actually constrain.", zh: "很好。再跑一次敏感度分析，告訴我數據真正能決定哪些參數。" },
    { who: "Mia", en: "Contact resistance and mobility probably trade off against each other at low drain bias.", zh: "接觸電阻和遷移率在低汲極偏壓下，很可能會互相抵銷。" },
    { who: "Leo", en: "Exactly, so measure one of them separately. And did you check mesh refinement near the interface?", zh: "沒錯，所以其中一個要另外量測。還有，介面附近的網格加密你檢查過嗎？" },
    { who: "Mia", en: "I got convergence at every bias point, so I assumed the mesh was fine.", zh: "每個偏壓點都收斂，所以我以為網格沒問題。" },
    { who: "Leo", en: "Those are different things. Convergence means the solver finished, not that the grid is fine enough.", zh: "那是兩回事。收斂代表求解器做完了，不代表網格夠細。" },
    { who: "Mia", en: "Understood. I'll halve the spacing twice and report the change together with the uncertainty.", zh: "了解。我會把間距連續減半兩次，並把變化和不確定度一起回報。" }
  ],
  drill: [
    { s: "The ____ equation links electric potential to charge density.", a: ["Poisson", "Poisson's"], zh: "Poisson 方程式把電位和電荷密度連起來。", hint: "法國數學家的姓氏，也出現在良率模型" },
    { s: "The ____ equation expresses conservation of carriers.", a: ["continuity"], zh: "連續方程式表示載子守恆。", hint: "continue 的名詞" },
    { s: "The solver reached ____ after six iterations.", a: ["convergence"], zh: "求解器疊代 6 次後達到收斂。", hint: "動詞是 converge" },
    { s: "We adjusted the model parameters during ____ against measured curves.", a: ["calibration"], zh: "我們對照量測曲線，在校準過程中調整模型參數。", hint: "儀器使用之前也要做這件事" },
    { s: "Model ____ must use data that were not part of the fit.", a: ["validation"], zh: "模型驗證必須使用沒有參與擬合的數據。", hint: "形容詞是 valid" },
    { s: "At an ohmic contact, the ____ condition fixes the potential and carrier density.", a: ["boundary"], zh: "在歐姆接點，邊界條件固定電位與載子濃度。", hint: "也指國家或土地的界線" },
    { s: "A finer ____ is needed where the potential changes quickly.", a: ["mesh", "grid"], zh: "電位變化快的地方需要較細的網格。", hint: "字面意思是「網」" },
    { s: "Using the model outside the calibrated range is called ____.", a: ["extrapolation"], zh: "把模型用到校準範圍以外，稱為外推。", hint: "和 interpolation（內插）相對" },
    { s: "Too many fitting parameters and too little data often lead to ____.", a: ["overfitting", "over-fitting"], zh: "擬合參數太多、數據太少，常導致過度擬合。", hint: "over 開頭" },
    { s: "Every prediction should come with an estimate of its ____.", a: ["uncertainty", "uncertainties"], zh: "每個預測都應附上不確定度的估計。", hint: "certain 加上否定字首，再變名詞" }
  ],
  practice: {
    intro: "以下數值都是練習用數字。矽在 300 K 的相對介電常數取 11.7，$kT/q=0.02585$ V，$n_i=10^{10}\\ \\mathrm{cm^{-3}}$，$\\varepsilon_0=8.854\\times10^{-14}$ F/cm，$q=1.602\\times10^{-19}$ C。",
    items: [
      { q: "矽中載子濃度 $10^{18}\\ \\mathrm{cm^{-3}}$ 的區域，Debye 長度 $L_D=\\sqrt{\\varepsilon kT/(q^2N)}$ 是多少 nm？", a: 4.09, tol: 0.05, hint: "把 $kT/q^2$ 寫成 $(kT/q)/q$，先用 cm 算，最後乘 $10^7$ 換成 nm。", explain: "$\\varepsilon=11.7\\times8.854\\times10^{-14}=1.036\\times10^{-12}$ F/cm；$L_D=\\sqrt{\\dfrac{1.036\\times10^{-12}\\times0.02585}{1.602\\times10^{-19}\\times10^{18}}}$，算出 $4.09\\times10^{-7}$ cm，即 4.09 nm。網格間距若大於它，電位變化就會被抹平。" },
      { q: "空乏區中 $n\\approx p\\approx0$，陷阱在能隙中央（$n_1=p_1=n_i$），$\\tau_n=\\tau_p=1$ µs。SRH 淨復合率 R 是多少？（單位 $10^{15}\\ \\mathrm{cm^{-3}s^{-1}}$，注意正負號）", a: -5, scale: 1e15, tol: 0.05, hint: "分子是 $np-n_i^2$。結果為負代表什麼？", explain: "$R=\\dfrac{0-n_i^2}{\\tau_p n_i+\\tau_n n_i}=-\\dfrac{n_i}{\\tau_n+\\tau_p}=-\\dfrac{10^{10}}{2\\times10^{-6}}=-5\\times10^{15}$。負號代表淨產生，這就是逆向偏壓下的產生漏電。" },
      { q: "網格間距 2、1、0.5 nm 算出的導通電流是 620、605、601.25 µA/µm。假設觀察到的收斂階數不變，外插到零間距是多少 µA/µm？", a: 600, tol: 0.3, hint: "先由兩次變化量的比值求階數 p，再用 $f_0=f_1+(f_1-f_2)/(2^p-1)$，其中 $f_1$ 是最細網格的結果。", explain: "變化量 15 與 3.75，比值 4，所以 $p=\\log_2 4=2$。$f_0=601.25+(601.25-605)/(4-1)=601.25-1.25=600$。最細網格的離散誤差約 0.2%。" },
      { q: "模型用 2 個擬合參數描述 6 個臨界電壓數據，殘差為 4、−3、5、−2、1、−5 mV，每點量測標準差 4 mV。約化卡方是多少？", a: 1.25, tol: 0.01, hint: "把每個殘差除以標準差再平方相加，最後除以自由度（數據數減參數數）。", explain: "平方和 $16+9+25+4+1+25=80$，$\\chi^2=80/16=5$；自由度 $6-2=4$；$\\chi^2_\\nu=5/4=1.25$，接近 1，表示殘差大小與量測雜訊相當。遠小於 1 要懷疑過度擬合或高估誤差，遠大於 1 表示模型不足或低估誤差。這個判斷只適合近似線性的模型；非線性、參數相關時，自由度不好定義。" }
    ]
  },
  notes: [
    { h: "TCAD 在算什麼：三條方程式，三個未知數", b: R`<p>TCAD 分兩段：<b>process simulation</b> 算出結構與摻雜分布，元件模擬再由這個結構算出電流與電壓。元件模擬最常用的是 <b>drift-diffusion model</b>，在每個網格點解三個未知數：電位 ψ、電子濃度 n、電洞濃度 p。</p><p>對應的三條方程式是一條 <b>Poisson equation</b> 與兩條 <b>continuity equation</b>。前者由電荷決定電位，後者確保載子不會憑空出現或消失；電流由電場與濃度梯度決定，又回頭改變電荷，所以三條要一起解。</p><p>它的計算量遠小於量子傳輸模型，因此能大量掃描尺寸與偏壓。代價是假設：載子接近局部熱平衡，遷移率只由當地的電場與摻雜決定。這兩個假設在極短通道都會動搖，第 6 則會回來談。</p>` },
    { h: "正負號：最常寫錯的地方", b: R`<p><b>Poisson</b>：$\nabla\cdot(\varepsilon\nabla\psi)=-q(p-n+N_D^+-N_A^-)$。ε 是介電常數（F/cm），q 是基本電荷（C），濃度單位 cm⁻³。帶正電的電洞與游離施體在括號內為正；電場 $\mathbf{E}=-\nabla\psi$，負號就從這裡來。</p><table><tr><th></th><th>電子</th><th>電洞</th></tr><tr><td>電流密度（A/cm²）</td><td>$q\mu_n n\mathbf{E}+qD_n\nabla n$</td><td>$q\mu_p p\mathbf{E}-qD_p\nabla p$</td></tr><tr><td>連續方程式</td><td>$\dfrac{\partial n}{\partial t}=+\dfrac1q\nabla\cdot\mathbf{J}_n+G-R$</td><td>$\dfrac{\partial p}{\partial t}=-\dfrac1q\nabla\cdot\mathbf{J}_p+G-R$</td></tr></table><p>電子帶負電，電流方向與電子流相反，所以電子連續方程式的散度項是正號，電洞是負號。自我檢查：穩態時把兩式相減，會得到 $\nabla\cdot(\mathbf{J}_n+\mathbf{J}_p)=0$，也就是總電流守恆。如果你的式子做不到，就是正負號錯了。</p><p>遷移率與擴散係數以 Einstein 關係相連，$D=\mu kT/q$；這個形式只適用於非簡併半導體，重摻雜區要用 Fermi-Dirac 統計修正。</p>` },
    { h: "產生與復合：漏電從哪裡來", b: R`<p><b>Shockley-Read-Hall recombination</b> 描述載子經由缺陷能階復合：</p><p>$$R=\frac{np-n_i^2}{\tau_p(n+n_1)+\tau_n(p+p_1)}$$</p><p>$\tau_n$、$\tau_p$ 是電子與電洞的生命期（s），$n_1$、$p_1$ 由陷阱能階決定；陷阱在能隙中央時兩者約等於 $n_i$。注意交叉配對：$\tau_p$ 乘的是電子濃度。</p><p>看分子就知道方向：$np>n_i^2$ 時 R 為正，淨復合；逆向偏壓的空乏區 $np&lt;n_i^2$，R 為負，變成淨產生，也就是接面漏電。p 型材料在低階注入時，式子簡化為 $R\approx\Delta n/\tau_n$，由少數載子決定。</p><p>高電場時要再加 <b>impact ionization</b>：$G=(\alpha_n|\mathbf{J}_n|+\alpha_p|\mathbf{J}_p|)/q$，α 是游離係數（cm⁻¹），隨電場急遽上升。崩潰電壓對這組係數很敏感，報告一定要寫明採用哪一組參數。</p>` },
    { h: "網格與邊界：答案不該取決於格子", b: R`<p>電腦解的是離散後的方程式。<b>discretization</b> 把連續的曲線換成格點，間距太大就會漏掉變化。一個下限參考是 Debye 長度 $L_D=\sqrt{\varepsilon kT/(q^2N)}$：矽在室溫、$10^{16}$ cm⁻³ 時約 41 nm，$10^{18}$ 時約 4.1 nm，$10^{20}$ 時約 0.4 nm。接面、反轉層與介面要特別密。</p><p>電流項通常用 Scharfetter–Gummel 法。相鄰格點的電位差大於約 $2kT/q$ 時，直接用中央差分會算出振盪甚至負的濃度；這個方法在格點之間用指數函數內插，可以避免。</p><p><b>mesh refinement</b> 的正確做法是把間距連續減半，看輸出是否趨於定值。如果變化量每次縮為四分之一，就是二階收斂，可以外插到零間距。要檢查的是你真正要報告的量，例如漏電，不能只看導通電流。</p><p><b>boundary condition</b> 同樣會影響答案：歐姆接點固定電位與濃度，沒有接點的外邊界設為沒有電流與電場流出，熱模擬則要指定散熱面。模擬區域切得太小，邊界就會干擾結果。</p>` },
    { h: "收斂：求解器做完了，不等於答案對", b: R`<p>方程式是非線性的，要用 <b>Newton iteration</b>：從 <b>initial guess</b> 出發，用切線算修正量，反覆更新。靠近解時誤差約以平方速度縮小，離太遠則可能發散。所以要從零偏壓開始，一小步一小步加壓，用前一點的解當下一點的起點。</p><p><b>convergence</b> 的判斷看兩件事：更新量夠小，<b>residual error</b> 也夠小。</p><table><tr><th>誤差來源</th><th>怎麼發現</th><th>怎麼處理</th></tr><tr><td>疊代誤差</td><td>殘差、各接點電流總和不為零</td><td>縮小步階、收緊容許值</td></tr><tr><td>離散誤差</td><td>換網格後答案改變</td><td>加密網格、外插</td></tr><tr><td>參數誤差</td><td>和量測有系統性偏差</td><td>獨立量測、校準</td></tr><tr><td>模型誤差</td><td>換尺寸、溫度就失準</td><td>改用更完整的模型</td></tr></table><p>順序很重要：先排除前兩項，才能談校準。否則就是用物理參數去補網格的錯，換一個結構馬上露餡。</p>` },
    { h: "模型的邊界：漂移擴散什麼時候不夠", b: R`<p>通道短到只剩幾個平均自由程時，載子還沒散射幾次就到了汲極。漂移擴散假設速度只看當地電場，既看不到速度過衝，也沒有注入速度的上限，預測可能偏低，也可能偏高，要看參數怎麼設。</p><table><tr><th>模型</th><th>多了什麼</th><th>代價</th></tr><tr><td>drift-diffusion</td><td>基本款</td><td>局部平衡假設</td></tr><tr><td>density-gradient model</td><td>量子修正，電子峰值離開介面</td><td>等效質量要擬合</td></tr><tr><td>hydrodynamic model</td><td>載子溫度與能量平衡</td><td>參數多、較難收斂</td></tr><tr><td>Boltzmann 求解、NEGF</td><td>能量分布、量子傳輸</td><td>計算量大，常只算小結構</td></tr></table><p>業界常用分層做法：先用嚴謹模型算少數案例，再用它校準快速模型。2024 年 SISPAD 有兩篇論文就是如此：一篇用次能帶 Boltzmann 求解器校準奈米片的漂移擴散參數，另一篇用 NEGF 校準含 <b>density-gradient</b> 修正的模型。</p><p>此時參考值本身也是模擬，不是量測。寫作時要說 <i>calibrated to NEGF results</i>，不能只寫 calibrated。</p>` },
    { h: "校準、驗證與過度擬合", b: R`<p><b>calibration</b> 是調整參數去貼合數據；<b>model validation</b> 是用沒看過的數據考它。兩者用同一組數據，就等於考試前先發答案。保留的數據也要選會分出高下的條件：如果幾組參數在那個條件下算出來都差不多，就考不出誰對。</p><p>好的 <b>parameter extraction</b> 有順序：長通道、低汲極偏壓先定電容、功函數與低電場遷移率，再定串聯電阻，最後才用短通道、高偏壓定飽和速度。先做 <b>sensitivity analysis</b>，確認這條曲線真的能決定你要調的參數。兩個 <b>fitting parameter</b> 若互相抵銷（例如接觸電阻與遷移率），就要另外量測其中一個。</p><p><b>overfitting</b> 的徵兆有三個：殘差遠小於量測雜訊、參數跑到不合物理的數值、換一個尺寸就失準。<b>goodness of fit</b> 可用約化卡方，接近 1 較合理，但只適合近似線性的模型；模型非線性、參數又彼此相關時，自由度不好定義。次臨界區要看對數尺度，導通區要看線性尺度。</p><p><b>uncertainty</b> 至少要含量測離散與參數範圍。模型形式本身的誤差最難估，做法是換一個模型重算，把差異當成下限。超出校準範圍的預測叫 <b>extrapolation</b>，可以做，但要標明。</p>` },
    { h: "英文用法：替模擬結果設定強度", b: R`<table><tr><th>寫法</th><th>隱含的證據</th></tr><tr><td><i>The model fits the data.</i></td><td>調過參數，只代表貼合</td></tr><tr><td><i>The model reproduces the trend.</i></td><td>方向對，數值未必</td></tr><tr><td><i>The model predicts withheld data within 5%.</i></td><td>有獨立驗證，最有說服力</td></tr><tr><td><i>agrees within experimental error</i></td><td>差異小於已說明的量測誤差</td></tr><tr><td><i>The simulation suggests that …</i></td><td>提供機制線索，等待實驗</td></tr></table><p>避免 <i>The simulation proves that …</i>：模擬只能說明「若這些假設成立，會發生什麼」。也別只寫 <i>good agreement</i>，要給數字與範圍，例如 <i>within 5% for gate lengths from 20 to 100 nm</i>。</p><p>被問「這是不是湊出來的？」時，可以這樣回答：<i>Three parameters were adjusted, all on long-channel devices. The short-channel results were not used in the fit.</i> 先說調了幾個、用哪些數據，再說哪些是真正的預測。</p><p>易混淆：<b>verification</b> 問「方程式有沒有解對」（網格、收斂），<b>validation</b> 問「解的是不是對的方程式」（和實驗比較）。</p>` }
  ],
  quiz: [
    { q: "The solver converged at every bias point. What has been shown?", o: ["The mesh is fine enough for leakage current", "The discretized equations were solved to tolerance", "The physical models match the real device", "The calibration parameters are all unique"], a: 1, w: "收斂只代表離散方程式解到容許誤差內。網格是否夠細、模型是否合適、參數是否唯一，都要另外檢查。" },
    { q: "電子連續方程式 $\\partial n/\\partial t$ 的散度項是 $+\\frac{1}{q}\\nabla\\cdot\\mathbf{J}_n$，為什麼是正號？", o: ["電子的擴散係數比電洞大", "產生率永遠大於復合率", "電子帶負電，電流與電子流方向相反", "電場的方向定義為由負到正"], a: 2, w: "電子的粒子流 $\\mathbf{F}_n=-\\mathbf{J}_n/q$，守恆式 $\\partial n/\\partial t=-\\nabla\\cdot\\mathbf{F}_n+G-R$，兩個負號相乘變成正號。電洞帶正電，所以是負號。" },
    { q: "In a reverse-biased depletion region, np is much smaller than the square of ni. What does the SRH formula give?", o: ["A negative rate, meaning net generation", "A positive rate, meaning net recombination", "A rate of zero, since no carriers exist", "An infinite rate, since lifetimes vanish"], a: 0, w: "分子 $np-n_i^2$ 為負，淨復合率為負，代表淨產生電子電洞對，也就是逆向漏電的來源之一。" },
    { q: "網格間距減半兩次，導通電流的變化量依序是 15 和 3.75。這代表什麼？", o: ["網格越細，結果越不穩定", "求解器在細網格沒有收斂", "模型對遷移率的假設錯誤", "二階收斂，可外插估計零間距的值"], a: 3, w: "變化量縮為四分之一，$2^p=4$，p＝2，屬於二階收斂，可用 Richardson 外插。它不能說明物理假設對不對。" },
    { q: "A model with eight fitting parameters matches one curve far better than the measurement noise. What is the best reading?", o: ["The model is validated for other devices.", "The measurement noise must be zero.", "This is a warning sign of overfitting.", "The parameters are now physical constants."], a: 2, w: "殘差遠小於雜訊，代表模型連雜訊也貼合了。要用保留的數據驗證，並減少參數。" },
    { q: "校準用閘極長度 20–100 nm 的元件。要報告 12 nm 的預測，最合適的寫法是哪一個？", o: ["標明是外推，並給出較大的不確定度", "寫成已驗證，因為校準誤差很小", "寫成量測值，因為模型符合物理", "不提校準範圍，避免讀者誤會"], a: 0, w: "12 nm 在校準範圍以外，屬於外推；短通道物理也可能改變。要標明範圍與不確定度，不能稱為驗證或量測。" },
    { q: "Which sentence makes the most defensible claim?", o: ["The simulation proves that traps cause the leakage.", "Good agreement was obtained in all cases.", "The model is correct because the fit is excellent.", "The model predicts the withheld data within 5%."], a: 3, w: "指出數據沒有參與擬合，又給出數字，證據最明確。proves 過強，good agreement 沒有數字，fit 好不代表模型正確。" },
    { q: "低汲極偏壓下，提高遷移率與提高接觸電阻可以互相抵銷。最好的處理方式是什麼？", o: ["兩個都放開，讓最佳化程式決定", "另外量測接觸電阻，再擬合遷移率", "兩個都設為零，簡化模型", "增加第三個擬合參數來區分兩者的影響"], a: 1, w: "兩個參數高度相關時，單一曲線無法分辨。用獨立量測固定其中一個，另一個才有意義；增加參數只會更糟。" }
  ],
  next: "單顆元件算得準，系統還要餵得飽、供得了電、散得掉熱。下一集看 AI 晶片的記憶體頻寬、供電與散熱。",
  refs: [
    { t: "Purdue ECE606（Klimeck）2012 Lecture 13：連續方程式、Poisson 方程式的正負號與數值解", url: "https://engineering.purdue.edu/~ee606/downloads/ECE606_f12_Lecture13.pdf" },
    { t: "Farrell et al., WIAS Preprint 2263, 2016：漂移擴散、SRH 式與 Scharfetter–Gummel 數值方法", url: "https://www.wias-berlin.de/preprint/2263/wias_preprints_2263.pdf" },
    { t: "TU Wien（Sharma 博士論文）附錄 A：半導體基本方程式（2026 年查閱）", url: "https://www.iue.tuwien.ac.at/phd/sharma/node-The-Basic-Semiconductor-Equations.html" },
    { t: "NASA Glenn：Examining Spatial (Grid) Convergence（收斂階數與 Richardson 外插，2026 年查閱）", url: "https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html" },
    { t: "Hasselt University：元件模擬背景說明（初始猜測、牛頓法與 Scharfetter–Gummel 穩定性，2026 年查閱）", url: "https://research.edm.uhasselt.be/simiconductor/web/backgroundinfo.html" },
    { t: "Hung et al., SISPAD 2024：以次能帶 Boltzmann 求解器校準奈米片 TCAD 參數", url: "https://in4.iue.tuwien.ac.at/pdfs/sispad2024/SISPAD_2024_40.pdf" },
    { t: "Dutta et al., SISPAD 2024：以 NEGF 校準密度梯度漂移擴散模型", url: "https://in4.iue.tuwien.ac.at/pdfs/sispad2024/SISPAD_2024_57.pdf" },
    { t: "Andrae et al., arXiv:1012.3754：約化卡方的適用條件與限制（2010）", url: "https://arxiv.org/abs/1012.3754" }
  ]
},
{
  no: 9, id: "p09", phase: 4, tier: "系統｜記憶體、供電與散熱",
  title: "AI 晶片與系統級封裝",
  hook: "客戶問「Your chip has twice the compute. Why isn't it twice as fast?」，你要從哪一個瓶頸開始回答？",
  goals: [
    "能用 roofline 模型判斷一個工作負載卡在 memory wall，還是卡在運算能力",
    "能說明 reticle limit 的由來，並比較小晶片封裝、wafer-scale integration 與 glass core substrate 的取捨與量產狀態",
    "能用英文說出供電、散熱與光學互連的證據強度，把 sampling、qualification、volume production 分清楚"
  ],
  tags: "記憶體牆、HBM、光罩極限、小晶片、供電網路、液冷、共同封裝光學、玻璃核心基板",
  formula: R`P_{\mathrm{att}}=\min\left(P_{\mathrm{peak}},\ B\times I\right),\qquad P_{\mathrm{move}}=B_{\mathrm{bit}}\times E_{\mathrm{bit}}`,
  pre: [
    { q: "把 AI 晶片的運算單元加倍，記憶體頻寬不變，實際速度一定加倍嗎？", a: "不一定。如果工作負載一直在等資料，瓶頸是記憶體頻寬，多出來的運算單元只會閒置。這就是 memory wall。" },
    { q: "為什麼單顆晶粒不能無限做大？", a: "曝光機一次能曝的範圍有上限，通常是 26 mm × 33 mm，也就是 858 mm²，叫做 reticle limit。面積越大，良率也越低。" },
    { q: "「This package is sampling now.」代表已經量產了嗎？", a: "沒有。sampling 是送樣給客戶評估，後面還有 qualification（驗證）和 ramp（爬坡），才到 volume production（量產）。" }
  ],
  terms: [
    { en: "memory wall", m: "/ˈmɛməri ˌwɔl/", zh: "記憶體牆", d: "運算能力成長快過記憶體頻寬，使系統大多時間在等資料。", col: "hit the memory wall／the memory wall problem", ex: "Our profiling data suggest that the workload hits the memory wall long before it uses the available compute, so adding more cores is unlikely to double the measured throughput.", exZh: "我們的效能分析資料指向：這個工作負載在用滿運算能力之前就撞上記憶體牆，因此增加核心不太可能讓實測吞吐量加倍。", core: true },
    { en: "compute density", m: "/kəmˈpjut ˈdɛnsəti/", zh: "運算密度", d: "單位面積（或體積、功率）所能提供的運算量。", col: "higher compute density／compute density per square millimeter", ex: "Compute density improved by about forty percent in this design, but the authors do not report whether the comparison was made at the same supply voltage and precision.", exZh: "這個設計的運算密度約提高四成，但作者沒有說明比較時是否採用相同的供應電壓與數值精度。", core: true },
    { en: "reticle limit", m: "/ˈrɛtɪkəl ˈlɪmɪt/", zh: "光罩極限（單次曝光面積上限）", d: "曝光機一次能曝的最大面積，通常為 26 mm × 33 mm。", col: "a reticle-limited die／beyond the reticle limit", ex: "Because the proposed die would exceed the reticle limit, we recommend splitting the design into four chiplets instead of relying on field stitching for the first product.", exZh: "由於提案的晶粒會超過光罩極限，我們建議第一代產品把設計拆成四顆小晶片，而不是依賴曝光場拼接。", core: true },
    { en: "die-to-die interface", m: "/ˌdaɪ tə ˈdaɪ ˈɪntɚˌfeɪs/", zh: "晶粒對晶粒介面", d: "同一封裝內兩顆晶粒互傳資料的電路與協定。", col: "a standard die-to-die interface／die-to-die link", ex: "The die-to-die interface was tested only at room temperature, so the reported bit error rate may not hold across the full operating range of the final package.", exZh: "這個晶粒對晶粒介面只在室溫下測試過，因此論文中的位元錯誤率在成品封裝的完整操作範圍內不一定成立。", core: true },
    { en: "base die", m: "/ˈbeɪs ˌdaɪ/", zh: "基底晶粒", d: "HBM 堆疊最底層的晶粒，負責對外介面、測試與緩衝。", col: "a logic base die／custom base die", ex: "Moving the base die to a logic process allows the memory vendor to add custom functions, although it also ties the memory roadmap to foundry capacity and cost.", exZh: "把基底晶粒改用邏輯製程，讓記憶體廠能加入客製功能，但也使記憶體藍圖受到晶圓代工產能與成本牽制。", core: true },
    { en: "power delivery network", m: "/ˈpaʊɚ dɪˈlɪvəri ˈnɛtˌwɝk/", zh: "供電網路", d: "從電壓調節器經電路板、封裝到電晶體的整條供電路徑。", col: "PDN impedance／design the power delivery network", ex: "Simulations indicate that the power delivery network causes most of the voltage droop, but this conclusion depends on the assumed switching activity and should be confirmed on silicon.", exZh: "模擬指出大部分的電壓下陷來自供電網路，但這個結論取決於假設的切換活動，應以實際晶片確認。", core: true },
    { en: "thermal throttling", m: "/ˈθɝməl ˈθrɑtəlɪŋ/", zh: "過熱降頻", d: "溫度到達上限時，晶片自動降低頻率或電壓以減少發熱。", col: "trigger thermal throttling／avoid thermal throttling", ex: "Performance dropped by nearly twelve percent after ten minutes, which is consistent with thermal throttling, although we did not record the clock frequency during that particular run.", exZh: "十分鐘後效能下降近 12%，這和過熱降頻相符，不過那一次測試我們沒有記錄時脈頻率。", core: true },
    { en: "co-packaged optics", m: "/ˌkoʊ ˈpækɪdʒd ˈɑptɪks/", zh: "共同封裝光學（CPO）", d: "把光電轉換元件放進交換器或處理器的封裝，縮短電訊號路徑。", col: "a co-packaged optics switch／CPO adoption", ex: "Co-packaged optics can reduce electrical loss between the switch and the optical engine, but field serviceability remains a concern that several customers raised during our review meeting.", exZh: "共同封裝光學能降低交換器與光引擎之間的電損耗，但多位客戶在審查會議中提出，現場維修性仍是疑慮。", core: true },
    { en: "wafer-scale integration", m: "/ˈweɪfɚ ˌskeɪl ˌɪntəˈɡreɪʃən/", zh: "晶圓級整合", d: "把整片晶圓做成一顆互相連通的大晶片，不切成小晶粒。", col: "wafer-scale integration of AI cores／a wafer-scale engine", ex: "Wafer-scale integration avoids many package-level links, yet it works only if the architecture can detect defective cores and route around them without a visible performance loss.", exZh: "晶圓級整合省去許多封裝層級的連線，但前提是架構能找出有缺陷的核心並繞過它們，而且看不出效能損失。", core: true },
    { en: "glass core substrate", m: "/ˌɡlæs ˈkɔr ˈsʌbstreɪt/", zh: "玻璃核心基板", d: "用玻璃取代有機材料當核心層的封裝基板，較平整、翹曲較小。", col: "a glass core substrate prototype／switch to glass core", ex: "The supplier described its glass core substrate as nearly ready, but the reliability data we received cover only small samples and do not yet support a production decision.", exZh: "供應商說他們的玻璃核心基板接近就緒，但我們收到的可靠度資料只涵蓋少量樣品，還不足以支持量產決策。", core: true },
    { en: "liquid cooling", m: "/ˈlɪkwɪd ˈkulɪŋ/", zh: "液冷", d: "用液體把熱從晶片帶走，單位體積的吸熱能力遠高於空氣。", col: "direct-to-chip liquid cooling／liquid-cooled rack", ex: "Liquid cooling becomes difficult to avoid at this rack power, although the retrofit cost for an existing building should be included before we compare the two options.", exZh: "在這樣的機櫃功率下很難避免使用液冷，不過在比較兩個方案之前，應先納入既有建築的改裝成本。", core: true },
    { en: "total cost of ownership", m: "/ˌtoʊtəl ˈkɔst əv ˈoʊnɚˌʃɪp/", zh: "總持有成本（TCO）", d: "設備從採購、耗電、散熱到維護的全部成本。", col: "lower the total cost of ownership／a TCO model", ex: "The faster accelerator costs more to buy, but our model suggests a lower total cost of ownership if the average utilization stays above roughly sixty percent.", exZh: "較快的加速器買起來比較貴，但我們的模型顯示，如果平均使用率維持在約 60% 以上，總持有成本會較低。", core: true },
    { en: "inference", m: "/ˈɪnfərəns/", zh: "推論", d: "用訓練好的模型產生答案的階段，和訓練（training）相對。", col: "inference latency／run inference at the edge", ex: "For inference at small batch sizes, the measured token rate tracks memory bandwidth much more closely than peak compute, which supports the bottleneck argument in our earlier report.", exZh: "在小批次的推論中，實測的 token 速率跟著記憶體頻寬走，而不是跟著峰值運算，這支持我們先前報告的瓶頸論點。" },
    { en: "energy per bit", m: "/ˈɛnɚdʒi pɚ bɪt/", zh: "每位元能量", d: "搬動一個位元所耗的能量，常用單位為 pJ/bit。", col: "reduce energy per bit／picojoules per bit", ex: "The paper reports a very low energy per bit, but the number excludes clocking and the controller, so it should not be compared directly with ours.", exZh: "這篇論文的每位元能量很低，但數字不含時脈與控制器，因此不能直接和我們的比較。" },
    { en: "shoreline density", m: "/ˈʃɔrlaɪn ˈdɛnsəti/", zh: "晶粒邊緣頻寬密度", d: "每毫米晶粒邊長能通過的頻寬，也叫 beachfront density。", col: "bandwidth per millimeter of shoreline／limited shoreline", ex: "Shoreline density, rather than total area, limits how many memory stacks can be attached, because each interface must sit along the edge of the compute die.", exZh: "限制能接幾堆記憶體的是晶粒邊緣的頻寬密度，而不是總面積，因為每個介面都得沿著運算晶粒的邊緣擺放。" },
    { en: "near-memory computing", m: "/nɪr ˈmɛməri kəmˈpjutɪŋ/", zh: "近記憶體運算", d: "把部分運算放到記憶體旁邊或基底晶粒內，減少資料搬移。", col: "near-memory computing in the base die／near-memory accelerator", ex: "Near-memory computing looks attractive for simple reductions, but the published demonstrations use narrow kernels, and the benefit for complete models has not been clearly established.", exZh: "近記憶體運算對簡單的彙總運算很有吸引力，但已發表的展示只用了範圍很窄的核心程式，對完整模型的好處還沒有明確證實。" },
    { en: "silicon bridge", m: "/ˈsɪlɪkən brɪdʒ/", zh: "矽橋", d: "埋在基板或重佈線層裡的小矽片，只在兩晶粒交界處提供細線。", col: "an embedded silicon bridge／bridge-based packaging", ex: "A silicon bridge places fine wiring only where two dies meet, which may lower silicon cost compared with a full interposer if assembly yield is similar.", exZh: "矽橋只在兩顆晶粒交界處提供細線路，如果組裝良率相近，矽材料成本可能低於整片中介層。" },
    { en: "silicon photonics", m: "/ˈsɪlɪkən foʊˈtɑnɪks/", zh: "矽光子", d: "用矽製程做出波導、調變器與偵測器，讓晶片處理光訊號。", col: "a silicon photonics platform／silicon photonics chip", ex: "Silicon photonics reuses many existing fab tools, but the laser is usually made from another material, so coupling and reliability still deserve careful study.", exZh: "矽光子可沿用許多現有的晶圓廠設備，但雷射通常用另一種材料製作，因此耦合與可靠度仍需要仔細研究。" },
    { en: "hot spot", m: "/ˈhɑt spɑt/", zh: "熱點", d: "晶片上局部溫度明顯高於平均的區域。", col: "a local hot spot／hot spot temperature", ex: "The average junction temperature looks acceptable, but the thermal map reveals a hot spot near the memory interface that the current sensor placement would probably miss.", exZh: "平均接面溫度看起來可以接受，但熱分布圖顯示記憶體介面附近有個熱點，目前的感測器位置很可能量不到。" },
    { en: "cold plate", m: "/ˈkoʊld pleɪt/", zh: "冷板", d: "貼在晶片上、內有流道的金屬板，液體流過時帶走熱。", col: "attach a cold plate／cold plate flow rate", ex: "We replaced the cold plate and repeated the test under the same flow rate, and the temperature difference stayed within the uncertainty of the sensors.", exZh: "我們更換冷板，在相同流量下重做測試，溫差仍落在感測器的不確定度之內。" },
    { en: "thermal design power", m: "/ˈθɝməl dɪˈzaɪn ˈpaʊɚ/", zh: "熱設計功率（TDP）", d: "散熱系統必須能持續帶走的功率，不等於瞬間最大功率。", col: "a thermal design power of 1000 W／raise the TDP", ex: "Thermal design power describes sustained heat for cooling design, so it should not be quoted as the peak electrical power that the regulator must supply.", exZh: "熱設計功率描述的是散熱設計用的持續發熱量，因此不應把它當成電壓調節器必須供應的峰值電功率。" },
    { en: "voltage regulator", m: "/ˈvoʊltɪdʒ ˈrɛɡjəˌleɪtɚ/", zh: "電壓調節器", d: "把較高的輸入電壓降到晶片核心所需的低電壓並保持穩定。", col: "an integrated voltage regulator／regulator efficiency", ex: "Placing the voltage regulator closer to the die shortens the high-current path, but the extra heat inside the package partly offsets the gain in efficiency.", exZh: "把電壓調節器放得離晶粒近一點能縮短大電流路徑，但封裝內多出來的熱會抵銷一部分效率好處。" },
    { en: "power usage effectiveness", m: "/ˈpaʊɚ ˈjusɪdʒ ɪˈfɛktɪvnəs/", zh: "電力使用效率（PUE）", d: "資料中心總用電除以 IT 設備用電，越接近 1 越好。", col: "a PUE of 1.2／improve power usage effectiveness", ex: "A lower power usage effectiveness does not prove that a data center is efficient overall, because the metric ignores how much useful work the servers actually deliver.", exZh: "電力使用效率較低不能證明資料中心整體效率好，因為這個指標沒有考慮伺服器實際做了多少有用的工作。" },
    { en: "interoperability", m: "/ˌɪntɚˌɑpərəˈbɪləti/", zh: "互通性", d: "不同廠商的晶粒或系統能依共同標準正確協作。", col: "multi-vendor interoperability／interoperability testing", ex: "The standard defines the electrical layer in detail, but true interoperability between chiplets from different vendors also requires common test, security, and package assumptions.", exZh: "標準對電氣層有詳細定義，但不同廠商的小晶片要真正互通，還需要共同的測試、安全與封裝假設。" }
  ],
  practice: {
    intro: R`你在評估一顆 AI 加速器：封裝內有 8 堆 HBM4，每堆介面 2,048 bit、每腳 8 Gb/s（JEDEC JESD270-4 的基本速率）。模型大小、每位元能量、機櫃功率與電價都是練習用數字。`,
    items: [
      { q: "這顆加速器的記憶體總頻寬是多少？（單位 TB/s，1 TB＝1,000 GB）", a: 16.384, tol: 0.05, hint: "先算一堆：位元數 × 每腳速率 ÷ 8，得到 GB/s，再乘 8 堆。", explain: R`一堆：$2048\times8/8=2048\ \mathrm{GB/s}$。八堆：$2048\times8=16384\ \mathrm{GB/s}=16.38\ \mathrm{TB/s}$。這是介面的理論峰值，實際可用頻寬會較低。` },
      { q: "推論時每產生一個 token 要把 70 GB 的權重讀一遍（單一使用者、不計快取與稀疏化）。用第 1 題的頻寬，token 速率的上限是多少？（單位 token/s）", a: 234, tol: 1, hint: "上限＝頻寬 ÷ 每個 token 要讀的資料量，兩者單位要一致。", explain: R`$16384\ \mathrm{GB/s}\div70\ \mathrm{GB}=234\ \mathrm{token/s}$。這個上限和運算單元有多少無關，所以運算能力加倍，這個數字也不會變。` },
      { q: "假設從記憶體搬資料要 4 pJ/bit，把第 1 題的頻寬用滿，光是搬資料要多少功率？（單位 W）", a: 524, tol: 3, hint: "1 byte＝8 bit。功率＝每秒位元數 × 每位元能量。", explain: R`$16.384\times10^{12}\times8=1.311\times10^{14}\ \mathrm{bit/s}$，乘上 $4\times10^{-12}\ \mathrm{J/bit}$ 得 524 W。運算還沒開始算，搬資料就用掉數百瓦，所以論文才這麼重視每位元能量。` },
      { q: "一個機櫃的 IT 負載固定 120 kW，全年運轉 8,760 小時，電價每度 0.10 美元。PUE 從 1.52 降到 1.15，一年省多少電費？（單位：美元）", a: 38894, tol: 100, hint: "總用電＝IT 用電 × PUE，省下的是兩個 PUE 的差。", explain: R`PUE 差 $1.52-1.15=0.37$。省下的功率 $120\times0.37=44.4\ \mathrm{kW}$，一年 $44.4\times8760=388{,}944$ 度，乘 0.10 美元得 38,894 美元。這只是電費；完整的 TCO 還要扣掉液冷設備與改裝成本。` }
    ]
  },
  notes: [
    { h: "記憶體牆：算得快，等得久", b: R`<p>新晶片的峰值運算加倍，實測卻只快一成，這是 <b>memory wall</b> 的典型現象。柏克萊團隊 2024 年的整理指出，過去 20 年伺服器峰值運算每兩年成長約 3.0 倍，DRAM 頻寬只有約 1.6 倍。照這個速率過 10 年，運算變 243 倍、頻寬變 10.5 倍，差距拉開約 23 倍。</p><p>判斷瓶頸常用 roofline 模型：$P_{\mathrm{att}}=\min(P_{\mathrm{peak}},\,B\times I)$。$P_{\mathrm{att}}$ 是可達到的運算速率、$P_{\mathrm{peak}}$ 是峰值（FLOP/s），$B$ 是記憶體頻寬（byte/s），$I$ 是每讀 1 byte 所做的運算（FLOP/byte）。$I$ 小的工作落在斜線上，受頻寬限制；大型語言模型逐字 <b>inference</b> 常屬此類。</p><p>模型假設運算與傳輸可以完全重疊，也不計延遲，所以它給的是上限。常見誤解是把 <b>compute density</b>（單位面積的運算量）當成速度：密度高，不代表資料來得及送到。</p>` },
    { h: "HBM 各代：變寬、變快，再換基底晶粒", b: R`<p>HBM 把 DRAM 疊起來，用很寬的介面換頻寬。每堆頻寬＝位元數 × 每腳速率 ÷ 8。下表是標準或常用的代表速率，廠商產品可能更高：</p><table><tr><th>世代</th><th>介面</th><th>每腳速率</th><th>每堆頻寬</th></tr><tr><td>HBM2</td><td>1,024 bit</td><td>2.0 Gb/s</td><td>256 GB/s</td></tr><tr><td>HBM2E</td><td>1,024 bit</td><td>3.6 Gb/s</td><td>461 GB/s</td></tr><tr><td>HBM3</td><td>1,024 bit</td><td>6.4 Gb/s</td><td>819 GB/s</td></tr><tr><td>HBM3E</td><td>1,024 bit</td><td>9.6 Gb/s</td><td>1,229 GB/s</td></tr><tr><td>HBM4</td><td>2,048 bit</td><td>8.0 Gb/s</td><td>2,048 GB/s</td></tr></table><p>2026 年 2 月起有廠商宣布 HBM4 量產出貨，標示速率高於標準值；HBM4E 在 2026 年 5 月開始送樣，還不是量產。最底層的 <b>base die</b> 也有廠商改用 4 nm 級邏輯製程，讓客製電路與 <b>near-memory computing</b> 有地方放。</p><p>寬度也省電。一篇 2017 年論文估計 HBM2 的 <b>energy per bit</b> 約 3.9 pJ/bit，GDDR5 約 14 pJ/bit。比較這類數字前要先問：有沒有包含控制器、時脈與錯誤更正？</p>` },
    { h: "光罩極限：858 mm² 以後怎麼長大", b: R`<p>曝光機一次最多曝 26 mm × 33 mm，也就是 858 mm²，這就是 <b>reticle limit</b>。High-NA EUV 的光學在掃描方向縮小 8 倍，曝光場減半為 26 mm × 16.5 mm（429 mm²），大晶粒的壓力更大。</p><p>良率是第二個理由。用 Poisson 模型、缺陷密度 0.1 個/cm²（練習用數字），800 mm² 的良率約 45%，200 mm² 約 82%。所以業界把大晶片拆成 chiplet，用 <b>die-to-die interface</b> 接回來。接法有三種：整片矽中介層、含重佈線層的中介層，以及只在交界處放細線的 <b>silicon bridge</b>。</p><p>CoWoS 這類 2.5D 封裝常用「幾倍光罩」描述中介層面積：5.5 倍約 4,719 mm²。截至 2026 年 8 月，5.5 倍的版本已量產，14 倍（約 12,000 mm²）規劃在 2028 年。以矽橋為主的方案，2026 年也有約 120 mm × 120 mm 的封裝商品化。</p><p>誤解：5.5 倍光罩指的是中介層面積，不是一顆 5.5 倍大的晶粒，也不是整個封裝的外框。</p>` },
    { h: "兩條更大膽的路：晶圓級與玻璃核心", b: R`<p><b>Wafer-scale integration</b> 乾脆不切。公開產品有 46,225 mm²，面積約等於 54 個曝光場。這麼大一定碰到缺陷，靠的是冗餘：廠商說明晶圓上有 97 萬個約 0.05 mm² 的小核心，實際啟用 90 萬個，壞的就繞過去。它的代價是晶圓上的 SRAM 只有 44 GB，放不下的模型要靠外部記憶體或多片合作。</p><p><b>Glass core substrate</b> 換的是封裝基板的核心材料。玻璃平整，熱膨脹係數可調到約 3 至 10 ppm/°C，接近矽的 2.6，大封裝的翹曲因此較小；難處是鑽孔與切割時容易產生微裂，以及玻璃通孔的金屬化。</p><p>狀態要照證據寫：截至 2026 年 8 月，公開報導指玻璃核心基板仍在客戶驗證，尚無確認的商用產品；領先廠商的量產目標已延到 2027 年，其他廠商落在 2027 年下半年到 2030 年以後。<b>Prototype</b> 與 <b>qualification</b> 都不能說成 production。</p>` },
    { h: "供電：一千瓦是一千多安培", b: R`<p>晶片核心電壓低，功率一高，電流就很驚人：$I=P/V$，1,000 W 除以 0.8 V 是 1,250 A。<b>Power delivery network</b> 的總電阻若是 20 µΩ（練習用數字），壓降 $IR=25\ \mathrm{mV}$，約占供應電壓的 3%；損耗 $I^2R=31\ \mathrm{W}$，全變成封裝裡的熱。</p><p>損耗和電流平方成正比，所以策略是「高電壓送到近處再降壓」。同樣 1,000 W 用 48 V 送只要約 21 A。把 <b>voltage regulator</b> 移到封裝背面或封裝內，低壓大電流的路徑就變短，這叫 vertical power delivery。代價是調節器自己的熱也搬進來了。</p><p>上面是直流估算。工作負載突然切換時，還要看電感與去耦電容造成的瞬間下陷，英文說 voltage droop，和穩態的 IR drop 是兩回事。報告裡寫「the droop comes from the PDN」之前，先確認模擬用的切換活動是量到的，還是假設的。</p>` },
    { h: "散熱：先問能不能持續", b: R`<p><b>Thermal design power</b> 是散熱系統要能持續帶走的功率，不是瞬間峰值。接面溫度可以估成 $T_j=T_{\mathrm{in}}+P\,R_{\mathrm{th}}$：$T_{\mathrm{in}}$ 是冷卻液進口溫度，$R_{\mathrm{th}}$ 是總熱阻（°C/W）。進水 25 °C、1,000 W、0.08 °C/W（練習用數字）得到 105 °C。一旦超過上限，晶片就會 <b>thermal throttling</b>，跑分的前一分鐘很漂亮，十分鐘後掉下來。</p><p>為什麼要 <b>liquid cooling</b>？帶走 1 kW、讓冷卻介質升溫 10 °C，水只要每分鐘 1.4 公升，空氣約要每秒 83 公升，體積流量差約 3,500 倍。公開的 72 顆 GPU 機櫃約 120 kW，運算托盤的 CPU 和 GPU 用 <b>cold plate</b>，網路與儲存等其他元件仍用風扇。</p><p>這個公式假設功率均勻分布。真實晶片有 <b>hot spot</b>，局部溫度會高出平均，所以「average temperature is fine」不能證明沒有過熱。</p>` },
    { h: "光學互連、標準與總帳", b: R`<p>電訊號走得越遠、速率越高，損耗越大。一家供應商 2025 年的說明指出，200 Gb/s 通道走到面板上的可插拔模組，電損耗可達 22 dB；改用 <b>co-packaged optics</b> 約 4 dB。22 dB 表示只剩約 0.6% 的功率，4 dB 還有約 40%。它的基礎是 <b>silicon photonics</b>。截至 2026 年 7 月，市調機構說 CPO 交換器已進入量產，但出貨仍有限或只給特定客戶，大量成長預估在 2027–2028 年。</p><p>晶粒之間也一樣：介面得沿邊緣排，所以論文用 <b>shoreline density</b>（每毫米邊長的頻寬）比較。UCIe 3.0 把速率提高到 64 GT/s，目標約 0.75 pJ/bit。但電氣規格相同，不保證 <b>interoperability</b>；測試、封裝與安全也要一致。</p><p>最後看 <b>total cost of ownership</b>：採購、電費、散熱、維護與使用率一起算。<b>Power usage effectiveness</b> 是總用電除以 IT 用電，2026 年產業調查平均為 1.52。PUE 低只表示機房損耗少，不表示伺服器做了有用的事。</p>` },
    { h: "用英文講成熟度：動詞決定你的承諾", b: R`<p>新技術的英文最容易誇大的地方是狀態。先把階段分清楚：</p><table><tr><th>說法</th><th>實際意思</th></tr><tr><td>has demonstrated a prototype</td><td>做出樣品，條件可能很有限</td></tr><tr><td>is sampling to customers</td><td>送樣評估中</td></tr><tr><td>is in qualification</td><td>正在做可靠度與系統驗證</td></tr><tr><td>is ramping</td><td>已開始生產，產量與良率爬升中</td></tr><tr><td>is in volume production</td><td>穩定大量出貨</td></tr></table><p>再加上三種限定：<b>時間</b>（as of August 2026）、<b>來源</b>（according to the vendor／reportedly）、<b>條件</b>（at 8 Gb/s per pin／excluding the controller）。例如：As of August 2026, glass core substrates were reportedly still in qualification.</p><p>描述瓶頸時也留餘地：The data suggest that bandwidth is the main limiter 比 Bandwidth is the problem 更站得住，因為你還沒排除軟體與排程。反過來，已經直接量到的事就大方說 We measured。</p><p>常見錯誤：up to 3.3 TB/s 是最大值，不能改寫成 delivers 3.3 TB/s；expected in 2028 是預測，不能寫成 will be available。</p>` }
  ],
  quiz: [
    { q: "A workload performs very few operations per byte it reads. According to the roofline model, which change is most likely to help?", o: ["Higher peak FLOP/s at the same bandwidth", "Higher memory bandwidth", "A larger number of idle cores", "A lower data rate per pin"], a: 1, w: R`每 byte 的運算量 $I$ 小，代表落在 $B\times I$ 的斜線上，受頻寬限制。提高峰值運算不會改變上限。` },
    { q: "Why does an HBM4 stack reach a higher bandwidth than HBM3E even at a lower standard pin speed?", o: ["Its interface is twice as wide", "Its DRAM cells need no refresh", "It removes the base die", "It sends data as light"], a: 0, w: "HBM4 介面是 2,048 bit，HBM3E 是 1,024 bit。寬度加倍，即使每腳 8 Gb/s 低於 9.6 Gb/s，每堆仍有 2,048 GB/s。" },
    { q: "「5.5 倍光罩的 CoWoS 封裝」這句話的 5.5 倍，指的是什麼？", o: ["單一運算晶粒的面積", "記憶體堆疊的高度", "曝光機的放大倍率", "中介層能達到的面積"], a: 3, w: "指中介層面積約是單次曝光場的 5.5 倍（約 4,719 mm²），上面再放多顆不超過光罩極限的晶粒。" },
    { q: "How can a wafer-scale chip be useful when defects on the wafer are unavoidable?", o: ["It is made without any defects", "Defective wafers are stacked in pairs", "Spare small cores replace bad ones", "The clock is stopped near defects"], a: 2, w: "把核心做小、多做一些備用核心，再用可重新設定的連線繞過壞掉的核心。單一缺陷只損失很小的面積。" },
    { q: "要把 1,000 W 送進 0.8 V 的晶片，為什麼要讓電壓調節器盡量靠近晶粒？", o: ["低壓端電流很大，路徑短才能減少電阻損耗", "調節器靠近晶粒後就不會發熱", "距離短會讓晶片需要的功率變小一半", "這樣就不需要去耦電容"], a: 0, w: R`1,000 W ÷ 0.8 V＝1,250 A，損耗是 $I^2R$，縮短低壓大電流路徑最有效。調節器本身仍會發熱，去耦電容也仍然需要。` },
    { q: "A report says, \"The glass core substrate is in customer qualification.\" Which statement is supported?", o: ["Volume shipments have started", "Customers have rejected it", "It has replaced organic substrates", "Customers are still evaluating it"], a: 3, w: "qualification 是客戶驗證階段，結果還沒出來。說成量產、取代或被否決，都超出這句話的證據。" },
    { q: "Performance falls 12% after ten minutes at full load. What should you check before blaming thermal throttling?", o: ["The nominal clock printed on the data sheet", "The logged clock and junction temperature", "The peak bandwidth of the memory standard", "The thermal design power of the previous chip"], a: 1, w: "過熱降頻的直接證據是溫度碰到上限、時脈同時下降。沒有這兩個紀錄，只能說 consistent with thermal throttling。" },
    { q: "Which claim about co-packaged optics is worded most carefully?", o: ["It has already replaced every pluggable module.", "It proves that copper links are obsolete.", "It reduces electrical loss in the vendor's reported channel.", "It will cut power by 70% in any data center."], a: 2, w: "第三句限定了來源與條件（廠商公布的通道）。其他三句把有限的證據說成普遍結論或確定的未來。" }
  ],
  parse: [
    { src: "Technical report｜瓶頸分析的結論段", en: "Taken together, these measurements suggest that the accelerator is limited by memory bandwidth rather than by peak compute, although we cannot rule out an additional contribution from software overhead at small batch sizes.",
      chunks: [
        { en: "Taken together, ", zh: "綜合來看，", role: "connector" },
        { en: "these measurements ", zh: "這些量測結果", role: "subject" },
        { en: "suggest ", zh: "指向", role: "verb" },
        { en: "that the accelerator is limited by memory bandwidth ", zh: "這顆加速器受限於記憶體頻寬", role: "object" },
        { en: "rather than by peak compute, ", zh: "而不是峰值運算，", role: "modifier" },
        { en: "although ", zh: "不過", role: "connector" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "cannot rule out ", zh: "無法排除", role: "verb" },
        { en: "an additional contribution from software overhead ", zh: "軟體額外負擔也有影響", role: "object" },
        { en: "at small batch sizes.", zh: "在小批次時", role: "modifier" }
      ],
      zh: "綜合來看，這些量測結果指向：這顆加速器受限於記憶體頻寬，而不是峰值運算，不過我們無法排除在小批次時軟體額外負擔也有影響。",
      tip: "強度中等：suggest 表示證據指向這個解釋，但還有別的可能。cannot rule out 主動說出還沒排除的因素，比等審查者來問更有說服力。如果做了只改頻寬的對照實驗，才適合升級成 demonstrate。" },
    { src: "Customer email｜回覆新基板導入時程", en: "Until package-level reliability data from at least three production lots become available, we would recommend keeping the organic substrate as the baseline and treating the glass core option as a candidate for the following product generation.",
      chunks: [
        { en: "Until package-level reliability data from at least three production lots become available, ", zh: "在取得至少三個生產批次的封裝層級可靠度資料之前，", role: "modifier" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "would recommend ", zh: "建議", role: "verb" },
        { en: "keeping the organic substrate as the baseline ", zh: "以有機基板作為基準方案", role: "object" },
        { en: "and ", zh: "並且", role: "connector" },
        { en: "treating the glass core option as a candidate ", zh: "把玻璃核心方案視為候選", role: "object" },
        { en: "for the following product generation.", zh: "供下一代產品考慮", role: "modifier" }
      ],
      zh: "在取得至少三個生產批次的封裝層級可靠度資料之前，我們建議以有機基板作為基準方案，並把玻璃核心方案列為下一代產品的候選。",
      tip: "would recommend 比 recommend 客氣，但立場清楚。句首的 until 把「不採用」改成「要看到什麼證據才會改變決定」，對方知道下一步要補哪一種資料。" }
  ],
  dialog: [
    { who: "Leo", en: "The slide says our new package doubles performance. What evidence do we have for that?", zh: "投影片說新封裝讓效能加倍，我們有什麼證據？" },
    { who: "Mia", en: "Peak compute doubles. Measured inference improves by only fifteen percent, so I think we've hit the memory wall.", zh: "加倍的是峰值運算。實測推論只改善 15%，所以我認為我們撞上記憶體牆了。" },
    { who: "Leo", en: "You think, or you know? Did you vary the bandwidth on its own?", zh: "是你認為，還是你確定？你有單獨改變頻寬嗎？" },
    { who: "Mia", en: "Fair point. I lowered the memory clock by ten percent, and the token rate dropped by nine percent.", zh: "問得好。我把記憶體時脈降低 10%，token 速率就掉了 9%。" },
    { who: "Leo", en: "That's much stronger evidence. Then why not just make the compute die bigger and add more stacks along the edge?", zh: "這個證據強多了。那為什麼不把運算晶粒做大，沿著邊緣多放幾堆記憶體？" },
    { who: "Mia", en: "We're already close to the reticle limit, so we'd have to split the die and pay for a die-to-die interface.", zh: "我們已經接近光罩極限了，要再大就得把晶粒拆開，多付晶粒對晶粒介面的代價。" },
    { who: "Leo", en: "What about power? The customer worries about the power delivery network at that current.", zh: "供電呢？客戶擔心那麼大的電流，供電網路撐不住。" },
    { who: "Mia", en: "Simulation shows a steady drop of twenty-five millivolts, but the switching profile is assumed. I'd call it preliminary.", zh: "模擬顯示穩定壓降 25 毫伏，但切換曲線是假設的，我會說這是初步結果。" },
    { who: "Leo", en: "And with liquid cooling, can we promise that thermal throttling won't happen?", zh: "用了液冷，我們能保證不會過熱降頻嗎？" },
    { who: "Mia", en: "Not promise. We saw none in a one-hour test at twenty-five degrees inlet, and I'd state exactly that.", zh: "不能保證。我們在進水 25 度、一小時的測試裡沒看到，我會照這樣寫。" },
    { who: "Leo", en: "Good. Replace \"doubles performance\" with the measured number, and add the total cost of ownership model as a backup slide.", zh: "很好。把「效能加倍」換成實測數字，再把總持有成本模型放進備用投影片。" },
    { who: "Mia", en: "Will do. I'll also list the assumptions, because utilization changes the answer more than the purchase price does.", zh: "好。我也會列出假設，因為使用率對結果的影響比採購價格還大。" }
  ],
  drill: [
    { s: "Adding cores did not help because the workload is stuck at the memory ____.", a: ["wall"], zh: "增加核心沒有用，因為工作負載卡在記憶體牆。", hint: "建築物四面都有的東西" },
    { s: "A single exposure cannot print a die larger than the ____ limit.", a: ["reticle"], zh: "單次曝光印不出超過光罩極限的晶粒。", hint: "光罩的另一個英文，r 開頭" },
    { s: "The ____ die at the bottom of the stack handles the interface to the processor.", a: ["base"], zh: "堆疊最底層的基底晶粒負責和處理器之間的介面。", hint: "也有「底部、基礎」的意思" },
    { s: "The clock dropped as soon as the chip got too hot, which is typical thermal ____.", a: ["throttling"], zh: "晶片一過熱時脈就下降，這是典型的過熱降頻。", hint: "字根是「油門、節流閥」，用動名詞" },
    { s: "Water removes heat with far less flow than air, so high-power racks use ____ cooling.", a: ["liquid"], zh: "水只需要比空氣小得多的流量就能帶走熱，所以高功率機櫃採用液冷。", hint: "氣體、固體之外的另一種狀態" },
    { s: "The switch uses co-packaged ____ to shorten the electrical path.", a: ["optics"], zh: "這台交換器用共同封裝光學縮短電訊號路徑。", hint: "光學，字尾是 -ics" },
    { s: "We compared purchase price, energy, and maintenance to estimate the total cost of ____.", a: ["ownership"], zh: "我們比較了採購價、能源與維護，估算總持有成本。", hint: "動詞 own 的名詞形，字尾 -ship" },
    { s: "Resistance in the power ____ network causes the supply voltage to sag.", a: ["delivery", "distribution"], zh: "供電網路的電阻造成供應電壓下降。", hint: "也用來說「送貨」" },
    { s: "The company skips dicing and uses wafer-____ integration instead.", a: ["scale"], zh: "這家公司不切割晶粒，改用晶圓級整合。", hint: "規模、尺度" },
    { s: "The glass ____ substrate is still in qualification, so we cannot plan volume shipments yet.", a: ["core"], zh: "玻璃核心基板還在驗證，所以我們還不能規劃大量出貨。", hint: "蘋果中間不吃的那一塊也叫這個" }
  ],
  next: "你已經會判斷系統的瓶頸，也知道哪些話不能說太滿。下一集把同樣的功夫用在會議論文：怎麼寫出 novelty，又怎麼回覆審查意見。",
  refs: [
    { t: "Gholami et al., AI and Memory Wall（運算與頻寬成長率，arXiv，2024）", url: "https://arxiv.org/abs/2403.14123" },
    { t: "Rambus: HBM3 Everything You Need to Know（HBM 各代速率與頻寬表，2026 年查閱）", url: "https://www.rambus.com/blogs/hbm3-everything-you-need-to-know/" },
    { t: "Semiconductor Engineering: HBM4 Elevates AI Training Performance（JEDEC HBM4 介面與頻寬，2025）", url: "https://semiengineering.com/hbm4-elevates-ai-training-performance/" },
    { t: "TrendForce: HBM4E 送樣與 HBM4 量產時間（2026 年 5 月）", url: "https://www.trendforce.com/news/2026/05/29/news-samsung-starts-shipping-industry-first-hbm4e-samples-three-months-after-hbm4-mass-production-performance-up-over-20/" },
    { t: "O'Connor et al., Fine-Grained DRAM, MICRO（HBM2 與 GDDR5 每位元能量，2017）", url: "https://www.cs.utexas.edu/users/skeckler/pubs/MICRO_2017_Fine_Grained_DRAM.pdf" },
    { t: "SPIE: Improving the resolution of EUV scanners（26×33 mm 曝光場與 High-NA 半場，2016）", url: "https://spie.org/news/6259-improving-the-resolution-of-extreme-uv-lithography-scanners" },
    { t: "TrendForce: 5.5 倍光罩 CoWoS 量產與 14 倍規劃（2026 年 8 月）", url: "https://www.trendforce.com/news/2026/08/11/news-tsmcs-5-5-reticle-cowos-reportedly-tops-99-yield-flags-memory-abf-as-ai-bottlenecks/" },
    { t: "TrendForce: EMIB 矽橋封裝尺寸（2026 年 11 月）", url: "https://www.trendforce.com/news/2026/11/05/news-intel-reportedly-touts-90-wafer-utilization-with-interposer-free-emib-eyes-70-bridges-per-future-ai-chip/" },
    { t: "Cerebras: 100x Defect Tolerance（晶圓級面積、核心數與冗餘，2025）", url: "https://cerebras.ai/blog/100x-defect-tolerance-how-cerebras-solved-the-yield-problem" },
    { t: "Cerebras: Third Generation Wafer Scale Engine（晶圓上 44 GB SRAM，2024）", url: "https://www.cerebras.ai/press-release/cerebras-announces-third-generation-wafer-scale-engine" },
    { t: "Tom's Hardware: Glass substrate roadmaps examined（玻璃核心基板狀態與材料數字，2026 年 8 月）", url: "https://www.tomshardware.com/tech-industry/manufacturing/glass-substrate-roadmap-examined" },
    { t: "TrendForce: 玻璃基板量產目標延至 2027 年（2026 年 7 月）", url: "https://www.trendforce.com/news/2026/07/24/news-skc-reportedly-pushes-glass-substrate-mass-production-to-2027-targets-final-validation-by-year-end/" },
    { t: "NVIDIA: DGX GB200 硬體說明（機櫃約 120 kW、冷板與風扇分工，2026 年查閱）", url: "https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html" },
    { t: "NVIDIA: Co-Packaged Optics（22 dB 與 4 dB 電損耗，2025）", url: "https://developer.nvidia.com/blog/scaling-ai-factories-with-co-packaged-optics-for-better-power-efficiency" },
    { t: "TrendForce: CPO 交換器量產與 2027–2028 年放量預估（2026 年 7 月）", url: "https://www.trendforce.com/presscenter/news/20260727-13151.html" },
    { t: "Semiconductor Engineering: UCIe 技術組成（64 GT/s、每位元能量、shoreline，2026）", url: "https://semiengineering.com/ucies-major-technical-components-are-now-in-place/" },
    { t: "Uptime Institute: 全球資料中心調查平均 PUE 1.52（2026 年 8 月）", url: "https://intelligence.uptimeinstitute.com/resource/growing-pue-advantage-larger-data-centers" }
  ]
},
{
  no: 10, id: "p10", phase: 5, tier: "論文｜限定語氣與審稿回覆",
  title: "讀懂與寫出會議論文",
  hook: "審稿意見只寫了一句「The claim is not supported by the data.」，你會改實驗，還是改動詞？",
  goals: [
    "能從摘要、圖說與誤差棒判斷一篇論文的主張有多強、證據夠不夠",
    "能區分 consistent with、suggest、demonstrate、prove 的強度，把過度主張改寫成站得住的句子",
    "能用英文說出審稿回覆的四種立場：同意並修改、部分同意、補充證據、有禮貌地不同意"
  ],
  tags: "會議論文、限定語氣、誤差棒、基準比較、消融實驗、同儕審查、審稿回覆",
  formula: R`\mathrm{SE}=\frac{s}{\sqrt{n}},\qquad \mathrm{CI}_{95\%}=\bar{x}\pm t_{0.975,\,n-1}\times\mathrm{SE}`,
  pre: [
    { q: "「Our data are consistent with the model.」等於證明模型正確嗎？", a: "不等於。consistent with 只表示資料和模型不衝突；其他模型也可能和同一組資料相符。" },
    { q: "圖上有誤差棒，但圖說沒寫那是什麼，會有什麼問題？", a: "讀者無法判斷。誤差棒可能是標準差（元件間的散布）、標準誤或 95% 信賴區間，長度可以差好幾倍。" },
    { q: "收到審稿意見，你認為審查者誤會了，第一句該怎麼寫？", a: "先承認寫得不夠清楚，例如「We apologize for the unclear description.」，再說明並標出修改的位置。讀者看不懂，通常表示文字還能改進。" }
  ],
  terms: [
    { en: "state of the art", m: "/ˌsteɪt əv ði ˈɑrt/", zh: "目前最高水準", d: "目前已發表成果中的最佳水準；當形容詞時寫成 state-of-the-art。", col: "advance the state of the art／state-of-the-art devices", ex: "Compared with the state of the art at a similar gate length, our contact resistance is lower, although the reported devices were measured at slightly different carrier densities.", exZh: "和閘極長度相近的目前最高水準相比，我們的接觸電阻較低，不過各篇元件量測時的載子密度略有不同。", core: true },
    { en: "benchmark", m: "/ˈbɛntʃˌmɑrk/", zh: "基準比較", d: "用同一組指標與條件，把自己的結果和別人的放在一起比。", col: "benchmark against published data／a benchmark plot", ex: "We benchmark our transistors against twelve published results and include only studies that report the same supply voltage, temperature, and definition of off-state current.", exZh: "我們把自己的電晶體和 12 篇已發表的結果做基準比較，只納入供應電壓、溫度與關閉態電流定義都相同的研究。", core: true },
    { en: "novelty", m: "/ˈnɑvəlti/", zh: "新穎之處", d: "這項工作和先前研究真正不同、別人沒做過的部分。", col: "claim novelty／the novelty lies in", ex: "The novelty lies in the low-temperature interface treatment rather than in the device structure, which follows the design that two earlier groups have already reported.", exZh: "新穎之處在於低溫的介面處理，而不是元件結構；結構沿用先前兩個團隊已發表的設計。", core: true },
    { en: "we attribute this to", m: "/wi əˈtrɪbjut ðɪs tu/", zh: "我們把這個現象歸因於", d: "提出原因的句型，語氣是作者的解釋，需要證據支持。", col: "we attribute this to reduced scattering／is attributed to", ex: "The threshold voltage shifts by only ten millivolts after stress, and we attribute this to a lower trap density, as supported by the separate charge pumping measurement.", exZh: "應力後臨界電壓只偏移 10 毫伏，我們把這個現象歸因於陷阱密度較低，另外的電荷幫浦量測也支持這個解釋。", core: true },
    { en: "in good agreement with", m: "/ɪn ɡʊd əˈɡrimənt wɪð/", zh: "與……相當吻合", d: "量測與模型或文獻數值接近；應說明差多少才算吻合。", col: "in good agreement with the simulation／reasonable agreement", ex: "The simulated breakdown voltage is in good agreement with experiment, with a difference below three percent for all five drift lengths that we fabricated and measured.", exZh: "模擬的崩潰電壓與實驗相當吻合，我們製作並量測的五種漂移區長度，差異都小於 3%。", core: true },
    { en: "to the best of our knowledge", m: "/tu ðə bɛst əv aʊɚ ˈnɑlɪdʒ/", zh: "據我們所知", d: "宣稱「首次」時的限定語，承認可能有沒查到的文獻。", col: "to the best of our knowledge, this is the first", ex: "To the best of our knowledge, this is the first report of the process on a full 300 mm wafer, although smaller coupon results have been published before.", exZh: "據我們所知，這是第一次在完整的 300 mm 晶圓上發表這項製程，不過先前已有較小試片的成果。", core: true },
    { en: "outperform", m: "/ˌaʊtpɚˈfɔrm/", zh: "表現優於", d: "在指定的指標與條件下，比對手好；一定要說贏在哪一項。", col: "outperform the baseline／outperform by 15 percent", ex: "The new channel material outperforms the silicon reference in peak mobility, but it does not outperform silicon in on-state current once contact resistance is included.", exZh: "新的通道材料在峰值遷移率上優於矽對照組，但納入接觸電阻之後，導通電流並沒有優於矽。", core: true },
    { en: "trade-off curve", m: "/ˈtreɪdˌɔf ˌkɝv/", zh: "取捨曲線", d: "一個指標變好、另一個就變差時，畫出兩者關係的曲線。", col: "move along the trade-off curve／shift the trade-off curve", ex: "Changing the implant dose moves the device along the same trade-off curve, whereas the new field plate design appears to shift the entire curve toward lower resistance.", exZh: "改變植入劑量只是讓元件沿著同一條取捨曲線移動，而新的場板設計看起來把整條曲線移向較低的電阻。", core: true },
    { en: "limitation", m: "/ˌlɪməˈteɪʃən/", zh: "研究限制", d: "結論不成立或尚未驗證的範圍，由作者主動說明。", col: "a limitation of this study／acknowledge the limitations", ex: "One limitation of this study is that all devices came from a single wafer, so the reported variation does not include any wafer-to-wafer or lot-to-lot contribution.", exZh: "本研究的一項限制是所有元件都來自同一片晶圓，因此文中的變異不含晶圓間或批次間的成分。", core: true },
    { en: "ablation", m: "/əˈbleɪʃən/", zh: "消融實驗", d: "每次拿掉一個改動，看效果少多少，藉此判斷各改動的貢獻。", col: "an ablation study／ablation results", ex: "The ablation shows that removing the interlayer eliminates most of the gain, while removing the final anneal changes the result by only about as much as the measurement error.", exZh: "消融實驗顯示，拿掉中間層會失去大部分的增益，而拿掉最後的退火，變化只和量測誤差差不多大。", core: true },
    { en: "peer review", m: "/ˌpɪr rɪˈvju/", zh: "同儕審查", d: "由同領域專家在刊登前評估論文的方法、證據與主張。", col: "undergo peer review／a peer-reviewed paper", ex: "Peer review improves the clarity of many papers, but reviewers usually cannot repeat the experiments, so publication alone does not confirm that a result is reproducible.", exZh: "同儕審查能讓許多論文更清楚，但審查者通常無法重做實驗，因此光是刊登並不能確認結果可以重現。", core: true },
    { en: "rebuttal", m: "/rɪˈbʌtəl/", zh: "審稿回覆（答辯）", d: "作者逐點回應審查意見的文件，也叫 response to reviewers。", col: "write a rebuttal／rebuttal letter", ex: "In the rebuttal we agreed with the reviewer on the sample size, added six devices, and changed the verb in our main conclusion from demonstrate to suggest.", exZh: "在審稿回覆中，我們同意審查者對樣本數的意見，補了六顆元件，並把主要結論的動詞從 demonstrate 改成 suggest。", core: true },
    { en: "abstract", m: "/ˈæbstrækt/", zh: "摘要", d: "獨立成篇的短文，交代問題、做法、結果與意義。", col: "a 200-word abstract／in the abstract", ex: "The abstract states the main result with numbers, but it does not mention that the best value came from one device rather than from the median.", exZh: "摘要用數字說明主要結果，卻沒有提到最佳值來自單一顆元件，而不是中位數。" },
    { en: "figure caption", m: "/ˈfɪɡjɚ ˈkæpʃən/", zh: "圖說", d: "圖下方的說明文字，要讓讀者不看內文也能讀懂圖。", col: "define symbols in the figure caption／a self-contained caption", ex: "Please state in the figure caption what the error bars represent, how many devices were measured, and whether the temperature was controlled during the full measurement sequence.", exZh: "請在圖說中說明誤差棒代表什麼、量了幾顆元件，以及整個量測過程有沒有控制溫度。" },
    { en: "error bar", m: "/ˈɛrɚ bɑr/", zh: "誤差棒", d: "圖上表示散布或不確定度的線段，可能是 SD、SE 或信賴區間。", col: "error bars show the standard deviation／overlapping error bars", ex: "The error bars show one standard deviation across nine devices, so they describe device-to-device spread and not the uncertainty of the mean value that we report.", exZh: "誤差棒表示九顆元件的一個標準差，因此描述的是元件間的散布，而不是我們所報告平均值的不確定度。" },
    { en: "within experimental error", m: "/wɪˈðɪn ɪkˌspɛrəˈmɛntəl ˈɛrɚ/", zh: "在實驗誤差範圍內", d: "差異小於量測不確定度，無法宣稱兩者不同。", col: "agree within experimental error／the same within experimental error", ex: "The two contact resistances agree within experimental error, so the present data do not support a claim that the new metal performs better than the conventional one.", exZh: "兩個接觸電阻在實驗誤差範圍內一致，因此目前的資料不足以支持新金屬比傳統金屬好的說法。" },
    { en: "hedging", m: "/ˈhɛdʒɪŋ/", zh: "限定語氣", d: "用動詞、助動詞或條件，讓主張的強度和證據相稱。", col: "appropriate hedging／hedging language", ex: "Good hedging matches the verb to the evidence, whereas excessive hedging makes the reader wonder whether the authors believe their own result or understand its actual importance.", exZh: "好的限定語氣讓動詞和證據相稱；過多的限定則讓讀者懷疑作者是否相信自己的結果，或是否了解它真正的重要性。" },
    { en: "overclaim", m: "/ˌoʊvɚˈkleɪm/", zh: "過度主張", d: "把有限條件下的結果，說成普遍或已證實的結論。", col: "avoid overclaiming／an overclaim in the title", ex: "Reviewers often object when authors overclaim in the title, especially if the body of the paper describes only one sample measured under a single bias condition.", exZh: "作者在標題過度主張時，審查者常會反對，尤其是內文只描述一個樣品、在單一偏壓條件下的量測。" },
    { en: "shed light on", m: "/ʃɛd laɪt ɑn/", zh: "有助於釐清", d: "表示提供線索，但不宣稱已完全解答問題。", col: "shed light on the mechanism／shed new light on", ex: "These temperature-dependent measurements shed light on the leakage mechanism, but separating the two candidate models would require data at lower fields and on thicker films.", exZh: "這些變溫量測有助於釐清漏電機制，但要分辨兩個候選模型，還需要較低電場與較厚薄膜的資料。" },
    { en: "be consistent with", m: "/bi kənˈsɪstənt wɪð/", zh: "與……相符（不衝突）", d: "資料不違背某解釋，但也沒有排除其他解釋。", col: "be consistent with the model／results consistent with", ex: "The linear plot appears to be consistent with Poole-Frenkel emission, yet the extracted dielectric constant is too high, which means that this model alone is probably insufficient.", exZh: "線性圖看似與 Poole-Frenkel 發射相符，但萃取出的介電常數過高，表示單靠這個模型很可能不夠。" },
    { en: "corresponding author", m: "/ˌkɔrəˈspɑndɪŋ ˈɔθɚ/", zh: "通訊作者", d: "負責和編輯、審查者與讀者聯絡，並對投稿負責的作者。", col: "contact the corresponding author／serve as corresponding author", ex: "As corresponding author, she confirmed that every coauthor had approved the final version and answered the editor's question about the overlap with an earlier workshop paper.", exZh: "身為通訊作者，她確認每位共同作者都同意最終版本，並回答了編輯關於內容與先前研討會論文重疊的問題。" },
    { en: "camera-ready", m: "/ˈkæmərə ˈrɛdi/", zh: "可直接出版的定稿", d: "格式完全符合規定、不需再編排即可刊登的最終檔。", col: "submit the camera-ready version／camera-ready deadline", ex: "Some conferences require a camera-ready file at first submission and permit no changes after acceptance, so numerical errors must be caught before the paper is ever uploaded.", exZh: "有些會議在初次投稿就要求可直接出版的定稿，錄取後不得更改，因此數字錯誤必須在上傳論文之前抓出來。" },
    { en: "supplementary material", m: "/ˌsʌpləˈmɛntəri məˈtɪriəl/", zh: "補充資料", d: "放在正文之外的詳細方法、原始資料或額外圖表。", col: "provide in the supplementary material／see supplementary material", ex: "The full statistics are provided in the supplementary material, but any result that carries the main conclusion should still appear in the body of the paper itself.", exZh: "完整統計放在補充資料，但任何支撐主要結論的結果，仍應出現在論文正文裡。" },
    { en: "acceptance rate", m: "/əkˈsɛptəns reɪt/", zh: "錄取率", d: "錄取篇數除以投稿篇數；不同會議定義可能不同。", col: "an acceptance rate of 30 percent／a low acceptance rate", ex: "A low acceptance rate may reflect strong competition, but it says little about whether an individual paper is correct, so we should still examine the evidence ourselves.", exZh: "錄取率低可能反映競爭激烈，但對單一論文是否正確說明不了什麼，我們仍應自己檢視證據。" }
  ],
  practice: {
    intro: R`虛構練習資料：同一片晶圓上各量 9 顆電晶體（$n=9$）。對照組導通電流平均 1.20 mA/µm、標準差 0.12；新製程平均 1.38 mA/µm、標準差 0.09。新製程有兩個改動：加中間層、加退火。只拿掉退火時，平均降到 1.32 mA/µm。`,
    items: [
      { q: "新製程的平均導通電流比對照組高多少？（單位 %，相對增幅）", a: 15, tol: 0.2, hint: "差值除以對照組，不是除以新製程。", explain: R`$(1.38-1.20)/1.20=0.15$，也就是 15%。英文寫 a 15% improvement in the mean on-current；要寫出是平均值，不是最佳的一顆。` },
      { q: "新製程平均值的標準誤 SE 是多少？（單位 mA/µm）", a: 0.03, tol: 0.001, hint: R`$\mathrm{SE}=s/\sqrt{n}$，$s$ 是標準差。`, explain: R`$0.09/\sqrt{9}=0.03\ \mathrm{mA/\mu m}$。標準差描述元件之間的散布，標準誤描述平均值有多準，兩者不能混用。` },
      { q: R`新製程平均值的 95% 信賴區間半寬是多少？（自由度 8，$t=2.306$；單位 mA/µm）`, a: 0.0692, tol: 0.001, hint: R`半寬＝$t\times\mathrm{SE}$。`, explain: R`$2.306\times0.03=0.0692$，所以寫成 $1.38\pm0.07\ \mathrm{mA/\mu m}$（95% CI，$n=9$）。樣本少時不能直接用 1.96；$n=3$ 時 $t$ 高達 4.30。` },
      { q: "只拿掉退火，會失去總增益的百分之幾？（單位 %）", a: 33.3, tol: 0.5, hint: "總增益是 1.38 − 1.20，失去的是 1.38 − 1.32。", explain: R`$(1.38-1.32)/(1.38-1.20)=0.06/0.18=33.3\%$。假如只拿掉中間層剩 1.22，會失去 $0.16/0.18=88.9\%$。兩者加起來 122%，超過 100%，表示兩個改動可能有交互作用，不能說「退火貢獻三分之一、中間層貢獻三分之二」。` }
    ]
  },
  notes: [
    { h: "先看骨架：四頁裡誰負責說服你", b: R`<p>元件會議論文很短。以 IEDM 2026 的投稿規定為例，全文 4 頁，最多 2 頁文字、2 頁圖，而且初次投稿就要 <b>camera-ready</b>，錄取後照原樣刊登，不得修改。圖占一半篇幅，所以主張幾乎都靠圖和 <b>figure caption</b> 撐起來。</p><p>有效率的讀法是：<b>abstract</b> → 每張圖與圖說 → 結論 → 實驗條件。讀摘要時找五件事：領域的問題、別人還缺什麼、作者做了什麼、最重要的數字、代表什麼意義。缺少條件的數字先打問號，例如 record on-current 沒寫供應電壓與關閉態電流，就無法比較。</p><p>細節常放在 <b>supplementary material</b>。但如果支撐主結論的資料只出現在補充資料，審查者會問為什麼不放正文。有疑問時，寫信給 <b>corresponding author</b>。</p>` },
    { h: "新穎之處：先畫出別人做到哪裡", b: R`<p>審查者最先問：和 <b>state of the art</b> 差在哪裡？<b>novelty</b> 要寫成具體差別，例如新的處理順序、更低的溫度、第一次在 300 mm 晶圓上做到。IEEE 的寫作建議提醒，標題不要用 new、novel 這類空字，讓內容自己說明。</p><p>宣稱「第一次」時加上 <b>to the best of our knowledge</b>，承認你可能漏查文獻。這個片語不是免責符：如果審查者找到一篇更早的論文，你仍要修改。比較安全的寫法是縮小範圍：</p><p>太大：This is the first low-temperature contact.<br>較好：To the best of our knowledge, this is the first contact below 400 °C on this material with a resistance under the stated target.</p><p>誤解：novelty 不等於 <b>significance</b>。沒人做過，可能是因為沒有用處；引言要同時說明為什麼值得做。</p>` },
    { h: "基準比較：贏在哪個條件", b: R`<p><b>benchmark</b> 圖常把自己的點放在最漂亮的角落。2022 年一篇由產學研作者共同寫成的指引指出，新興電晶體的指標互相牽動，各領域報法又不一致，所以必須一起交代通道長度、介電層、偏壓與接觸電阻等條件。</p><p>讀 benchmark 圖問三題：條件一樣嗎？放的是最佳元件還是中位數？有沒有漏掉表現更好的文獻？寫作時對應的英文是 at matched supply voltage、median of nine devices、including all reports since 2022。</p><p>遇到兩個指標互相拉扯，要看 <b>trade-off curve</b>。改劑量讓電阻下降、崩潰電壓也下降，只是沿著同一條曲線移動（move along the curve）；整條曲線往好的方向移，才是進步（shift the curve）。</p><p><b>outperform</b> 後面一定要接指標與條件：outperforms the reference in peak mobility at room temperature。只寫 our device outperforms silicon，等於宣稱每一項都贏。</p>` },
    { h: "誤差棒：先問它代表什麼", b: R`<p>同一組 9 顆元件的資料，標準差 0.09，標準誤 0.03，95% 信賴區間半寬 0.069 mA/µm。三種都能畫成 <b>error bar</b>，長度差三倍，所以圖說一定要寫明種類和 $n$。</p><p>公式是 $\mathrm{SE}=s/\sqrt{n}$，$\mathrm{CI}=\bar{x}\pm t\times\mathrm{SE}$。$\bar{x}$ 是平均、$s$ 是標準差、$n$ 是<b>獨立</b>樣本數、$t$ 是自由度 $n-1$ 的臨界值。它假設樣本互相獨立、平均值近似常態分布。同一顆元件量 9 次不是 $n=9$，那只是重複量測。</p><p>兩組差 0.18，差值的標準誤是 $\sqrt{0.04^2+0.03^2}=0.05$，差距是它的 3.6 倍，可以說兩者不同。如果差距只有 0.04，就該寫 the values agree <b>within experimental error</b>。</p><p>兩個誤解：誤差棒重疊不一定代表沒有差別，要看棒子的種類與樣本數；同一片晶圓得到的顯著差異，也不能推論到其他批次。</p>` },
    { h: "主張強度階梯：同一組資料，四種動詞", b: R`<p><b>hedging</b> 是讓動詞的重量剛好等於證據的重量。</p><table><tr><th>說法</th><th>你在承諾什麼</th><th>需要的證據</th></tr><tr><td>is consistent with</td><td>不衝突，其他解釋仍可能</td><td>趨勢吻合即可</td></tr><tr><td>suggests</td><td>證據指向這個解釋</td><td>數個線索，尚未排除全部對手</td></tr><tr><td>demonstrates／shows</td><td>在本文條件下直接看到</td><td>直接量測、對照組、重複性</td></tr><tr><td>proves</td><td>沒有其他可能</td><td>實驗科學幾乎達不到，多留給數學證明</td></tr></table><p><b>be consistent with</b> 最弱，常被誤譯成「證實」。<b>shed light on</b> 只說有幫助。<b>in good agreement with</b> 描述數值接近，最好附上差幾 %；吻合也不代表機制正確，因為參數夠多的模型什麼都能擬合。</p><p>改寫示範：<br><b>overclaim</b>：We prove that traps cause the leakage.<br>相稱：The temperature dependence suggests that trap-assisted conduction contributes to the leakage.</p><p>也別疊太多層。it may possibly suggest 讓人以為你什麼都沒量到。各校寫作指南對動詞分級略有出入，同一篇論文內前後一致最重要。</p>` },
    { h: "歸因：從「一起發生」走到「造成」", b: R`<p>加了中間層又加退火，電流高了 15%。是誰的功勞？<b>we attribute this to</b> 是作者的解釋，審查者會要你拿出證據。最直接的方法是 <b>ablation</b>：每次只拿掉一個改動，其他全部不變。這個詞在機器學習很常見，元件論文較常說 control split 或 process split，想法相同。</p><p>用練習題的虛構資料：拿掉退火剩 1.32，失去增益的 33%；拿掉中間層剩 1.22，失去 89%。加起來超過 100%，表示兩者可能互相加強，不能把功勞直接切開。</p><p>歸因句的完整寫法有三部分：現象、解釋、獨立證據。The shift is smaller, and we attribute this to a lower trap density, <b>as supported by</b> charge pumping. 缺第三部分時，改寫成 <b>One possible explanation is</b>。</p><p>有一篇 2018 年的評論指出，把推測寫成解釋、沒有說清楚進步的來源，是論文常見的毛病。推測可以寫，但要標明它是推測。</p>` },
    { h: "限制與審查：自己先說，比被問好", b: R`<p><b>limitation</b> 不是認錯，而是畫出結論有效的邊界。好的限制句有兩半：範圍是什麼，以及它會不會影響主結論。All devices came from one wafer; therefore, wafer-to-wafer variation is not included, <b>but the comparison between splits is unaffected</b>。要寫後半句，得真的有理由，例如兩組元件交錯排在同一片上。</p><p><b>peer review</b> 看的是方法、證據與主張是否相稱。審查者通常不會重做實驗，所以「有同儕審查」不等於「已被重現」。審查者也有責任：稿件內容要保密，有利益衝突就要告知，批評對事不對人。</p><p><b>acceptance rate</b> 是錄取數除以投稿數。從 25% 變 30%，是增加 5 個百分點（percentage points），相對增加 20%；寫 increased by 5% 會被誤解。錄取率低代表競爭，不能當成單篇論文正確的證據。</p>` },
    { h: "審稿回覆英文：四種立場各有句型", b: R`<p><b>rebuttal</b> 的讀者是編輯和審查者。通用做法：開頭摘要主要修改，再逐點回應；每點先直接回答，然後貼出改過的文字與位置。</p><table><tr><th>立場</th><th>可用句型</th></tr><tr><td>同意並修改</td><td>We agree. We have added six devices (Fig. 3) and revised the conclusion accordingly.</td></tr><tr><td>部分同意</td><td>We agree that the sample is small. The trend, however, is reproduced on a second wafer.</td></tr><tr><td>對方誤解</td><td>We apologize for the unclear wording. The stress was applied at 125 °C, and the text now states this.</td></tr><tr><td>有禮貌地不同意</td><td>We respectfully disagree. The proposed mechanism would predict a positive slope, whereas we observe a negative one.</td></tr></table><p>不同意時，用資料反駁論點，不評論審查者的程度。避免 The reviewer failed to understand，改成 Our original text did not make this clear。</p><p>做不到的實驗要老實說：This measurement is beyond the scope of the present work; we now list it as a limitation. 同時把主張縮小到現有資料撐得住的範圍，不能只拒絕實驗、保留原來的強動詞。</p>` }
  ],
  quiz: [
    { q: "Which verb phrase makes the weakest claim about a mechanism?", o: ["The data demonstrate the mechanism.", "The data prove the mechanism.", "The data are consistent with the mechanism.", "The data suggest the mechanism."], a: 2, w: "consistent with 只說不衝突，其他機制仍可能成立。suggest 表示證據指向它，demonstrate 是直接看到，prove 最強。" },
    { q: "圖上的誤差棒是標準差，n＝9。作者把它改畫成標準誤，棒子會怎麼變？", o: ["變成原來的三分之一", "變成原來的三倍", "變成原來的九分之一", "長度完全不變"], a: 0, w: R`$\mathrm{SE}=s/\sqrt{9}=s/3$。資料沒變，圖卻看起來更精確，所以圖說必須寫明誤差棒的種類。` },
    { q: "A reviewer writes, \"The claim is not supported by the data.\" You cannot run more experiments. What is the best response?", o: ["Repeat the original claim in stronger words", "Explain that the reviewer is not an expert", "Leave the comment out of the response letter", "Narrow the claim and state the limitation"], a: 3, w: "無法補實驗，就把主張縮小到資料支持的範圍，並在限制中說明。加強語氣或攻擊審查者都不能補上證據。" },
    { q: "Which benchmark comparison is the fairest?", o: ["Our best device against the median of their devices", "Medians at the same voltage and temperature", "Our data at 1.0 V against their data at 0.6 V", "Only the papers with lower results than ours"], a: 1, w: "同樣的統計量、同樣的條件才能比。其他三個分別是統計量不同、偏壓不同、選擇性引用。" },
    { q: "拿掉改動 A 失去 33% 的增益，拿掉改動 B 失去 89%。最合理的解讀是？", o: ["計算一定有錯，因為總和必須是 100%", "改動 A 完全沒有作用，可以省略", "兩個改動可能有交互作用，不能直接切分貢獻", "改動 B 單獨使用就會得到 122% 的增益"], a: 2, w: "兩者互相加強時，分別拿掉的損失加起來可以超過 100%，因此不能從消融結果直接推論單獨使用的效果；但只憑這兩個數字，還不能確定真的有交互作用。" },
    { q: "\"To the best of our knowledge, this is the first report...\" What does the opening phrase do?", o: ["It admits that earlier work might exist", "It proves that no earlier work exists", "It tells the editor to skip the search", "It means the authors wrote it first"], a: 0, w: "這是限定語：作者查過文獻，但承認可能有遺漏。它不能取代文獻搜尋。" },
    { q: "Nine readings were taken from one transistor. What should the caption say?", o: ["Nine devices, one reading each (n = 9)", "Nine wafers from a single lot (n = 9)", "Nothing, because readers can count dots", "One device, nine repeated readings"], a: 3, w: "重複量同一顆元件只能說明量測重複性，不能當成 9 個獨立樣本，圖說要如實寫出。" },
    { q: "Which sentence is the most appropriate rebuttal when the reviewer has misread your method?", o: ["The reviewer clearly failed to read the second section.", "We have rewritten the unclear method section.", "We will ignore this comment because it is wrong.", "This is obvious to any expert in the field."], a: 1, w: "把責任放在自己的文字上，並做出修改。其他三句都在評論審查者，沒有幫讀者解決問題。" }
  ],
  parse: [
    { src: "Conference paper｜結果與討論（虛構練習）", en: "Although the extracted trap density is lower in the treated devices, the difference is comparable to the measurement uncertainty, and we therefore regard the proposed passivation mechanism as plausible rather than as established by the present data.",
      chunks: [
        { en: "Although ", zh: "雖然", role: "connector" },
        { en: "the extracted trap density ", zh: "萃取出的陷阱密度", role: "subject" },
        { en: "is lower ", zh: "較低", role: "verb" },
        { en: "in the treated devices, ", zh: "在處理過的元件中，", role: "modifier" },
        { en: "the difference ", zh: "這個差異", role: "subject" },
        { en: "is comparable to ", zh: "和……差不多大", role: "verb" },
        { en: "the measurement uncertainty, ", zh: "量測不確定度，", role: "object" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "therefore regard ", zh: "因此把……視為", role: "verb" },
        { en: "the proposed passivation mechanism ", zh: "所提的鈍化機制", role: "object" },
        { en: "as plausible rather than as established by the present data.", zh: "看成合理，而不是已由目前資料確立", role: "modifier" }
      ],
      zh: "雖然處理過的元件萃取出的陷阱密度較低，但差異和量測不確定度差不多大，因此我們把所提的鈍化機制視為合理的解釋，而不是已由目前資料確立的結論。",
      tip: "plausible（說得通）和 established（已確立）是一組對照。作者先給出有利的資料，再主動說差異落在不確定度附近，最後把主張降到相稱的強度。看到 rather than，要找出作者「不」主張的是哪一邊。" },
    { src: "Response to reviewers｜回覆第 2 點", en: "We thank the reviewer for this comment and agree that nine devices from a single wafer cannot represent process variation; we have therefore replaced the word demonstrate with suggest and added this limitation to the final section.",
      chunks: [
        { en: "We ", zh: "我們", role: "subject" },
        { en: "thank the reviewer for this comment and agree ", zh: "感謝審查者的意見，並同意", role: "verb" },
        { en: "that nine devices from a single wafer cannot represent process variation; ", zh: "同一片晶圓上的九顆元件不能代表製程變異；", role: "object" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "have therefore replaced ", zh: "因此已替換", role: "verb" },
        { en: "the word demonstrate ", zh: "demonstrate 這個字", role: "object" },
        { en: "with suggest ", zh: "改成 suggest", role: "modifier" },
        { en: "and ", zh: "並且", role: "connector" },
        { en: "added ", zh: "加入", role: "verb" },
        { en: "this limitation ", zh: "這項限制", role: "object" },
        { en: "to the final section.", zh: "到最後一節", role: "modifier" }
      ],
      zh: "我們感謝審查者的意見，並同意同一片晶圓上的九顆元件不能代表製程變異；因此我們已把 demonstrate 改成 suggest，並在最後一節加入這項限制。",
      tip: "三步驟都齊了：明確說 agree、重述對方的論點、交代改了哪裡。have replaced 用現在完成式，表示修改已經做完；如果寫 we will revise，編輯會以為還沒改。" }
  ],
  dialog: [
    { who: "Mia", en: "The reviews are back. Reviewer Two says our main claim isn't supported.", zh: "審稿意見回來了。第二位審查者說我們的主要主張沒有足夠支持。" },
    { who: "Leo", en: "Which sentence, exactly?", zh: "確切是哪一句？" },
    { who: "Mia", en: "\"We demonstrate that the anneal removes interface traps.\" We only measured the current, not the traps.", zh: "「We demonstrate that the anneal removes interface traps.」我們只量了電流，沒有量陷阱。" },
    { who: "Leo", en: "Then the reviewer is right. What does the ablation say?", zh: "那審查者說得對。消融實驗的結果呢？" },
    { who: "Mia", en: "Without the anneal, we lose about a third of the gain. The effect is small, so we can't be sure it matters.", zh: "不做退火會失去大約三分之一的增益。這個影響很小，所以我們不能確定退火真的有作用。" },
    { who: "Leo", en: "So write that. And is the benchmark plot fair? One of our own points used a higher supply voltage.", zh: "那就照這樣寫。基準比較圖公平嗎？我們自己有一個點用了較高的供應電壓。" },
    { who: "Mia", en: "I'll remove that point. We still outperform the others at matched voltage, but the margin is smaller.", zh: "我會拿掉那個點。在相同電壓下我們仍優於其他篇，只是差距變小。" },
    { who: "Leo", en: "A smaller, honest margin is easier to defend. How do you want to open the rebuttal?", zh: "差距小但誠實，更容易守住。審稿回覆你想怎麼開頭？" },
    { who: "Mia", en: "With a summary of changes: softer verbs, one new limitation, and a plan to measure six more devices.", zh: "先摘要修改內容：語氣較保守的動詞、新增一項研究限制，以及再量六顆元件的計畫。" },
    { who: "Leo", en: "One thing I'd push back on. They want cryogenic data, and that's outside our scope.", zh: "有一點我會堅持。他們要低溫資料，那超出我們的範圍。" },
    { who: "Mia", en: "Agreed. I'll say so politely, and I won't make any claim about low temperature either.", zh: "同意。我會有禮貌地說明，也不對低溫做任何主張。" },
    { who: "Leo", en: "Good. To the best of our knowledge we're still first at this temperature, so check the literature once more tonight.", zh: "好。據我們所知，在這個溫度下我們仍是第一個，今晚再查一次文獻。" }
  ],
  drill: [
    { s: "To the ____ of our knowledge, no one has reported this process on a full wafer.", a: ["best"], zh: "據我們所知，還沒有人發表過在完整晶圓上的這項製程。", hint: "good 的最高級" },
    { s: "The current increases after annealing, and we ____ this to lower contact resistance.", a: ["attribute", "ascribe"], zh: "退火後電流增加，我們把這個現象歸因於接觸電阻降低。", hint: "動詞，重音在第二音節，a 開頭" },
    { s: "The model is in good ____ with the measured data, with errors below three percent.", a: ["agreement"], zh: "模型與量測資料相當吻合，誤差低於 3%。", hint: "agree 的名詞形" },
    { s: "An ____ study removes one change at a time to see what each contributes.", a: ["ablation"], zh: "消融實驗每次拿掉一個改動，看各自的貢獻。", hint: "字首 ab- 有「去除」的意思" },
    { s: "Our device ____ the reference in mobility but not in leakage current.", a: ["outperforms", "outperformed"], zh: "我們的元件在遷移率上優於對照組，但漏電流沒有。", hint: "字首 out- 加上「表現」" },
    { s: "The authors list the small sample size as a ____ of their study.", a: ["limitation"], zh: "作者把樣本數少列為研究限制。", hint: "limit 的名詞形，字尾 -ation" },
    { s: "We ____ our results against ten published papers measured at the same voltage.", a: ["benchmark", "benchmarked"], zh: "我們把結果和十篇在相同電壓下量測的論文做基準比較。", hint: "名詞、動詞同形，原指測量用的記號" },
    { s: "In the ____, we answered every reviewer comment and quoted the revised text.", a: ["rebuttal", "rebuttal letter"], zh: "在審稿回覆中，我們逐點回答審查意見，並引用修改後的文字。", hint: "動詞 rebut 的名詞形" },
    { s: "The ____ of this work is the process order, not the device structure.", a: ["novelty"], zh: "這項工作的新穎之處在於製程順序，不是元件結構。", hint: "形容詞 novel 的名詞形" },
    { s: "Raising the dose only moves the device along the same trade-off ____.", a: ["curve"], zh: "提高劑量只是讓元件沿著同一條取捨曲線移動。", hint: "不是直線的線" }
  ],
  next: "論文裡的「claim」是主張，專利裡的「claim」卻是法律上的請求項。下一集換到專利、合約與出口管制，看同一個字怎麼變成另一種分量。",
  refs: [
    { t: "IEDM: Submission Details（4 頁、2 頁文字＋2 頁圖、錄取後不得修改，2026）", url: "https://ieee-iedm.org/submission-details/" },
    { t: "IEEE Author Center: Structure Your Paper（摘要、標題與限制的寫法，2026 年查閱）", url: "https://conferences.ieeeauthorcenter.ieee.org/write-your-paper/structure-your-paper/" },
    { t: "Cumming, Fidler, Vaux: Error bars in experimental biology, J. Cell Biol.（SD、SE、CI 與樣本數，2007）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2064100" },
    { t: "Noble: Ten simple rules for writing a response to reviewers, PLOS Comput. Biol.（2017）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5638205/" },
    { t: "NIST: How to Report and Benchmark Emerging Field-Effect Transistors（基準比較指引，2022）", url: "https://www.nist.gov/publications/how-report-and-benchmark-emerging-field-effect-transistors" },
    { t: "Lipton, Steinhardt: Troubling Trends in Machine Learning Scholarship（推測與解釋、進步來源，2018）", url: "https://arxiv.org/abs/1807.03341" },
    { t: "University of Leeds Library: Reporting verbs（試探、中性、強烈動詞分類，2026 年查閱）", url: "https://library.leeds.ac.uk/info/14011/writing/221/language_and_style/3" },
    { t: "UNC Writing Center: Writing Data Commentary（動詞強度與限定語氣，2026 年查閱）", url: "https://writingcenter.unc.edu/writing-data-commentary/" },
    { t: "COPE Ethical Guidelines for Peer Reviewers（保密、利益衝突、避免人身批評，2013 年版）", url: "https://car.ca/wp-content/uploads/2025/04/Ethical_guidelines_for_peer_reviewers.pdf" }
  ]
},
{
  no: 11, id: "p11", phase: 5, tier: "法遵｜專利、合約、出口管制用語",
  title: "專利、合約與供應鏈法遵",
  disclaimer: "本集只教英文用語，不是法律意見；實際合約與專利問題請諮詢律師。",
  hook: "你在信裡寫「I think we infringe their patent.」，按下寄出之前，為什麼應該先停下來？",
  goals: [
    "能看懂 patent claim 的結構，分出獨立項與附屬項，說明 comprising 和 consisting of 的差別",
    "能區分 patent、trade secret、NDA、license agreement 各自保護什麼，認出 SOW 與常見合約條款",
    "能用英文說出事實、把法律判斷留給律師，並在談到 export control 時知道該先問誰"
  ],
  tags: "專利請求項、先前技術、營業秘密、保密協議、授權、出口管制、第二供應商、工作說明書",
  formula: R`R=r\times N\times P_{\mathrm{net}}`,
  pre: [
    { q: "「We have a patent on it, so we are free to sell it.」這句話對嗎？", a: "不對。專利給你的是「排除別人」的權利，不是「自己一定能做」的許可。別人可能有範圍更廣的專利，所以還要看 freedom to operate。" },
    { q: "製程配方不申請專利，還有什麼保護方式？", a: "可以當作 trade secret。條件是它不為一般同業所知、因保密而有價值，而且公司採取了合理的保密措施。" },
    { q: "外國籍同事在美國辦公室看到受管制的技術文件，可能算出口嗎？", a: "可能。美國的 EAR 把這種情況稱為 deemed export（視同出口）。是否需要許可，要看技術項目、國籍與例外規定，應先問法遵部門。" }
  ],
  terms: [
    { en: "patent claim", m: "/ˈpætənt ˌkleɪm/", zh: "專利請求項", d: "專利中界定保護範圍的編號條文，每一項寫成一句話。", col: "an independent patent claim／construe a patent claim", ex: "Counsel asked us to describe the process step in neutral engineering terms, because the exact wording of each patent claim will decide how the comparison should be made.", exZh: "律師要我們用中性的工程用語描述這個製程步驟，因為比較的方式取決於每一條專利請求項的確切用字。", core: true },
    { en: "prior art", m: "/ˌpraɪɚ ˈɑrt/", zh: "先前技術", d: "申請日之前已公開的技術資料，用來判斷發明是否新穎。", col: "search for prior art／cite prior art", ex: "The examiner cited two conference papers as prior art, so our attorney may narrow the claim to the temperature range that neither of those papers appears to disclose.", exZh: "審查委員引用兩篇會議論文作為先前技術，因此我們的律師可能把請求項縮小到這兩篇論文看來都沒有揭露的溫度範圍。", core: true },
    { en: "infringement", m: "/ɪnˈfrɪndʒmənt/", zh: "侵權", d: "未經授權實施他人專利的行為；是否成立由法律判斷。", col: "alleged infringement／a patent infringement claim", ex: "The letter alleges infringement but does not identify specific products, so our legal team requested more detail before anyone in engineering was asked to comment on it.", exZh: "這封信指稱侵權，卻沒有指明產品，因此法務團隊先要求對方提供更多細節，之後才請工程部門表示意見。", core: true },
    { en: "freedom to operate", m: "/ˌfridəm tu ˈɑpəˌreɪt/", zh: "自由實施（FTO）", d: "評估產品上市是否可能落入他人有效專利範圍的分析。", col: "a freedom-to-operate analysis／FTO search", ex: "A freedom to operate review reduces risk in the countries we searched, but it cannot guarantee that no relevant patent exists, because recent applications may still be unpublished.", exZh: "自由實施分析能降低我們檢索過的國家的風險，但不能保證沒有相關專利，因為近期的申請案可能尚未公開。", core: true },
    { en: "trade secret", m: "/ˌtreɪd ˈsikrət/", zh: "營業秘密", d: "未公開、因保密而有價值，且已採取合理保密措施的資訊。", col: "protect a trade secret／trade secret misappropriation", ex: "The recipe is protected as a trade secret, which means that access must be limited, logged, and reviewed, even for engineers who work in the same building.", exZh: "這個配方以營業秘密保護，表示存取必須受限、留下紀錄並定期檢視，即使是同一棟樓的工程師也一樣。", core: true },
    { en: "non-disclosure agreement", m: "/ˌnɑn dɪsˈkloʊʒɚ əˌɡrimənt/", zh: "保密協議（NDA）", d: "約定哪些資訊要保密、能給誰看、保密多久的合約。", col: "sign a mutual NDA／under a non-disclosure agreement", ex: "Please confirm that the non-disclosure agreement covers the affiliate in Singapore before we share the reliability data, since the current version names only the parent company.", exZh: "在提供可靠度資料之前，請先確認保密協議涵蓋新加坡的關係企業，因為現行版本只列出母公司。", core: true },
    { en: "export control", m: "/ˈɛkspɔrt kənˌtroʊl/", zh: "出口管制", d: "政府對特定貨品、軟體與技術輸出所設的許可與限制。", col: "export control regulations／an export control classification", ex: "The compliance team reviews every shipment for export control, and the review depends on the item, the destination, the end user, and the stated end use.", exZh: "法遵團隊依出口管制規定審查每一批出貨，審查內容取決於品項、目的地、最終使用者與聲明的最終用途。", core: true },
    { en: "technology transfer", m: "/tɛkˈnɑlədʒi ˌtrænsfɚ/", zh: "技術移轉", d: "把製程、設計或知識從一個組織或廠區交給另一方。", col: "a technology transfer agreement／complete the technology transfer", ex: "Technology transfer to the second fab took longer than planned, mainly because several process details had never been written down in the original engineering documents.", exZh: "技術移轉到第二座晶圓廠的時間比計畫長，主要是因為有些製程細節從來沒有寫進原本的工程文件。", core: true },
    { en: "second source", m: "/ˌsɛkənd ˈsɔrs/", zh: "第二供應商（第二來源）", d: "另一家通過驗證、能供應同等品項的廠商，用來分散斷料風險。", col: "qualify a second source／a second-source supplier", ex: "We recommend qualifying a second source for this photoresist, although the qualification cost may exceed the expected savings if our annual volume stays at the current level.", exZh: "我們建議為這支光阻驗證第二供應商，不過如果年用量維持目前水準，驗證成本可能高於預期節省的金額。", core: true },
    { en: "license agreement", m: "/ˈlaɪsəns əˌɡrimənt/", zh: "授權合約", d: "權利人允許他人在約定範圍內使用專利、軟體或技術的合約。", col: "a non-exclusive license agreement／enter into a license agreement", ex: "The license agreement limits the field of use to automotive products, so any sale into consumer markets would need a written amendment that both parties have signed.", exZh: "這份授權合約把使用領域限定在車用產品，因此任何銷往消費性市場的行為，都需要雙方簽署的書面修訂。", core: true },
    { en: "due diligence", m: "/ˌdu ˈdɪlɪdʒəns/", zh: "盡職調查", d: "簽約、投資或採用供應商之前，系統化查核事實與風險。", col: "conduct due diligence／supplier due diligence", ex: "During due diligence we found that the supplier relies on one subcontractor for final testing, which had not been mentioned in any of its earlier written responses.", exZh: "在盡職調查中，我們發現這家供應商的最終測試只靠一家外包商，而先前的書面答覆都沒有提到這件事。", core: true },
    { en: "statement of work", m: "/ˌsteɪtmənt əv ˈwɝk/", zh: "工作說明書（SOW）", d: "寫明交付項目、時程、驗收標準與雙方責任的合約附件。", col: "draft a statement of work／define acceptance criteria in the SOW", ex: "The statement of work should define acceptance in measurable terms, because phrases such as good quality or reasonable effort often lead to disagreement at final delivery.", exZh: "工作說明書應該用可量測的方式定義驗收，因為「品質良好」或「合理努力」這類用語常在最後交付時引起爭議。", core: true },
    { en: "non-obviousness", m: "/ˌnɑn ˈɑbviəsnəs/", zh: "非顯而易見性（進步性）", d: "發明對該領域一般技術人員來說不是輕易可想到的。", col: "argue non-obviousness／lack of non-obviousness", ex: "The response argues non-obviousness by showing that the earlier references point away from low temperature, although the examiner may still consider the combination to be routine.", exZh: "答辯以先前文獻的方向與低溫相反來主張非顯而易見性，不過審查委員仍可能認為這種組合屬於常規做法。" },
    { en: "claim chart", m: "/kleɪm tʃɑrt/", zh: "請求項對照表", d: "把請求項逐一拆成要件，對應到產品或文獻證據的表格。", col: "prepare a claim chart／an element-by-element claim chart", ex: "Counsel prepared a claim chart that lists each element in the left column, and engineering was asked only to supply factual test data for the right column.", exZh: "律師製作了請求項對照表，左欄列出每個要件，工程部門只被要求提供右欄所需的事實測試資料。" },
    { en: "dependent claim", m: "/dɪˈpɛndənt kleɪm/", zh: "附屬項", d: "引用前面的請求項並加上更多限制，範圍比被引用項更窄。", col: "a dependent claim adds a limitation／claims 2 to 9 are dependent", ex: "The dependent claim adds a thickness range to the broader claim, so it covers less but may survive if new prior art is found against the first one.", exZh: "附屬項在較寬的請求項上加了厚度範圍，涵蓋較少，但如果出現針對第一項的新先前技術，它有可能仍然有效。" },
    { en: "royalty", m: "/ˈrɔɪəlti/", zh: "權利金", d: "被授權方依銷售額、數量或固定金額付給權利人的費用。", col: "a running royalty／royalty rate on net sales", ex: "The proposed royalty is based on net sales, and the parties still need to agree on which discounts and returns may be deducted before the rate is applied.", exZh: "提議的權利金以淨銷售額計算，雙方仍需議定在乘上費率之前可以扣除哪些折扣與退貨。" },
    { en: "indemnification", m: "/ɪnˌdɛmnəfəˈkeɪʃən/", zh: "賠償承擔（補償條款）", d: "一方承諾承擔另一方因特定事由遭受的損失或求償。", col: "an indemnification clause／indemnify against third-party claims", ex: "The indemnification clause covers third-party patent claims, but it excludes problems caused by combining our chip with components that we did not supply or approve.", exZh: "賠償承擔條款涵蓋第三方的專利求償，但排除把我們的晶片和非我方提供或核可的零件結合所造成的問題。" },
    { en: "breach", m: "/britʃ/", zh: "違約", d: "沒有履行合約義務；material breach 指重大違約。", col: "a material breach／in breach of contract", ex: "Late delivery may be a breach under this contract, but whether it is a material one depends on the notice, the cure period, and the actual impact.", exZh: "依這份合約，延遲交貨可能構成違約，但是否為重大違約，要看通知、補正期間與實際影響。" },
    { en: "force majeure", m: "/ˌfɔrs mɑˈʒɝ/", zh: "不可抗力", d: "當事人無法合理控制、預見或避免，因而妨礙履約的事件。", col: "a force majeure event／declare force majeure", ex: "The supplier declared force majeure after the earthquake, and we asked for written evidence showing which production lines were affected and when partial deliveries could possibly resume.", exZh: "供應商在地震後主張不可抗力，我們要求書面證據，說明哪些產線受影響，以及何時可能恢復部分交貨。" },
    { en: "governing law", m: "/ˈɡʌvɚnɪŋ lɔ/", zh: "準據法", d: "合約約定用哪個國家或州的法律來解釋與適用。", col: "a governing law clause／governed by the laws of", ex: "The draft names Singapore as the governing law but places arbitration in London, so our counsel wants to confirm that this combination is intended by both sides.", exZh: "草案以新加坡法為準據法，仲裁地卻在倫敦，因此我們的律師想確認雙方是否有意這樣組合。" },
    { en: "termination clause", m: "/ˌtɝməˈneɪʃən klɔz/", zh: "終止條款", d: "寫明誰、在什麼情況、提前多久通知可以結束合約。", col: "a termination clause with 90 days' notice／termination for convenience", ex: "The termination clause lets either party exit with ninety days of notice, yet it says nothing about unfinished wafers, which we think should be clarified before signing.", exZh: "終止條款允許任一方提前九十天通知後退出，卻沒有提到未完成的晶圓，我們認為簽署前應該釐清。" },
    { en: "purchase order", m: "/ˈpɝtʃəs ˈɔrdɚ/", zh: "採購單（PO）", d: "買方發出、載明品項、數量、價格與交期的訂購文件。", col: "issue a purchase order／PO number", ex: "The purchase order refers to an older specification than the one we approved, so please hold the shipment until both documents show the same revision number.", exZh: "採購單引用的規格比我們核准的版本舊，請先暫停出貨，等兩份文件的版次一致再說。" },
    { en: "background IP", m: "/ˈbækˌɡraʊnd ˌaɪ ˈpi/", zh: "既有智慧財產權", d: "合作開始前各方已擁有、帶進專案使用的智慧財產。", col: "background IP and foreground IP／license background IP", ex: "Each party keeps its background IP under this draft, while ownership of results created jointly during the project is still open and should be settled before work starts.", exZh: "依這份草案，各方保有自己的既有智慧財產權，而專案期間共同產生的成果歸屬仍未定，應在開工前談妥。" },
    { en: "end-use statement", m: "/ˈɛnd jus ˈsteɪtmənt/", zh: "最終用途聲明", d: "由買方或使用者聲明貨品最終用在哪裡、由誰使用的文件。", col: "provide an end-use statement／a signed end-use statement", ex: "The distributor could not provide an end-use statement for this order, so the compliance team placed the shipment on hold until the final customer has been identified.", exZh: "經銷商無法為這張訂單提供最終用途聲明，因此法遵團隊先暫停出貨，直到確認最終客戶為止。" }
  ],
  practice: {
    intro: "以下全部是練習用數字，不代表任何實際合約。某公司取得一項製程專利的非專屬授權：權利金為淨銷售額的 2%，另付一次性簽約金 300,000 美元，每年權利金最低 150,000 美元。產品單價 4.50 美元，第二年售出 2,000,000 顆，退貨與折讓占總銷售額 5%。",
    items: [
      { q: "第二年依銷售計算的權利金是多少？（單位：美元）", a: 171000, tol: 100, hint: "先算總銷售額，扣掉 5% 得到淨銷售額，再乘費率。", explain: R`總銷售額 $2{,}000{,}000\times4.50=9{,}000{,}000$ 美元，淨銷售額 $\times0.95=8{,}550{,}000$ 美元，權利金 $\times0.02=171{,}000$ 美元。合約若以總銷售額（gross sales）為基礎，會是 180,000 美元，所以定義很重要。` },
      { q: "三年依銷售計算的權利金分別是 90,000、171,000、240,000 美元。加上簽約金與每年最低權利金的規定，三年共要付多少？（單位：美元）", a: 861000, tol: 100, hint: "每年取「計算值」與「最低值」中較大的一個，最後加簽約金。", explain: R`第一年 90,000 低於最低值，付 150,000；第二年 171,000；第三年 240,000。合計 $150{,}000+171{,}000+240{,}000=561{,}000$，加簽約金 300,000，共 861,000 美元。` },
      { q: "對方另外提議：付 1,197,000 美元一次買斷，之後不收 2% 權利金。單看權利金，賣到幾百萬顆時兩案相等？（單位：百萬顆，不計折現與最低權利金）", a: 14, scale: 1e6, tol: 0.1, hint: "先算每顆的權利金：單價 × 95% × 2%。", explain: R`每顆 $4.50\times0.95\times0.02=0.0855$ 美元，$1{,}197{,}000\div0.0855=14{,}000{,}000$ 顆，也就是 14 百萬顆。預估銷量遠低於此就不划算；如果考慮專利剩餘年限與折現，門檻還會更高。` },
      { q: "某材料主供應商單價 10.00 美元，第二供應商 11.50 美元，年用量 1,000,000 單位。若把 30% 分給第二供應商，一年多花多少？（單位：美元）", a: 450000, tol: 500, hint: "只有 30% 的用量多付差價。", explain: R`$1{,}000{,}000\times0.30\times(11.50-10.00)=450{,}000$ 美元，平均單價變成 10.45 美元。這筆錢可以看成分散斷料風險的代價，要和「停線一週損失多少」放在一起比較。` }
    ]
  },
  notes: [
    { h: "先分清楚：你想保護的是什麼", b: R`<p>同一個製程成果，可以走不同的保護路線。先用一張表分開：</p><table><tr><th>工具</th><th>保護什麼</th><th>特性</th></tr><tr><td>patent</td><td>公開並經審查的發明</td><td>要公開內容，期限有限，一般約 20 年</td></tr><tr><td>trade secret</td><td>保密中的配方、參數、方法</td><td>不必登記，保密多久就保護多久</td></tr><tr><td>non-disclosure agreement</td><td>交換出去的資訊</td><td>只約束簽約的人</td></tr><tr><td>license agreement</td><td>授權使用的範圍</td><td>約定領域、地區、期間與費用</td></tr></table><p>世界智慧財產權組織（WIPO）說明，<b>trade secret</b> 要符合三個條件：不公開、因保密而有商業價值、持有人採取合理的保密措施。臺灣《營業秘密法》第 2 條的三要件大致相同。它擋不住別人獨立研發，或從合法取得的產品做還原工程。</p><p>誤解：文件蓋上 Confidential 就是營業秘密。標示只是措施之一，權限與紀錄也要跟上。</p>` },
    { h: "讀懂 patent claim：一句話裡的每個要件", b: R`<p>專利的保護範圍寫在 <b>patent claim</b>，不是寫在圖或摘要。每一項是一個很長的句子，通常有三段：前言（A method for forming a contact）、連接詞、要件清單。</p><p>連接詞差別很大。美國專利審查基準（MPEP）說明，<b>comprising</b> 是開放式，除了列出的要件，還可以有其他步驟；<b>consisting of</b> 是封閉式，沒列出的就排除在外。所以在英文裡 comprising A and B 的意思是「至少包含 A 和 B」。</p><p><b>dependent claim</b> 引用前面的項並加上限制，例如 The method of claim 1, wherein the temperature is below 400 °C。美國專利法規定，它包含被引用項的全部限制，因此範圍更窄。</p><p>口語的 claim 是「主張」，論文的 overclaim 是「說過頭」；專利的 claim 是法律文件的編號條文。寫信時用 claim 1、the claimed process，讀者才知道你在講哪一種。</p>` },
    { h: "先前技術與專利要件：新，而且不是輕易想得到", b: R`<p>審查時會拿申請案和 <b>prior art</b> 比。先前技術不只專利，論文、簡報、產品、公開網頁都可能算。對工程師最實際的提醒是：在會議上發表之前，先問智權部門要不要先申請。各國對自己先公開的寬限規定不同，不要自行判斷。</p><p>常見要件的英文與中文對照：</p><table><tr><th>美國用語</th><th>臺灣用語</th></tr><tr><td>utility（useful）</td><td>產業利用性</td></tr><tr><td>novelty</td><td>新穎性</td></tr><tr><td><b>non-obviousness</b></td><td>進步性</td></tr></table><p>臺灣《專利法》第 22 條寫明，所屬技術領域中具有通常知識者依先前技術能輕易完成的，不得取得專利；歐洲英文常把這個要件叫 inventive step。主管機關在臺灣是經濟部智慧財產局，在美國是 USPTO。</p><p>注意：論文說的 novelty 是「有新意」，專利的 novelty 是和每一份先前技術逐一比較的法律要件，兩者標準不同。</p>` },
    { h: "侵權與自由實施：有專利不等於能賣", b: R`<p>最常見的誤解是「我們有專利，所以沒問題」。專利是排除他人的權利，不是自己實施的許可。別人若有範圍更廣的專利，你的改良品仍可能落進去。</p><p><b>freedom to operate</b>（FTO）分析就是問：在這個國家、這個時間，產品會不會落入他人有效的專利？專利有地域性，所以答案要一國一國看。WIPO 也提醒，絕對的保證做不到，只能降低風險。找到障礙時的選項包括取得授權、交叉授權、改設計（design around）。</p><p>比對時會用 <b>claim chart</b>：左欄是請求項的每個要件，右欄是產品的事實。少一個要件，文義上就不相符，但法律上還有均等的概念，所以 <b>infringement</b> 是否成立要由律師和法院判斷。</p><p>工程師的工作是提供右欄的事實：量到的厚度、溫度、順序；不是在最後一欄寫 Yes。</p>` },
    { h: "把技術交出去：NDA、技術移轉與授權", b: R`<p>合作通常照這個順序走：先簽 <b>non-disclosure agreement</b>，做 <b>due diligence</b>，再談 <b>license agreement</b>，最後做 <b>technology transfer</b>。讀 NDA 先看四件事：誰是當事人（有沒有含關係企業）、資訊定義多寬、能給誰看、保密幾年。</p><p>共同開發要先分清楚 <b>background IP</b>（各自帶進來的）和 foreground IP（專案中產生的）。開工後才談歸屬，談判會困難得多。</p><p><b>royalty</b> 最常見的算法是 $R=r\times N\times P_{\mathrm{net}}$：$r$ 是費率，$N$ 是銷售數量，$P_{\mathrm{net}}$ 是每單位淨售價。公式假設費率固定、所有銷售都落在授權範圍。用練習題的數字，2% × 2,000,000 顆 × 4.275 美元，得到 171,000 美元。常見變化有簽約金、每年最低權利金和一次買斷。</p><p>易混淆：exclusive 是只授權給一家，non-exclusive 可以同時授權多家；sole 的用法各地不一，合約裡要寫明定義。</p>` },
    { h: "合約骨架：從採購單到終止條款", b: R`<p>採購先有主合約，再用 <b>purchase order</b> 訂每一批貨，用 <b>statement of work</b> 寫工作內容。美國聯邦採購規則的寫法值得參考：描述「需要的結果」，不要規定做法，並使用可量測的標準。The film shall have a thickness of 50 nm plus or minus 2 nm 比 good film quality 少很多爭議。</p><table><tr><th>條款</th><th>它回答的問題</th></tr><tr><td><b>indemnification</b></td><td>第三方來求償，誰承擔？</td></tr><tr><td><b>breach</b></td><td>沒做到，通知後有多久可以補正？</td></tr><tr><td><b>force majeure</b></td><td>地震停電時，義務怎麼處理？</td></tr><tr><td><b>termination clause</b></td><td>誰能結束合約，剩下的貨怎麼辦？</td></tr><tr><td><b>governing law</b></td><td>用哪裡的法律解釋？</td></tr></table><p>國際商會 2020 年的不可抗力範本要求三件事：超出合理控制、訂約時無法合理預見、後果無法合理避免或克服。所以「原料變貴」通常不能直接套用。實際條件以你手上那份合約的文字為準。</p><p>助動詞也有分量：shall 是義務，may 是權利或許可，will 常用來描述未來。</p>` },
    { h: "出口管制與供應鏈：四個問題先問完", b: R`<p>談到 <b>export control</b>，先問四題：是什麼品項或技術、送到哪裡、誰會用、用來做什麼。這就是 <b>end-use statement</b> 要回答的內容。</p><p>臺灣的主管機關是經濟部，業務由國際貿易署執行，依據是《戰略性高科技貨品輸出入管理辦法》。美國軍民兩用品項的主要規定是 EAR，由商務部工業與安全局（BIS）負責。EAR 還有 deemed export：在美國境內把受管制技術釋出給外國人，視同出口到對方最近取得的國籍國或永久居留國（<a href="https://www.law.cornell.edu/cfr/text/15/734.13" target="_blank" rel="noopener">15 CFR 734.13(b)</a>），但美國永久居民等身分有例外。所以寄檔案、開權限、螢幕分享都可能相關，不只是裝箱出貨。清單與規定經常更新，查閱時要看生效日期。</p><p>供應鏈的另一個風險是只靠一家。<b>second source</b> 是另一家通過驗證的來源；「有報價」不等於「可以用」。驗證通常包含材料比對、製程視窗與可靠度。常見誤解是兩家供應商就分散了風險，如果它們的原料都來自同一座工廠，風險其實還在，這正是 due diligence 要查的事。</p>` },
    { h: "英文怎麼寫：說事實，不下法律結論", b: R`<p>工程師的信可能被很多人讀到。原則是準確、中性，把法律判斷交給有權限的人；不是隱瞞事實，也不是刪除紀錄。</p><table><tr><th>容易出問題</th><th>較合適</th></tr><tr><td>We infringe their patent.</td><td>I would like legal to review this patent. I can provide the process facts.</td></tr><tr><td>This is not covered by the license.</td><td>Could counsel confirm whether this use is within the licensed field?</td></tr><tr><td>We guarantee delivery.</td><td>Based on current capacity, we expect to ship in week 12.</td></tr><tr><td>It's fine to export this.</td><td>Compliance needs to classify this item before we share it.</td></tr></table><p>常用的限定語有 <b>based on the information available</b>、<b>subject to legal review</b>、<b>to be confirmed</b>。subject to 的意思是「以……為條件」：Our offer is subject to board approval，董事會沒通過就不成立。</p><p>兩個誤會：agree 和 agree to discuss 差很多，會議紀錄要分清楚；信件開頭寫 confidential 或副本給律師，不會自動讓內容受到法律保護，是否適用要問律師。</p>` }
  ],
  quiz: [
    { q: "A claim reads, \"A method comprising step A and step B.\" A product is made with steps A, B, and C. Based on the usual reading of \"comprising,\" does step C take it outside the claim?", o: ["Yes, because any extra step avoids the claim", "Yes, because the claim lists only two steps", "Not by itself, because the wording is open-ended", "Not unless step C comes before step A"], a: 2, w: "comprising 是開放式，多一個步驟本身不會讓它離開請求項的文字範圍。若寫 consisting of，情況就不同。實際是否侵權仍由律師判斷。" },
    { q: "Your company owns a patent on an improved process. What does it still need to check before selling?", o: ["Whether others hold patents that cover the product", "Whether the patent abstract includes a clear color drawing", "Whether the inventor is still employed by the company", "Whether competitors have received a copy of the patent"], a: 0, w: "專利是排除他人的權利，不是自己實施的許可。產品仍可能落入他人範圍更廣的專利，所以要做 FTO 分析。" },
    { q: "哪一種情況最可能讓營業秘密失去保護？", o: ["配方只開放給五位指定的工程師存取", "每次開啟文件都會留下存取紀錄", "員工離職時依規定交還所有技術資料", "把完整配方寫進公開的會議論文"], a: 3, w: "營業秘密的前提是不公開。寫進公開論文後就不再是秘密。其他三項都是合理保密措施的例子。" },
    { q: "Which sentence belongs in an engineer's email about a competitor's patent?", o: ["We clearly infringe claim 1, so please hide this.", "Please ask legal to review it; I can supply process data.", "Their patent is invalid, so we can ignore it.", "Delete the test results before anyone sees them."], a: 1, w: "只提供事實，並請法務審查。其他三句下了法律結論，或建議隱匿、刪除資料，都不適當。" },
    { q: "A statement of work says the vendor will deliver \"high-quality wafers.\" What is the main problem?", o: ["The word wafers should be capitalized", "It should describe how operators work", "Acceptance cannot be measured from it", "A statement of work cannot mention quality"], a: 2, w: "沒有可量測的標準，驗收時就會各說各話。應改成厚度、均勻度、缺陷數等數值與量測方法。" },
    { q: "\"Our quotation is subject to export license approval.\" What does this mean?", o: ["The approval has already been granted", "The quotation replaces the license", "No license is needed for this item", "The offer depends on getting the approval"], a: 3, w: "subject to 表示「以……為條件」。沒有取得許可，這份報價就不能照原條件履行。" },
    { q: "兩家供應商都通過驗證，但原料來自同一座化工廠。這代表什麼？", o: ["共同的上游仍是單點風險", "風險已完全分散，不需再查", "第二供應商的價格一定較低", "主供應商已經違約"], a: 0, w: "上游只有一座工廠，它停工時兩家都斷料。盡職調查要往上游多查一層，不能只數供應商的家數。" },
    { q: "依一般不可抗力條款的精神，供應商用哪一個理由主張免責最站得住腳？", o: ["原料漲價，使這張訂單的利潤比預期低", "大地震使產線停工，且有書面證明", "業務人員忘記把訂單輸入公司的系統", "另一位客戶出價更高，先出給對方"], a: 1, w: "地震超出合理控制、難以預見且無法避免，並有證據。漲價、內部疏失和選擇其他客戶，通常都屬於可控制或可預見的商業風險。實際仍看合約文字。" }
  ],
  parse: [
    { src: "合約草案｜保密條款（自行撰寫的教學例句）", en: "The receiving party shall use the confidential information solely for evaluating the proposed cooperation and shall not disclose it to any third party without prior written consent, except to the extent that disclosure is required by applicable law.",
      chunks: [
        { en: "The receiving party ", zh: "接收方", role: "subject" },
        { en: "shall use ", zh: "應使用（義務）", role: "verb" },
        { en: "the confidential information ", zh: "機密資訊", role: "object" },
        { en: "solely for evaluating the proposed cooperation ", zh: "僅用於評估所提的合作", role: "modifier" },
        { en: "and ", zh: "並且", role: "connector" },
        { en: "shall not disclose ", zh: "不得揭露", role: "verb" },
        { en: "it ", zh: "該資訊", role: "object" },
        { en: "to any third party without prior written consent, ", zh: "給任何第三方，除非事先取得書面同意，", role: "modifier" },
        { en: "except to the extent that disclosure is required by applicable law.", zh: "但適用法律要求揭露的範圍除外", role: "modifier" }
      ],
      zh: "接收方應僅為評估所提的合作而使用機密資訊，未經事先書面同意，不得向任何第三方揭露，但適用法律要求揭露的範圍除外。",
      tip: "合約句的力道在 shall：shall 是義務，shall not 是禁止，沒有 may 或 try to 的彈性。solely 限定用途；to the extent that 表示「只在這個程度內」，不是整份資料都能公開。" },
    { src: "Supplier risk review｜盡職調查報告的結論", en: "Based on the documents provided so far, we have found no evidence that the supplier is in breach of its obligations, but our review did not cover the subcontractor in question and should not be read as a legal opinion.",
      chunks: [
        { en: "Based on the documents provided so far, ", zh: "依目前取得的文件，", role: "modifier" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "have found ", zh: "找到（完成式）", role: "verb" },
        { en: "no evidence that the supplier is in breach of its obligations, ", zh: "沒有供應商違反義務的證據，", role: "object" },
        { en: "but ", zh: "但", role: "connector" },
        { en: "our review ", zh: "我們的審查", role: "subject" },
        { en: "did not cover ", zh: "沒有涵蓋", role: "verb" },
        { en: "the subcontractor in question ", zh: "相關的外包商", role: "object" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "should not be read ", zh: "不應被解讀", role: "verb" },
        { en: "as a legal opinion.", zh: "為法律意見", role: "modifier" }
      ],
      zh: "依目前取得的文件，我們沒有發現供應商違反義務的證據，但這次審查並未涵蓋相關的外包商，也不應被視為法律意見。",
      tip: "found no evidence that 和 found that ... not 差很多：前者只說沒看到證據，後者是斷定沒有違約。so far 限定時間，did not cover 限定範圍，兩者合起來告訴讀者結論能用到哪裡。" }
  ],
  dialog: [
    { who: "Mia", en: "I found a competitor's patent that looks a lot like our contact process. Should I tell the whole team?", zh: "我找到一件競爭對手的專利，看起來很像我們的接觸製程。我要通知整個團隊嗎？" },
    { who: "Leo", en: "Talk to legal first, and stick to the facts. Don't write that it's infringement.", zh: "先找法務談，而且只講事實。不要寫這是侵權。" },
    { who: "Mia", en: "But we filed our own patent last year. Doesn't that protect us?", zh: "但我們去年也申請了自己的專利，這樣不是受到保護了嗎？" },
    { who: "Leo", en: "It lets us stop others. It doesn't give us freedom to operate. Those are separate questions.", zh: "那讓我們能阻止別人，並不代表我們能自由實施。這是兩個不同的問題。" },
    { who: "Mia", en: "Got it. What do they need from me?", zh: "了解。他們需要我提供什麼？" },
    { who: "Leo", en: "Step order, temperatures, and dates. If you know of older papers, list them, because they may count as prior art.", zh: "步驟順序、溫度和日期。如果知道更早的論文也列出來，因為可能算先前技術。" },
    { who: "Mia", en: "One more thing. The new resist vendor wants our recipe before the non-disclosure agreement is signed.", zh: "還有一件事。新的光阻廠商在保密協議簽署前就想要我們的配方。" },
    { who: "Leo", en: "Then the answer is no for now. That recipe is a trade secret. What do they actually need it for?", zh: "那現在的答案是不行，那個配方是營業秘密。他們實際上要拿來做什麼？" },
    { who: "Mia", en: "To write the statement of work. I think film thickness and defect targets would be enough.", zh: "為了寫工作說明書。我想提供膜厚和缺陷目標就夠了。" },
    { who: "Leo", en: "Good, give results, not settings. Are we qualifying them as a second source?", zh: "很好，給結果，不給設定值。我們是要把他們驗證成第二供應商嗎？" },
    { who: "Mia", en: "Yes, but due diligence shows both vendors buy resin from the same plant.", zh: "對，但盡職調查顯示兩家廠商都向同一座工廠買樹脂。" },
    { who: "Leo", en: "Then it's not a real backup yet. Put that in the report, and ask compliance about export control before any samples leave Taiwan.", zh: "那還不算真正的備援。把這點寫進報告，樣品離開臺灣前也先問法遵出口管制的事。" }
  ],
  drill: [
    { s: "The examiner rejected claim 1 because of a 2019 paper cited as prior ____.", a: ["art"], zh: "審查委員引用一篇 2019 年的論文作為先前技術，核駁了請求項 1。", hint: "和「藝術」同一個字" },
    { s: "Please do not share the data until both sides have signed the non-disclosure ____.", a: ["agreement"], zh: "雙方簽署保密協議之前，請不要分享資料。", hint: "動詞 agree 的名詞形" },
    { s: "The formula was never published, so the company protects it as a trade ____.", a: ["secret"], zh: "這個配方從未公開，公司以營業秘密保護它。", hint: "不能說出去的事" },
    { s: "If the main supplier shuts down, we need a qualified second ____.", a: ["source", "supplier"], zh: "如果主供應商停工，我們需要一個通過驗證的第二供應商。", hint: "也有「來源」的意思" },
    { s: "The statement of ____ lists the deliverables, the schedule, and the acceptance criteria.", a: ["work"], zh: "工作說明書列出交付項目、時程與驗收標準。", hint: "SOW 的最後一個字母" },
    { s: "We did our due ____ and visited the factory before signing the contract.", a: ["diligence"], zh: "我們做了盡職調查，在簽約前參訪了工廠。", hint: "形容詞 diligent（勤勉的）的名詞形" },
    { s: "This item is on the ____ control list, so it may need a license before shipment.", a: ["export"], zh: "這個品項在出口管制清單上，出貨前可能需要許可。", hint: "import 的相反" },
    { s: "Our lawyers will assess the risk of patent ____ before the product launch.", a: ["infringement"], zh: "產品上市之前，我們的律師會評估專利侵權的風險。", hint: "動詞 infringe 的名詞形" },
    { s: "Under the ____ agreement, we pay two percent of net sales to use the patent.", a: ["license", "licensing", "licence"], zh: "依授權合約，我們使用這項專利要付淨銷售額的 2%。", hint: "也指駕照的那個字" },
    { s: "Before the launch, we check our freedom to ____ in each country where we plan to sell.", a: ["operate"], zh: "產品上市之前，我們在每個預定銷售的國家確認能否自由實施。", hint: "也有「操作、營運」的意思" }
  ],
  next: "你已經能把事實和法律結論分開。最後一集回到人：沒有職權時怎麼推動決策、怎麼談條件、怎麼在危機中說清楚已知與未知。",
  refs: [
    { t: "USPTO: Patent essentials（可專利條件、排除他人的權利、期限，2026 年更新）", url: "https://www.uspto.gov/patents/basics/essentials" },
    { t: "USPTO MPEP 2111.03（comprising 與 consisting of 的解釋，2026 年查閱）", url: "https://www.uspto.gov/web/offices/pac/mpep/s2111.html" },
    { t: "USPTO MPEP 2186（均等論與逐要件比較，2026 年查閱）", url: "https://www.uspto.gov/web/offices/pac/mpep/s2186.html" },
    { t: "Cornell LII: 35 U.S.C. 112（附屬項包含被引用項的全部限制，2026 年查閱）", url: "https://www.law.cornell.edu/uscode/text/35/112" },
    { t: "全國法規資料庫：專利法第 22 條（產業利用性、新穎性、進步性，2026 年查閱）", url: "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0070007&flno=22" },
    { t: "全國法規資料庫：營業秘密法第 2 條（三要件，2026 年查閱）", url: "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=J0080028&flno=2" },
    { t: "WIPO: Frequently Asked Questions: Trade Secrets（條件、還原工程，2026 年查閱）", url: "https://www.wipo.int/en/web/trade-secrets/tradesecrets_faqs" },
    { t: "WIPO Magazine: Launching a New Product: freedom to operate（FTO、地域性，2005）", url: "https://www.wipo.int/en/web/wipo-magazine/articles/ip-and-business-launching-a-new-product-freedom-to-operate-34956" },
    { t: "WIPO: How to Set IP Royalty Rates（權利金算法、簽約金、最低權利金，2026）", url: "https://www.wipo.int/en/web/ip-commercialization/w/blog/how-to-set-intellectual-property-royalty-rates-in-a-licensing-agreement" },
    { t: "ICC Force Majeure and Hardship Clauses（不可抗力三條件，2020）", url: "https://iccwbo.org/wp-content/uploads/sites/3/2020/03/icc-forcemajeure-hardship-clauses-march2020.pdf" },
    { t: "Acquisition.gov: FAR Subpart 37.6（以結果與可量測標準描述工作，2026）", url: "https://www.acquisition.gov/far/subpart-37.6" },
    { t: "全國法規資料庫：戰略性高科技貨品輸出入管理辦法（主管機關與執行機關，2023 年修正）", url: "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=J0090013" },
    { t: "BIS: What is a deemed export（視同出口定義，2026 年查閱）", url: "https://www.bis.gov/learn-support/deemed-exports/what-deemed-export" }
  ]
},
{
  no: 12, id: "p12", phase: 6, tier: "領導｜影響、談判與危機溝通",
  title: "外商技術領導與談判",
  hook: "你不是他們的主管，卻得讓三個部門在週五前同意延後試產。你的第一句英文會怎麼說？",
  goals: [
    "能用權重決策、回收期與淨現值，把技術判斷寫成主管看得懂的 business case",
    "能用英文說出 walk-away point 以內的條件，讓步時換回等值的東西，並保持尊重",
    "能在危機中依「已知、未知、下一步」溝通，也能給出具體、可改變的績效回饋"
  ],
  tags: "跨部門影響、技術藍圖、商業論證、談判、薪酬組合、績效回饋、危機溝通、事後檢討",
  formula: R`\mathrm{NPV}=-C_0+\sum_{k=1}^{n}\frac{S_k}{(1+r)^k},\qquad T_{\mathrm{payback}}=\frac{C_0}{S}`,
  pre: [
    { q: "沒有職權的時候，靠什麼推動別的部門？", a: "靠對方在意的事。先弄清楚他們的目標與風險，再說明你的提案怎麼幫到他們，並用資料支持，而不是搬出頭銜。" },
    { q: "談判前最需要先想好的一個數字是什麼？", a: "你的 walk-away point，也就是低於它就寧可不成交的底線。它取決於談不成時你的最佳替代方案（BATNA）。" },
    { q: "「disagree and commit」是叫你閉嘴照做嗎？", a: "不是。先把反對意見和證據說清楚；決定之後，就算結論不是你的主張，也全力執行。前半段少了，就只是服從。" }
  ],
  terms: [
    { en: "influence without authority", m: "/ˈɪnfluəns wɪˈðaʊt əˈθɔrəti/", zh: "無職權影響力", d: "不靠職位命令，靠信任、互惠與證據讓別人願意配合。", col: "lead through influence without authority／build influence", ex: "The integration lead has no direct control over the etch team, so the role depends on influence without authority, shared data, and a reputation for keeping commitments.", exZh: "整合負責人對蝕刻團隊沒有直接管轄權，因此這個角色靠的是無職權影響力、共享的資料，以及說到做到的信譽。", core: true },
    { en: "technology roadmap", m: "/tɛkˈnɑlədʒi ˌroʊdmæp/", zh: "技術藍圖", d: "把市場、產品與技術放在同一條時間軸上的規劃圖。", col: "align the technology roadmap／a three-year technology roadmap", ex: "The technology roadmap assumes that the new deposition tool will be qualified by June, and the plan should list what we will do if that date slips.", exZh: "這份技術藍圖假設新的沉積機台在六月前完成驗證，計畫中應列出如果延期我們要怎麼做。", core: true },
    { en: "headcount", m: "/ˈhɛdˌkaʊnt/", zh: "員額（人力編制）", d: "部門核准的人數；申請增加時要說明工作量與效益。", col: "request additional headcount／a headcount freeze", ex: "We are requesting two additional headcount for failure analysis, because the average turnaround time has doubled since January while the number of requests has grown by forty percent.", exZh: "我們申請為故障分析增加兩名員額，因為從一月到現在，平均處理時間增加一倍，而申請件數成長了四成。", core: true },
    { en: "business case", m: "/ˈbɪznəs ˌkeɪs/", zh: "商業論證", d: "用成本、效益、風險與替代方案說明為什麼值得投資。", col: "build a business case／a strong business case for", ex: "The business case looks solid under our base assumptions, but the payback period becomes much longer if the yield gain turns out to be half of the estimate.", exZh: "在基本假設下這份商業論證很穩固，但如果良率增益只有估計值的一半，回收期會長很多。", core: true },
    { en: "crisis communication", m: "/ˈkraɪsɪs kəˌmjunəˈkeɪʃən/", zh: "危機溝通", d: "事件發生時，及時說明已知、未知與行動的對內對外溝通。", col: "a crisis communication plan／handle crisis communication", ex: "Good crisis communication separates confirmed facts from working assumptions, and it tells customers when the next update will arrive even if the root cause is still unknown.", exZh: "好的危機溝通會把已確認的事實和暫時的假設分開，即使根本原因還不清楚，也會告訴客戶下次更新的時間。", core: true },
    { en: "escalation path", m: "/ˌɛskəˈleɪʃən ˌpæθ/", zh: "升級通報路徑", d: "問題超出權限或時限時，依序往上通報給誰的規則。", col: "define an escalation path／follow the escalation path", ex: "The escalation path should be agreed before the pilot run begins, so that an engineer on the night shift knows exactly whom to call and how quickly.", exZh: "升級通報路徑應在試產開始前就談定，讓夜班工程師清楚知道要打給誰、多快要打。", core: true },
    { en: "negotiation leverage", m: "/nəˌɡoʊʃiˈeɪʃən ˈlɛvərɪdʒ/", zh: "談判籌碼", d: "讓對方願意讓步的條件，常來自你的替代方案與對方的需求。", col: "gain negotiation leverage／lose leverage", ex: "A qualified second supplier gives us real negotiation leverage, whereas a threat to leave without any alternative is easy to test and may damage a relationship that we need.", exZh: "通過驗證的第二供應商讓我們有真正的談判籌碼；沒有替代方案卻揚言離開，很容易被看穿，也可能損害我們需要的合作關係。", core: true },
    { en: "compensation package", m: "/ˌkɑmpənˈseɪʃən ˌpækɪdʒ/", zh: "整體薪酬方案", d: "底薪、獎金、股票與福利合起來的報酬。", col: "negotiate a compensation package／total compensation", ex: "When you compare a compensation package across companies, separate the guaranteed part from the variable part and check how the stock portion changes after the first year.", exZh: "比較不同公司的整體薪酬方案時，要把保證的部分和變動的部分分開，並確認股票部分在第一年之後怎麼變化。", core: true },
    { en: "performance review", m: "/pɚˈfɔrməns rɪˌvju/", zh: "績效考核", d: "定期依目標與具體事例檢視工作成果，並談後續發展。", col: "conduct a performance review／an annual performance review", ex: "Nothing in a performance review should come as a surprise, because concerns ought to be raised with specific examples during the year when there is still time to improve.", exZh: "績效考核不該有任何內容讓人意外，因為問題應該在年度當中、還來得及改善的時候，就用具體事例提出來。", core: true },
    { en: "succession plan", m: "/səkˈsɛʃən ˌplæn/", zh: "接班計畫", d: "事先培養能接手關鍵職務的人，避免只有一人會做。", col: "develop a succession plan／succession planning", ex: "Our succession plan lists two possible candidates for every critical role, along with the experience each person still needs before taking over the full set of responsibilities.", exZh: "我們的接班計畫為每個關鍵職務列出兩位可能人選，以及每個人在承接全部職責之前還需要哪些經驗。", core: true },
    { en: "executive presence", m: "/ɪɡˈzɛkjətɪv ˈprɛzəns/", zh: "主管溝通份量", d: "在高層場合說話清楚、沉著、可信；宜拆成可觀察的行為。", col: "develop executive presence／demonstrate executive presence", ex: "Executive presence is a vague label, so we rewrote the feedback as observable actions, such as stating the recommendation first and answering the question that was actually asked.", exZh: "「主管溝通份量」是個模糊的標籤，因此我們把回饋改寫成可觀察的行為，例如先說建議，並回答對方真正問的問題。", core: true },
    { en: "disagree and commit", m: "/ˌdɪsəˈɡri ænd kəˈmɪt/", zh: "保留異議，全力執行", d: "決策前充分表達反對，決策後全力支持執行。", col: "I disagree and commit／a disagree-and-commit culture", ex: "I still believe the schedule is too aggressive, and my concerns are in the minutes, but I will disagree and commit so that the team has one clear direction.", exZh: "我仍然認為時程太趕，我的疑慮也寫在會議紀錄裡，但我會保留異議、全力執行，讓團隊有一致的方向。", core: true },
    { en: "direct report", m: "/dəˈrɛkt rɪˈpɔrt/", zh: "直屬部屬", d: "在組織圖上直接向你報告的人。", col: "have six direct reports／one-on-one with a direct report", ex: "She has nine direct reports across two time zones, which leaves little time for coaching, so we are considering a second team lead at the smaller site.", exZh: "她有九位直屬部屬，分散在兩個時區，能用來指導的時間很少，因此我們考慮在較小的據點增設一位組長。" },
    { en: "dotted-line reporting", m: "/ˌdɑtɪd ˈlaɪn rɪˈpɔrtɪŋ/", zh: "虛線匯報", d: "正式主管之外，對另一位主管的次要匯報關係。", col: "a dotted-line reporting relationship／dotted line to", ex: "The module engineers have dotted-line reporting to the project manager, which works well only when both managers agree on priorities and share the same review calendar.", exZh: "模組工程師以虛線匯報給專案經理，這只有在兩位主管對優先順序有共識，並共用同一份檢討時程時才行得通。" },
    { en: "key performance indicator", m: "/ki pɚˈfɔrməns ˈɪndɪˌkeɪtɚ/", zh: "關鍵績效指標（KPI）", d: "用來衡量目標達成程度的少數重要數字。", col: "set a key performance indicator／track KPIs", ex: "If the only key performance indicator is wafer output, the team may postpone maintenance, so we suggest pairing it with a measure of unplanned tool downtime.", exZh: "如果唯一的關鍵績效指標是晶圓產出，團隊可能延後保養，因此我們建議搭配機台非計畫停機的指標。" },
    { en: "attrition", m: "/əˈtrɪʃən/", zh: "人員流失", d: "員工離職或退休而未立即補人，造成人力減少。", col: "a high attrition rate／reduce attrition", ex: "Attrition in the group rose to fifteen percent last year, but three departures in a team of twenty are too few to support a conclusion about the cause.", exZh: "這個小組去年的人員流失率升到 15%，但 20 人的團隊走了三位，人數太少，不足以推論原因。" },
    { en: "delegate", m: "/ˈdɛləˌɡeɪt/", zh: "授權交辦", d: "把工作與相應的決定權交給別人，並說清楚期望。", col: "delegate a task to／delegate authority", ex: "When you delegate a design review, explain which decisions the engineer can make alone and which ones still need your approval, or the work will simply come back.", exZh: "授權別人主持設計審查時，要說明哪些決定可以自行處理、哪些仍需要你核准，否則工作只會又回到你手上。" },
    { en: "constructive feedback", m: "/kənˈstrʌktɪv ˈfidˌbæk/", zh: "建設性回饋", d: "針對具體行為與影響、能幫助對方改進的意見。", col: "give constructive feedback／receive constructive feedback", ex: "Constructive feedback describes one situation, the behavior you observed, and its effect on the project, and it leaves room for the other person to explain their intent.", exZh: "建設性回饋會描述一個情境、你觀察到的行為，以及它對專案的影響，並留空間讓對方說明用意。" },
    { en: "restricted stock unit", m: "/rɪˈstrɪktɪd stɑk ˈjunɪt/", zh: "限制型股票單位（RSU）", d: "公司承諾在達成服務年資等條件後交付股票的報酬。", col: "a restricted stock unit grant／RSUs vest quarterly", ex: "The value of a restricted stock unit depends on the share price when it vests, so the number printed in an offer letter is an estimate rather than a promise.", exZh: "限制型股票單位的價值取決於歸屬當時的股價，因此錄取通知上寫的金額是估計，不是保證。" },
    { en: "counteroffer", m: "/ˈkaʊntɚˌɔfɚ/", zh: "反向提案", d: "不接受原條件，改提出另一組條件的回覆。", col: "make a counteroffer／accept a counteroffer", ex: "Our counteroffer kept the unit price unchanged but asked for a shorter payment term, which cost the customer very little and solved a cash problem on our side.", exZh: "我們的反向提案維持單價不變，但要求縮短付款期限；這對客戶成本很低，卻解決了我方的現金問題。" },
    { en: "walk-away point", m: "/ˈwɔk əˌweɪ pɔɪnt/", zh: "談判底線", d: "低於這個條件就寧可不成交的界線。", col: "set a walk-away point／below our walk-away point", ex: "We wrote down our walk-away point before the meeting, because it is difficult to judge a new offer calmly after six hours of discussion and a deadline.", exZh: "我們在會前就寫下談判底線，因為經過六小時討論又面對期限時，很難冷靜判斷新的提議。" },
    { en: "concession", m: "/kənˈsɛʃən/", zh: "讓步", d: "為了達成協議而放寬的條件；最好換回相應的東西。", col: "make a concession／in exchange for a concession", ex: "Every concession should be linked to something in return, for example a longer commitment, because a discount given without a reason suggests that the first price was inflated.", exZh: "每次讓步都應該換回某樣東西，例如更長的承諾期，因為沒有理由的折扣會讓人覺得一開始的價格灌水。" },
    { en: "postmortem", m: "/ˌpoʊstˈmɔrtəm/", zh: "事後檢討（報告）", d: "事件後記錄影響、處置、原因與改善行動，重點不在究責。", col: "a blameless postmortem／write a postmortem", ex: "The postmortem found that the alarm had been disabled for three weeks, and it recommended a change to the system rather than a warning to the person on duty.", exZh: "事後檢討發現警報已被停用三週，並建議修改系統，而不是警告當班人員。" },
    { en: "consensus building", m: "/kənˈsɛnsəs ˈbɪldɪŋ/", zh: "建立共識", d: "決定前和各方逐一溝通，處理疑慮，讓多數人能支持。", col: "consensus building across teams／build consensus", ex: "Consensus building took two weeks of one-on-one meetings, but the final review lasted only twenty minutes because every major objection had already been discussed and recorded in advance.", exZh: "建立共識花了兩週一對一會談，但最後的審查只用了二十分鐘，因為每個主要反對意見都已事先討論並記錄。" }
  ],
  practice: {
    intro: "以下全部是練習用數字，不代表任何公司的薪資或投資條件，也不是財務建議。前兩題練習決策與薪酬換算，後兩題用同一個機台升級案練習商業論證。",
    items: [
      { q: "技術藍圖有 A、B 兩案。評分權重：客戶價值 0.4、技術成熟度 0.3、人力 0.2、成本 0.1。B 案依序得 9、6、8、7 分，加權總分是多少？", a: 7.7, tol: 0.02, hint: "每項分數乘權重再相加；權重總和要等於 1。", explain: R`$0.4\times9+0.3\times6+0.2\times8+0.1\times7=3.6+1.8+1.6+0.7=7.7$。A 案得 7、9、6、8 分，總分 7.5。只差 0.2；如果把前兩項權重對調，A 變 7.7、B 變 7.4，結論就反過來，所以要先談權重，再打分數。` },
      { q: "一份錄取通知：底薪每年 120,000 美元、目標獎金為底薪的 15%、RSU 共 160,000 美元分四年平均歸屬、簽約獎金 20,000 美元只發一次。四年平均下來，每年的目標總薪酬是多少？（單位：美元，不計股價變動與稅）", a: 183000, tol: 100, hint: "RSU 和簽約獎金都要除以四年。", explain: R`底薪 120,000，獎金 $120{,}000\times0.15=18{,}000$，RSU $160{,}000/4=40{,}000$，簽約獎金平均 $20{,}000/4=5{,}000$，合計 183,000 美元。第一年拿到 198,000，第二年起是 178,000，談條件時要問清楚第二年的數字。` },
      { q: "機台升級要投資 2,400,000 美元，每月可省 100,000 美元，但每月多花 20,000 美元維護。簡單回收期是幾個月？", a: 30, tol: 0.1, hint: "先算每月淨效益。", explain: R`每月淨效益 $100{,}000-20{,}000=80{,}000$ 美元，$2{,}400{,}000/80{,}000=30$ 個月。如果節省金額只有估計的一半，淨效益剩 30,000，回收期變成 80 個月，所以報告要附上這個敏感度。` },
      { q: R`承上題，設備用 4 年，每年淨效益 960,000 美元（年底入帳），折現率 10%，年金係數 $\sum_{k=1}^{4}1.1^{-k}=3.1699$。淨現值 NPV 是多少？（單位：千美元）`, a: 643, scale: 1e3, tol: 2, hint: "NPV＝每年淨效益 × 年金係數 − 投資額。", explain: R`$960\times3.1699=3043.1$ 千美元，減掉 2,400，得 643 千美元，約 64 萬美元。NPV 為正，在這組假設下值得投資；但它沒有計入停機安裝的損失，也假設四年都滿載。` }
    ]
  },
  notes: [
    { h: "沒有職權，怎麼讓別人願意動", b: R`<p>矩陣式組織裡，你的專案成員多半不是你的 <b>direct report</b>，只有 <b>dotted-line reporting</b>。命令行不通，就要靠 <b>influence without authority</b>。這個概念的兩位提出者 Cohen 與 Bradford 認為，核心是互惠：先弄清楚對方需要什麼，再提供對他有價值的東西，例如資料、機時、曝光機會，或幫他擋掉一個風險。</p><p>實務上從 <b>consensus building</b> 開始：開大會之前，先一對一問三題。What are you being measured on? What would make this difficult for you? What would you need to support it? 第一題常常揭開真正的衝突，因為各部門的指標不同。</p><p>開口時先說共同目標，再說請求：We both need the customer sample out by March. Could your team hold two etch slots next week?</p><p>誤解：建立共識不等於每個人都同意。做得到的目標是「主要反對意見都有人聽、有人回答，而且大家知道誰做決定」。</p>` },
    { h: "技術藍圖與員額：把願望改成假設", b: R`<p><b>technology roadmap</b> 通常把市場、產品、技術三層放在同一條時間軸上，看得出哪項技術要在哪個產品之前備妥。它的價值在於跨部門溝通，而不是預言未來。所以每個里程碑旁邊都要寫假設：assuming the tool is qualified by June。</p><p>兩個方案難以取捨時，用加權評分把爭論變具體。練習題裡 A 得 7.5、B 得 7.7，差距很小；權重一換，名次就反轉。這個工具的用途是讓大家看見分歧在權重，不是讓試算表替你做決定。</p><p>要 <b>headcount</b> 也一樣。We are too busy 沒有說服力；寫成工作量、處理時間與後果：Requests grew by 40 percent and turnaround doubled; without two engineers, customer reports will slip by three weeks。</p><p><b>key performance indicator</b> 要成對看。只追產出，就會犧牲保養；加上非計畫停機時間，才不會鼓勵錯的行為。</p>` },
    { h: "商業論證：回收期、淨現值與敏感度", b: R`<p>主管問 Why now? 的時候，<b>business case</b> 要回答四件事：花多少、得到多少、多久回本、哪個假設最危險。</p><p>最簡單的是回收期 $T=C_0/S$：$C_0$ 是投資額，$S$ 是每期淨效益。240 萬美元的升級案、每月淨省 8 萬，30 個月回本。它忽略金錢的時間價值，也不管回本之後的收益。</p><p>淨現值補上這一點：$\mathrm{NPV}=-C_0+\sum S_k/(1+r)^k$，$S_k$ 是第 $k$ 年淨效益，$r$ 是折現率。以 10% 算四年，NPV 約 64 萬美元。教科書的規則是正值可接受、負值不接受，但前提是現金流估得準、風險已反映在 $r$ 裡。</p><p>所以一定要附敏感度。同一案子，若節省金額減半，回收期從 30 個月變 80 個月，超過四年使用期；NPV 則在節省金額降到估計的約 83% 時就歸零。英文可以這樣說：<b>The case holds as long as</b> the monthly savings stay above about 83 percent of our estimate. 主動說出會翻盤的條件，比被財務部門找到好得多。</p>` },
    { h: "談判：底線先寫好，讓步要換東西", b: R`<p>哈佛談判課程把順序講得很清楚：先找出 BATNA（談不成時的最佳替代方案），再由它推出 <b>walk-away point</b>，然後估計對方的底線。兩邊底線重疊的範圍叫 ZOPA，沒有重疊就不該硬談。<b>negotiation leverage</b> 主要來自好的替代方案，不是音量。</p><p>練習：你最低能接受單價 9.20 美元，客戶最多願付 9.80，可談的範圍是 9.20 到 9.80。只談單價是分同一塊餅；加入交期、付款期限、保證量，就能用對方在意、你成本低的項目去交換。</p><p><b>concession</b> 的句型是 If you..., then we could...：If you can commit to 18 months, we could reduce the price by two percent. 條件放前面，讓步才不會變成免費贈品。<b>counteroffer</b> 要附理由，並一次說完整組條件。</p><p>誠實是底線。可以說 I am not able to share that number，不能說假話，例如謊稱有另一家報價。替代方案也不必拿來威脅，說 We have other options, but we would prefer to work with you 就夠了。</p>` },
    { h: "整體薪酬：拆開來看，再開口", b: R`<p><b>compensation package</b> 要拆成四塊：底薪、目標獎金、股票、一次性項目。練習題的方案第一年 198,000 美元，第二年起 178,000 美元，四年平均 183,000 美元。只看第一年，會高估長期水準。</p><p><b>restricted stock unit</b>（RSU）是公司承諾在條件達成後交付股票。上市公司常見的歸屬期是三到五年，新人滿一年才開始拿到第一筆（one-year cliff），之後多為按季歸屬。金額隨股價變動；課稅時點與方式各國不同，要問當地的稅務專業人員。</p><p>開口的英文以角色與市場為根據，不拿私人開銷當理由：</p><p>Based on the scope of the role and the ranges I have seen for similar positions, I was hoping for a base closer to 130,000. Is there flexibility there, or in the equity portion?</p><p>對方說底薪沒有空間時，改談簽約獎金、到職日、培訓或檢討時間。收到口頭條件後請對方寫下來：Could you send me the updated offer in writing? 這是正常流程，不失禮。</p>` },
    { h: "績效與接班：說行為，不貼標籤", b: R`<p><b>constructive feedback</b> 可以用 SBI 架構：情境（Situation）、行為（Behavior）、影響（Impact），再加上詢問用意（Intent）。</p><table><tr><th>貼標籤</th><th>說行為</th></tr><tr><td>You are careless.</td><td>In Tuesday's report, two lot numbers were wrong, and the customer had to ask us twice.</td></tr><tr><td>You lack <b>executive presence</b>.</td><td>In the review, the recommendation came on slide 12. Next time, please open with it.</td></tr></table><p>executive presence 是常見卻模糊的評語，容易把口音、外表或個人風格混進評分。負責任的做法是改寫成可觀察、可練習的行為，並對每個人用同一套標準。</p><p><b>performance review</b> 不該有意外；問題要在當下就談。<b>delegate</b> 時把目標、權限、檢查點說清楚，這也是 <b>succession plan</b> 的起點：讓接班人先負責一部分真實決定。</p><p>解讀 <b>attrition</b> 要看人數：20 人走 3 位是 15%，聽起來高，但樣本太小，先談離職原因，不要急著下結論。</p>` },
    { h: "危機溝通：已知、未知、下一步", b: R`<p>美國疾管署的危機溝通原則有六項：搶先、正確、可信、同理、促成行動、尊重。搬到晶圓廠，就是在根本原因出來之前，先用固定格式說話：</p><table><tr><th>要說的事</th><th>英文句型</th></tr><tr><td>已知</td><td>We have confirmed that 12 lots were exposed to the wrong gas flow.</td></tr><tr><td>未知</td><td>We do not yet know whether reliability is affected.</td></tr><tr><td>行動</td><td>All 12 lots are on hold, and testing has started.</td></tr><tr><td>下次更新</td><td>The next update will be at 6 p.m. today, even if nothing has changed.</td></tr></table><p><b>crisis communication</b> 的兩個常見錯誤是過早保證（There is no risk to customers）和整天沉默。前者會被新資料推翻，後者讓別人替你編故事。</p><p>平時就要寫好 <b>escalation path</b>：什麼條件、多久之內、通知誰。事件結束後寫 <b>postmortem</b>，內容包括影響、處置、根本原因與改善行動。Google 的 SRE 手冊強調 blameless：找出系統哪裡讓錯誤容易發生，而不是找一個人負責。blameless 不等於沒有人負責改善，每個行動仍要有負責人與日期。</p>` },
    { h: "不同意的英文：先反對論點，再承諾執行", b: R`<p>決策前的強度可以分級，從問問題到明確反對：</p><table><tr><th>強度</th><th>說法</th></tr><tr><td>探問</td><td>Could you walk me through the assumption behind the June date?</td></tr><tr><td>疑慮</td><td>I have a concern about the schedule. The tool data cover only two weeks.</td></tr><tr><td>反對</td><td>I would recommend against starting in June, because we have no reliability data yet.</td></tr><tr><td>執行</td><td>I see it differently, but the decision is clear, and my team will support it.</td></tr></table><p>最後一句就是 <b>disagree and commit</b>。某大型科技公司把它列為公開的領導準則：不同意時有責任有禮貌地提出，決定後全力支持。成立條件是異議真的被聽過，而且寫進紀錄。牽涉安全、法規或誠信的事，不適用「先執行再說」，要走升級通報路徑。</p><p>和高層說話，順序是建議、理由、風險、請求：I recommend a four-week delay. It lets us finish the stress test. The cost is one customer sample. I need your approval by Friday.</p><p>有些人習慣先鋪陳背景再講結論；對高層的英文簡報，通常建議先說結論。這不是不禮貌；用 I recommend、I would suggest，再加上對方在意的理由，就能清楚又尊重。</p>` }
  ],
  quiz: [
    { q: "You need two etch slots from a team that does not report to you. Which opening is most likely to work?", o: ["My director is senior to yours, so please make room for us this week.", "I need the slots by Friday, and I am afraid this is not negotiable.", "We share a March deadline. What would help you free two slots?", "Everyone else has already agreed to this, so your team should too."], a: 2, w: "先說共同目標，再問對方需要什麼，是無職權影響力的核心。其他三句靠頭銜、命令或同儕壓力，容易得到表面答應。" },
    { q: "一個投資案回收期 30 個月，NPV 為正。哪個說法最恰當？", o: ["在目前假設下可行，但要附上敏感度", "已經證明一定會賺錢，不必再討論任何風險", "回收期短於使用年限，所以折現率高低不重要", "NPV 為正，代表第一個月就開始淨獲利"], a: 0, w: "回收期與 NPV 都依賴節省金額、使用年限與折現率的假設。負責任的寫法是同時附上敏感度。" },
    { q: "Your walk-away point is 9.20 dollars per unit and the buyer's limit is 9.00 dollars. What does this imply if price is the only issue?", o: ["You should accept 9.00 dollars to be polite", "The deal will naturally settle at 9.10", "The buyer is not telling the truth", "There is no zone of possible agreement"], a: 3, w: "雙方底線沒有重疊，只談單價就沒有可成交的範圍。可以加入其他條件（量、期限、付款方式）改變底線，否則應採用替代方案。" },
    { q: "Which sentence makes a conditional concession?", o: ["Fine, we will take two percent off right away for you.", "If you commit to 18 months, we could offer two percent off.", "We never give discounts to anyone at all, for any reason.", "Two percent is a small number, so please just agree to it."], a: 1, w: "If you..., we could... 把讓步和對方的承諾綁在一起。第一句是沒有交換的讓步，另外兩句沒有提出交換。" },
    { q: "A manager wants to say \"You lack executive presence.\" Which version is more useful?", o: ["Please try to be more like the other managers here.", "You need to look more confident in general.", "Your personal style does not really fit senior meetings.", "Please open with your recommendation next time."], a: 3, w: "可觀察、可執行的行為才改得了。其他三句仍是模糊的印象，也容易混入個人偏好。" },
    { q: "事件剛發生，根本原因未知。給客戶的第一封信最應該包含什麼？", o: ["保證所有產品完全沒有風險的正式聲明", "當班人員的姓名、職稱與疏失經過", "已知、未知與下次更新的時間", "告知對方等查明原因之後才會回覆"], a: 2, w: "及時、準確、可信的做法是分開已知與未知，並承諾下次更新。過早保證、點名個人或拖延沉默，都會傷害信任。" },
    { q: "What does \"disagree and commit\" require before the commitment?", o: ["That objections were raised and heard", "That everyone on the team already agrees", "That the leader drops the original plan", "That no one records the discussion"], a: 0, w: "先充分表達異議，決定後才全力執行。少了前半段就只是服從；而涉及安全、法規或誠信時，應走升級通報。" },
    { q: "20 人的團隊去年有 3 人離職。哪個結論最站得住腳？", o: ["主管的領導方式一定有問題，應立即更換主管", "流失率約 15%，但人數少，要先了解原因", "流失率約 3%，屬於正常範圍，可以不必處理", "流失率約 15%，所以明年一定還會再走三個人"], a: 1, w: "3÷20＝15%。這是事實，但只有三個人，不能推論原因或預測明年，應先做離職訪談等進一步了解。" }
  ],
  parse: [
    { src: "Proposal to senior management｜投資案的建議段落", en: "Although the payback period is only thirty months under our base assumptions, the result depends heavily on the projected yield gain, and we therefore recommend approving the first tool now and reviewing the second one after the pilot data are available.",
      chunks: [
        { en: "Although ", zh: "雖然", role: "connector" },
        { en: "the payback period ", zh: "回收期", role: "subject" },
        { en: "is only thirty months ", zh: "只有三十個月", role: "verb" },
        { en: "under our base assumptions, ", zh: "在基本假設下，", role: "modifier" },
        { en: "the result ", zh: "結果", role: "subject" },
        { en: "depends heavily on ", zh: "高度取決於", role: "verb" },
        { en: "the projected yield gain, ", zh: "預估的良率增益，", role: "object" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "we ", zh: "我們", role: "subject" },
        { en: "therefore recommend ", zh: "因此建議", role: "verb" },
        { en: "approving the first tool now and reviewing the second one ", zh: "現在核准第一台，並再檢討第二台", role: "object" },
        { en: "after the pilot data are available.", zh: "在試產資料出來之後", role: "modifier" }
      ],
      zh: "雖然在基本假設下回收期只有三十個月，但結果高度取決於預估的良率增益，因此我們建議現在先核准第一台，等試產資料出來後再檢討第二台。",
      tip: "結構是「好消息 → 限制 → 分階段建議」。under our base assumptions 與 depends heavily on 限定主張，recommend 又給出明確行動。把大決定拆成兩步，讓不確定性由資料來解決，而不是由語氣硬撐。" },
    { src: "Customer notice｜製程異常的第一次通知", en: "We have confirmed that twelve lots were processed with an incorrect gas flow, and while we do not yet know whether long-term reliability is affected, all of these lots have been placed on hold and our next update will follow tomorrow morning.",
      chunks: [
        { en: "We ", zh: "我們", role: "subject" },
        { en: "have confirmed ", zh: "已確認", role: "verb" },
        { en: "that twelve lots were processed with an incorrect gas flow, ", zh: "有十二個批次以錯誤的氣體流量處理，", role: "object" },
        { en: "and while we do not yet know whether long-term reliability is affected, ", zh: "雖然還不知道長期可靠度是否受影響，", role: "modifier" },
        { en: "all of these lots ", zh: "這些批次全部", role: "subject" },
        { en: "have been placed ", zh: "已被列為", role: "verb" },
        { en: "on hold ", zh: "暫停處理", role: "modifier" },
        { en: "and ", zh: "而且", role: "connector" },
        { en: "our next update ", zh: "我們的下一次更新", role: "subject" },
        { en: "will follow ", zh: "會接著提供", role: "verb" },
        { en: "tomorrow morning.", zh: "明天早上", role: "modifier" }
      ],
      zh: "我們已確認有十二個批次以錯誤的氣體流量處理。目前還不知道長期可靠度是否受影響，但這些批次已全部暫停，明天早上會提供下一次更新。",
      tip: "一句話裡有四件事：have confirmed（已知）、do not yet know（未知）、have been placed on hold（已做的行動）、next update（下一步）。yet 表示正在查，不是逃避；confirmed 只用在真的確認過的事。" }
  ],
  dialog: [
    { who: "Leo", en: "The steering committee wants both tools approved in June. You look worried.", zh: "指導委員會想在六月核准兩台機台。你看起來很擔心。" },
    { who: "Mia", en: "I am. The business case works only if the yield gain is real, and we have two weeks of data.", zh: "是的。商業論證要成立，良率增益必須是真的，而我們只有兩週的資料。" },
    { who: "Leo", en: "They'll ask what you recommend, not what worries you.", zh: "他們會問你建議什麼，而不是你擔心什麼。" },
    { who: "Mia", en: "Then I'd say, approve one tool now and decide on the second after the pilot.", zh: "那我會說，現在核准一台，第二台等試產後再決定。" },
    { who: "Leo", en: "Better. The etch team loses capacity during installation, and they don't report to us. Have you spoken to them?", zh: "這樣好多了。安裝期間蝕刻團隊會損失產能，他們又不歸我們管。你和他們談過了嗎？" },
    { who: "Mia", en: "Yesterday. It's influence without authority, so I asked what they're measured on. It's downtime, so I offered to install during their scheduled maintenance.", zh: "昨天談了。這要靠無職權影響力，所以我先問他們的考核指標。答案是停機時間，我就提議在他們排定的保養期間安裝。" },
    { who: "Leo", en: "Nice. What about the vendor? They know we're in a hurry, so our negotiation leverage is weak.", zh: "很好。廠商那邊呢？他們知道我們趕時間，所以我們的談判籌碼不多。" },
    { who: "Mia", en: "True, but they want a reference customer. If they extend the warranty to two years, we could share our qualification results at their event.", zh: "沒錯，但他們想要示範客戶。如果他們把保固延長到兩年，我們可以在他們的活動上分享驗證結果。" },
    { who: "Leo", en: "Check that with legal first. And if the committee still approves two tools?", zh: "先和法務確認這件事。那如果委員會還是核准兩台呢？" },
    { who: "Mia", en: "I'll ask to have my concern in the minutes, then disagree and commit.", zh: "我會請他們把我的疑慮寫進會議紀錄，然後保留異議、全力執行。" },
    { who: "Leo", en: "And if something goes wrong at night, who gets the call? I don't see an escalation path in the plan.", zh: "如果半夜出狀況，要打給誰？我在計畫裡沒看到升級通報路徑。" },
    { who: "Mia", en: "Good catch. I'll add names, phone numbers, and time limits before Friday.", zh: "你提醒得好。我會在週五前補上姓名、電話和時限。" }
  ],
  drill: [
    { s: "We need a clear escalation ____ so the night shift knows whom to call.", a: ["path"], zh: "我們需要明確的升級通報路徑，讓夜班知道要打給誰。", hint: "也可以指走的小路，p 開頭" },
    { s: "Finance will not approve the tool without a solid business ____.", a: ["case"], zh: "沒有扎實的商業論證，財務部門不會核准這台機台。", hint: "也有「案例、箱子」的意思" },
    { s: "I argued against the plan, but now that it is decided, I will disagree and ____.", a: ["commit"], zh: "我反對過這個計畫，但既然決定了，我會保留異議、全力執行。", hint: "commitment 的動詞" },
    { s: "Having a second qualified supplier gives us more negotiation ____.", a: ["leverage"], zh: "有第二家通過驗證的供應商，讓我們有更多談判籌碼。", hint: "字根是 lever（槓桿）" },
    { s: "The compensation ____ includes base salary, a bonus, and stock.", a: ["package"], zh: "整體薪酬方案包含底薪、獎金和股票。", hint: "也指「包裹」" },
    { s: "Her annual performance ____ focused on three specific projects.", a: ["review", "appraisal", "evaluation"], zh: "她的年度績效考核聚焦在三個具體專案。", hint: "字首 re- 加上「看」" },
    { s: "If one key engineer leaves, we have no backup, so we need a ____ plan.", a: ["succession"], zh: "如果一位關鍵工程師離開，我們沒有備援人選，所以需要接班計畫。", hint: "和 success 拼法相近，意思是「接續」" },
    { s: "The technology ____ shows which process must be ready before each product.", a: ["roadmap", "road map"], zh: "技術藍圖顯示每個產品推出之前，哪個製程必須先備妥。", hint: "字面是「道路地圖」" },
    { s: "Our group asked for two more ____ because the workload has doubled.", a: ["headcount", "head count"], zh: "因為工作量增加一倍，我們小組申請再增加兩名員額。", hint: "字面是「數人頭」" },
    { s: "She has no formal power over the team, so she leads by influence without ____.", a: ["authority"], zh: "她對團隊沒有正式權力，所以靠無職權影響力來帶領。", hint: "指「職權、權限」，a 開頭" }
  ],
  next: "你完成了專業高階 12 集。回到第 1 集，試著只用英文把每集的核心主張說一遍：證據是什麼、假設是什麼、還有什麼沒排除。",
  refs: [
    { t: "Stanford GSB: David L. Bradford 訪談（influence without authority 與互惠，2013）", url: "https://www.gsb.stanford.edu/insights/david-l-bradford-how-do-you-manage-workplace" },
    { t: "Cambridge IfM: Roadmapping for strategy and innovation（技術藍圖的層次與用途，2026 年查閱）", url: "https://www.ifm.eng.cam.ac.uk/uploads/Resources/roadmapping_overview.pdf" },
    { t: "OpenStax: Principles of Finance 2e, 16 Summary（回收期與 NPV，2026）", url: "https://openstax.org/books/principles-finance-2e/pages/16-summary" },
    { t: "Harvard PON: How to Find the ZOPA（BATNA、底線、ZOPA，2026）", url: "https://www.pon.harvard.edu/daily/business-negotiations/how-to-find-the-zopa-in-business-negotiations/" },
    { t: "Goodwin: What are Double-Vest RSUs?（RSU 定義與常見歸屬期，2023）", url: "https://www.goodwinlaw.com/en/insights/publications/2023/02/02_16-what-are-doublevest-rsus" },
    { t: "Center for Creative Leadership: Intent vs. Impact（SBI 回饋架構，2025）", url: "https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-vs-impact-sbii/" },
    { t: "SHRM: Attrition（人員流失的定義與算法，2024）", url: "https://www.shrm.org/mena/topics-tools/news/employee-relations/attrition-definition-types-causes-mitigation-tips" },
    { t: "PMC: CERC 危機溝通六原則（2021）", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9195491" },
    { t: "Google SRE Book: Postmortem Culture（blameless 事後檢討，2017）", url: "https://sre.google/sre-book/postmortem-culture/" },
    { t: "Amazon Leadership Principles（Disagree and Commit 的公開說明，2026 年查閱）", url: "https://www.aboutamazon.com/about-us/leadership-principles" }
  ]
},
];
const SECS = {"p01": [{"t": 12, "title": "情境考題"}, {"t": 55, "title": "關在薄片裡的波"}, {"t": 137, "title": "有幾條路，多好走"}, {"t": 212, "title": "同一條線，兩種故事"}, {"t": 303, "title": "誰把電子撞回去"}, {"t": 366, "title": "模擬能說到哪裡"}, {"t": 428, "title": "讀懂真英文"}, {"t": 501, "title": "回想測驗與重聽"}], "p02": [{"t": 12, "title": "情境考題"}, {"t": 41, "title": "省地方的兩招"}, {"t": 110, "title": "電從哪裡進來"}, {"t": 185, "title": "疊起來的帳單"}, {"t": 270, "title": "關不掉的那條尾巴"}, {"t": 347, "title": "薄到只剩三層原子"}, {"t": 431, "title": "讀懂真英文"}, {"t": 485, "title": "回想測驗與重聽"}], "p03": [{"t": 12, "title": "情境考題"}, {"t": 44, "title": "換材料，薄十倍"}, {"t": 127, "title": "不用刻意摻雜的電子"}, {"t": 204, "title": "剛打開的那一刻"}, {"t": 286, "title": "碳化矽自己的麻煩"}, {"t": 361, "title": "平頂，還是尖峰"}, {"t": 424, "title": "讀懂真英文"}, {"t": 478, "title": "回想測驗與重聽"}], "p04": [{"t": 12, "title": "審稿人的追問"}, {"t": 50, "title": "撤掉電場，方向還在"}, {"t": 154, "title": "一條會斷會接的路"}, {"t": 218, "title": "加熱，或是翻面"}, {"t": 323, "title": "從一顆到一整片"}, {"t": 387, "title": "電流自己做加法"}, {"t": 436, "title": "讀懂真英文"}, {"t": 483, "title": "回想測驗與重聽"}], "p05": [{"t": 12, "title": "少了一個孔"}, {"t": 42, "title": "撞在一起的光"}, {"t": 107, "title": "光罩不是平的"}, {"t": 166, "title": "數光子"}, {"t": 253, "title": "把光罩當未知數"}, {"t": 312, "title": "邊緣的總帳"}, {"t": 377, "title": "動詞要配證據"}, {"t": 472, "title": "改寫那句話"}], "p06": [{"t": 12, "title": "那一成去哪了？"}, {"t": 48, "title": "先問：跟誰比？"}, {"t": 103, "title": "積木變矮，誰來付帳？"}, {"t": 182, "title": "一份契約，和真正的導線"}, {"t": 272, "title": "太晚不行，太早也不行"}, {"t": 331, "title": "還沒算到的兩筆帳"}, {"t": 405, "title": "把帳攤開，一起改"}, {"t": 480, "title": "回想測驗與重聽"}], "p07": [{"t": 12, "title": "一句聽起來很合理的結論"}, {"t": 43, "title": "先陡後平的良率曲線"}, {"t": 120, "title": "早一點看到問題"}, {"t": 177, "title": "第一項證據：那盞警報燈"}, {"t": 275, "title": "第二項證據：八批中的七批"}, {"t": 373, "title": "客戶會收到幾顆壞的"}, {"t": 430, "title": "讀懂真英文"}, {"t": 486, "title": "回想測驗與重聽"}], "p08": [{"t": 12, "title": "情境考題"}, {"t": 41, "title": "三條方程式"}, {"t": 109, "title": "邊緣與缺陷"}, {"t": 173, "title": "算完了，就算對了嗎"}, {"t": 242, "title": "貼得上，不代表猜得對"}, {"t": 318, "title": "考一題沒看過的"}, {"t": 414, "title": "讀懂真英文"}, {"t": 465, "title": "回想測驗與重聽"}], "p09": [{"t": 12, "title": "為什麼沒有快兩倍？"}, {"t": 46, "title": "算得快，等得久"}, {"t": 121, "title": "一個封裝怎麼長大"}, {"t": 197, "title": "兩條更大膽的路"}, {"t": 260, "title": "電進來，熱出去"}, {"t": 345, "title": "走出封裝，算總帳"}, {"t": 421, "title": "讀懂真英文"}, {"t": 477, "title": "回想測驗與重聽"}], "p10": [{"t": 12, "title": "一句話被退回"}, {"t": 46, "title": "別人做到哪裡了？"}, {"t": 110, "title": "這樣比，公平嗎？"}, {"t": 156, "title": "沿著走，還是移過去？"}, {"t": 197, "title": "那根短線是什麼？"}, {"t": 260, "title": "抽掉一塊，看會掉多少"}, {"t": 345, "title": "讀懂真英文，再寫回去"}, {"t": 458, "title": "同一張圖，重寫一句"}], "p11": [{"t": 12, "title": "還沒寄出的信"}, {"t": 37, "title": "一句話圍出一塊地"}, {"t": 112, "title": "有專利，不等於能賣"}, {"t": 194, "title": "不說出去的保護"}, {"t": 256, "title": "找第二家，查到最上游"}, {"t": 333, "title": "把技術交出去"}, {"t": 417, "title": "讀懂真英文"}, {"t": 460, "title": "回想，重寫那封信"}], "p12": [{"t": 12, "title": "三個部門，沒有一個歸你管"}, {"t": 35, "title": "先弄清楚，他們在意什麼"}, {"t": 100, "title": "人不夠，而且只有一個人會"}, {"t": 160, "title": "多久回本，哪裡會翻盤"}, {"t": 242, "title": "星期四，晚上十一點四十分"}, {"t": 312, "title": "星期五早上十點，決定出爐"}, {"t": 379, "title": "年底，輪到談她自己"}, {"t": 456, "title": "回想、重聽、看回一粒沙"}]};
window.UNITS.forEach(u => { u.status = "planned"; u.segWord = "小節"; u.estDur = ""; u.sections = SECS[u.id]; });

// 三級切換與跨級連結（build.py 產生）
window.LEVEL = "pro"; window.SITE_ROOT = "../";
window.LEVELS = [{"id": "basic", "name": "入門", "path": "", "ep": "EP", "who": "一般人、轉職者、大一大二。不必先學過物理。", "can": "聽懂產線上的關鍵字，答得出面試基本題。", "pick": "看到 yield、threshold voltage 還要查中文。", "key": "semi-english-v1"}, {"id": "advanced", "name": "進階", "path": "advanced/", "ep": "A", "who": "學過入門，或本科大三以上、準備或剛進外商的工程師。", "can": "看懂製程整合文件與數據圖，在會議上說明趨勢和原因。", "pick": "知道 inversion 是什麼，但還沒辦法用英文解釋一張 C–V 曲線。", "key": "semi-english-adv-v1"}, {"id": "pro", "name": "專業高階", "path": "pro/", "ep": "P", "who": "碩博士、在職工程師、技術主管。", "can": "讀懂會議論文與模型假設，寫報告、做技術辯護、對客戶說明。", "pick": "看得懂數據圖，想進一步讀論文、守住自己的論點。", "key": "semi-english-pro-v1"}];
window.XREF = {"p01": {"need": [{"ep": "EP04", "title": "MOSFET：一個電壓控制的水龍頭", "href": "#u04"}, {"ep": "A01", "title": "能帶工程與載子統計", "href": "advanced/#a01"}, {"ep": "A03", "title": "短通道電晶體與漏電", "href": "advanced/#a03"}], "more": []}, "p02": {"need": [{"ep": "EP05", "title": "FinFET、GAA 與記憶體：往上長的電晶體", "href": "#u05"}, {"ep": "A03", "title": "短通道電晶體與漏電", "href": "advanced/#a03"}, {"ep": "A04", "title": "FinFET 與 GAA 製程整合", "href": "advanced/#a04"}], "more": []}, "p03": {"need": [{"ep": "EP03", "title": "PN 接面：單行道是怎麼蓋的", "href": "#u03"}, {"ep": "EP04", "title": "MOSFET：一個電壓控制的水龍頭", "href": "#u04"}, {"ep": "A03", "title": "短通道電晶體與漏電", "href": "advanced/#a03"}], "more": []}, "p04": {"need": [{"ep": "EP05", "title": "FinFET、GAA 與記憶體：往上長的電晶體", "href": "#u05"}, {"ep": "A05", "title": "記憶體怎麼讀寫、怎麼出錯", "href": "advanced/#a05"}], "more": []}, "p05": {"need": [{"ep": "EP07", "title": "微影：用光刻字", "href": "#u07"}, {"ep": "A06", "title": "微影的解析度與製程窗口", "href": "advanced/#a06"}], "more": []}, "p06": {"need": [{"ep": "EP05", "title": "FinFET、GAA 與記憶體：往上長的電晶體", "href": "#u05"}, {"ep": "A04", "title": "FinFET 與 GAA 製程整合", "href": "advanced/#a04"}], "more": []}, "p07": {"need": [{"ep": "EP10", "title": "良率與可靠度：一顆灰塵值多少錢", "href": "#u10"}, {"ep": "A09", "title": "量測、實驗設計與統計", "href": "advanced/#a09"}], "more": []}, "p08": {"need": [{"ep": "EP02", "title": "能帶：電子為什麼過不去？", "href": "#u02"}, {"ep": "EP03", "title": "PN 接面：單行道是怎麼蓋的", "href": "#u03"}, {"ep": "A01", "title": "能帶工程與載子統計", "href": "advanced/#a01"}], "more": []}, "p09": {"need": [{"ep": "EP11", "title": "封裝與測試：把小晶片拼成大晶片", "href": "#u11"}, {"ep": "A11", "title": "先進封裝、散熱與測試工程", "href": "advanced/#a11"}], "more": []}, "p10": {"need": [{"ep": "EP12", "title": "進外商：交班、開會、面試全英文", "href": "#u12"}, {"ep": "A09", "title": "量測、實驗設計與統計", "href": "advanced/#a09"}, {"ep": "A12", "title": "用英文報告數據與推動決定", "href": "advanced/#a12"}], "more": []}, "p11": {"need": [{"ep": "EP12", "title": "進外商：交班、開會、面試全英文", "href": "#u12"}, {"ep": "A12", "title": "用英文報告數據與推動決定", "href": "advanced/#a12"}], "more": []}, "p12": {"need": [{"ep": "EP12", "title": "進外商：交班、開會、面試全英文", "href": "#u12"}, {"ep": "A12", "title": "用英文報告數據與推動決定", "href": "advanced/#a12"}], "more": []}};
