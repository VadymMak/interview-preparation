# 📅 Day 1: What does HTML mean?

**Topic:** HTML Basics  
**Category:** Newbie / HTML  
**Time:** 1 hour

---

## 📝 Interview Question

> **"What does HTML mean?"**

---

## 🇷🇺 Объяснение (Russian)

HTML расшифровывается как **HyperText Markup Language** — язык гипертекстовой разметки.

### Разберём по частям:

**HyperText (Гипертекст):**

- Текст, содержащий ссылки на другие документы
- В отличие от обычного текста (книги), можно мгновенно переходить между документами
- Это основа работы веба — связанные между собой страницы

**Markup (Разметка):**

- Использование специальных тегов для обозначения структуры
- Теги говорят браузеру: "это заголовок", "это параграф", "это список"
- Пример: `<h1>Заголовок</h1>`, `<p>Параграф</p>`

**Language (Язык):**

- Набор правил и синтаксиса
- НЕ язык программирования! (нет логики, переменных, циклов)
- Это декларативный язык — описываем ЧТО показать, а не КАК вычислить

### Ключевые моменты:

1. **HTML определяет СТРУКТУРУ** — что является заголовком, что параграфом, где картинка
2. **HTML НЕ определяет внешний вид** — это делает CSS
3. **HTML НЕ добавляет поведение** — это делает JavaScript
4. **Браузер парсит HTML** и создаёт DOM (Document Object Model)

### История:

- Создан Тимом Бернерсом-Ли в 1991 году
- HTML5 — текущая версия (с 2014)
- HTML5 добавил семантические элементы: `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`

---

## 💼 Senior-Level Answer

> **"What does HTML mean?"**

"HTML stands for **HyperText Markup Language**. It's the foundational markup language that defines the structure and semantics of web content.

The **'HyperText'** aspect refers to its ability to create interconnected documents through hyperlinks — this was revolutionary for information organization and is the core principle that makes the web work.

As a **'Markup Language'**, it uses a system of tags to annotate content and tell browsers how to structure the document. It's important to understand that HTML is **declarative, not procedural** — we describe what we want to appear, not how to compute it.

Modern **HTML5** introduced semantic elements like `<header>`, `<nav>`, `<article>`, and `<footer>` that significantly improve:

- **Accessibility** — screen readers understand page structure
- **SEO** — search engines better index content
- **Maintainability** — code is self-documenting

In enterprise applications, proper HTML structure is crucial because it forms the foundation for CSS styling and JavaScript functionality. It also ensures our applications are accessible to all users, including those using assistive technologies."

---

## 🎯 Key Points to Remember

| Point           | Remember                          |
| --------------- | --------------------------------- |
| Full name       | HyperText Markup Language         |
| Type            | Markup language (NOT programming) |
| Purpose         | Structure and semantics           |
| Current version | HTML5                             |
| Creates         | DOM (Document Object Model)       |
| Works with      | CSS (style) + JS (behavior)       |

---

## 💻 Practice Exercises

See file: `day-01-html-meaning.js`

---

## 🔗 External Resources

### Codewars Katas:

- No direct kata for this topic (theory-based)
- Start with: [Grasshopper - Create the rooms](https://www.codewars.com/kata/56a29b237e9e997ff2000048) (8 kyu) — basic JS warm-up

### Further Reading:

- [MDN: HTML basics](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics)
- [JavaScript.info: Browser environment](https://javascript.info/browser-environment)

---

## ✅ Daily Checklist

- [ ] Read and understand Russian explanation
- [ ] Practice saying senior answer out loud (2-3 times)
- [ ] Complete Exercise 1: generateHTMLStructure
- [ ] Complete Exercise 2: parseHTMLTags
- [ ] Complete Exercise 3: validateHTML
- [ ] Complete Codewars kata (optional warm-up)

---

## 🔄 Review Tomorrow

Be ready to answer from memory:

1. What does HTML stand for?
2. Is HTML a programming language? Why not?
3. What is the difference between HTML, CSS, and JavaScript roles?

---

**Next Day:** [Day 2 - What does CSS mean?](day-02-css-meaning.md)
