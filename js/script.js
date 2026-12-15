document.body.inert = false;

// Бургер-меню
const burger = document.querySelector('.menu-button');
const header = document.querySelector('.header');
const menuLinks = document.querySelectorAll('.nav a');
burger.addEventListener('click', () => {
    const open = header.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
});
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        header.classList.remove('is-open');
        burger.setAttribute('aria-expanded', false);
    });
});

// Табы
const tabs = document.querySelectorAll('.tab-button');
const title = document.querySelector('.direction-info h3');
const text = document.querySelector('.direction-info p');
const tags = document.querySelectorAll('.tags span');
const icon = document.querySelector('.direction-icon');
const titles = ['Компьютерный дизайн', 'IT и технологии', 'Медиа'];
const texts = [
    text.textContent,
    'Изучай программирование, создавай сайты и приложения.',
    'Создавай видеоролики, изучай фотографию и монтаж.'
];
const categories = [
    ['Графический дизайн', 'UX/UI', 'Веб-дизайн'],
    ['HTML', 'CSS', 'JavaScript'],
    ['Фотография', 'Видеосъёмка', 'Монтаж']
];
const icons = [icon.innerHTML, '&lt;/&gt;', '▶'];
tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        tabs.forEach(item => {
            item.classList.remove('is-active');
            item.setAttribute('aria-pressed', false);
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-pressed', true);
        title.textContent = titles[index];
        text.textContent = texts[index];
        icon.innerHTML = icons[index];
        tags.forEach((tag, i) => {
            tag.textContent = categories[index][i];
        });
    });
});

// Выпадающее меню
const education = document.querySelector('.nav a');
const dropdown = document.createElement('div');
education.textContent = 'Обучение ▾';
education.after(dropdown);
dropdown.hidden = true;
dropdown.style.cssText = `
    position: absolute;
    background: white;
    padding: 10px;
    border-radius: 12px;
    box-shadow: 0 5px 20px #0002;
    z-index: 10;
    width: 160px;
`;
tabs.forEach((tab, index) => {
    const link = document.createElement('a');
    link.textContent = tab.textContent;
    link.href = '#directions';
    link.style.cssText = 'display:block; padding:8px; border-radius:8px';
    link.onmouseenter = () => link.style.background = '#edf1f6';
    link.onmouseleave = () => link.style.background = '';
    link.addEventListener('click', () => {
        tabs[index].click();
        dropdown.hidden = true;
    });
    dropdown.append(link);
});
education.addEventListener('click', (event) => {
    if (window.innerWidth <= 760) return;
    event.preventDefault();
    dropdown.hidden = !dropdown.hidden;
    dropdown.style.top = education.offsetTop + 28 + 'px';
    dropdown.style.left = education.offsetLeft - 15 + 'px';
});
document.addEventListener('click', (event) => {
    if (event.target !== education) dropdown.hidden = true;
});

// Аккордеон
const questions = document.querySelectorAll('.faq-question');
const answers = document.querySelectorAll('.faq-answer');
questions.forEach((question, index) => {
    question.addEventListener('click', () => {
        const open = question.parentElement.classList.toggle('is-open');
        answers[index].hidden = !open;
        question.setAttribute('aria-expanded', open);
        question.lastElementChild.textContent = open ? '−' : '+';
    });
});

// Слайдер
const arrows = document.querySelectorAll('.slider-arrows span');
const dots = document.querySelectorAll('.slider-dots span');
const slideTitle = document.querySelector('.project-content h3');
const slideText = document.querySelector('.project-content p');
const slideIcon = document.querySelector('.project-art span');
const counter = document.querySelector('.project-content .eyebrow');
const slideTitles = [
    slideTitle.textContent,
    'Собери портфолио',
    'Найди команду'
];
const slideTexts = [
    slideText.textContent,
    'Собирай лучшие работы и показывай свои достижения.',
    'Находи единомышленников и создавай совместные проекты.'
];
const slideIcons = ['✦', '✎', '✧'];
let current = 0;
function showSlide() {
    if (current > 2) current = 0;
    if (current < 0) current = 2;
    slideTitle.textContent = slideTitles[current];
    slideText.textContent = slideTexts[current];
    slideIcon.textContent = slideIcons[current];
    counter.textContent = `ПРОЕКТЫ СТУДЕНТОВ · ${current + 1} / 3`;
    dots.forEach(dot => dot.classList.remove('is-active'));
    dots[current].classList.add('is-active');
}
arrows.forEach(arrow => arrow.style.cursor = 'pointer');
arrows[0].addEventListener('click', () => {
    current--;
    showSlide();
});
arrows[1].addEventListener('click', () => {
    current++;
    showSlide();
});
dots.forEach((dot, index) => {
    dot.style.cursor = 'pointer';
    dot.addEventListener('click', () => {
        current = index;
        showSlide();
    });
});
showSlide();

