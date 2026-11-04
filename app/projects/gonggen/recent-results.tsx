import Link from "next/link";

const cards = [
  ["地方敘事", "訪談與歷史脈絡重新整合", "吳淑芳的計畫初心、宋金山老師提供的資料、五位耆老，以及蔡金露、莊有志、黃哲永、林文達等人物線索，已重新整理成可供期末報告與影片腳本使用的敘事骨架。"],
  ["教育轉譯", "摃梗與黑豆完整教案冊", "兩套教材均已加入封面、封底、計畫名稱與單位資訊，整理成梗達人工作坊5頁版與黑豆食農教育9頁版，可供教學、成果展示及下載留存。"],
  ["影像製作", "五分鐘影片進入精剪核校", "影片主線重新聚焦於摃梗的由來、農村背景、耆老記憶與當代傳承，並以黑豆種植、豆腐DIY、醬油製作及歌謠工作坊作為連回今日生活的支線。"],
];

export default function RecentResults() {
  return (
    <section className="section section-tint" id="recent-results">
      <div className="site-width">
        <div className="section-heading archive-heading">
          <div><p className="eyebrow">近期成果整理｜2026.11</p><h2>從田野素材，走向可閱讀、可教學、可展示的成果</h2></div>
          <p>這一輪不是只增加檔案，而是重新整理人物、歷史、影像與食農之間的關係。已確認的內容先公開，仍待核對的訪談原音、技術尺寸與授權則保留在工作流程中。</p>
        </div>
        <div className="usability-grid">
          {cards.map(([label, title, text]) => <article key={title}><p className="archive-type">{label}</p><strong>{title}</strong><p>{text}</p></article>)}
        </div>
        <div className="recent-results-actions">
          <a href="#learning-posters">查看摃梗教學圖卡 ↓</a>
          <Link href="/education#black-bean-learning-cards">查看黑豆食農圖卡 ↗</Link>
        </div>
        <p className="material-credit">五分鐘精剪版目前仍為內部審看與原音核校版本，尚未作為正式影片公開；待訪談內容、字幕、音樂與公開授權確認後再上架。</p>
      </div>
    </section>
  );
}
