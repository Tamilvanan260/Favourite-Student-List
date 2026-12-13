# 🎮 Favourite Student List — Squad Roster Edition

> *"Assemble your student party, recruit new players, search the roster, and lock in your Favourite Squad!"*

A responsive **React** application built with **React Router DOM** and **Context API** (`useContext`, `useState`) for managing a student roster and curating a Favourite Students list with instant UI updates.

---

## 🕹️ Features

- **⚔️ Student Roster (`/`)** — Displays all students dynamically using `map()` with their Name and Roll No.
- **🧙 Add New Student (`AddStudent`)** — Recruit new students into the roster with validation for empty inputs and duplicate Roll Numbers.
- **🔍 Live Search** — Filter students in real time by **Name** or **Roll No**.
- **⭐ Add to Favourite & Duplicate Lock** — Draft students into your favourites squad; drafted students automatically lock (`Added to Favourite`) to prevent duplicates.
- **🗑️ Delete Student** — Remove a student from the main roster (and automatically clean them from favourites).
- **🛡️ Favourite Squad Page (`/favourite`)** — View saved favourites with individual **Remove Favourite** buttons, a **Clear All Favourites** action, and an empty-state message (`No favourite students added yet.`).
- **🎯 Live Navbar Counter (`Navbar`)** — Displays the current favourite count (`View Favourite (N)`) and navigates smoothly without page reloads using `<Link>`.
- **📱 Responsive Layout** — Desktop and mobile-friendly CSS styling.

---

## 🧰 Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React (`^19.3.1`)** | Functional components & hooks (`useState`, `useContext`) |
| **React Router DOM (`^7.18.7`)** | Client-side routing (`/` and `/favourite`) with `<Link>` |
| **Context API** | Global state sharing (`StudentContext`) across pages & components |
| **CSS3** | Custom layout, button states, and mobile media queries (`App.css`) |

---

## 🗺️ Project Structure

```text
favourite-student-list/
├── public/
├── src/
│   ├── components/
│   │   ├── AddStudent.js        # Add student form + validation
│   │   └── Navbar.js            # Top navigation bar + live favourite count
│   ├── context/
│   │   └── StudentContext.js    # Global students & favourites state
│   ├── pages/
│   │   ├── StudentList.js       # Main roster, search, favourite & delete actions
│   │   └── FavouriteStudents.js # Saved favourites list + remove & clear all
│   ├── App.js                   # Router setup & StudentProvider wrapper
│   ├── App.css                  # Styling & responsive rules
│   └── index.js                 # App entry point
└── package.json
```

---

## 🚀 Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Tamilvanan260/Favourite-Student-List.git
   cd Favourite-Student-List
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Available Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Runs the app in development mode |
| `npm test` | Launches the test runner |
| `npm run build` | Builds the production bundle into `build/` |