import type { Metadata } from "next";
import Link from "next/link";
import SourceGallery from "../../../source-gallery";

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

const exhibitionPhotos = [
  { file: "group.webp", caption: "鄉親在「摃梗成果展」布條後合影，當天使用的梗排在前方。" },
  { file: "threshing.webp", caption: "兩排人面對面站在曬乾的作物旁，輪流舉梗、落梗。" },
  { file: "song.webp", caption: "黃哲永老師手持麥克風，走到長輩身旁交流。" },
  { file: "screening.webp", caption: "吳淑芳在樹下介紹計畫，鄉親圍坐觀看紀錄片。" },
  { file: "display.webp", caption: "繩上掛著田調與活動照片，桌上並排展出圖文紀錄和農具。" },
  { file: "table.webp", caption: "地方餐桌開席，長輩們圍在桌邊分菜、用餐。" },
];

export default function ResultsPage() {
  return <>
    <section id="documentary" className="page-hero film-hero" aria-labelledby="film-title">
      <div className="site-width film-layout">
        <div>
          <p className="eyebrow light">2026 計畫成果 · 完整紀錄片 · 12 分 15 秒</p>
          <h1 id="film-title">摃梗</h1>
          <p className="film-subtitle">鹽地雜糧的記憶與技藝保存計畫</p>
          <p className="page-lead">從吳淑芳兒時的農事記憶出發，聽東石長輩說起如何拿梗打豆，也看這段記憶如何唱進歌謠、走進今天的黑豆田。</p>
          <a className="film-link" href="/results-2026/film/gonggen-v15.mp4">直接開啟影片 →</a>
        </div>
        <video controls playsInline preload="metadata" poster="/results-2026/film/poster.jpg" aria-label="摃梗完整紀錄片">
          <source src="/results-2026/film/gonggen-v15.mp4" type="video/mp4" />
          <track kind="subtitles" src="/results-2026/film/gonggen-v15.vtt" srcLang="zh-Hant" label="繁體中文" />
        </video>
      </div>
    </section>
    <section className="section site-width"><div className="section-heading archive-heading"><div><p className="eyebrow">主題成果影片</p><h2>採材、製作、黑豆食農</h2></div><p>三支短片帶你看梗的製作與黑豆食農的現場。</p></div><div className="usability-grid">{features.map((title,index) => <article key={title}><video controls preload="none" playsInline style={{width:"100%",aspectRatio:"16 / 9",background:"#173c35",borderRadius:12}} aria-label={title}><source src={`/results-2026/features/${String(index+1).padStart(2,"0")}.mp4`} type="video/mp4" />瀏覽器不支援影片播放。</video><h3>{title}</h3></article>)}</div></section>
    <section className="section site-width"><div className="section-heading archive-heading"><div><p className="eyebrow">社群影像作品</p><h2>摃梗的五段地方故事</h2></div><p>每支約半分鐘，從長輩的一句話、一根竹子，到黑豆田裡的生活。</p></div><div className="usability-grid">{shorts.map((title,index) => <article key={title}><video controls preload="none" playsInline style={{width:"100%",maxHeight:420,background:"#173c35",borderRadius:12}} aria-label={title}><source src={`/results-2026/social/${String(index+1).padStart(2,"0")}.mp4`} type="video/mp4" />瀏覽器不支援影片播放。</video><h3>{String(index+1).padStart(2,"0")}｜{title}</h3><p>30 秒直式影像，供社群傳播與成果導覽。</p></article>)}</div></section>
    <section className="section site-width">
      <div className="section-heading archive-heading"><div><p className="eyebrow">計畫脈絡</p><h2>從過去，走到今天與下一次體驗</h2></div><p>農業機械化後，手工脫粒逐漸退出日常；低窪沿海屢經水患，也讓舊物與照片更難留存。這次以實物、訪談、現場操作與影音保存多種線索。</p></div>
      <div className="usability-grid">{work.map(item => <article key={item.title}><img src={item.image} alt={item.alt} style={{width:"100%",aspectRatio:"16 / 9",objectFit:"cover",borderRadius:12}}/><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>
    <section id="exhibition" className="section section-tint" style={{scrollMarginTop:"6rem"}}><div className="site-width">
      <div className="section-heading archive-heading"><div><p className="eyebrow">11 月 9 日｜塭仔的青春美夢</p><h2>成果展現場</h2></div><p>黃哲永老師與長輩吟唱、紀錄片放映、成果導覽、摃梗體驗與東石餐桌，在同一個場域讓記憶回到人群。11 月 10 日已赴臺北完成期末審查報告。</p></div>
      <SourceGallery base="/results-2026/exhibition" items={exhibitionPhotos} />
      <div className="usability-grid"><article><strong>現場展出</strong><p>摃梗實物、製作與口述圖文、黑豆與加工體驗材料、照片、教案與成果影片。</p></article><article><strong>影像成果</strong><p>完成 12 分 15 秒的《摃梗》紀錄片，並整理梗達人採集／製作、黑豆種植／食農等主題短片。宋金山老師提供五位受訪者的訪談影片與文字整理，以及梗的製作影像與工作坊紀錄。</p></article><article><strong>公開貼文</strong><p>協會以圖文記錄成果展的放映、吟唱與摃梗體驗。</p><a href="https://www.facebook.com/cceda/posts/pfbid0S1xcaMCAJzs2qH3sFZZcbQWC6Xa9wm4vXgDv6uAQBFTYRdLRwoYaN594Zy58b9x1l" target="_blank" rel="noopener noreferrer">閱讀成果展貼文 ↗</a></article></div>
    </div></section>
    <section className="section section-tint"><div className="site-width"><div className="section-heading archive-heading"><div><p className="eyebrow">可閱讀的教材</p><h2>兩套教案與手繪工序</h2></div><p>把採竹、組裝、操作安全、黑豆種植與餐桌體驗整理成可反覆使用的圖卡與冊子；宋金山老師的手繪工序與示範影像作為技藝分析的重要參考。</p></div><div className="usability-grid"><article><img src="/learning-materials/20261105/gonggen/01-cover.png" alt="梗達人工作坊教案封面" style={{width:"100%",maxWidth:320}}/><h3>梗達人工作坊教案</h3><p>五頁完整冊，包含工具、材料、製作與安全。</p><a href="/learning-materials/20261105/gonggen/gonggen-workshop-booklet.pdf">下載教案 PDF ↗</a></article><article><img src="/learning-materials/20261105/black-bean/01-cover.png" alt="黑豆食農教育教案封面" style={{width:"100%",maxWidth:320}}/><h3>黑豆食農教育教案</h3><p>九頁完整冊，串起土地、種植、採收與餐桌。</p><a href="/learning-materials/20261105/black-bean/black-bean-education-booklet.pdf">下載教案 PDF ↗</a></article></div></div></section>
    <section className="section site-width"><div className="section-heading archive-heading"><div><p className="eyebrow">成果文件與後續</p><h2>報告、文本與延續方向</h2></div><p>期末簡報、成果報告、執行紀錄表及圖文成果文本已完成供審查使用；網站摘錄可公開的核心內容，核銷憑證、簽到表、領據及訪談授權書不公開。</p></div><div className="usability-grid"><article><strong>期末成果</strong><p>11 月 10 日完成 33 頁期末簡報與上臺說明；成果報告、執行紀錄表、成果文本同步記錄 11 月 9 日成果展與地方名稱「摃梗」的調查結論。</p></article><article><strong>未來應用</strong><p>以摃梗體驗、黑豆種植與豆腐 DIY、醬油製作、食農課程及小旅行，讓保存的技藝繼續進入地方生活。</p></article><article><strong>資料來源</strong><p>古籍與館藏提供工具類型脈絡；東石的用法以訪談、實物和現場影像對讀。AI 示意、歷史照片、當代活動各有標示，不互作直接證據。</p></article></div><p><Link className="button button-accent" href="/projects/gonggen">閱讀完整計畫田野紀錄 →</Link></p></section>
  </>;
}
