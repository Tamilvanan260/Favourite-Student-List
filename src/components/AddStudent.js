import StudentContext from "../context/StudentContext";
import { useState, useContext } from "react";

function AddStudent() {
    const { addStudent, setAddStudent } = useContext(StudentContext)

    const [ename, setEname] = useState("")
    const [erollno, setErollno] = useState("")


    function handleChangeName(evt) {
        setEname(evt.target.value)

    }

    function handleChangeRollno(evt) {
        setErollno(evt.target.value)

    }

    function updateArr() {
        if (!ename.trim() || !erollno.trim()) {
            return;
        }
        setAddStudent([...addStudent,
        {
            id: addStudent.length+1,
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

        </div>
    )
}
export default AddStudent;