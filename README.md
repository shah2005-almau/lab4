# Lab 04 — Event Handling & Reusable Components


## Lab 4.1 — RegistrationForm

Реализована форма регистрации с обработкой событий.

Функциональность:
- Три поля: name, email, age
- Controlled components (value + onChange)
- Валидация:
  - Name: обязательное, минимум 2 символа
  - Email: обязательное, корректный формат
  - Age: обязательное, число ≥ 18
- Ошибки отображаются под каждым полем
- Используется e.preventDefault() для предотвращения перезагрузки страницы
- При успешной валидации выводится сообщение "Registration successful!"

Использованы:
- useState
- onChange
- onSubmit
- Synthetic Event

---

## Lab 4.2 — Refactoring ArticleManager

Реализовано управление статьями и рефакторинг монолитного компонента.

Компоненты:

1. ArticleManager  
   - Управляет состоянием массива статей  
   - Передаёт данные и обработчики через props  

2. AddArticle  
   - Форма добавления статьи  
   - Получает props: title, summary, onChangeTitle, onChangeSummary, onClickAdd  

3. ArticleList  
   - Отображает список статей  

4. ArticleItem  
   - Отображает одну статью  
   - Использует useState для локального состояния раскрытия (isOpened)  
   - Toggle логика находится внутри ArticleItem  

Результат рефакторинга:
- Убрана монолитная структура
- Компоненты стали переиспользуемыми
- Toggle состояние перенесено в дочерний компонент

---

## Запуск проекта

В каждой папке:

```bash
npm install
npm run dev
