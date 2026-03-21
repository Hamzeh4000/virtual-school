import { useContext } from "react";
import { TeachersContext } from './Context/TeachersContext';
import { useState } from "react";
import axios from "axios";
const TecherComp = ({Teacher}) => {

const {TeachersList , SetTeachersList ,ShowTAdd , SetShowTAdd ,EditTMode , SetEditTMode ,EditingTeacher , SetEdittingTeacher} = useContext(TeachersContext)

const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

const role = localStorage.getItem("role")
function handelEditTeacher(){
SetEdittingTeacher(Teacher)
SetEditTMode(true)
SetShowTAdd(true)
}



function handeldelete(TeacherId){

  if (isDeleting) return

  const token="14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"

  setIsDeleting(true)
  axios.delete(`http://127.0.0.1:8000/api/admins/teachers/${TeacherId}`
    ,{headers:{
 Authorization: `Bearer ${token}`
  }})
  .then((response)=>{
    console.log("this is the data after deleting",response.data.teachers)
    const idN = Number(TeacherId)
 const updatedList = TeachersList.filter((t) => t.id !== idN)
    SetTeachersList(updatedList)
   setIsConfirmOpen(false)
  })
  .catch((error) => {
    console.log(" Error deleting Teachers ", error)
  })
    .finally(() => {
        setIsDeleting(false);
      })
}
// SetTeachersList(updatedList)
// localStorage.setItem("Teachers",JSON.stringify(updatedList))


//{role === "admin" && (

   
  const  gh = Teacher.gender
 const classes = gh === "female" ?  "bg-fuchsia-200" : "bg-green-200"
    return ( 
    <>
<tr className={classes}>
             {/* <td className="border border-gray-300 px-4 py-2 w-32">{Teacher.id}</td> */}
             <td className="border border-gray-300 px-4 py-2">{Teacher.first_name}</td>
             <td className="border border-gray-300 px-4 py-2">{Teacher.last_name}</td>
             <td className="border border-gray-300 px-4 py-2">{Teacher.address}</td>
                     <td className="border border-gray-300 px-4 py-2">{Teacher.bio}</td>
             <td className="border border-gray-300 px-4 py-2">{Teacher.phone_number}</td>
             <td className="border border-gray-300 px-4 py-2">{Teacher?.course?.name || "No Course"}</td>
             <td className="border border-gray-300 px-4 py-2">{Teacher.date_of_birth}</td>
             <td className="border border-gray-300 px-4 py-2">{Teacher.gender}</td>
          {role === "admin" && (   <td className="border border-gray-300 px-4 py-2">   <button 
             className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition hover:scale-110 cursor-pointer"
             onClick={handelEditTeacher}
             >
             Edit
             </button></td>)}
        {role === "admin" && (     <td className="border border-gray-300 px-4 py-2">   <button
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
            <h3 className="text-lg font-semibold mb-2">Delete a teacher</h3>
            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to delete <strong>{Teacher.first_name} {Teacher.middle_name}</strong>?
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
                  handeldelete(Teacher.id)}}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
          )}
    </>
    );
}
 
export default TecherComp;


