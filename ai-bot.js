// === ai-bot.js（興雅三一堂全站共用 AI 小助手，含免費和合本聖經查詢）===

let isExpanded = false;
// === 每日靈修經文排程表（直接從 LINE 複製純文字貼進反引號 ` ` 中間即可！）===
const devotionSchedule = {
  '12-30': {
    ref: '約珥書 1：1~3、6~12',
    title: '',
    subtitle: '',
    content: `  1. 耶和華的話臨到毗土珥的兒子約珥。百姓因收成受損壞而悲傷
2. 老年人哪，當聽我的話；國中的居民哪，都要側耳而聽。在你們的日子，或你們列祖的日子，曾有這樣的事嗎？
3. 你們要將這事傳與子，子傳與孫，孫傳與後代。
6~12 節
6. 有一隊蝗蟲又強盛又無數，侵犯我的地；牠的牙齒如獅子的牙齒，大牙如母獅的大牙。
7. 牠毀壞我的葡萄樹，剝了我無花果樹的皮，剝盡而丟棄，使枝條露白。
8. 我的民哪，你當哀號，像處女腰束麻布，為幼年的丈夫哀號。
9. 素祭和奠祭從耶和華的殿中斷絕；事奉耶和華的祭司都悲哀。
10. 田荒涼，地悲哀；因為五穀毀壞，新酒乾竭，油也缺乏。
11. 農夫啊，你們要慚愧；修理葡萄園的啊，你們要哀號；因為大麥小麥與田間的莊稼都滅絕了。
12. 葡萄樹枯乾；無花果樹衰殘。石榴樹、棕樹、蘋果樹，連田野一切的樹木也都枯乾；眾人的喜樂盡都消滅。`
  },
  '12-31': {
    ref: '希伯來書 6：13~20',
    title: '',
    subtitle: '上帝確切的應許',
    content: `13當初上帝應許亞伯拉罕的時候，因為沒有比自己更大可以指着起誓的，就指着自己起誓，說：
14「論福，我必賜大福給你；論子孫，我必叫你的子孫多起來。」
15這樣，亞伯拉罕既恆久忍耐，就得了所應許的。
16人都是指着比自己大的起誓，並且以起誓為實據，了結各樣的爭論。
17照樣，上帝願意為那承受應許的人格外顯明他的旨意是不更改的，就起誓為證。
18藉這兩件不更改的事，上帝決不能說謊，好叫我們這逃往避難所、持定擺在我們前頭指望的人可以大得勉勵。
19我們有這指望，如同靈魂的錨，又堅固又牢靠，且通入幔內。
20作先鋒的耶穌，既照着麥基洗德的等次成了永遠的大祭司，就為我們進入幔內。`
  }
  // 👉 往下照這個格式複製貼上 '12-31'、'01-01'... 一次排好整個月！
};

// 取得今天經文的小工具（網頁與 AI 小助手共用）
// 取得今天經文的小工具（網頁與 AI 小助手共用，同時支援 '01-01' 和 '1-1' 兩種寫法！）
// 取得今天經文的小工具（網頁與 AI 小助手共用）
function getTodayDevotion() {
  const now = new Date();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  const padKey = `${m.toString().padStart(2, '0')}-${d.toString().padStart(2, '0')}`;
  const shortKey = `${m}-${d}`;

  // 如果今天還沒排進度，就回傳「尚未更新」的提示
  return devotionSchedule[padKey] || devotionSchedule[shortKey] || {
    ref: '尚未更新',
    title: '',
    subtitle: '',
    content: '今日的靈修經文同工還在整理更新中喔，請稍後再回來查看，或直接翻開聖經享受與神同在的時光！😊'
  };
}

// 當訪客打開「每日經文.html」時，自動把今天的經文畫進 #daily-devotion-box 裡
document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('daily-devotion-box');
  if (!box) return;

  const todayData = getTodayDevotion();
  const lines = todayData.content
    .split('\n')
    .map(line => line.trim())
    .filter(line => line !== '');

  // 1. 先檢查今天的經文裡，有沒有任何一行是「10 節以上」開頭的
  const hasTwoDigits = lines.some(line => {
    const match = line.match(/^(\d+)\.?\s*([^\d~～\-:：].*)$/);
    return match && match[1].length >= 2;
  });

  // 2. 根據檢查結果決定前後空白
  const paragraphsHTML = lines
    .map(cleanLine => {
      const match = cleanLine.match(/^(\d+)\.?\s*([^\d~～\-:：].*)$/);
      if (match) {
        const verseNum = match[1];
        const verseText = match[2];

        // 數字「前面」的空白：只有「當天有 10 節以上」且「這行是個位數」時，前面才補 2 格空白
        const frontSpace = (hasTwoDigits && verseNum.length === 1) ? '  ' : '';

        // 數字點「後面」的空白：如果經文第一個字是「，就不空一格；否則空一格
        const afterDotSpace = verseText.startsWith('「') ? '' : ' ';

        return `<p style="white-space: pre-wrap;">${frontSpace}${verseNum}.${afterDotSpace}${verseText}</p>`;
      }
      // 像「6~12 節」這種標題就原封不動顯示
      return `<p style="white-space: pre-wrap;">${cleanLine}</p>`;
    })
    .join('');

  box.innerHTML = `
    <p>今天的靈修經文為：${todayData.ref}</p>
    ${todayData.title ? `<h4>${todayData.title}</h4>` : ''}
    ${todayData.subtitle ? `<p>${todayData.subtitle}</p>` : ''}
    ${paragraphsHTML}
  `;
});



