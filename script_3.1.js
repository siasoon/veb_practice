// ===== Получение элементов =====
const titleInput = document.getElementById('artifact-title');
const categoryInput = document.getElementById('artifact-category');
const imageInput = document.getElementById('artifact-image');
const addBtn = document.getElementById('add-btn');
const gallery = document.getElementById('gallery');
const categoriesDiv = document.getElementById('categories');
const countSpan = document.getElementById('count');
const banner = document.getElementById('banner');
const themeBtn = document.getElementById('themeBtn');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const closeModal = document.getElementById('closeModal');

// ===== Состояние =====
let count = 0;
let categoryList = [];

// ===== Добавление артефакта =====
addBtn.addEventListener('click', () => {
  // Проверка на пустые поля
  if (!titleInput.value || !categoryInput.value || !imageInput.value) {
    banner.classList.remove('hidden');
    return;
  }
  banner.classList.add('hidden');

  // Сохраняем данные
  const title = titleInput.value;
  const category = categoryInput.value;
  const image = imageInput.value;

  // Создание карточки
  const card = document.createElement('div');
  card.classList.add('card');

  // ВАЖНО: добавили в разметку кнопки delete/fav (как в вашем примере-проекте)
  card.innerHTML = `
    <img src="${image}" alt="${title}">
    <div>${title}</div>
    <div>${category}</div>

    <div class="card-buttons">
      <button type="button" class="fav-btn">Избранное</button>
      <button type="button" class="delete-btn">Удалить</button>
    </div>
  `;

  gallery.appendChild(card);

  // ===== Счётчик =====
  count++;
  countSpan.textContent = count;

  // ===== Категории =====
  if (!categoryList.includes(category)) {
    categoryList.push(category);

    const btn = document.createElement('button');
    btn.textContent = category;
    btn.classList.add('category-btn');

    btn.addEventListener('click', () => {
      document.querySelectorAll('.card').forEach(c => {
        c.style.display = c.textContent.includes(category) ? 'block' : 'none';
      });
    });

    categoriesDiv.appendChild(btn);
  }

  // ===== Модальное окно =====
  card.addEventListener('click', () => {
    modalImg.src = image;
    modalTitle.textContent = title;
    modalCategory.textContent = category;
    modal.classList.remove('hidden');
  });

  // ===== Удаление (по вашему шаблону) =====
  const deleteBtn = card.querySelector('.delete-btn');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // чтобы клик по кнопке не открывал модалку
    card.remove();

    // чтобы счетчик оставался корректным
    count--;
    countSpan.textContent = count;
  });

  // ===== Избранное (по вашему шаблону) =====
  const favBtn = card.querySelector('.fav-btn');
  favBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // чтобы клик по кнопке не открывал модалку

    if (card.classList.contains('favorite')) {
      // убрать класс
      card.classList.remove('favorite');
    } else {
      // добавить класс
      card.classList.add('favorite');
    }
  });

  // Очистка инпутов
  titleInput.value = '';
  categoryInput.value = '';
  imageInput.value = '';
});

// ===== Закрытие модалки =====
closeModal.addEventListener('click', () => {
  modal.classList.add('hidden');
});

// ===== Закрытие по клику вне окна =====
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});

// ===== Переключение темы =====
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
});
