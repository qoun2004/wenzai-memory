import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../../../components";

export const metadata: Metadata = {
  title: "2026 摃梗計畫成果",
  description: "東石摃梗與鹽地雜糧記憶計畫：田野、歌謠、技藝、食農、影像、教案與成果展。",
};

const work = [
  { title: "地方語言與史料", image: "/history/gonggen-early.jpg", alt: "早期摃梗推廣現場", text: "耞、連枷是公開文獻中可查的工具名稱；東石及嘉義沿海受訪者共同說的「摃梗」，指用工具敲打豆類等雜糧使其脫粒的動作與記憶。「摃梗」二字為吳淑芳依地方語音採用的寫法。古籍、館藏與口述分別標明來源，不把同類工具直接視為同一件東石實物。" },
  { title: "人物口述與歌謠", image: "/song-team/images/xilun.jpg", alt: "地方歌謠採錄情境", text: "吳淑芳、地方耆老與黃哲永老師團隊回訪農事、相放伴換工、唱歌聊天及摃梗的共同記憶。歌謠工作坊系列共五場；宋金山老師團隊另提供五位受訪者的影像與文字資料。尋訪、實際採錄及不同團隊名冊分開記錄。" },
  { title: "採竹、製作與試用", image: "/field-notes/bamboo-harvest-20260818/cutting.jpg", alt: "2026 年 8 月 18 日採竹紀錄", text: "8 月 18 日採竹、海邊選材、蔡金露的傳統經驗、賴永富結合木工設備的試作，以及 10 月 3 日梗達人工作坊，留下選材、構件、組裝、試打和安全提醒。工作坊共製作八組材料。尺寸與用料因人、因竹材而異。" },
  { title: "黑豆食農與地方產業", image: "/field-notes/tofu-workshop-20260721/stirring.jpg", alt: "社區豆腐體驗操作", text: "黑豆整地與兒盟種植、黑豆醬油、豆腐 DIY、十組器具與教材連成食農體驗。曾家老豆腐店過去主要使用在地黃豆，第三代曾老師傅是陳鈺益的師傅；今日黑豆推廣是另一段延續，不把不同活動寫成同批豆的生產履歷。" },
];

const shorts = ["摃梗是什麼", "誰還記得摃梗", "從一根竹子開始", "黑豆與食農生活", "讓記憶繼續被使用"];
const features = ["梗達人採材與試作", "梗達人製作與工作坊", "黑豆田間與食農體驗"];

