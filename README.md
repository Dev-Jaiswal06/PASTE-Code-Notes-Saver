# 📋 PASTE - Code & Notes Saver

A React app to save, manage, and share code snippets and notes effortlessly. Built with React 19, Redux Toolkit, Tailwind CSS v4, and Vite 8.

## ✨ Features

- **Create & Edit** — Write notes or code snippets with a clean editor
- **Dark / Light Mode** — Toggle themes with persistent preference
- **Search** — Filter pastes by title instantly
- **Copy & Share** — Copy content or shareable link to clipboard
- **Persistent Storage** — All pastes saved in browser localStorage
- **Responsive** — Works on desktop and mobile

## 🚀 Getting Started

### Prerequisites
- Node.js 18+

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 🗂️ Project Structure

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

## 🧰 Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI Framework |
| Redux Toolkit | State Management |
| React Router v7 | Client-side Routing |
| Tailwind CSS v4 | Styling |
| Vite 8 | Build Tool |
| react-hot-toast | Notifications |

## 📄 License

MIT
