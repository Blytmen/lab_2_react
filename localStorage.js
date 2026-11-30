const systemData = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    cookiesEnabled: navigator.cookieEnabled
};

localStorage.setItem('systemInfo', JSON.stringify(systemData));
console.log("Дані успішно збережено у localStorage!");

const savedData = localStorage.getItem('systemInfo');

if (savedData) {
    const data = JSON.parse(savedData);

    const footer = document.querySelector('footer');

    if (footer) {
        const infoBlock = document.createElement('div');
        infoBlock.style.marginTop = '10px';
        infoBlock.style.fontSize = '12px';
        infoBlock.style.color = '#555';

        infoBlock.innerHTML = `
            <p><strong>Системна інформація з localStorage:</strong></p>
            <p>ОС/Браузер: ${data.userAgent}</p>
            <p>Платформа: ${data.platform}</p>
        `;

        footer.appendChild(infoBlock);
    }
}

async function fetchComments() {
    const variantId = 12;
    const url = `https://jsonplaceholder.typicode.com/posts/${variantId}/comments`;

    try {
        const response = await fetch(url);

        const comments = await response.json();

        const container = document.getElementById('comments-container');

        container.innerHTML = '';

        comments.forEach(comment => {
            const card = document.createElement('div');
            card.style.border = '1px solid #ddd';
            card.style.margin = '10px 0';
            card.style.padding = '15px';
            card.style.borderRadius = '8px';
            card.style.backgroundColor = '#f9f9f9';

            card.innerHTML = `
                <h4 style="margin-top: 0;">${comment.name}</h4>
                <p style="color: #666; font-size: 0.9em;">Email: ${comment.email}</p>
                <p>${comment.body}</p>
            `;

            container.appendChild(card);
        });
    } catch (error) {
        console.error('Помилка при отриманні даних:', error);
        document.getElementById('comments-container').innerHTML =
            '<p style="color: red;">Не вдалося завантажити відгуки.</p>';
    }
}

fetchComments();

const modal = document.getElementById('feedbackModal');
const form = document.getElementById('feedbackForm');

// показати модалку через 1 хвилину
setTimeout(() => { modal.style.display = 'block'; }, 3000);

// закрити по хрестику і по кліку на темний фон
document.querySelector('.close-btn').onclick = () => { modal.style.display = 'none'; };
modal.onclick = e => { if (e.target === modal) modal.style.display = 'none'; };

// відправка на Formspree без переходу на іншу сторінку
form.addEventListener('submit', async e => {
  e.preventDefault();
  const r = await fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { Accept: 'application/json' }
  });
  if (r.ok) {
    alert('Дякуємо! Повідомлення відправлено.');
    form.reset();
    modal.style.display = 'none';
  } else {
    alert('Помилка відправки, спробуйте ще раз.');
  }
});


document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("feedbackModal");
    const closeBtn = document.querySelector(".close-btn");

    // Відкриття вікна при завантаженні сторінки
    modal.classList.add("active");

    // Закриття кнопкою X
    closeBtn.addEventListener("click", function () {
        modal.classList.remove("active");
    });

    // Закриття при натисканні на затемнений фон
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });

    // Закриття клавішею Escape
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            modal.classList.remove("active");
        }
    });

});

function initTheme() {
  const themeBtn = document.getElementById('theme-toggle');  // кнопка переключения темы
  const body = document.body;

  const now = new Date();
  const hours = now.getHours();  // текущий час

  // Если сейчас с 7 утра до 21:00 — включаем светлую тему
  if (hours >= 7 && hours < 21) {
    body.classList.add('light-theme');
  } else {
    // Иначе (ночь) — тёмную тему
    body.classList.add('dark-theme');
  }

  // Обработчик клика по кнопке
  themeBtn.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
      // Если сейчас светлая — меняем на тёмную
      body.classList.replace('light-theme', 'dark-theme');
    } else {
      // Если тёмная — меняем на светлую
      body.classList.replace('dark-theme', 'light-theme');
    }
  });
}

initTheme();  // запускаем функцию