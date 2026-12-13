import { Routes, Route,BrowserRouter } from "react-router-dom";
import { StudentProvider } from "./context/StudentContext";


import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

import "./App.css";
import Navbar from "./components/Navbar";



function App() {

  return (
    <BrowserRouter>
      <StudentProvider>
        <div>

          <Navbar />   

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