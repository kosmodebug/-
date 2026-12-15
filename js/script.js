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

    // На компьютере раскрываем направления под пунктом «Обучение».
    const link = document.querySelector('.nav a[href="#directions"]');
    const mobile = window.matchMedia('(max-width: 760px)');
    const group = document.createElement('div');
    const list = document.createElement('div');
    link.before(group);
    group.append(link, list);

    // Список поверх страницы не меняет высоту шапки.
    group.style.position = 'relative';
    link.style.cursor = 'pointer';
    Object.assign(list.style, {
        position: 'absolute', top: 'calc(100% + 10px)', left: '-16px',
        zIndex: 10, width: '170px', padding: '6px',
        background: 'white', borderRadius: '12px', color: 'var(--navy)',
        boxShadow: '0 6px 24px #192f4c26, 0 0 0 1px #192f4c0d'
    });

    function setList(open) {
        list.hidden = !open;
        if (open && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            list.animate([
                { opacity: 0, transform: 'translateY(-8px)' },
                { opacity: 1, transform: 'translateY(0)' }
            ], { duration: 160, easing: 'ease-out' });
        }
        link.textContent = open ? 'Обучение ▴' : 'Обучение ▾';
        link.setAttribute('aria-expanded', open);
        if (mobile.matches) {
            link.textContent = 'Обучение';
            link.removeAttribute('aria-expanded');
        }
    }

    tabs.forEach((tab, index) => {
        const item = document.createElement('a');
        item.href = '#directions';
        item.textContent = tab.textContent;
        Object.assign(item.style, {
            display: 'block', padding: '9px 11px', borderRadius: '8px'
        });
        item.addEventListener('mouseenter', () => item.style.background = 'var(--bg)');
        item.addEventListener('mouseleave', () => item.style.background = '');
        item.addEventListener('click', () => {
            showTab(index);
            setList(false);
            tab.focus({ preventScroll: true });
        });
        list.append(item);
    });

    link.addEventListener('click', (event) => {
        if (mobile.matches) return;
        event.preventDefault();
        setList(list.hidden);
    });
    document.addEventListener('click', (event) => {
        if (!list.hidden && !group.contains(event.target)) setList(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !list.hidden) {
            setList(false);
            link.focus();
        }
    });
    mobile.addEventListener('change', () => setList(false));
    setList(false);
}

// Аккордеон
function initAccordion() {
    const questions = document.querySelectorAll('.faq-question');
    const answers = document.querySelectorAll('.faq-answer');

    function showAnswer(index) {
        questions.forEach((question, i) => {
            const open = i === index;
            question.parentElement.classList.toggle('is-open', open);
            question.setAttribute('aria-expanded', open);
            question.lastElementChild.textContent = open ? '−' : '+';
            answers[i].hidden = !open;
        });
    }

    questions.forEach((question, index) => {
        question.addEventListener('click', () => {
            // При повторном клике закрываем все ответы.
            showAnswer(answers[index].hidden ? index : -1);
        });
    });
    showAnswer(0);
}

// В макете стрелки и точки сделаны через span. Добавляем управление с клавиатуры.
function makeButton(element, label, action) {
    element.style.cursor = 'pointer';
    element.tabIndex = 0;
    element.setAttribute('role', 'button');
    element.setAttribute('aria-label', label);
    element.addEventListener('click', action);
    element.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            element.click();
        }
    });
}

// Слайдер проектов
function initSlider() {
    const title = document.querySelector('.project-content h3');
    const text = document.querySelector('.project-content p');
    const counter = document.querySelector('.project-content .eyebrow');
    const icon = document.querySelector('.project-art span');
    const arrows = document.querySelectorAll('.slider-arrows span');
    const dots = document.querySelectorAll('.slider-dots span');
    const slides = [
        [title.textContent, text.textContent, '✦'],
        ['Собери портфолио', 'Покажи путь от первого эскиза до готовой работы. Расскажи, как ты выбирал идею.', '✎'],
        ['Найди команду', 'Объединись с дизайнером, разработчиком или автором видео для совместного проекта.', '✧']
    ];
    let current = 0;

    function showSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        current = index;
        title.textContent = slides[index][0];
        text.textContent = slides[index][1];
        icon.textContent = slides[index][2];
        counter.textContent = 'ПРОЕКТЫ СТУДЕНТОВ · ' + (index + 1) + ' / ' + slides.length;

        dots.forEach((dot, i) => {
            dot.classList.toggle('is-active', i === index);
            dot.setAttribute('aria-pressed', i === index);
        });
    }

    title.setAttribute('aria-live', 'polite');
    makeButton(arrows[0], 'Предыдущий проект', () => showSlide(current - 1));
    makeButton(arrows[1], 'Следующий проект', () => showSlide(current + 1));
    dots.forEach((dot, index) => {
        makeButton(dot, 'Слайд ' + (index + 1), () => showSlide(index));
    });
    showSlide(0);
}

