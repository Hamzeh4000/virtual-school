import { useContext } from "react";
import { StudentsCotext } from "./Context/StudentsContext";
import { useState } from "react";
import axios from "axios";
const StudentComp = ({student}) => {

const {StudentList , SetStudentList , SetShowAdd , ShowAdd ,SetEditMode ,EditMode ,EditingStudent , SetEdittingStudent} = useContext(StudentsCotext)
const role = localStorage.getItem("role")
function handelEditStudent(){
SetEdittingStudent(student)
SetEditMode(true)
SetShowAdd(true)
}
const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

function handeldelete(StudentId){

  if (isDeleting) return

  const token="1|olr2zn1GseV37R8Pe9VVvmd9Id74lVri748QCZCY"

  setIsDeleting(true)
  axios.delete(`http://127.0.0.1:8000/api/admins/students/${StudentId}`,{headers:{
 Authorization: `Bearer ${token}`
  }})
  .then((response)=>{
    console.log("this is the data after deleting",response.data.students)
    const idN = Number(StudentId)
 const updatedList = StudentList.filter((t) => Number(t.id) !== idN)
    SetStudentList(updatedList)
   setIsConfirmOpen(false)
  })
  .catch((error) => {
    console.log("Error deleting student:", error)
  })
    .finally(() => {
        setIsDeleting(false);
      })
}




   
  const  gh = student.gender
 const classes = gh === "female" ?  "bg-fuchsia-200" : "bg-green-200"
    return ( 
    <>
<tr className={classes}>
             
             <td className="border border-gray-300 px-4 py-2">{student.first_name}</td>
             <td className="border border-gray-300 px-4 py-2">{student.middle_name}</td>
             <td className="border border-gray-300 px-4 py-2 w-32">{student.last_name}</td>
             <td className="border border-gray-300 px-4 py-2">{student.address}</td>
             <td className="border border-gray-300 px-4 py-2">{student.bio}</td>
             <td className="border border-gray-300 px-4 py-2">{student.phone_number}</td>
             <td className="border border-gray-300 px-4 py-2">{student.date_of_birth}</td>
             <td className="border border-gray-300 px-4 py-2">{student.gender}</td>
             {role === "admin" && (<td className="border border-gray-300 px-4 py-2">   <button 
             className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition hover:scale-110 cursor-pointer"
             onClick={handelEditStudent}

             >
             Edit
             </button></td>)}
               {role === "admin" && ( <td className="border border-gray-300 px-4 py-2">   <button
                 onClick={(e) =>{
                   e.stopPropagation()
                  setIsConfirmOpen(true)}}
             className="bg-red-500 text-white px-3 py-1 rounded
              hover:bg-red-600 transition 
              hover:scale-110  cursor-pointer"
        
              >
             Remove
             </button></td>)}
</tr>
 
 {isConfirmOpen && (
 <div className="fixed inset-0 z-40 flex items-center justify-center">
         
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => { if (!isDeleting) setIsConfirmOpen(false); }}
          ></div>

          
          <div className="relative z-50 w-full max-w-lg bg-white rounded-lg shadow-xl p-6 mx-4">
            <h3 className="text-lg font-semibold mb-2">Delete a student</h3>
            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to delete <strong>{student.first_name} {student.middle_name}</strong>?
            </p>

            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 rounded bg-gray-200"
                onClick={(e) => { 
                   e.stopPropagation()
                  if (!isDeleting) setIsConfirmOpen(false); }}
                disabled={isDeleting}
              >
                Cancel
              </button>

              <button
                className="px-4 py-2 rounded bg-red-600 text-white"
                onClick={(e) =>{
                   e.stopPropagation()
                  handeldelete(student.id)}}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
    )
}
 
export default StudentComp;




















