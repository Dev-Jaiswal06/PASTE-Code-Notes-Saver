# 📋 PASTE - Code & Notes Saver

A modern and responsive web application to create, save, edit, search, and manage code snippets or notes with a clean user interface. Built using **React**, **Redux Toolkit**, **Tailwind CSS**, and **Vite**.

---

## 🌐 Live Demo

🔗 https://paste-code-notes-saver.vercel.app/


## ✨ Features

- 📝 Create and edit code snippets & notes
- 🔍 Instant search by title
- 📋 Copy paste content to clipboard
- 🔗 Share paste links
- 🌙 Dark / Light mode
- 💾 Local Storage persistence
- 📱 Fully responsive design
- ⚡ Fast performance with Vite

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| React 19 | Frontend |
| Redux Toolkit | State Management |
| React Router v7 | Routing |
| Tailwind CSS v4 | Styling |
| Vite | Build Tool |
| React Hot Toast | Notifications |

---

## 🚀 Installation

Clone the repository

```bash
git clone https://github.com/Dev-Jaiswal06/PASTE-Code-Notes-Saver.git
```

Go into the project folder

```bash
cd PASTE-Code-Notes-Saver
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```


## 📂 Project Structure

```
src/
├── Components/
│   ├── Navbar.jsx      — Navigation bar with theme toggle
│   ├── Home.jsx        — Create / Edit paste page
│   ├── Paste.jsx       — List all pastes with search & actions
│   └── ViewPaste.jsx   — Full paste detail view
├── redux/
│   └── pasteSlice.js   — Redux slice (add, update, remove, reset)
├── store.js            — Redux store config
├── App.jsx             — Routing setup
├── main.jsx            — Entry point
└── index.css           — Tailwind + CSS variables (light/dark)
```

---

## 🎯 Future Improvements

- User Authentication
- Cloud Storage
- Markdown Support
- Syntax Highlighting
- Categories & Tags
- Export as PDF
- AI-powered Code Explanation

---

## 👨‍💻 Author

**Dev Jaiswal**

- GitHub: https://github.com/Dev-Jaiswal06

---

## ⭐ Support

If you like this project, don't forget to **⭐ Star** the repository!
