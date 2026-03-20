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
             {/* <td className="border border-gray-300 px-4 py-2">{student.DaysOfJustifiedAbsence}</td>
             <td className="border border-gray-300 px-4 py-2">{student.DaysOfUnjustifiedAbsence}</td> */}
             {/* <td className="border border-gray-300 px-4 py-2">{student. grade_id}</td> */}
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























// import axios from "axios";
// import FirstStudent from "./Firststudent";
// import { useState } from "react";
// import { useEffect } from "react";
// const Token = () => {
// const [EditingStudent , SetEditingStudent] = useState({
// name:"",
// address:"",
// id:"",
// })
//     const [firstStudentGender , SetFirstStudentGender] = useState("")
// const [AllStudent , SetAllStudent] =useState([]) 
//   useEffect(() => {
// GetStudents()
//   },[])

//   const GetStudents = ()=>{
// const token="4|8FVidNeRRlORc7dTBP9mAW9381XMUxl9eaffANCs"
//    axios.get("http://127.0.0.1:8000/api/admins/students", {
//   headers: {
//     Authorization: `Bearer ${token}`
//   }
// })

// .then((response) => {
//   console.log(response.data);
//   console.log(response.data.students)
//   SetAllStudent(response.data.students)
//    console.log(response.data.students[0].gender);
//    console.log(response.data.students[0]);
//    const FirstStudent = response.data.students[0].gender
//    SetFirstStudentGender(FirstStudent)
// })
// .catch((error) => {
//   console.error(error);
// });
//   }
//    console.log("This is th all students " , AllStudent)
//  function handelEditStudentList() {
//   const token = "4|8FVidNeRRlORc7dTBP9mAW9381XMUxl9eaffANCs"

//   const newStudent = {
//       guardian_id: "1",
//     grade_id: "1",
//     section_id: "2",
//     first_name: "hamzah",
//     middle_name: "loai",
//     last_name: "hammad",
//     date_of_birth: "2001-12-30",
//     address: "latakia",
//     phone_number: "0951814259",
//     bio: "asdfghjkl",
//     gender: "male",
//     type: "basic",
//     username: "hamzah65717hammad",
//     password: "ha23844ha"
//   };

//   axios.post("http://127.0.0.1:8000/api/admins/students", newStudent, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//       Accept: "application/json"
//     }
//   })
//   .then((response) => {
//     console.log("Student Added:", response.data);
//     alert("Student added successfully!");
//     GetStudents()
//   })
//   .catch((error) => {
//     if (error.response) {
//       console.log("Status:", error.response.status);
//       console.log("Data:", error.response.data);
//     } else {
//       console.error(error);
//     }
//   });

//    }

//    const handelDeleteStudent = ()=>{
// const token = "4|8FVidNeRRlORc7dTBP9mAW9381XMUxl9eaffANCs"
// axios.delete("http://127.0.0.1:8000/api/admins/students/126" ,
    
// { headers: { Authorization: `Bearer ${token}` } })
// .then((response)=>{
//     console.log( "the response of deleting a student",response.data)
// GetStudents()
// })
// .catch((error) => {
//     console.error("The error Of deleting student", error);
//   })
//    }



//    const handelPatchSTudent = ()=>{
//     const token = "4|8FVidNeRRlORc7dTBP9mAW9381XMUxl9eaffANCs"
// const body = {
//     first_name : "hamada",
//     address :"Arpil",

// } 

// axios.patch("http://127.0.0.1:8000/api/admins/students/123",body , 
//     {headers:{Authorization: `Bearer ${token}`,   Accept: "application/json"}})
//     .then((response)=>{
//         console.log("this is the list after editing",response.data)
//     GetStudents()    
//     }).catch((error) => {
//     console.error("The error Of deleting student", error);
//   })
// }

// const handelFormEdit = ()=>{
//  const token = "4|8FVidNeRRlORc7dTBP9mAW9381XMUxl9eaffANCs"
//  const data = {
//    first_name : EditingStudent.name,
//     address :EditingStudent.address,
//  }
// axios.patch(`http://127.0.0.1:8000/api/admins/students/${EditingStudent.id}`, data , 
//     {headers:{Authorization: `Bearer ${token}`,  
//      Accept: "application/json"}})
//      .then((response)=>{
//         console.log("this is the List after Editing" , response.data)
//         GetStudents()
//      }).catch((error)=>{
//         console.log("this is the error of Editing List",error)
//      })
// SetEditingStudent({
//     name:"",
//     address:"",
//     id:""
// })


// }
//     return (
//          <div className="min-h-screen min-w-screen bg-gray-400">

// <div className="min-h-screen bg-green-400">

// <h1>

// {firstStudentGender ? `Gender: ${firstStudentGender}` : "Loading..."}</h1>


