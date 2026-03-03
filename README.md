# 📝 Redux ToDo Application

A ToDo Application built with **React** and **Redux Toolkit** to demonstrate global state management using Redux.

This project implements task creation, filtering, and editing while managing all application state centrally through Redux.

---

## 🚀 Project Objective

The goal of this project was to:

* Practice using **Redux for global state management**
* Structure a React application using feature-based architecture
* Implement task operations including add, filter, and edit

---

## ✅ Features Implemented

* Add new tasks
* Toggle tasks as Done / Not Done
* Filter tasks by:

  * All
  * Done
  * Not Done
* Edit existing tasks
* Global state management using Redux Toolkit

---

## 🧠 Core Concepts Demonstrated

* Redux Store configuration
* Redux Slice creation using `createSlice`
* Action dispatching with `useDispatch`
* State selection using `useSelector`
* Immutable state updates via Redux Toolkit (Immer)
* Separation of UI and state logic

---

## 🗂️ Project Structure

```
src/
│
├── app/
│   └── store.js
│
├── features/
│   └── tasks/
│       └── tasksSlice.js
│
├── components/
│   ├── AddTask.jsx
│   ├── ListTask.jsx
│   └── Task.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🧾 Task Data Model

Each task follows this structure:

```javascript
{
  id: string,
  description: string,
  isDone: boolean
}
```

---

## 🔁 Redux Architecture Overview

### Store

Configured using `configureStore` from Redux Toolkit.

### Slice

`tasksSlice.js` manages:

* Task list (`items`)
* Current filter (`filter`)

Reducers implemented:

* `addTask`
* `toggleTask`
* `editTask`
* `setFilter`

### React-Redux Hooks

* `useDispatch()` → dispatch actions
* `useSelector()` → read global state

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone <your-repository-url>
```

### 2️⃣ Navigate to Project

```bash
cd todo-redux
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Run Development Server

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

## 🎯 How It Works

1. User adds a new task.
2. Redux generates a unique `id` and stores the task globally.
3. ListTask reads tasks using `useSelector`.
4. Task component allows toggling and editing.
5. Filter buttons update global filter state.
6. UI updates automatically based on Redux state.

---

## 🛠 Technologies Used

* React
* Redux Toolkit
* React-Redux
* Vite
* JavaScript (ES6+)

---

## 📌 Checkpoint Requirements Fulfilled

* AddTask component ✔
* ListTask component ✔
* Task component ✔
* Task attributes: id, description, isDone ✔
* Add new todo ✔
* Filter by done/not ✔
* Edit a task ✔
* Redux global state management ✔

---

## 🔮 Possible Enhancements

* Delete task functionality
* Persist tasks using localStorage
* Drag-and-drop reordering
* UI styling improvements
* Unit testing for reducers
* TypeScript integration

---

## 👨‍💻 Author
EZEKIEL FOLARIN

Built as part of a React + Redux learning checkpoint to practice structured state management in modern frontend applications.
