import { useContext } from "react";
import StudentContext from "../context/StudentContext";


function FavouriteStudents() {
    const { favourites, setFavourites } = useContext(StudentContext);

    const removeFavourite = (id) => {
        setFavourites(
            favourites.filter((item) => item.id !== id)
        );
    };

    return (

        <div className="student-list-page">
            <h1>Favourite Students</h1>
            <p className="page-description">
                Your selected favourite students.
            </p>
            
            {favourites.length > 0 && (
                <button className="clear-btn" onClick={() => setFavourites([])}>
                    Clear All Favourites
                </button>
            )}

            <div className="student-container">
                {favourites.length === 0 ? (
                    <p>No favourite students added yet.</p>
                ) : (
                    favourites.map((item) => (
                        <div className="student-row" key={item.id}>
                            <div className="student-info">
                                <h3>{item.name}</h3>
                                <p className="rollno">Roll No: {item.rollNo}</p>
                            </div>

                            <button
                                className="remove-btn"
                                onClick={() => removeFavourite(item.id)}
                            >
                                Remove Favourite
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>

    );
}

export default FavouriteStudents;