import { createContext, useState } from "react";

const StudentContext = createContext();

const initialStudents  = [
    { id: 1, rollNo: "101", name: "Saravana Kumar" },
    { id: 2, rollNo: "102", name: "Peter Parker" },
    { id: 3, rollNo: "103", name: "Sowmiya" },
    { id: 4, rollNo: "104", name: "Divya Lakshmi" },
    { id: 5, rollNo: "105", name: "Tharun Dev" },
    { id: 6, rollNo: "106", name: "Saranya Devi" },
];

export function StudentProvider(data) {
    const [addStudent,setAddStudent] = useState(initialStudents)
    
    const [favourites, setFavourites] = useState([]);

    return (
        <StudentContext.Provider
            value={{addStudent,setAddStudent, favourites, setFavourites }}>{data.children}
        </StudentContext.Provider>
    );
}

export default StudentContext;

