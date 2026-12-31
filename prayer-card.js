// === prayer-card.js（全站共用線上代禱卡 + 自動同步週五禱告名單）===

const PRAYER_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfpvMCmdRK5_6IhsGumkKLdyg9BYfqWWXcTYl_EHpFEBs0Gag/viewform?usp=dialog';
const PRAYED_LIST_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTwIygzCMtNkxp8nRo7vpHcVhHbLTildU-HZZaFFGjtYfoF5DDUX8MrpgvW95kHoV4jyMY89LqR4teV/pub?gid=544881665&single=true&output=csv';

(function() {
  const prayerHTML =
    '<div id="prayer-card-section" style="max-width: 550px; margin: 35px auto; background: #fbf8ff; border: 1px solid #e2d4f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 12px rgba(107, 70, 193, 0.08); text-align: left; position: relative; z-index: 10;">' +
      '<div onclick="togglePrayerCard()" style="background: linear-gradient(135deg, #6b46c1, #805ad5); color: white; padding: 14px 20px; cursor: pointer; display: flex; justify-content: space-between; align-items: center;">' +
        '<div>' +
          '<div style="font-size: 16px; font-weight: bold; letter-spacing: 1px;">🙏 需要教會為您代禱嗎？點此填寫線上代禱卡</div>' +
          '<div id="prayer-status-text" style="font-size: 12px; color: #f3e8ff; margin-top: 4px;">✨ 每週五晚上 19:30 線上禱告會，牧師與同工皆會為您守望禱告，代禱名單將會每周更新</div>' + // 把原本預設文字改成有具體時間的版本：
        '</div>' +
        '<span id="prayer-toggle-icon" style="font-size: 18px; font-weight: bold; padding-left: 12px;">▼</span>' +
      '</div>' +
      '<div id="prayer-form-container" style="display: none;">' +
        '<iframe src="' + PRAYER_FORM_URL + '" style="width: 100%; height: 500px; border: none; display: block;" loading="lazy">載入代禱卡中...</iframe>' +
      '</div>' +
    '</div>';

  
   function mountPrayerCard() {
  if (document.getElementById('prayer-card-section')) return;
  
  // 1. 優先尋找你在 HTML 裡預留的專屬位置
  const targetBox = document.getElementById('prayer-box');
  if (targetBox) {
    targetBox.innerHTML = prayerHTML;
  } else if (document.body) {
    // 2. 如果那一頁忘了放預留位置，就自動排在網頁最下方（內容框外面）
    document.body.insertAdjacentHTML('beforeend', prayerHTML);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountPrayerCard);
} else {
  mountPrayerCard();
}
  

  // 自動去 Google 試算表抓取「已打勾禱告過」的稱呼名單！
  if (PRAYED_LIST_CSV_URL && PRAYED_LIST_CSV_URL.startsWith('http')) {
    fetch(PRAYED_LIST_CSV_URL)
      .then(res => res.text())
      .then(text => {
        // 去掉 CSV 可能自帶的雙引號
        const names = text.replace(/^"|"$/g, '').trim();
        const statusEl = document.getElementById('prayer-status-text');
        if (statusEl && names && names !== '尚無' && !names.startsWith('<!DOCTYPE')) {
          statusEl.textContent = '✨ 週五禱告會已為：' + names + ' 同心守望禱告 🙏';
        }
      })
      .catch(() => {});
  }
})();

function togglePrayerCard(forceOpen) {
  const container = document.getElementById('prayer-form-container');
  const icon = document.getElementById('prayer-toggle-icon');
  if (!container || !icon) return;

  const isHidden = (container.style.display === 'none' || container.style.display === '');
  const willOpen = (forceOpen === true || isHidden);

  if (willOpen) {
    container.style.display = 'block';
    icon.textContent = '▲';
  } else {
    container.style.display = 'none';
    icon.textContent = '▼';
  }

  // ✨ 同步更新底部墊片高度（手機版永遠 0px；電腦版依有無統計卡片自動調整）
  const spacer = document.querySelector('.desktop-spacer');
  if (spacer) {
    const aiHelper = document.getElementById('ai-helper');
    const isAiExpanded = aiHelper && aiHelper.classList.contains('expanded-mode');
    const isDesktop = window.innerWidth > 768;
    const hasStats = !!document.getElementById('signup-count');

    if (isDesktop && !willOpen && isAiExpanded) {
      spacer.style.height = hasStats ? '180px' : '320px';
    } else {
      spacer.style.height = '0px';
    }
  }
}