document.addEventListener('DOMContentLoaded', () => {
  const botHTML = `
    <style>
      @media (max-width: 768px) {
        #ai-helper {
          left: 16px !important;
          transform: none !important;
          width: 310px !important;
          max-width: calc(100vw - 32px) !important;
          bottom: 85px !important;
          box-sizing: border-box !important;
        }
        #ai-helper.expanded-mode {
          width: 100% !important;
          max-width: 400px !important;
          margin: 0 auto !important;
        }
      }
      }
    </style>

    <button id="chat-toggle-btn" onclick="toggleChat()" style="position: fixed; bottom: 20px; left: 20px; width: 56px; height: 56px; border-radius: 50%; background-color: #4a90e2; color: white; border: none; font-size: 26px; box-shadow: 0 4px 12px rgba(0,0,0,0.25); cursor: pointer; z-index: 1000;">
      💬
    </button>

    <div id="ai-helper" style="display: none !important; position: fixed !important; bottom: 88px; left: 20px; width: 320px; max-width: 90vw; border: 1px solid #ccc; padding: 12px; background: #f9f9f9; border-radius: 12px; box-shadow: 0 5px 20px rgba(0,0,0,0.2); z-index: 1000; transition: all 0.25s ease;">
      
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <h3 style="margin: 0; font-size: 16px;">⛪ AI 小助手</h3>
        <div style="display: flex; align-items: center; gap: 10px;">
          <!-- ✨ 新增這顆「清除對話紀錄」按鈕 -->
          <span onclick="clearChat()" title="清空對話重新開始" style="cursor: pointer; font-size: 15px; color: #666; padding: 0 4px;">🗑️</span>
          <span id="expand-btn" onclick="toggleExpand()" title="放大/縮小視窗" style="cursor: pointer; font-size: 16px; color: #666; padding: 0 4px;">⛶</span>
          <span onclick="toggleChat()" title="關閉" style="cursor: pointer; font-size: 18px; color: #666; padding: 0 4px;">✕</span>
        </div>
      </div>

      <div id="chat-box" style="height: 200px; overflow-y: auto; border: 1px solid #ddd; padding: 8px; background: #fff; margin-bottom: 8px; border-radius: 6px;"></div>

      <div style="display: flex; gap: 6px; margin-bottom: 8px;">
        <input type="text" id="user-input" placeholder="請輸入您的問題..." style="flex: 1; padding: 6px; border: 1px solid #ccc; border-radius: 4px;"/>
        <button id="send-btn" style="width: 60px; background: #4a90e2; color: white; border: none; border-radius: 4px; cursor: pointer;">送出</button>
      </div>

      <div id="quick-btns" style="display:flex; flex-wrap:wrap; gap:5px; max-height: 90px; overflow-y: auto;">
        <button type="button" onclick="askQuick('聚會時間')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">⏰ 聚會時間</button>
        <button type="button" onclick="askQuick('怎麼去')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">🚇 怎麼去</button>
        <button type="button" onclick="askQuick('公車')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">🚌 公車路線</button>
        <button type="button" onclick="askQuick('第一次去')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">👋 第一次來</button>
        <button type="button" onclick="askQuick('奉獻')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">💰 費用/奉獻</button>
        <button type="button" onclick="askQuick('兒童主日學')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">🎨 兒童主日學</button>
        <button type="button" onclick="askQuick('嬰兒車')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">👶 推車/無障礙</button>
        <button type="button" onclick="askQuick('主日影片')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">📺 主日影片</button>
        <button type="button" onclick="askQuick('福音')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">✝️ 福音</button>
        <button type="button" onclick="askQuick('教會名稱')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">⛪ 教會名稱</button>
        <button type="button" onclick="askQuick('主日時間')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">⌚ 主日時間</button>
        <button type="button" onclick="askQuick('今日經文')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">📖 今日經文</button>
        <button type="button" onclick="askQuick('停車')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">🚗 停車</button>
        <button type="button" onclick="askQuick('牧師')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #4a90e2; background:#fff; color:#4a90e2; cursor:pointer;">🧑 牧師</button>
        <button type="button" onclick="askQuick('更多問題')" style="font-size:12px; padding:4px 8px; border-radius:12px; border:1px solid #888; background:#fff; color:#555; cursor:pointer;">📋 更多問題</button>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', botHTML);
  initBot();
});

function initBot() {
  const chatBox = document.getElementById('chat-box');
  const userInput = document.getElementById('user-input');
  const sendBtn = document.getElementById('send-btn');

  const savedHistory = sessionStorage.getItem('church_chat_history');
  if (savedHistory) {
    chatBox.innerHTML = savedHistory;
    chatBox.scrollTop = chatBox.scrollHeight;
  } else {
    appendMessage('ai', '平安！歡迎來到興雅三一堂😊\n您可以直接「點擊下方按鈕」，或是輸入關鍵字問我喔！\n(例如：👉 聚會時間、教會地址、怎麼去\n👉 主日影片、牧師介紹、約翰福音 3:16)');
  }

  sendBtn.addEventListener('click', async () => {
    const question = userInput.value.trim();
    if (!question) return;
    appendMessage('user', question);
    userInput.value = '';
    const answer = await getAIResponse(question);
    setTimeout(() => {
      appendMessage('ai', answer);
    }, 300);
  });

  userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      sendBtn.click();
    }
  });
}

function appendMessage(sender, text) {
  const chatBox = document.getElementById('chat-box');
  const now = new Date();
  const timeStr = now.getHours().toString().padStart(2, '0') + ':' +
                  now.getMinutes().toString().padStart(2, '0');

  const rowDiv = document.createElement('div');
  rowDiv.style.display = 'flex';
  rowDiv.style.alignItems = 'flex-start';
  rowDiv.style.marginBottom = '12px';
  rowDiv.style.justifyContent = sender === 'user' ? 'flex-end' : 'flex-start';

  if (sender !== 'user') {
    const avatar = document.createElement('div');
    avatar.textContent = '⛪';
    avatar.style.width = '32px';
    avatar.style.height = '32px';
    avatar.style.borderRadius = '50%';
    avatar.style.backgroundColor = '#fff3cd';
    avatar.style.display = 'flex';
    avatar.style.alignItems = 'center';
    avatar.style.justifyContent = 'center';
    avatar.style.marginRight = '8px';
    avatar.style.fontSize = '18px';
    avatar.style.flexShrink = '0';
    rowDiv.appendChild(avatar);
  }

  const contentWrapper = document.createElement('div');
  contentWrapper.style.maxWidth = '75%';
  contentWrapper.style.display = 'flex';
  contentWrapper.style.flexDirection = 'column';
  contentWrapper.style.alignItems = sender === 'user' ? 'flex-end' : 'flex-start';

  const msgDiv = document.createElement('div');
  msgDiv.style.padding = '8px 12px';
  msgDiv.style.borderRadius = '12px';
  msgDiv.style.whiteSpace = 'pre-wrap';
  msgDiv.style.lineHeight = '1.4';

  const safeText = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const htmlWithLinks = safeText.replace(
    /(https?:\/\/[^\s]+)/g,
    '<a href="$1" target="_blank" style="color: #0066cc; text-decoration: underline; word-break: break-all;">$1</a>'
  );
  msgDiv.innerHTML = htmlWithLinks;

  if (sender === 'user') {
    msgDiv.style.backgroundColor = '#d0e7ff';
    msgDiv.style.color = '#000';
  } else {
    msgDiv.style.backgroundColor = '#f1f1f1';
    msgDiv.style.color = '#333';
  }

  const timeSpan = document.createElement('span');
  timeSpan.textContent = timeStr;
  timeSpan.style.fontSize = '11px';
  timeSpan.style.color = '#888';
  timeSpan.style.marginTop = '4px';

  contentWrapper.appendChild(msgDiv);
  contentWrapper.appendChild(timeSpan);
  rowDiv.appendChild(contentWrapper);

  chatBox.appendChild(rowDiv);
  chatBox.scrollTop = chatBox.scrollHeight;

  sessionStorage.setItem('church_chat_history', chatBox.innerHTML);
}

function askQuick(question) {
  const userInput = document.getElementById('user-input');
  const sendBtn = document.getElementById('send-btn');
  userInput.value = question;
  sendBtn.click();
}

function clearChat() {
  const chatBox = document.getElementById('chat-box');
  // 1. 清除瀏覽器暫存的對話紀錄
  sessionStorage.removeItem('church_chat_history');
  // 2. 清空目前畫面上的對話框
  chatBox.innerHTML = '';
  // 3. 重新顯示第一次進來的歡迎詞
  appendMessage('ai', '平安！歡迎來到興雅三一堂😊\n對話已重新開始囉！您可以直接「點擊下方按鈕」，或是輸入關鍵字問我喔！');
}

function toggleChat() {
  const aiHelper = document.getElementById('ai-helper');
  if (aiHelper.style.display === 'none') {
    aiHelper.style.setProperty('display', 'block', 'important');
  } else {
    if (isExpanded) toggleExpand();
    aiHelper.style.setProperty('display', 'none', 'important');
  }
}

function toggleExpand() {
  const aiHelper = document.getElementById('ai-helper');
  const chatBox = document.getElementById('chat-box');
  const expandBtn = document.getElementById('expand-btn');
  const toggleBtn = document.getElementById('chat-toggle-btn');
  const expandSlot = document.getElementById('ai-expand-slot');
  const spacer = document.querySelector('.desktop-spacer');

  if (!isExpanded) {
    aiHelper.classList.add('expanded-mode');
    if (expandSlot) {
      expandSlot.appendChild(aiHelper);
    }

    // ✨ 檢查代禱表單是否打開、是否為電腦版、以及這一頁有沒有統計卡片
    const prayerForm = document.getElementById('prayer-form-container');
    const isPrayerOpen = prayerForm && prayerForm.style.display === 'block';
    const isDesktop = window.innerWidth > 768;
    const hasStats = !!document.getElementById('signup-count'); // 偵測這頁有沒有統計卡片

    // ✨ 只有「電腦版」且「代禱表單沒打開」時才加 320px 墊高；手機版永遠保持 0px！
    // ✨ 電腦版且表單沒開時：有統計卡片只墊 180px，沒統計卡片才墊 320px！
    if (spacer) {
      if (isDesktop && !isPrayerOpen) {
        spacer.style.height = hasStats ? '180px' : '320px';
      } else {
        spacer.style.height = '0px';
      }}

    aiHelper.style.setProperty('position', 'static', 'important');
    aiHelper.style.boxSizing = 'border-box';
    aiHelper.style.pointerEvents = 'auto';
    aiHelper.style.width = '100%';
    aiHelper.style.maxWidth = '400px';
    aiHelper.style.margin = '0';
    aiHelper.style.boxShadow = 'none';
    chatBox.style.height = '180px';
    toggleBtn.style.display = 'none';
    expandBtn.textContent = '🗗';
    isExpanded = true;
    aiHelper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    aiHelper.classList.remove('expanded-mode');
    document.body.appendChild(aiHelper);
    if (spacer) {
      spacer.style.height = '0px';
    }
    aiHelper.style.setProperty('position', 'fixed', 'important');
    aiHelper.style.bottom = '88px';
    aiHelper.style.left = '20px';
    aiHelper.style.width = '320px';
    aiHelper.style.maxWidth = '90vw';
    aiHelper.style.margin = '0';
    aiHelper.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
    chatBox.style.height = '200px';
    toggleBtn.style.display = 'block';
    expandBtn.textContent = '⛶';
    isExpanded = false;
  }
}





async function getAIResponse(question) {
const lower = question.toLowerCase().trim();
const has = (words) => words.some(w => lower.includes(w));
// 1. 今日經文
  // 1. 今日經文（自動抓今天排定的經文章節！）
  if (has(['今日經文', '今日經節', '今天經文', '今天經節', '靈修經文', '靈修經節', '今日的經節', '今日的經文', '今天的經節', '今天的經文'])) {
    const todayData = getTodayDevotion();
    return `今日經文為 ${todayData.ref}，可於手機查詢或於此網站的「有關教會服務」下的「每日經文」查看完整經文喔！😊`;
  }

// 2. 經文搜尋（直接呼叫免費和合本聖經 API 吐出經文與出處）
if (
has(['哪一節', '哪一章', '第幾節', '第幾章', '出處', '經文', '聖經', '查經', '說什麼', '寫什麼', '講什麼']) ||
/\d+\s*[:：]\s*\d+/.test(question) ||
/\d+\s*[章節篇]/.test(question)
) {
const pureKeyword = question
.replace(/請問|幫我|查一下|查詢|聖經|經文|出處|說什麼|寫什麼|講什麼|講了什麼|是什麼|在哪裡|在哪|是|的|哪一節|哪一章|第幾節|第幾章|嗎|呢|？|\?/g, '')
.trim();
if (pureKeyword.length > 0) {
const bibleReply = await searchBibleVerse(pureKeyword);
if (bibleReply) {
return bibleReply;
}
const googleBibleUrl = 'google.com' + encodeURIComponent('聖經經文 ' + pureKeyword);
return '幫您找到「' + pureKeyword + '」的相關經文資訊囉！請點擊下方連結查看完整章節與出處：📖\n\n👉 ' + googleBibleUrl;
}
return '您是想要了解哪一方面的經文呢？如果講詳細一點我會比較好回答喔！😊';
}
// 3. 指定月份及週數的影片查詢
const videoMatch = lower.match(/(1[0-2]|[1-9])月.*第([1-5一二三四五])(週|周|個禮拜|禮拜)/);
if (videoMatch) {
const videoStatus = {
'1-1': false, '1-2': false, '1-3': false, '1-4': false,
'2-1': false, '2-2': false, '2-3': false, '2-4': false,
'3-1': false, '3-2': false, '3-3': false, '3-4': false,
'4-1': false, '4-2': false, '4-3': false, '4-4': false,
'5-1': false, '5-2': false, '5-3': false, '5-4': false,
'6-1': false, '6-2': false, '6-3': false, '6-4': false,
'7-1': false, '7-2': false, '7-3': false, '7-4': false,
'8-1': false, '8-2': false, '8-3': false, '8-4': false,
'9-1': false, '9-2': false, '9-3': false, '9-4': false,
'10-1': false, '10-2': false, '10-3': false, '10-4': false,
'11-1': false, '11-2': false, '11-3': false, '11-4': false,
'12-1': false, '12-2': false, '12-3': false, '12-4': false
};
const month = videoMatch[1];
const weekMap = { '一': '1', '二': '2', '三': '3', '四': '4', '五': '5' };
const week = weekMap[videoMatch[2]] || videoMatch[2];
const key = month + '-' + week;
if (videoStatus[key] === true) {
return '平安！' + month + '月第' + week + '週的主日影片已經上傳到 YouTube 囉！你可以直接點選網頁內主日回顧或者前往教會頻道觀看😊';
} else if (videoStatus[key] === false) {
return '平安！' + month + '月第' + week + '週的主日影片尚未上傳喔，同工還在剪輯中，請再稍等一下😊';
} else {
return '平安！' + month + '月似乎沒有第' + week + '週，或是該週的影片尚未排程喔！';
}
}
if (has(['主日影片', '主日錄影', '影片', 'youtube', 'yt', '錄影', '直播', '重播', '講道影片'])) {
return '平安！目前教會的 YouTube 主日錄影還在持續上傳，還沒有影片可看喔！歡迎直接前往教會 YouTube 頻道觀看最新影片信息😊';
}
if ((has(['聚會', '主日', '禮拜', '崇拜', '敬拜']) && has(['時間', '幾點'])) || lower === '時間' || lower === '幾點') {
return '我們的主日聚會時間是每週日上午10點喔，若是為敬拜讚美服事同工，則需要9:30以前到喔，希望能邀請您一起來參加聚會喔~。';
}
if (has(['主日學', '兒童', '小朋友', '小孩', '親子'])) {
return '平安！歡迎帶小朋友一起來喔😊\n每週日上午10點會在大堂聚會開始，小朋友會先在大堂一起參加「敬拜讚美（唱歌）」，唱完詩歌後，老師就會帶小朋友們一起前往「中庭」開始兒童主日學課程囉！';
}
if (has(['地址', '在哪', '位置', '地點', '在哪裡', '在哪兒'])) {
return '我們教會地址是台北市中山區松江路259巷33號B1喔，有興趣可以一起來參加聚會喔~😊。';
}
if (has(['聯絡', '電話', '信箱', 'email', 'line'])) {
return '您可以撥打電話02-2517-6539來聯繫我們喔。';
}
if (has(['代禱', '陪同禱告', '為我禱告', '為我代禱'])) {
return '若需要代禱的話可加入line群組並留下您需要代禱的項目，我們將會為您一同代禱喔~😊';
}
// 代禱關懷（滑動到代禱卡 ＋ 自動幫訪客展開表單！）
//  if (has(['代禱', '陪同禱告', '為我禱告', '為我代禱'])) {
//    const prayerSection = document.getElementById('prayer-card-section');
//    if (prayerSection) {
//      setTimeout(() => {
//        if (typeof togglePrayerCard === 'function') {
//          togglePrayerCard(true); // ✨ 自動幫他把折疊的表單打開！
//        }
//        prayerSection.scrollIntoView({ behavior: 'smooth' });
//      }, 600);
//      return '平安！興雅三一堂每週五晚上 20:00 皆有線上禱告會喔！😊\n若需要代禱，您可以直接在網站下方的「🙏 線上代禱卡」匿名填寫代禱事項，牧師與同工都會在禱告會中為您守望禱告！';
//    }
//    return '若需要代禱的話，您可以到我們網站的「線上代禱卡」填寫需要代禱的項目（可匿名），或是加入 LINE 群組留言，我們將會為您一同代禱喔~😊';
//  }
if (has(['公車', '客運', '幾號車', '哪台車', '站牌'])) {
return '附近有兩個主要公車站牌，下車走 2～3 分鐘就到囉：\n1.【捷運行天宮站(松江路)】：松江新生幹線、41、49、72、109、203、214、222、226、277、279、280、643、676 等。\n2.【民生松江路口 / 捷運行天宮站(民生東路)】：民生幹線、5、226、277、286副、505、612、638、643、680、945、紅57 等。\n\n【下車後怎麼走】\n• 可從松江路259巷（彰化銀行旁巷子）走進來，看到 George House 咖啡廳左轉就會看到藍色招牌。\n• 若是在較北邊的「行天宮」站下車，也可以直接轉進「錦州街」，再由民生東路二段147巷走進來喔！😊';
}
if (has(['怎麼過去', '如何過去', '怎麼來', '怎麼走', '交通', '路線', '怎麼去', '捷運', '走路', '錦州街', '怎麼到', '到你們教會'])) {
return '【主要路線】搭捷運到「行天宮站3號出口」，往左走進彰化銀行的巷子（松江路259巷），看到 George House 咖啡廳左轉就會看到藍色招牌囉！\n【錦州街方向】若從錦州街過來，可由民生東路二段147巷（或松江路259巷連通巷弄）走進來。\n（想查公車路線，也可以直接問我「公車」喔！😊）';
}
if (has(['教會名稱', '名稱'])) {
return '我們的教會名稱為興雅三一堂，如果您有空，邀請您一同來聚會喔~😊';
}
if (has(['牧師名單', '牧師有哪些', '牧師'])) {
return '目前本堂主日證道以本堂牧者為主，並不定期邀請外聘講員。我們牧師目前有主任牧師林雪瑩牧師，還有蔡主安牧師。也曾過去曾蒙黃德福牧師、鄭頌苑牧師等牧者蒞臨證道，成為本堂寶貴的祝福。歡迎一起來參加聚會呦~😊';
}
if (has(['聚會流程', '流程', '程序'])) {
return '我們的主日聚會從上午10點正式開始；若是敬拜讚美團隊的同工，則會在9點半先行練習。聚會流程是：首先由司會帶領宣召，接著是敬拜讚美時間，然後牧師會講道。如果是每月的第一個主日，會舉行聖餐；4月的第一主日則會進行清明追思。接下來是奉獻時間，若當天有新朋友也會歡迎與介紹。若是聖誕節將會有表演節目。之後我們會唱讚美詩歌本的第11首(聖誕節唱平安夜)，最後由牧師祝禱，並唱阿們頌作為結束喔～歡迎您來親身體驗我們的聚會！';
}
if (lower.startsWith('嗨') || has(['哈囉', '你好', '您好', '嗨嗨'])) {
return '平安！您好呀！今天想詢問我什麼問題呢？😊';
}
if (has(['奉獻', '費用', '要錢', '繳費', '收費'])) {
return '平安！參加主日聚會是完全免費的喔！奉獻是基督徒對神的感恩回應，新朋友第一次來並不需要奉獻，請單純來享受聚會和神的同在就好😊';
}
if (has(['小組', '團契', '青年'])) {
return '平安！我們教會因人數關係，目前沒有特別的團契與小組喔！但還是歡迎您一起來參加主日聚會！😊';
}
if (has(['穿什麼', '服裝', '準備', '帶什麼', '第一次', '第一次穿著'])) {
return '平安！第一次來聚會只要穿著乾淨、整齊、讓自己舒服的正式服裝就可以了！也不需要特別準備什麼，現場都有投影歌詞與經文，帶著一顆敬拜神的心來就可以囉😊。若是敬拜讚美或服事同工須穿指定服裝，如襯衫或指定服裝。';
}
if (has(['福音', '傳什麼', '傳講什麼', '好消息', '救恩', '恩典', 'gospel'])) {
return '「福音」就是「好消息」的意思喔😊\n簡單來說，就是創造宇宙的天父爸爸非常愛我們，差派獨生愛子耶穌來到世上，為我們承擔生命的軟弱與過犯並釘在十字架上，使罪從我們身上斷開，讓我們只要願意相信並接受祂，就能領受平安、喜樂與永恆的新生命！\n如果您想更認識這份信仰，非常歡迎週日上午10點來教會坐坐，聚會後可以找牧師、同工聊聊喔！';
}
if (has(['誰是耶穌', '耶穌是誰', '認識耶穌'])) {
return '耶穌是上帝的獨生愛子，也是我們的救主😊\n祂兩千多年前降生在世上，醫治病人、安慰傷心的人，最後更為了擔當我們的過犯被釘在十字架上，並在三天後復活，讓我們透過祂能與上帝和好！若是您願意進到教會，就可以更加認識這位為我們釘十架、愛我們的救主喔~！ 😊';
}
if (has(['誰是上帝', '上帝是誰', '神是誰', '認識上帝'])) {
return '上帝是創造宇宙萬物、也是創造並深愛著我們每一位獨一的真神😊\n祂就像一位充滿慈愛與公義的天父，隨時傾聽我們的禱告，也樂意在生活中帶領、陪伴我們！若是您願意進到教會，就可以更加認識這位賜下獨生愛子的救主喔！';
}
if (has(['怎麼禱告', '禱告是什麼', '如何禱告', '不會禱告', '什麼是禱告', '禱告', '祈禱'])) {
return '「禱告」其實就是跟天父爸爸說話、聊天喔😊\n不需要華麗或文言文的詞藻，只要把你心裡的感謝、煩惱、軟弱或需要，像跟最親近的家人朋友傾訴一樣告訴神就可以了，最後禱告結尾通常會說「奉主耶穌的名禱告，阿們（因為要靠耶穌的名才得到天父爸爸的垂聽，另外阿們的意思就是誠心所願）」！\n如果您現在有需要代禱的事，也可以隨時告訴我們喔！😊';
}
if (has(['教會是什麼', '什麼是教會'])) {
return '「教會」其實指的不是一棟建築物，而是一群相信耶穌、彼此相愛、一起同心做主工的基督徒大家庭喔😊\n大家每週聚在一起唱詩歌敬拜、聽聖經真理、互相代禱與分享生活，在信仰的路上彼此扶持喔！😊';
}
if (has(['基督徒是什麼', '什麼是基督徒'])) {
return '「基督徒」其實指的就是一群願意跟隨主耶穌、遵照他吩咐的方式來行的門徒喔😊\n若是您想更加了解當基督徒的使命，可以每週到教會聚在一起唱詩歌敬拜、聽聖經真理、互相代禱與分享生活，牧師將會在講道中有更詳細的解釋喔！😊';
}
if (has(['基督教', '信仰'])) {
return '基督信仰的核心是「愛」與「關係」——認識創造我們的天父上帝，並領受耶穌基督的救恩且教我們學會愛人愛神😊。\n進入這個信仰不是多了一堆宗教規條而已，而是生命裡多了一位隨時陪伴、可以倚靠、賜下平安與力量的救主。只要您願意相信，就有機會能經歷祂的同在喔！歡迎週日來教會坐坐、多認識這份信仰喔！';
}
if (lower.includes('教會') && has(['幹嘛', '做什麼', '做啥', '活動', '目的', '幹啥'])) {
return '教會是讓大家可以聚在一起聆聽上帝話語的地方喔，我們會一起詩歌敬拜，彼此有美好的交通，若您願意，歡迎您能在禮拜天進到我們教會一起聚會喔！😊';
}
if (has(['輔導', '協助', '指導']) && has(['作業', '功課', '課業', '學生'])) {
return '目前教會並無這樣的服務喔，真的很不好意思！但如果有關於教會的其他問題我都很樂意再幫忙喔！😊';
}
if (has(['停車', '車位', '停車場', '開車', '停車格'])) {
return '教會目前無提供停車位喲！如果需要停車可以在建國高架橋下停車場停或是使用其他有路邊停車的停車格喔！😊';
}
if (has(['報名', '預約', '登記', '直接去', '第一次去', '新朋友'])) {
return '來教會不用報名也不用登記喲！想要來到教會是很好的，歡迎有空可以直接來到教會聚會喔！😊';
}
if (has(['電梯', '無障礙', '輪椅', '嬰兒車', '推車', '娃娃車', '樓梯'])) {
return '教會位於B1地下室，一進門就是樓梯（沒有電梯），但現場設有「樓梯電動升降椅」，輪椅或行動不便者都可以使用喔！若是推嬰兒車，因為招待同工在樓梯下方服務，抵達門口時可以往樓梯下喊一聲，或直接撥打 02-2517-6539，我們會立刻上去幫您把推車搬下來！😊';
}
if (has(['哺乳室', '育嬰室', '尿布', '換尿布', '廁所', '洗手間'])) {
return '平安！不好意思，因為教會空間較有限，目前沒有設置獨立的哺乳室與尿布台，現場只有男女洗手間各一間，若有哺乳或換尿布需求會需要在女廁進行喔！如果還有其他需要協助的地方，抵達時都可以隨時跟招待同工說一聲😊';
}
if (has(['語言', '台語', '國語', '華語', '英文', '聽得懂', '華文'])) {
return '我們的主日聚會主要都是以「國語（華語）」進行喔！不管是詩歌敬拜還是牧師講道，大家都能輕鬆聽得懂，請放心來參加 ^v^';
}
if (has(['更多問題', '還能問什麼', '菜單', '目錄', '問題列表'])) {
return '除了下方按鈕，您還可以直接輸入以下關鍵字問我喔：\n• 信仰認識：禱告、基督教、福音\n• 教會資訊：牧師介紹、地址、電話、代禱\n• 現場設施：洗手間、哺乳室、停車資訊\n歡迎隨時發問！ ^v^';
}
if (has(['宗派', '派別', '什麼教會', '長老', '浸信', '靈糧', '衛理', '聖公'])) {
return '我們教會屬於五旬節派別喔，我們重視信徒的成長與追求靈命以及在每天都能尊主的話行喔！歡迎一起來到教會領受神的話喔！😊';
}
if (has(['受洗', '洗禮']) && has(['願意', '想要', '希望', '接受', '想'])) {
return '「受洗」是向神也向眾人公開宣告：我願意相信並跟隨耶穌，象徵過去的罪得赦免、在基督裡成為新造的人喔！✨\n如果您想受洗，只要穩定參加主日聚會並完成基礎真理課程，經牧師面談後就能安排受洗，歡迎聚會後直接找牧師聊聊喔！😊';
}
if (has(['受洗', '洗禮'])) {
return '受洗是信仰中很美好的決定喔！只要穩定參加聚會並完成「基要真理課程」，經牧師與長執面談後就能安排受洗，歡迎主日聚會後直接找牧師聊聊喔！😊';
}
if (has(['聖餐', '吃餅', '喝杯', '葡萄汁'])) {
return '聖餐意義可追朔至聖經裡耶穌在最後的晚餐與門徒用餐時使用無酵餅與葡萄酒作為立約的記號，並紀念耶穌為我們捨身流血的愛，每月第一個主日會舉行，如果已受洗的朋友可以一起領受這份祝福。如果還沒受洗的新朋友，在發聖餐時只要微笑點頭示意不領取就可以了喔！😊';
}
if (has(['平日', '週一', '週二', '週三', '週四', '週五', '週六', '禱告會', '查經', '小組時間'])) {
return '目前平日我們沒有特別的活動喔！但我們還是非常歡迎在禮拜天的時候一起來教會享受神的愛喔！😊';
}
if (has(['寵物', '狗', '貓', '毛小孩', '動物'])) {
return '為了維護聚會環境的安靜與衛生（以及部分會友對毛髮過敏），除了導盲犬以外，一般寵物是不能帶進B1會堂的喔！真的很不好意思～😊';
}
if (has(['吃東西', '早餐', '飲料', '咖啡', '喝水', '飲水機', '食物'])) {
return 'B1 禮拜堂內為了保持莊重與整潔，聚會時請盡量避免飲食（喝水沒問題，教會現場在中庭也備有飲水機可以裝水喔！）。若是帶早餐來，建議在 10 點聚會開始前先享用完畢😊';
}
if (has(['多久', '幾點結束', '結束時間', '多長'])) {
return '我們的主日聚會從早上 10:00 開始，大約在 11:30～11:45 左右結束，會後大家通常會留下來聊聊天、彼此認識，如果您有事的話中午結束時也可以先離開喔！😊';
}
if (has(['婚禮', '結婚', '證婚', '追思', '告別式', '喪禮'])) {
return '若是願意本堂牧師幫忙婚禮或追思禮拜的需求，牧師都很樂意提供關懷與協助，歡迎直接撥打教會電話 02-2517-6539 與牧師聯繫詳談喔！😊';
}
if (has(['陪讀'])) {
return '目前教會並無這樣的服務喔，真的很不好意思！但如果有關於教會的其他問題我都很樂意再幫忙喔！😊';
}
if (has(['你在幹嘛', '你在做什麼'])) {
return '我正在幫助您了解我們教會呀！您還想問我什麼其他的嗎？😊';
}
if (lower.includes('教會')) {
return '請問您想了解教會的什麼部分呢？如果您可以講詳細一點我會比較好回答喔！😊';
}
if (has(['輔導', '輔導的資訊', '輔導資訊'])) {
return '請問您是指哪部分的輔導呢？如果講詳細一點我會比較好回答喔！😊';
}
async function searchBibleVerse(keyword) {
  try {
    // ✨ 直接把對照表放在函式內部最上方，100% 讀得到、也絕不影響外面的懸浮圓球！
    const bibleBooksList = [
      '',
      '創世記', '出埃及記', '利未記', '民數記', '申命記', '約書亞記', '士師記', '路得記',
      '撒母耳記上', '撒母耳記下', '列王紀上', '列王紀下', '歷代志上', '歷代志下', '以斯拉記', '尼希米記', '以斯帖記',
      '約伯記', '詩篇', '箴言', '傳道書', '雅歌', '以賽亞書', '耶利米書', '耶利米哀歌', '以西結書', '但以理書',
      '何西阿書', '約珥書', '阿摩司書', '俄巴底亞書', '約拿書', '彌迦書', '那鴻書', '哈巴谷書', '西番雅書', '哈該書', '撒迦利亞書', '瑪拉基書',
      '馬太福音', '馬可福音', '路加福音', '約翰福音', '使徒行傳', '羅馬書', '哥林多前書', '哥林多後書',
      '加拉太書', '以弗所書', '腓立比書', '歌羅西書', '帖撒羅尼迦前書', '帖撒羅尼迦後書', '提摩太前書', '提摩太後書', '提多書', '腓利門書',
      '希伯來書', '雅各書', '彼得前書', '彼得後書', '約翰一書', '約翰二書', '約翰三書', '猶大書', '啟示錄'
    ];

    const bookAliasMap = {
      '創': '創世記', '出': '出埃及記', '利': '利未記', '民': '民數記', '申': '申命記',
      '書': '約書亞記', '士': '士師記', '得': '路得記', '撒上': '撒母耳記上', '撒下': '撒母耳記下',
      '王上': '列王紀上', '王下': '列王紀下', '代上': '歷代志上', '代下': '歷代志下',
      '拉': '以斯拉記', '尼': '尼希米記', '斯': '以斯帖記', '伯': '約伯記', '詩': '詩篇',
      '箴': '箴言', '傳': '傳道書', '歌': '雅歌', '賽': '以賽亞書', '耶': '耶利米書',
      '哀': '耶利米哀歌', '結': '以西結書', '但': '但以理書', '何': '何西阿書', '珥': '約珥書',
      '摩': '阿摩司書', '俄': '俄巴底亞書', '拿': '約拿書', '彌': '彌迦書', '鴻': '那鴻書',
      '哈': '哈巴谷書', '番': '西番雅書', '該': '哈該書', '亞': '撒迦利亞書', '瑪': '瑪拉基書',
      '太': '馬太福音', '可': '馬可福音', '路': '路加福音', '約': '約翰福音', '徒': '使徒行傳',
      '羅': '羅馬書', '林前': '哥林多前書', '林後': '哥林多後書', '加': '加拉太書', '弗': '以弗所書',
      '腓': '腓立比書', '西': '歌羅西書', '帖前': '帖撒羅尼迦前書', '帖後': '帖撒羅尼迦後書',
      '提前': '提摩太前書', '提後': '提摩太後書', '多': '提多書', '門': '腓利門書',
      '來': '希伯來書', '雅': '雅各書', '彼前': '彼得前書', '彼後': '彼得後書',
      '約一': '約翰一書', '約二': '約翰二書', '約三': '約翰三書', '猶': '猶大書', '啟': '啟示錄'
    };

    // 情況 A：問某段章節講了什麼（例如：約翰福音 1:1~4、約3:16）
    const refMatch = keyword.match(/^([^\d\s]+)\s*(\d+)\s*[:：章篇]\s*(\d+)/);
    if (refMatch) {
      let rawBook = refMatch[1].trim();
      const bookName = bookAliasMap[rawBook] || rawBook;
      const chapter = refMatch[2];
      const startVerse = parseInt(refMatch[3], 10);
      const endMatch = keyword.match(/[~～－到至-]\s*(\d+)/);
      const endVerse = endMatch ? parseInt(endMatch[1], 10) : startVerse;

      const bookIndex = bibleBooksList.findIndex(b => b && (b === bookName || b.includes(bookName)));
      if (bookIndex > 0) {
        const chapterUrl = ['https://bolls.life', 'get-text', 'CUV', bookIndex, chapter, ''].join('/');
        const res = await fetch(chapterUrl);
        if (res.ok) {
          const verses = await res.json();
          const selected = verses.filter(v => v.verse >= startVerse && v.verse <= endVerse);
          if (selected.length > 0) {
            const textList = selected.map(v => v.verse + ' ' + v.text.replace(/<[^>]*>?/gm, '')).join('\n');
            const title = startVerse === endVerse
              ? bibleBooksList[bookIndex] + ' ' + chapter + ':' + startVerse
              : bibleBooksList[bookIndex] + ' ' + chapter + ':' + startVerse + '~' + endVerse;
            return '📖 【' + title + '】（和合本）\n' + textList;
          }
        }
      }
    }

    // 情況 B：給一句經文，反查經節在哪裡（例如：愛是恆久忍耐）
    const searchUrl = ['https://bolls.life', 'find', 'CUV', '?search=' + encodeURIComponent(keyword)].join('/');
    const res = await fetch(searchUrl);
    if (res.ok) {
      const data = await res.json();
      if (data && data.length > 0) {
        const topResults = data.slice(0, 2).map(item => {
          const bookTitle = bibleBooksList[item.book] || ('第' + item.book + '卷');
          const cleanText = item.text.replace(/<[^>]*>?/gm, '');
          return '📖 【' + bookTitle + ' ' + item.chapter + ':' + item.verse + '】\n「' + cleanText + '」';
        });
        return '幫您找到相關的聖經經文出處囉：\n\n' + topResults.join('\n\n');
      }
    }
    return null;
  } catch (e) {
    console.error('聖經 API 查詢失敗:', e);
    return null;
  }
 
}
// 👇 放在 getAIResponse 的最最後面（不包含題庫問題、也不包含聖經，直接搜訪客的原問題！）
  const query = encodeURIComponent(question.trim());
  const googleLink = ['https://google.com', '/search?q=', query].join('');

  return `emmm...這個問題不在我的教會資料庫裡喔😅，建議您可以主日聚會時來到教會詢問牧師，或是點擊下方連結直接用 Google 查詢看看：👇

${googleLink} 

對了，還需要我為你介紹一下其他關於我們教會的事項或其他想詢問的事嗎？可以按下面的按鈕讓我知道喔！如果我知道的話會盡力回覆喔~😊`;
}