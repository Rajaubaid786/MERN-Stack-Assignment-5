# 🌐 Public API Data Viewer

> A React JS application that fetches and displays live user data from a public API using Axios.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

---

## ✨ Features

- 🔄 **Live API Data** — Fetches real user data from JSONPlaceholder API
- ⏳ **Loading State** — Animated spinner while data is being fetched
- ❌ **Error Handling** — Graceful error message with retry button
- 👤 **User Cards** — Clean card layout with avatar, email and city
- 🔽 **Expandable Details** — Toggle company, website and phone info
- 🔃 **Refresh Button** — Re-fetch data anytime

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| React JS | Frontend framework |
| Axios | HTTP requests / API calls |
| useEffect Hook | Lifecycle & side effects |
| useState Hook | State management |
| CSS3 | Glassmorphism + Terminal styling |

---

## 📁 Project Structure

src/
├── components/
│   ├── UserCard.jsx    # Individual user card with toggle
│   └── UserList.jsx    # Grid of all user cards
├── App.jsx             # Main component with API logic
├── App.css             # Glassmorphism dark theme
└── index.js            # Entry point

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/Rajaubaid786/MERN-Stack-Assignment-5.git

# Go into the project
cd MERN-Stack-Assignment-5

# Install dependencies
npm install

# Start the app
npm start
```

---

## 🌍 API Used

**JSONPlaceholder** — Free fake REST API for testing

GET https://jsonplaceholder.typicode.com/users

---

## 💡 Key Concepts

- `useEffect` with empty `[]` — runs API call once on mount
- `async/await` — clean asynchronous code
- `try/catch/finally` — error handling + loading control
- Conditional rendering — show loader, error, or data based on state

---

## 👨‍💻 Author

Raja Ubaid