// Форма входа и регистрации. Проверка выполняется только в браузере.
function initForm() {
    const form = document.querySelector('.contact-form');
    const email = document.querySelector('#login-email');
    const password = document.querySelector('#login-password');
    const submit = document.querySelector('.submit-button');
    const title = document.querySelector('#login-title');
    const message = document.querySelector('.modal-description');
    const link = document.querySelector('.modal-bottom a');
    let register = false;

    submit.type = 'submit';
    form.noValidate = true;
    message.setAttribute('role', 'status');

    function setMode(isRegister) {
        register = isRegister;
        form.reset();
        title.textContent = register ? 'Создать аккаунт' : 'С возвращением!';
        submit.textContent = register ? 'Зарегистрироваться' : 'Войти';
        link.parentElement.firstChild.textContent = register ? 'Уже есть аккаунт? ' : 'Ещё нет аккаунта? ';
        link.textContent = register ? 'Войти' : 'Зарегистрироваться';
        message.textContent = 'Учебная форма. Используй тестовые данные.';
        password.autocomplete = register ? 'new-password' : 'current-password';
        email.focus();
    }

    link.addEventListener('click', (event) => {
        event.preventDefault();
        setMode(!register);
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!email.value) {
            message.textContent = 'Введи электронную почту.';
            email.focus();
        } else if (!email.validity.valid || !email.value.split('@')[1].includes('.')) {
            message.textContent = 'Проверь адрес почты, например student@example.com.';
            email.focus();
        } else if (password.value.trim().length < 6) {
            message.textContent = 'Введи пароль длиной от 6 символов.';
            password.focus();
        } else {
            message.textContent = 'Проверка пройдена. В учебной версии данные не отправляются.';
            form.reset();
        }
    });
    return setMode;
}

// Модальное окно в макете — div, поэтому используем готовый класс is-open.
function initModal() {
    const modal = document.querySelector('.modal');
    const account = document.querySelector('.account-link');
    const menuButton = document.querySelector('.menu-button');
    const background = document.querySelectorAll('header, main, footer');
    const setMode = initForm();
    let previous;

    function openModal(register) {
        previous = document.activeElement;
        modal.classList.add('is-open');
        background.forEach(item => item.inert = true);
        setMode(register);
    }

    function closeModal() {
        modal.classList.remove('is-open');
        background.forEach(item => item.inert = false);
        document.querySelector('.contact-form').reset();
        if (previous.offsetWidth) previous.focus();
        else if (menuButton.offsetWidth) menuButton.focus();
        else account.focus();
    }

    account.addEventListener('click', () => openModal(false));
    modal.querySelectorAll('.modal-backdrop, .modal-close').forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            closeModal();
        });
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });

    const firstStep = document.querySelector('.step-card');
    makeButton(firstStep, 'Создать аккаунт', () => openModal(true));
}

// Карточки ведут к соответствующим разделам страницы.
function initCards() {
    const cards = document.querySelectorAll('.feature-card, .step-card:not(:first-child)');
    const sections = ['directions', 'projects', 'process', 'directions', 'projects', 'features'];
    cards.forEach((card, index) => {
        const heading = card.querySelector('h3').textContent;
        makeButton(card, heading, () => {
            document.getElementById(sections[index]).scrollIntoView();
        });
    });
}

// Согласие с cookie
function initCookies() {
    const notice = document.querySelector('.cookie-notice');
    const button = notice.querySelector('button');
    try {
        notice.hidden = localStorage.getItem('campusCookies') === 'yes';
    } catch {
        notice.hidden = false;
    }
    button.addEventListener('click', () => {
        notice.hidden = true;
        try {
            localStorage.setItem('campusCookies', 'yes');
        } catch {
            // Если браузер запретил хранение, скрываем до перезагрузки.
        }
    });
}

initMenu();
initTabs();
initAccordion();
initSlider();
initModal();
initCards();
initCookies();

document.querySelector('[data-js-status]').textContent = 'JavaScript подключён';
