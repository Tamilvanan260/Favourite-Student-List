import StudentContext from "../context/StudentContext";
import { useState, useContext } from "react";

function AddStudent() {
    const { addStudent, setAddStudent } = useContext(StudentContext)

    const [ename, setEname] = useState("")
    const [erollno, setErollno] = useState("")
    const [error, setError] = useState("");


    function handleChangeName(evt) {
        setEname(evt.target.value)
        if (error) setError("");

    }

    function handleChangeRollno(evt) {
        setErollno(evt.target.value)
        if (error) setError("");

    }

    function updateArr() {
        if (!ename.trim() || !erollno.trim()) {
            setError("Please enter both Student Name and Roll No.");
            return;
        }

        const alreadyExists = addStudent.some(
            (s) => s.rollNo.toLowerCase() === erollno.trim().toLowerCase()
        );
        if (alreadyExists) {
            setError("This Roll No already exists!");
            return;
        }
        setAddStudent([...addStudent,
        {
            id: addStudent.length + 1,
            name: ename.trim(),
            rollNo: erollno.trim()
        }])
        setEname("")
        setErollno("")
    }


    return (
        <div className="addstudent">
            <h1>Add Student</h1>
            <div className="input">
                <input value={ename} onChange={handleChangeName} placeholder="Student Name"></input>
                <input value={erollno} onChange={handleChangeRollno} placeholder="Student Roll No"></input>
                <button onClick={updateArr} type="submit">Add Student</button>
            </div>

            {error && <p className="error-msg">{error}</p>}

        </div>
    )
}
export default AddStudent;