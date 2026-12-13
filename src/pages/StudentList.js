import { useState, useContext } from "react";
import StudentContext from "../context/StudentContext";
import AddStudent from "../components/AddStudent";

function StudentList() {
    const { addStudent, setAddStudent, favourites, setFavourites } = useContext(StudentContext);
    const [search, setSearch] = useState("");

    const addFavourite = (student) => {
        const alreadyExists = favourites.some(
            (item) => item.id === student.id
        );

        if (!alreadyExists) {
            setFavourites([...favourites, student]);
        }
    };

    //Delete Favourites
    const deleteStudent = (id) => {
        setAddStudent(addStudent.filter((item) => item.id !== id));
        setFavourites(favourites.filter((item) => item.id !== id));
    };

    //Search
    const filteredStudents = addStudent.filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.rollNo.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="student-list-page">
            <h1>Student List</h1>
            <p className="page-description">
                Select students to add them to your favourites list.
            </p>

            <AddStudent />

            <div className="search-box">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by student name or roll no..."
                />
            </div>

            <div className="student-container">
                {filteredStudents.map((item) => (
                    <div className="student-row" key={item.id}>
                        <div className="student-info">
                            <h3>{item.name}</h3>
                            <p className="rollno">Roll No: {item.rollNo}</p>
                        </div>

                        <div className="row-actions">
                            <button
                                onClick={() => addFavourite(item)}
                                disabled={favourites.some(
                                    (fav) => fav.id === item.id
                                )}
                            >
                                {favourites.some((fav) => fav.id === item.id)
                                    ? "Added to Favourite"
                                    : "Add to Favourite"}
                            </button>
                            <button className="delete-btn" onClick={() => deleteStudent(item.id)}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default StudentList;