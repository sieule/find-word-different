/* =========================================================
 * find-word-different - i18n (vi/en/ja)
 * Từ điển mặc định được nhúng trực tiếp (không cần lang.json)
 * ========================================================= */

/* ---------- TỪ ĐIỂN MẶC ĐỊNH (thay cho lang.json) ---------- */
const DEFAULT_TRANSLATIONS = {
  vi: {
    page_title: "Tìm các từ khác biệt giữa 2 đoạn văn bản",
    heading: "Tìm các từ khác biệt giữa 2 đoạn văn bản",
    lang_label: "Ngôn ngữ",
    button_home: "Về trang chủ",
    placeholder_text1: "Nhập văn bản 1",
    placeholder_text2: "Nhập văn bản 2",
    button_compare: "So sánh"
  },
  en: {
    page_title: "Find Word Differences Between Two Texts",
    heading: "Find Word Differences Between Two Texts",
    lang_label: "Language",
    button_home: "Back to Home",
    placeholder_text1: "Enter text 1",
    placeholder_text2: "Enter text 2",
    button_compare: "Compare"
  },
  ja: {
    page_title: "2つのテキストの単語の違いを検索",
    heading: "2つのテキストの単語の違いを検索",
    lang_label: "言語",
    button_home: "ホームに戻る",
    placeholder_text1: "テキスト1を入力",
    placeholder_text2: "テキスト2を入力",
    button_compare: "比較"
  }
};

/* ---------- STATE ---------- */
let translations = {};
let currentLang = localStorage.getItem('lang') || 'vi';

/* ====================== i18n ====================== */

function t(key) {
    if (!translations[currentLang]) return key;
    const val = translations[currentLang][key];
    return val != null ? val : key;
}

function loadLang() {
    translations = JSON.parse(JSON.stringify(DEFAULT_TRANSLATIONS));
    if (!translations[currentLang]) currentLang = 'vi';
}

function applyLanguage(lang) {
    if (!translations[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.title = t('page_title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;
}

/* ====================== LOGIC ====================== */

function compareText() {
    const text1 = document.getElementById('text1').value;
    const text2 = document.getElementById('text2').value;
    const output1 = document.getElementById('output1');
    const output2 = document.getElementById('output2');

    // Highlight differences (marker [word] vì textarea không render được span)
    output1.value = highlightDifferences(text1, text2);
    output2.value = highlightDifferences(text2, text1);
}

function highlightDifferences(base, compare) {
    const baseWords = base.split(/(\s+)/);       // Split by words and spaces
    const compareWords = compare.split(/(\s+)/);

    return baseWords
        .map((word, index) => {
            if (word !== compareWords[index]) {
                return `[${word}]`;              // Mark differences
            }
            return word;
        })
        .join('');
}

/* ====================== INIT ====================== */

function init() {
    loadLang(); // đồng bộ

    document.getElementById('compare-button')
        .addEventListener('click', compareText);

    document.getElementById('langSelect')
        .addEventListener('change', e => applyLanguage(e.target.value));

    applyLanguage(currentLang);
}

init();