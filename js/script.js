if (window.lucide) {
    lucide.createIcons();
}
"use strict";

const components = document.querySelectorAll("[data-js]");
const status = document.querySelector("[data-js-status]");

console.log(`Подготовлено компонентов: ${components.length}`);

if (status) {
    status.textContent = `JavaScript подключен. Найдено компонентов: ${components.length}`;
}