// DOM Elements
const clockHours = document.getElementById('clock-hours');
const clockMinutes = document.getElementById('clock-minutes');
const clockSeconds = document.getElementById('clock-seconds');
const fullDate = document.getElementById('full-date');
const dayOfWeek = document.getElementById('day-of-week');
const greetingTime = document.getElementById('greeting-time');
const userName = document.getElementById('user-name');
const editBtn = document.getElementById('edit-btn');
const editPane = document.getElementById('edit-pane');
const nameInput = document.getElementById('name-input');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');
const dailyTip = document.getElementById('daily-tip');

// Daily quotes/tips database
const quotes = [
    "祝您擁有美好的一天！✨",
    "今天又是充滿希望的新開始。💪",
    "保持微笑，最美好的事情即將發生。😊",
    "專注於當下，踏實走好每一步。🌟",
    "你比想像中更強大，加油！🔥",
    "生活明朗，萬物可愛，願你也是。🍀",
    "喝杯水，深呼吸，今天也是棒棒的一天。🥤",
    "勇敢嘗試，即使是一小步也是進步。🚀"
];

// Weekday translation map
const chineseWeekdays = [
    "星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"
];

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    // 1. Load user name
    initUserName();
    
    // 2. Start clock
    updateTime();
    setInterval(updateTime, 1000);
    
    // 3. Set random quote
    setRandomQuote();
    
    // 4. Setup event listeners
    setupEventListeners();
});

// Load name from localStorage or set default
function initUserName() {
    const savedName = localStorage.getItem('dashboard_user_name');
    if (savedName && savedName.trim() !== '') {
        userName.textContent = savedName;
    } else {
        userName.textContent = '林仕斌';
    }
}

// Update clock and dates
function updateTime() {
    const now = new Date();
    
    // Time extraction & format padding
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const secs = String(now.getSeconds()).padStart(2, '0');
    
    // Update clock text
    clockHours.textContent = hrs;
    clockMinutes.textContent = mins;
    clockSeconds.textContent = secs;
    
    // Dynamic greeting based on time of day
    const hourInt = now.getHours();
    let greeting = "您好";
    if (hourInt >= 5 && hourInt < 12) {
        greeting = "早上好 🌅";
    } else if (hourInt >= 12 && hourInt < 14) {
        greeting = "午安 ☀️";
    } else if (hourInt >= 14 && hourInt < 18) {
        greeting = "下午好 ☕";
    } else {
        greeting = "晚上好 🌙";
    }
    greetingTime.textContent = greeting;
    
    // Date update
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const date = String(now.getDate()).padStart(2, '0');
    
    fullDate.textContent = `${year} 年 ${month} 月 ${date} 日`;
    dayOfWeek.textContent = chineseWeekdays[now.getDay()];
}

// Select static random quote for the session
function setRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    dailyTip.textContent = quotes[randomIndex];
}

// Handle interactive events
function setupEventListeners() {
    // Click name or edit button to edit
    userName.addEventListener('click', openEditPane);
    editBtn.addEventListener('click', openEditPane);
    
    // Confirm editing
    saveBtn.addEventListener('click', saveName);
    
    // Cancel editing
    cancelBtn.addEventListener('click', closeEditPane);
    
    // Key bindings inside input
    nameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            saveName();
        } else if (e.key === 'Escape') {
            closeEditPane();
        }
    });
}

function openEditPane() {
    nameInput.value = userName.textContent === '訪客' ? '' : userName.textContent;
    editPane.classList.remove('hidden');
    nameInput.focus();
}

function closeEditPane() {
    editPane.classList.add('hidden');
}

function saveName() {
    const newName = nameInput.value.trim();
    if (newName !== '') {
        userName.textContent = newName;
        localStorage.setItem('dashboard_user_name', newName);
    } else {
        userName.textContent = '林仕斌';
        localStorage.removeItem('dashboard_user_name');
    }
    closeEditPane();
}
