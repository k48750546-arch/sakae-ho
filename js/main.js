// 栄製作所ホームページ用 JavaScript

// スマートフォン用ナビゲーション
const menuButton = document.querySelector(".menu-toggle");
const globalNav = document.querySelector(".global-nav");

if (menuButton && globalNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = globalNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
  });

  // メニュー内のリンクを押したら閉じる
  globalNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      globalNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "メニューを開く");
    });
  });
}

// フッターの年を自動表示
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// お問い合わせフォーム（現状は画面上のデモ。メール送信は行いません）
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    formStatus.textContent =
      "入力内容を受け付けました（デモ表示）。実際の送信には送信先の設定が必要です。";
    contactForm.reset();
  });
}
