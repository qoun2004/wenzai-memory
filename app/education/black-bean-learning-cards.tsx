const cards = [
  ["01", "教案封面", "/learning-materials/20261105/black-bean/01-cover.png"],
  ["02", "土地與播種", "/learning-materials/20261104/black-bean/01-soil-and-sowing.png"],
  ["03", "田間照顧", "/learning-materials/20261104/black-bean/02-field-care.png"],
  ["04", "採收與摃梗", "/learning-materials/20261104/black-bean/03-harvest-and-gonggen.png"],
  ["05", "保存與餐桌", "/learning-materials/20261104/black-bean/04-storage-and-table.png"],
  ["06", "大豆家族與品種", "/learning-materials/20261104/black-bean/05-soybean-family.png"],
  ["07", "黑豆與黃豆營養比較", "/learning-materials/20261104/black-bean/06-nutrition-comparison.png"],
  ["08", "一粒黑豆的旅程", "/learning-materials/20261104/black-bean/07-black-bean-journey.png"],
  ["09", "教案封底", "/learning-materials/20261105/black-bean/09-back-cover.png"],
];

export default function BlackBeanLearningCards() {
  return (
    <section className="section section-tint" id="black-bean-learning-cards">
      <div className="site-width">
        <div className="section-heading archive-heading">
          <div><p className="eyebrow">完整教案冊｜2026.11.05</p><h2>一粒黑豆，從土地走到地方餐桌</h2></div>
          <p>完整9頁已加入封面與封底；中間七張依序整理種植、照顧、採收、加工、品種、營養與完整旅程，可依年齡及課程時間彈性選用。</p>
        </div>
        <p className="booklet-download"><a className="button button-accent" href="/learning-materials/20261105/black-bean/black-bean-education-booklet.pdf" download>下載黑豆食農教育完整冊 PDF（9頁）↘</a></p>
        <div className="learning-card-grid">
          {cards.map(([number, title, file]) => (
            <figure className="learning-card" key={file}>
              <a href={file} target="_blank" rel="noopener noreferrer">
                <img src={file} alt={`黑豆食農教案第${number}頁：${title}`} loading="lazy" />
              </a>
              <figcaption><span>{number}</span><strong>{title}</strong><a href={file} download>下載單頁 ↘</a></figcaption>
            </figure>
          ))}
        </div>
        <p className="material-credit">圖卡為AI插畫輔助的教學示意，不是真實田野照片；營養資料採一般性比較，不作醫療或個別飲食建議。實際種植、加工與工具操作仍應由農友、帶領者及協會核對。</p>
      </div>
    </section>
  );
}