// Модальное окно
const buttonModal = document.querySelector('.account-link');
const modalBox = document.querySelector('.modal');
const buttonClose = document.querySelector('.modal-close');
const backdrop = document.querySelector('.modal-backdrop');
buttonModal.addEventListener('click', () => modalBox.classList.add('is-open'));
buttonClose.addEventListener('click', (event) => {
    event.preventDefault();
    modalBox.classList.remove('is-open');
});
backdrop.addEventListener('click', (event) => {
    event.preventDefault();
    modalBox.classList.remove('is-open');
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        modalBox.classList.remove('is-open');
        dropdown.hidden = true;
    }
});

// Регистрация
const register = document.querySelector('.modal-bottom a');
const modalTitle = document.querySelector('#login-title');
const submit = document.querySelector('.submit-button');
const message = document.querySelector('.modal-description');
let registration = false;
register.addEventListener('click', (event) => {
    event.preventDefault();
    registration = !registration;
    modalTitle.textContent = registration ? 'Регистрация' : 'С возвращением!';
    submit.textContent = registration ? 'Зарегистрироваться' : 'Войти';
    register.textContent = registration ? 'Войти' : 'Зарегистрироваться';
    register.parentElement.firstChild.textContent = registration ? 'Уже есть аккаунт? ' : 'Ещё нет аккаунта? ';
    message.textContent = 'Введи электронную почту и пароль.';
});

// Валидация формы
const email = document.querySelector('#login-email');
const password = document.querySelector('#login-password');
const form = document.querySelector('.contact-form');
submit.type = 'submit';
form.noValidate = true;
form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (email.value === '' || password.value === '') {
        message.textContent = 'Заполните все поля';
    } else if (!email.validity.valid) {
        message.textContent = 'Введите правильную почту';
    } else if (password.value.length < 6) {
        message.textContent = 'Пароль должен содержать минимум 6 символов';
    } else {
        message.textContent = 'Данные успешно проверены!';
        form.reset();
    }
});

// Карточки
const cards = document.querySelectorAll('.feature-card, .step-card');
const sections = ['directions', 'projects', 'process', 'login-modal', 'directions', 'projects', 'features'];
cards.forEach((card, index) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        if (index === 3) {
            buttonModal.click();
            if (!registration) register.click();
        } else {
            document.getElementById(sections[index]).scrollIntoView();
        }
    });
});

// Мобильный личный кабинет
const mobileLogin = document.createElement('a');
mobileLogin.textContent = 'Личный кабинет';
mobileLogin.href = '#login-modal';
document.querySelector('.nav').append(mobileLogin);
function checkScreen() {
    mobileLogin.hidden = window.innerWidth > 760;
    dropdown.hidden = true;
    header.classList.remove('is-open');
    burger.setAttribute('aria-expanded', false);
}
window.addEventListener('resize', checkScreen);
checkScreen();
mobileLogin.addEventListener('click', (event) => {
    event.preventDefault();
    header.classList.remove('is-open');
    buttonModal.click();
});

// Cookies
const cookies = document.querySelector('.cookie-notice');
const accept = document.querySelector('.cookie-notice button');
if (localStorage.getItem('cookies') === 'yes') {
    cookies.hidden = true;
}
accept.addEventListener('click', () => {
    cookies.hidden = true;
    localStorage.setItem('cookies', 'yes');
});

// Проверка подключения
document.querySelector('[data-js-status]').textContent = 'JavaScript подключён';