import { Routes, Route, Link } from "react-router-dom";
import { StudentProvider } from "./context/StudentContext";

import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

import { BrowserRouter } from "react-router-dom";

import "./App.css";
  


function App() {

  return (
    <BrowserRouter>
      <StudentProvider>
        <div>
          <nav>
            <Link to="/">Student List</Link>
            <Link to="/" className="fav-1">Home</Link>
            <span className="fav-2">Favourite List</span>
            <Link className="fav" to="/favourite">View Favourite</Link>
          </nav>
          
          <Routes>
            <Route path="/" element={<StudentList />} />
            <Route path="/favourite" element={<FavouriteStudents />} />
          </Routes>
        </div>

      </StudentProvider>
    </BrowserRouter>

  )


}

export default App;