export default function ResultsPage() {
  return <>
    <PageHero eyebrow="2026 年度成果｜11 月更新" title="一件農具，串起東石的雜糧記憶" lead="從地方說法、耆老口述與歌謠，到採竹製作、黑豆食農與 11 月 9 日成果展；把這次計畫留下的內容放在同一條可閱讀的路徑上。" note="本頁為成果導覽。影片、受訪原音及完整審查文件依公開授權與版本核對逐步上架。" />
    <section className="section site-width">
      <div className="section-heading archive-heading"><div><p className="eyebrow">計畫脈絡</p><h2>從過去，走到今天與下一次體驗</h2></div><p>農業機械化後，手工脫粒逐漸退出日常；低窪沿海屢經水患，也讓舊物與照片更難留存。這次以實物、訪談、現場操作與影音保存多種線索。</p></div>
      <div className="usability-grid">{work.map(item => <article key={item.title}><img src={item.image} alt={item.alt} style={{width:"100%",aspectRatio:"16 / 9",objectFit:"cover",borderRadius:12}}/><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>
    <section className="section section-tint"><div className="site-width">
      <div className="section-heading archive-heading"><div><p className="eyebrow">11 月 9 日｜塭仔的青春美夢</p><h2>成果展已完成</h2></div><p>黃哲永老師與長輩吟唱、紀錄片放映、成果導覽、摃梗體驗與東石餐桌，在同一個場域讓記憶回到人群。11 月 10 日已赴臺北完成期末審查報告。</p></div>
      <div className="usability-grid"><article><strong>現場展出</strong><p>摃梗實物、製作與口述圖文、黑豆與加工體驗材料、照片、教案與成果影片。</p></article><article><strong>影像成果</strong><p>完成超過五分鐘的紀錄片，並整理梗達人採集／製作、黑豆種植／食農等主題短片。宋金山老師提供的訪談影片與工序影像另列協力來源。</p></article><article><strong>公開貼文</strong><p>成果展已有協會 Facebook 貼文。五支社群短片及配套文案是本案製作成果；個別發布連結以實際刊登後補登。</p><a href="https://www.facebook.com/cceda/posts/pfbid0S1xcaMCAJzs2qH3sFZZcbQWC6Xa9wm4vXgDv6uAQBFTYRdLRwoYaN594Zy58b9x1l" target="_blank" rel="noopener noreferrer">閱讀成果展貼文 ↗</a></article></div>
    </div></section>
    <section className="section site-width"><div className="section-heading archive-heading"><div><p className="eyebrow">影像與傳播</p><h2>一支紀錄片，三類主題短片，五支社群短影音</h2></div><p>紀錄片以吳淑芳的起心動念與地方耆老的聲音為主軸，穿插歷史線索、摃梗製作與使用、歌謠、黑豆加工和未來體驗。</p></div><div className="usability-grid"><article><strong>紀錄片</strong><p>已完成 1080p 成果版，11 月 9 日於成果展放映。線上完整播放待受訪者公開授權及最終字幕確認後提供。</p></article><article><strong>主題短片</strong><p>梗達人採竹與工作坊、黑豆種植生產、黑豆食農與豆腐醬油體驗，分別呈現工序和現場互動。</p></article><article><strong>宋金山老師協力</strong><p>提供五位受訪者影片、訪談整理、摃梗製作影像及工作坊紀錄。原片與逐字資料由協會按授權管理。</p></article></div><p className="material-credit">社群短影音製作主題：{shorts.join("／")}。此為作品名稱清單，尚不代表五則均已公開發布。</p></section>
    <section className="section site-width"><div className="section-heading archive-heading"><div><p className="eyebrow">主題成果影片</p><h2>採材、製作、黑豆食農</h2></div><p>三支約一分鐘的成果影片分開觀看，保留每個活動的動作、場地與參與者。以下為網站壓縮播放版。</p></div><div className="usability-grid">{features.map((title,index) => <article key={title}><video controls preload="none" playsInline style={{width:"100%",aspectRatio:"16 / 9",background:"#173c35",borderRadius:12}} aria-label={title}><source src={`/results-2026/features/${String(index+1).padStart(2,"0")}.mp4`} type="video/mp4" />瀏覽器不支援影片播放。</video><h3>{title}</h3></article>)}</div></section>
    <section className="section site-width"><div className="section-heading archive-heading"><div><p className="eyebrow">社群影像作品</p><h2>五支短片，五個觀看入口</h2></div><p>以下為網站播放版，原始高畫質檔由計畫團隊留存。短片成品與 Facebook 是否已逐則發布分開記錄。</p></div><div className="usability-grid">{shorts.map((title,index) => <article key={title}><video controls preload="none" playsInline style={{width:"100%",maxHeight:420,background:"#173c35",borderRadius:12}} aria-label={title}><source src={`/results-2026/social/${String(index+1).padStart(2,"0")}.mp4`} type="video/mp4" />瀏覽器不支援影片播放。</video><h3>{String(index+1).padStart(2,"0")}｜{title}</h3><p>30 秒直式影像，供社群傳播與成果導覽。</p></article>)}</div></section>
    <section className="section section-tint"><div className="site-width"><div className="section-heading archive-heading"><div><p className="eyebrow">可閱讀的教材</p><h2>兩套教案與手繪工序</h2></div><p>把採竹、組裝、操作安全、黑豆種植與餐桌體驗整理成可反覆使用的圖卡與冊子；宋金山老師的手繪工序與示範影像作為技藝分析的重要參考。</p></div><div className="usability-grid"><article><img src="/learning-materials/20261105/gonggen/01-cover.png" alt="梗達人工作坊教案封面" style={{width:"100%",maxWidth:320}}/><h3>梗達人工作坊教案</h3><p>五頁完整冊，包含工具、材料、製作與安全。</p><a href="/learning-materials/20261105/gonggen/gonggen-workshop-booklet.pdf">下載教案 PDF ↗</a></article><article><img src="/learning-materials/20261105/black-bean/01-cover.png" alt="黑豆食農教育教案封面" style={{width:"100%",maxWidth:320}}/><h3>黑豆食農教育教案</h3><p>九頁完整冊，串起土地、種植、採收與餐桌。</p><a href="/learning-materials/20261105/black-bean/black-bean-education-booklet.pdf">下載教案 PDF ↗</a></article></div></div></section>
    <section className="section site-width"><div className="section-heading archive-heading"><div><p className="eyebrow">成果文件與後續</p><h2>報告、文本與延續方向</h2></div><p>期末簡報、成果報告、執行紀錄表及圖文成果文本已完成供審查使用；網站摘錄可公開的核心內容，核銷憑證、簽到表、領據及訪談授權書不公開。</p></div><div className="usability-grid"><article><strong>期末成果</strong><p>11 月 10 日完成 33 頁期末簡報與上臺說明；成果報告、執行紀錄表、成果文本同步記錄 11 月 9 日成果展與地方名稱「摃梗」的調查結論。</p></article><article><strong>未來應用</strong><p>以摃梗體驗、黑豆種植與豆腐 DIY、醬油製作、食農課程及小旅行，讓保存的技藝繼續進入地方生活。</p></article><article><strong>資料來源</strong><p>古籍與館藏提供工具類型脈絡；東石的用法以訪談、實物和現場影像對讀。AI 示意、歷史照片、當代活動各有標示，不互作直接證據。</p></article></div><p><Link className="button button-accent" href="/projects/gonggen">閱讀完整計畫田野紀錄 →</Link></p></section>
  </>;
}
