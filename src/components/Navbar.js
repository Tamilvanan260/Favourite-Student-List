import { useContext } from "react";
import { Link } from "react-router-dom";

import StudentContext from "../context/StudentContext";

function Navbar() {
    const { favourites } = useContext(StudentContext);
    return (
        <nav>
            <Link to="/">Student List</Link>
            <Link to="/" className="fav-1">Home</Link>
            <span className="fav-2">Favourite List</span>
            <Link className="fav" to="/favourite">
                View Favourite ({favourites.length})
            </Link>
        </nav>
    );
}

export default Navbar;