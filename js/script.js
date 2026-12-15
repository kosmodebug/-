"use strict";

// В исходном макете inert блокирует все клики и ввод.
document.body.inert = false;

// Мобильное меню
function initMenu() {
    const header = document.querySelector('[data-js="menu"]');
    const button = document.querySelector('.menu-button');
    const menu = document.querySelector('.nav');
    const account = document.querySelector('.account-link');
    const mobile = window.matchMedia('(max-width: 760px)');

    // В мобильной версии кнопка входа в шапке скрыта.
    const login = document.createElement('a');
    login.href = '#login-modal';
    login.textContent = account.textContent;
    menu.append(login);

    function setMenu(open) {
        header.classList.toggle('is-open', open);
        button.setAttribute('aria-expanded', open);
        button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Меню');
    }

    function updateMenu() {
        login.hidden = !mobile.matches;
        setMenu(false);
    }

    updateMenu();
    mobile.addEventListener('change', updateMenu);
    button.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenu(false));
    });
    login.addEventListener('click', (event) => {
        event.preventDefault();
        account.click();
    });

    document.addEventListener('click', (event) => {
        if (!header.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('is-open')) {
            setMenu(false);
            button.focus();
        }
    });
}

// Вкладки направлений
function initTabs() {
    const tabs = document.querySelectorAll('.tab-button');
    const first = document.querySelector('.direction-content');

    // Копируем готовую карточку, чтобы сохранить оформление из ПР №3.
    function addPanel(title, text, tags, icon) {
        const panel = first.cloneNode(true);
        panel.querySelector('h3').textContent = title;
        panel.querySelector('p').textContent = text;
        panel.querySelectorAll('.tags span').forEach((tag, index) => {
            tag.textContent = tags[index];
        });
        panel.querySelector('.direction-icon').textContent = icon;
        first.parentElement.append(panel);
    }

    addPanel('IT и технологии', 'Собери свою первую веб-страницу, добавь интерактивные элементы и опубликуй проект.',
        ['HTML', 'CSS', 'JavaScript'], '</>');
    addPanel('Медиа', 'Придумай сценарий, сними короткий ролик и смонтируй его для студенческого канала.',
        ['Сценарий', 'Съёмка', 'Монтаж'], '▶');

    const panels = document.querySelectorAll('.direction-content');
    function showTab(index) {
        tabs.forEach((tab, i) => {
            tab.classList.toggle('is-active', i === index);
            tab.setAttribute('aria-pressed', i === index);
            panels[i].hidden = i !== index;
        });
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => showTab(index));
    });
    showTab(0);

    // Выбор направления из выпадающего списка в шапке
    const list = document.createElement('select');
    list.setAttribute('aria-label', 'Выбрать направление обучения');
    list.add(new Option('Направления', ''));
    tabs.forEach((tab, index) => list.add(new Option(tab.textContent, index)));
    document.querySelector('.nav a').after(list);
    list.addEventListener('change', () => {
        if (!list.value) return;
        showTab(Number(list.value));
        location.hash = 'directions';
        first.parentElement.scrollIntoView();
        list.selectedIndex = 0;
    });
}

initMenu();
initTabs();
