'use strict';

/* ==========================================================================
   تمرین ۱: Destructuring در توابع + Template Literal
   ========================================================================== */

/**
 * تابعی که یک شیء کاربر را دریافت کرده، با Object Destructuring فیلدهای
 * name، age و city را استخراج می‌کند و با Template Literal متن معرفی می‌سازد.
 *
 * @param {{ name: string, age: number | string, city: string }} user
 * @returns {string} رشته معرفی کاربر
 */
const introduceUser = ({ name, age, city }) => {
    const persianAge = Number(age).toLocaleString('fa-IR');
    return `سلام ${name}، ${persianAge} ساله از ${city}`;
};

// ۳ کاربر فرضی جهت تست تابع (کاربر اول دقیقاً مطابق نمونه صورت مسئله)
const sampleUsers = [
    { name: 'علی', age: 25, city: 'تهران' },
    { name: 'سارا', age: 22, city: 'اصفهان' },
    { name: 'محمدصالح', age: 21, city: 'شیراز' }
];

/**
 * ایجاد کارت نمایشی برای یک کاربر در بخش تمرین ۱
 */
const createIntroCardElement = (user) => {
    const introMessage = introduceUser(user);
    console.log(introMessage);

    const card = document.createElement('article');
    card.className = 'intro-card';

    const quote = document.createElement('p');
    quote.className = 'intro-card-quote';
    quote.textContent = `«${introMessage}»`;

    const meta = document.createElement('code');
    meta.className = 'intro-card-meta';
    meta.textContent = `{ name: "${user.name}", age: ${user.age}, city: "${user.city}" }`;

    card.append(quote, meta);
    return card;
};

/**
 * اجرای تست اولیه تمرین ۱ روی ۳ کاربر فرضی
 */
const initExerciseOne = () => {
    const listContainer = document.getElementById('users-intro-list');
    const customForm = document.getElementById('custom-user-form');

    console.group('تمرین ۱ — تست تابع introduceUser با ۳ کاربر فرضی');
    sampleUsers.forEach((user) => {
        const cardEl = createIntroCardElement(user);
        listContainer.appendChild(cardEl);
    });
    console.groupEnd();

    // امکان تست تعاملی با کاربر جدید از طریق فرم صفحه
    customForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(customForm);
        const newUser = {
            name: formData.get('name').trim(),
            age: Number(formData.get('age')),
            city: formData.get('city').trim()
        };

        if (!newUser.name || !newUser.age || !newUser.city) {
            return;
        }

        const newCardEl = createIntroCardElement(newUser);
        listContainer.prepend(newCardEl);
        customForm.reset();
    });
};

/* ==========================================================================
   تمرین ۲: دریافت داده از API با fetch و Async/Await + مدیریت خطا با try/catch
   ========================================================================== */

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';
const BROKEN_API_URL = 'https://invalid-network-endpoint.typicode.invalid/users';

/**
 * رندر ۵ کاربر اول در جدول HTML با استخراج فیلدها توسط Nested Destructuring
 *
 * @param {Array<Object>} users آرایه کاربران دریافت‌شده از API
 */
const renderUsersTable = (users) => {
    const tableBody = document.getElementById('users-table-body');
    tableBody.innerHTML = '';

    const firstFiveUsers = users.slice(0, 5);

    firstFiveUsers.forEach((user) => {
        // استخراج نام، ایمیل و شهر با Destructuring تودرتو (ES6+)
        const {
            name,
            email,
            address: { city } = { city: 'نامشخص' }
        } = user;

        const row = document.createElement('tr');

        const nameCell = document.createElement('td');
        nameCell.className = 'cell-ltr';
        nameCell.textContent = name;

        const emailCell = document.createElement('td');
        emailCell.className = 'cell-ltr';
        const emailLink = document.createElement('a');
        emailLink.className = 'email-link';
        emailLink.href = `mailto:${email}`;
        emailLink.textContent = email;
        emailCell.appendChild(emailLink);

        const cityCell = document.createElement('td');
        cityCell.className = 'cell-ltr';
        cityCell.textContent = city;

        row.append(nameCell, emailCell, cityCell);
        tableBody.appendChild(row);
    });
};

/**
 * دریافت غیرهمزمان لیست کاربران از API و مدیریت وضعیت‌های loading و error
 *
 * @param {string} apiUrl آدرس سرویس جهت فراخوانی با fetch
 */
const loadUsersFromApi = async (apiUrl = USERS_API_URL) => {
    const loadingBox = document.getElementById('loading-state');
    const errorBox = document.getElementById('error-state');
    const errorMessageEl = document.getElementById('error-message');
    const tableWrapper = document.getElementById('table-wrapper');
    const reloadBtn = document.getElementById('btn-reload');
    const simulateErrorBtn = document.getElementById('btn-simulate-error');

    // فعال‌سازی وضعیت در حال بارگذاری («در حال بارگذاری...»)
    loadingBox.hidden = false;
    errorBox.hidden = true;
    tableWrapper.hidden = true;
    reloadBtn.disabled = true;
    simulateErrorBtn.disabled = true;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`خطای HTTP از سمت سرور (کد وضعیت: ${response.status})`);
        }

        const users = await response.json();
        renderUsersTable(users);
        tableWrapper.hidden = false;
    } catch (error) {
        console.error('خطای مدیریت‌شده در بلوک try/catch:', error);
        errorMessageEl.textContent = `امکان دریافت لیست کاربران وجود ندارد (${error.message}). لطفاً اتصال اینترنت را بررسی کرده و دوباره تلاش کنید.`;
        errorBox.hidden = false;
    } finally {
        // پایان وضعیت بارگذاری در هر دو حالت موفقیت یا خطا
        loadingBox.hidden = true;
        reloadBtn.disabled = false;
        simulateErrorBtn.disabled = false;
    }
};

/**
 * راه‌اندازی رویدادهای تمرین ۲
 */
const initExerciseTwo = () => {
    const reloadBtn = document.getElementById('btn-reload');
    const simulateErrorBtn = document.getElementById('btn-simulate-error');
    const retryBtn = document.getElementById('btn-retry');

    reloadBtn.addEventListener('click', () => loadUsersFromApi(USERS_API_URL));
    retryBtn.addEventListener('click', () => loadUsersFromApi(USERS_API_URL));
    simulateErrorBtn.addEventListener('click', () => loadUsersFromApi(BROKEN_API_URL));

    // اجرای اولیه به محض بارگذاری صفحه
    loadUsersFromApi(USERS_API_URL);
};

// اجرای هر دو تمرین پس از آماده شدن DOM
document.addEventListener('DOMContentLoaded', () => {
    initExerciseOne();
    initExerciseTwo();
});
