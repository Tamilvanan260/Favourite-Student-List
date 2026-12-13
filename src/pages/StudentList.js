import { useContext } from "react";
import StudentContext from "../context/StudentContext";
import AddStudent from "../components/AddStudent";

function StudentList() {
    const { addStudent, favourites, setFavourites } = useContext(StudentContext);

    const addFavourite = (student) => {

        const alreadyExists = favourites.some(
            (item) => item.id === student.id
        );

        if (!alreadyExists) {
            setFavourites([...favourites, student]);
        }

    };

    return (

        <div className="student-list-page">
            <h1>Student List</h1>
            <p className="page-description">
                Select students to add them to your favourites list.
            </p>

            <AddStudent />

            <div className="student-container">
                {addStudent.map((item) => (
                    <div className="student-row" key={item.id}>
                        <div className="student-info">
                            <h3>{item.name}</h3>
                            <p className="rollno">Roll No: {item.rollNo}</p>
                        </div>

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
                    </div>
                ))}
            </div>
        </div>

    )
}

export default StudentList;