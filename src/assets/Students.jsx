import AddStudent from './AddStudents';
import { useLocation } from "react-router-dom"
import StudentComp from "./StudentComponent";
import { useContext ,useEffect} from 'react';
import { StudentsCotext } from './Context/StudentsContext';
import axios from 'axios';
// import { useState } from 'react';
const Students = () => {
    const {StudentList,SetStudentList,SetShowAdd , ShowAdd ,SetEditMode,EditMode} = useContext(StudentsCotext)
const role = localStorage.getItem("role")
const query = new URLSearchParams(useLocation().search)
  const grade = query.get("grade")
const grade_id =query.get("grade_id")
 

    const GetStudents = ()=>{
const token="14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"
   axios.get("http://127.0.0.1:8000/api/admins/students", {
  headers: {
    Authorization: `Bearer ${token}`
  }
})

.then((response) => {
  console.log("this is the first all student" ,  response.data.students)
  console.log( "The grade Id is " , grade_id)
  const AllStudents = response.data.students
  const StudentAfterFilter = AllStudents.filter(e=>{
 return  e.section_id == grade
  })
  SetStudentList(StudentAfterFilter)
})
.catch((error) => {
  console.error(error)
});
  }

  
const Studentjsx = StudentList.map((t)=>{
    return < StudentComp key={t.id} student={t}
    />







})
function handelShowClick(){
    if(ShowAdd == false){
SetShowAdd(true)
    }


}

  useEffect(() => {
GetStudents()
  },[])
 
  //  useEffect(()=>{
  //   console.log("this si the first render")
  //   const StorageStudents = JSON.parse(localStorage.getItem("students"))
  //   if (StorageStudents && Array.isArray(StorageStudents)) {
  //   SetStudentList(StorageStudents)
  // }
  // },[])


  
      // {role === "admin" && (
      //   <button>Add Section</button>
      // )}


    return (
    
    <div className="min-h-screen min-w-screen bg-white">

        <div className="min-w-screen h-20 bg-white flex justify-between">
            
            <h1 className="font-medium text-[20px] ml-10 mt-3">Students List</h1>
{role === "admin" && (
            <div className="flex flex-row w-40 h-10 bg-green-400 justify-center items-center gap-3 
            rounded transition hover:bg-green-700 hover:scale-110 duration-400 mt-4 mr-10 cursor-pointer" >
            <button className="cursor-pointer" onClick={()=>{
                handelShowClick()
            }}>Add Student </button>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
             <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
</svg>
</div>
)}
        </div>

  <table className="table-auto border-collapse border border-gray-300 w-full text-center">
        <thead>
          <tr className="bg-gray-200">
                  
                  
            <th className="border border-gray-300   px-4 py-2">Student Name</th>
            <th className="border border-gray-300 px-4 py-2">Father Name</th>
               <th className="border border-gray-300 px-4 py-2">Last Name</th>
                <th className="border border-gray-300 px-4 py-2">Address</th>
                 <th className="border border-gray-300 px-4 py-2">Bio</th>
                  <th className="border border-gray-300 px-4 py-2">Phone Number</th>
                  {/* <th className="border border-gray-300 px-4 py-2">Justified Absence</th>
                  <th className="border border-gray-300 px-4 py-2">UnJustified Absence</th> */}
            {/* <th className="border border-gray-300 px-4 py-2">Class</th> */}
            <th className="border border-gray-300 px-4 py-2">Birthday</th>
            <th className="border border-gray-300 px-4 py-2">Gender</th>
           {role == "admin" && ( <th className="border border-gray-300 px-4 py-2">Edit</th> )}
    {role == "admin" && (  <th className="border border-gray-300 px-4 py-2">Remove</th> )}
    

          </tr>
        </thead>
        <tbody>
    

{Studentjsx}
         
        </tbody>
      </table>
<AddStudent getstudent={GetStudents} grade={grade} grade_id={grade_id}/>


        </div>      
);
}
 
export default Students;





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

