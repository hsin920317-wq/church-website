// === event-modal.js（純單引號穩定版）===

const ENABLE_EVENT_SIGNUP = true;
const EVENT_BTN_TEXT = '🎄 特別活動報名';
const GOOGLE_FORM_EMBED_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdj3WrL5TYoR5fXah4-fJrR0zwauIYhELejfRvoYwy6V9gd7Q/viewform?embedded=true';
//<iframe src="https://docs.google.com/forms/d/e/1FAIpQLSdj3WrL5TYoR5fXah4-fJrR0zwauIYhELejfRvoYwy6V9gd7Q/viewform?embedded=true" width="640" height="718" frameborder="0" marginheight="0" marginwidth="0">載入中…</iframe>
(function() {
  if (!ENABLE_EVENT_SIGNUP) return;

  const signupHTML =
    '<button id="event-signup-btn" onclick="toggleSignupModal()" style="position: fixed; bottom: 20px; right: 20px; padding: 12px 18px; border-radius: 30px; background: linear-gradient(135deg, #ff7e5f, #feb47b); color: white; border: none; font-size: 15px; font-weight: bold; box-shadow: 0 4px 12px rgba(0,0,0,0.25); cursor: pointer; z-index: 9999;">' +
      EVENT_BTN_TEXT +
    '</button>' +
    '<div id="signup-modal-overlay" style="display: none; position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.6); z-index: 10000; justify-content: center; align-items: center;">' +
      '<div style="background: white; width: 92vw; max-width: 500px; height: 80vh; border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,0.3);">' +
        '<div style="padding: 12px 16px; background: #ffe8d6; border-bottom: 1px solid #ddd; display: flex; justify-content: space-between; align-items: center;">' +
          '<span style="font-weight: bold; font-size: 16px; color: #333;">' + EVENT_BTN_TEXT + '</span>' +
          '<span onclick="toggleSignupModal()" style="cursor: pointer; font-size: 20px; color: #666; padding: 0 6px;">✕</span>' +
        '</div>' +
        '<iframe src="' + GOOGLE_FORM_EMBED_URL + '" style="flex: 1; width: 100%; border: none; filter: sepia(0.18) saturate(1.2);" loading="lazy">載入表單中...</iframe>' +
      '</div>' +
    '</div>';

  if (document.body) {
    document.body.insertAdjacentHTML('beforeend', signupHTML);
  } else {
    window.addEventListener('DOMContentLoaded', function() {
      document.body.insertAdjacentHTML('beforeend', signupHTML);
    });
  }
})();

function toggleSignupModal() {
  const overlay = document.getElementById('signup-modal-overlay');
  if (!overlay) return;
  overlay.style.display = (overlay.style.display === 'none' || overlay.style.display === '') ? 'flex' : 'none';
}



