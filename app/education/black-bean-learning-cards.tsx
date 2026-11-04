const cards = [
  ["01", "土地與播種", "01-soil-and-sowing.png"],
  ["02", "田間照顧", "02-field-care.png"],
  ["03", "採收與摃梗", "03-harvest-and-gonggen.png"],
  ["04", "保存與餐桌", "04-storage-and-table.png"],
  ["05", "大豆家族與品種", "05-soybean-family.png"],
  ["06", "黑豆與黃豆營養比較", "06-nutrition-comparison.png"],
  ["07", "一粒黑豆的旅程", "07-black-bean-journey.png"],
];

export default function BlackBeanLearningCards() {
  return (
    <section className="section section-tint" id="black-bean-learning-cards">
      <div className="site-width">
        <div className="section-heading archive-heading">
          <div><p className="eyebrow">新教案圖卡｜2026.11.04</p><h2>一粒黑豆，從土地走到地方餐桌</h2></div>
          <p>前四張是種植、照顧、採收與加工的核心學習路徑；後三張補充品種、營養與完整旅程，可依年齡及課程時間彈性選用。</p>
        </div>
        <div className="learning-card-grid">
          {cards.map(([number, title, file]) => (
            <figure className="learning-card" key={file}>
              <a href={`/learning-materials/20261104/black-bean/${file}`} target="_blank" rel="noopener noreferrer">
                <img src={`/learning-materials/20261104/black-bean/${file}`} alt={`黑豆食農教案圖卡${number}：${title}`} loading="lazy" />
              </a>
              <figcaption><span>{number}</span><strong>{title}</strong><a href={`/learning-materials/20261104/black-bean/${file}`} download>下載圖卡 ↘</a></figcaption>
            </figure>
          ))}
        </div>
        <p className="material-credit">圖卡為AI插畫輔助的教學示意，不是真實田野照片；營養資料採一般性比較，不作醫療或個別飲食建議。實際種植、加工與工具操作仍應由農友、帶領者及協會核對。</p>
      </div>
    </section>
  );
}
