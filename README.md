# 🎮 Favourite Student List — Squad Roster Edition

> *"Assemble your ultimate student party, recruit new players, and lock in your Favourite Squad!"*

A responsive **React** web app built with **React Router** and **Context API** that lets you manage a roster of students, recruit new members, and build your Favourite Students squad.

---

## 🕹️ Quest Features (What You Can Do)

- **⚔️ Student Roster (`/`)** — View all active students with their Name and Roll No.
- **🧙 Recruit New Player (`AddStudent`)** — Enter a Student Name and Roll No to add new members straight into the live roster (with empty-input protection).
- **⭐ Add to Favourite Squad** — Click **Add to Favourite** to draft a student into your favourites party. Already-drafted players automatically lock (`Added to Favourite`) so there are no duplicate picks.
- **🛡️ Favourite Squad Arena (`/favourite`)** — Inspect your chosen favourite students and drop members anytime with **Remove Favourite**.
- **📱 Responsive HUD** — Clean navbar and card layout tuned for both desktop and mobile screens.

---

## 🧰 Loadout (Tech Stack)

| Gear | Purpose |
| :--- | :--- |
| **React (`^19.3.1`)** | Component-based UI & state hooks (`useState`, `useContext`) |
| **React Router DOM (`^7.18.7`)** | Multi-page navigation (`/` and `/favourite`) |
| **Context API** | Shared global state (`StudentContext`) across pages & components |
| **CSS3** | Custom responsive styling (`App.css`) |

---

## 🗺️ World Map (Project Structure)

```text
favourite-student-list/
├── public/
├── src/
│   ├── components/
│   │   └── AddStudent.js        # Recruit new student form
│   ├── context/
│   │   └── StudentContext.js    # Global roster & favourites state
│   ├── pages/
│   │   ├── StudentList.js       # Main roster arena (/)
│   │   └── FavouriteStudents.js # Saved favourites squad (/favourite)
│   ├── App.js                   # Navbar & route setup
│   └── App.css                  # Styling & mobile responsive rules
└── package.json
```

---

## 🚀 Start Game (Run Locally)

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd favourite-student-list
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Launch dev server**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to play.

---

## 🛠️ Available Commands

| Command | Action |
| :--- | :--- |
| `npm start` | Starts the development server |
| `npm test` | Launches the test runner |
| `npm run build` | Builds the app for production |