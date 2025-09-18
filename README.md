# React To-Do App with Context API & Local Storage

This is a feature-rich To-Do list application built to showcase modern React development practices. It provides a clean, responsive interface for managing daily tasks, with all data saved directly in your browser.

<!-- You can add a screenshot of your app here! -->
![Project Screenshot](screenshot.jpg)

## ✨ Features

-   **Full CRUD Functionality:** Create, Read, Update, and Delete your to-do items.
-   **In-Place Editing:** Click the edit icon to modify a task directly in the list.
-   **Toggle Completion:** Mark tasks as complete or incomplete with a simple checkbox. The UI updates to reflect the status (e.g., strikethrough text).
-   **Persistent Storage:** Your to-do list is saved in the browser's `localStorage`, so your tasks will be there when you return.
-   **Responsive Design:** A clean and modern UI that works on all screen sizes, built with Tailwind CSS.

## 🚀 Tech Stack & Concepts

This project is a practical demonstration of the following technologies and concepts:

-   **React:** For building the user interface with functional components.
-   **Vite:** A next-generation, fast frontend build tool.
-   **React Hooks:** Extensive use of `useState`, `useEffect`, and `useContext` for managing component state and side effects.
-   **Context API:** Used for global state management, providing a centralized store for the to-do list that can be accessed by any component without "prop drilling".
-   **Local Storage API:** To save and retrieve the user's to-do items, ensuring data persistence across browser sessions.
-   **Tailwind CSS:** For utility-first styling and rapid UI development.

## 🔧 Getting Started

### Prerequisites

Make sure you have Node.js (which includes npm) installed on your machine.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd YOUR_REPOSITORY_NAME
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## 🧠 Project Structure & Logic

The core logic resides in `App.jsx`, where the state for the `todos` array is managed. All state manipulation functions (`addToDo`, `updateToDo`, `deleteToDo`, `toggleToDo`) are defined here.

These functions and the state are then passed down to the entire component tree using a `Todoprovider` created with the Context API. This allows components like `ToDoForm` and `TodoItem` to access and modify the global state without passing props through multiple levels.

The `useEffect` hook is used to synchronize the `todos` state with the browser's `localStorage`:
-   One `useEffect` retrieves the stored todos from `localStorage` when the component first mounts.
-   Another `useEffect` watches for any changes in the `todos` state and saves the updated array to `localStorage`.

This setup creates a robust, self-contained, and scalable front-end application.