// <table className="table-auto border-collapse border border-gray-300 w-full text-center">
//         <thead>

//           <tr className="bg-gray-200">
//                   <th className="border border-gray-300 px-4 py-2">Grade</th> 
//                   <th className="border border-gray-300 px-4 py-2">Name</th>      
//                   <th className="border border-gray-300   px-4 py-2">Middle Name</th>
//                   <th className="border border-gray-300 px-4 py-2">Address</th>
//                   <th className="border border-gray-300 px-4 py-2">Phone Number</th>
//                   <th className="border border-gray-300 px-4 py-2">Birth</th>
//                   <th className="border border-gray-300 px-4 py-2">Gender</th>

//           </tr>
//         </thead>
//         <tbody>

//             {AllStudent.map((student) => (
//                 student.grade_id == 1 &&(
//               <tr key={student.id} className="bg-gray-100">
//                 <td className="border border-gray-300 px-4 py-2">{student.grade_id}</td>
//                 <td className="border border-gray-300 px-4 py-2">{student.first_name}</td>
//                 <td className="border border-gray-300 px-4 py-2">{student.middle_name}</td>
//                 <td className="border border-gray-300 px-4 py-2">{student.address}</td>
//                 <td className="border border-gray-300 px-4 py-2">{student.phone_number}</td>
//                 <td className="border border-gray-300 px-4 py-2">{student.date_of_birth}</td>
//                 <td className="border border-gray-300 px-4 py-2">{student.gender}</td>
//               </tr>
//                 )
//             ))}
//             {AllStudent.map((student) => (
//                 student.grade_id == 2 &&(
//               <tr key={student.id} className="bg-gray-300">
//                 <td className="border border-black px-4 py-2">{student.grade_id}</td>
//                 <td className="border border-black  px-4 py-2">{student.first_name}</td>
//                 <td className="border  border-black px-4 py-2">{student.middle_name}</td>
//                 <td className="border  border-black px-4 py-2">{student.address}</td>
//                 <td className="border  border-black px-4 py-2">{student.phone_number}</td>
//                 <td className="border  border-black px-4 py-2">{student.date_of_birth}</td>
//                 <td className="border  border-black px-4 py-2">{student.gender}</td>
//               </tr>
//                 )
//             ))}
// {AllStudent.map((student)=>{
//     return(
//      <tr key={student.id} className="bg-gray-600">
//                 <td className="border border-black px-4 py-2">{student.grade_id}</td>
//                 <td className="border border-black  px-4 py-2">{student.first_name}</td>
//                 <td className="border  border-black px-4 py-2">{student.middle_name}</td>
//                 <td className="border  border-black px-4 py-2">{student.address}</td>
//                 <td className="border  border-black px-4 py-2">{student.phone_number}</td>
//                 <td className="border  border-black px-4 py-2">{student.date_of_birth}</td>
//                 <td className="border  border-black px-4 py-2">{student.gender}</td>
//               </tr>)
// })}


         
//         </tbody>
//       </table>

// <div className="flex  justify-center items-center">
//     <button className="bg-amber-400 w-20 rounded-2xl hover:scale-110 duration-150 cursor-pointer" 
//     onClick={handelEditStudentList}>Submit</button>
//     <button className="bg-red-400 w-20 rounded-2xl hover:scale-110 duration-150 cursor-pointer" 
//     onClick={handelDeleteStudent}>Delete</button>

//       <button className="bg-fuchsia-300 w-20 rounded-2xl hover:scale-110 duration-150 cursor-pointer" 
//     onClick={handelPatchSTudent}>Update</button>
// </div>


// </div>
// <div className="w-full bg-gray-300 flex justify-center items-center">

// <div className="w-96">
//     <form>
// <label>Name:</label>
// <input type="text"  className="w-full rounded-2xl h-9 bg-white"
// value={EditingStudent.name}
// onChange={(event)=>{
//     SetEditingStudent({...EditingStudent,name:event.target.value})
// }}
// />
// <label>address</label>
// <input type="text"  className="w-full rounded-2xl h-9 bg-white"
// value={EditingStudent.address}
// onChange={(event)=>{
// SetEditingStudent({...EditingStudent,address:event.target.value
// })
// }}
// />
// <label>id:</label>
// <input type="text"  className="w-full rounded-2xl h-9 bg-white"
// value={EditingStudent.id}
// onChange={(event)=>{
//     SetEditingStudent({...EditingStudent,id:event.target.value})
// }}
// />

//     </form>

//     <div className="w-full flex justify-center items-center mt-4">
//     <button className="bg-blue-400 rounded-2xl w-14 " 
//     onClick={handelFormEdit}
//     >Editing</button>
//     </div>

// </div>


// </div>

//     </div> );
// }
 
// export default Token;






