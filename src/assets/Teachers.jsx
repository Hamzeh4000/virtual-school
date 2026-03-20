
import axios from 'axios';
import { useContext ,useEffect} from 'react';
import { TeachersContext } from './Context/TeachersContext';
import TecherComp from './TeacherComponent';
import AddTeacher from './AddTeacher';

const Teachers = () => {

const role = localStorage.getItem("role")
    const {TeachersList , SetTeachersList ,ShowTAdd , SetShowTAdd ,EditTMode , SetEditTMode } =useContext(TeachersContext)
  

useEffect(()=>{
    GetTeachers()
},[])

    const GetTeachers = ()=>{
const token="14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"
   axios.get("http://127.0.0.1:8000/api/admins/teachers", {
  headers: {
    Authorization: `Bearer ${token}`
  }
})

.then((response) => {
  console.log("This is The List of Teachers" ,  response.data.teachers)
  SetTeachersList(response.data.teachers)
  console.log("this is The Course " , response.data.teachers[0].course.id)
})
.catch((error) => {
  console.error(error);
});
  }










const TeachersJsx = TeachersList.map((t)=>{
    return < TecherComp key={t.id} Teacher={t}
    />
})
function handelShowClick(){
    if(ShowTAdd == false){
SetShowTAdd(true)
    }


}

 



    return (
    
    <div className="min-h-screen min-w-screen bg-white" onClick={()=>{
        // handelDivclick()
    }}>

     {role === "admin" && (   <div className="min-w-screen h-20 bg-white flex justify-between">
            
            <h1 className="font-medium text-[20px] ml-10 mt-3">Teachers List</h1>

            <div className="flex flex-row w-40 h-10 bg-green-400 justify-center items-center gap-3 
            rounded transition hover:bg-green-700 hover:scale-110 duration-400 mt-4 mr-10 cursor-pointer" >
            <button className="cursor-pointer" onClick={()=>{
                handelShowClick()
            }}>Add Teacher</button>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
             <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
</svg>
</div>
        </div>)}

  <table className="table-auto border-collapse border border-gray-300 w-full text-center">
        <thead>

          <tr className="bg-gray-200">
              
                  <th className="border border-gray-300   px-4 py-2">Teacher Name</th>
                  <th className="border border-gray-300 px-4 py-2">Father Name</th>
                  <th className="border border-gray-300 px-4 py-2">Address</th>
                  <th className="border border-gray-300 px-4 py-2">bio</th>
                  <th className="border border-gray-300 px-4 py-2">Phone Number</th>
                  <th className="border border-gray-300 px-4 py-2">subject</th>
                  <th className="border border-gray-300 px-4 py-2">Birthday</th>
                  <th className="border border-gray-300 px-4 py-2">Gender</th>
           {role === "admin" && (       <th className="border border-gray-300 px-4 py-2">Edit</th>)}
             {role === "admin" && (     <th className="border border-gray-300 px-4 py-2">Remove</th>)}



          

          </tr>
        </thead>
        <tbody>
            





{TeachersJsx}
         
        </tbody>
      </table>
<AddTeacher getteachers = {GetTeachers}/>


        </div>      
);
}
 

    
 
export default Teachers;






             //    "id": 1,
        //  "course_id": 1,
        //  "username": "kpfeffer",
        //  "first_name": "Anita",
        //  "last_name": "Jast",
        //  "address": "38721 Nick Plains\nMckennaton, IL 16046",
        //  "phone_number": "0948654101",
        //  "image_url": "https://i.pravatar.cc/150?u=kpfeffer",
        //  "bio": "Voluptatibus molestias quaerat et tempora similique. Beatae corrupti et incidunt illum hic. Cupiditate vel iste vitae tempora qui minus. Voluptatem quae qui adipisci nobis aut non itaque.",
        //  "date_of_birth": "2007-06-01",
        //  "is_principle": 0,
        //  "gender": "male",
        //  "created_at": "2025-11-10T20:01:12.000000Z",
        //  "updated_at": "2025-11-10T20:01:12.000000Z",
        //  "course": {
        //      "id": 1,
        //      "name": "arabic"
        //  }
















// import AddStudent from './AddStudents';
// import { useLocation } from "react-router-dom"
// import StudentComp from "./StudentComponent";
// import { useContext ,useEffect} from 'react';
// import { StudentsCotext } from './Context/StudentsContext';
// import axios from 'axios';
// // import { useState } from 'react';
// const Students = () => {
//     const {StudentList,SetStudentList,SetShowAdd , ShowAdd ,SetEditMode,EditMode} = useContext(StudentsCotext)

// const query = new URLSearchParams(useLocation().search)
//   const grade = query.get("grade")
// const grade_id =query.get("grade_id")
 

//     const GetStudents = ()=>{
// const token="1|olr2zn1GseV37R8Pe9VVvmd9Id74lVri748QCZCY"
//    axios.get("http://127.0.0.1:8000/api/admins/students", {
//   headers: {
//     Authorization: `Bearer ${token}`
//   }
// })

// .then((response) => {
//   console.log("this is the first all student" ,  response.data.students)
//   console.log( "The grade Id is " , grade_id)
//   const AllStudents = response.data.students
//   const StudentAfterFilter = AllStudents.filter(e=>{
//  return  e.section_id == grade
//   })
//   SetStudentList(StudentAfterFilter)
// })
// .catch((error) => {
//   console.error(error)
// });
//   }

  
// const Studentjsx = StudentList.map((t)=>{
//     return < StudentComp key={t.id} student={t}
//     />







// })
// function handelShowClick(){
//     if(ShowAdd == false){
// SetShowAdd(true)
//     }


// }

//   useEffect(() => {
// GetStudents()
//   },[])
 
//   //  useEffect(()=>{
//   //   console.log("this si the first render")
//   //   const StorageStudents = JSON.parse(localStorage.getItem("students"))
//   //   if (StorageStudents && Array.isArray(StorageStudents)) {
//   //   SetStudentList(StorageStudents)
//   // }
//   // },[])
//     return (
    
//     <div className="min-h-screen min-w-screen bg-white">

//         <div className="min-w-screen h-20 bg-white flex justify-between">
            
//             <h1 className="font-medium text-[20px] ml-10 mt-3">Students List</h1>

//             <div className="flex flex-row w-40 h-10 bg-green-400 justify-center items-center gap-3 
//             rounded transition hover:bg-green-700 hover:scale-110 duration-400 mt-4 mr-10 cursor-pointer" >
//             <button className="cursor-pointer" onClick={()=>{
//                 handelShowClick()
//             }}>Add Student </button>
//             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
//              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
// </svg>
// </div>
//         </div>

//   <table className="table-auto border-collapse border border-gray-300 w-full text-center">
//         <thead>
//           <tr className="bg-gray-200">
                  
                  
//             <th className="border border-gray-300   px-4 py-2">Student Name</th>
//             <th className="border border-gray-300 px-4 py-2">Father Name</th>
//                <th className="border border-gray-300 px-4 py-2">Last Name</th>
//                 <th className="border border-gray-300 px-4 py-2">Address</th>
//                  <th className="border border-gray-300 px-4 py-2">Bio</th>
//                   <th className="border border-gray-300 px-4 py-2">Phone Number</th>
//                   {/* <th className="border border-gray-300 px-4 py-2">Justified Absence</th>
//                   <th className="border border-gray-300 px-4 py-2">UnJustified Absence</th> */}
//             {/* <th className="border border-gray-300 px-4 py-2">Class</th> */}
//             <th className="border border-gray-300 px-4 py-2">Birthday</th>
//             <th className="border border-gray-300 px-4 py-2">Gender</th>
//             <th className="border border-gray-300 px-4 py-2">Edit</th>
//    <th className="border border-gray-300 px-4 py-2">Remove</th>
    

//           </tr>
//         </thead>
//         <tbody>
    

// {Studentjsx}
         
//         </tbody>
//       </table>
// <AddStudent getstudent={GetStudents} grade={grade} grade_id={grade_id}/>


//         </div>      
// );
// }
 
// export default Students;






        //    "id": 1,
        //  "course_id": 1,
        //  "username": "kpfeffer",
        //  "first_name": "Anita",
        //  "last_name": "Jast",
        //  "address": "38721 Nick Plains\nMckennaton, IL 16046",
        //  "phone_number": "0948654101",
        //  "image_url": "https://i.pravatar.cc/150?u=kpfeffer",
        //  "bio": "Voluptatibus molestias quaerat et tempora similique. Beatae corrupti et incidunt illum hic. Cupiditate vel iste vitae tempora qui minus. Voluptatem quae qui adipisci nobis aut non itaque.",
        //  "date_of_birth": "2007-06-01",
        //  "is_principle": 0,
        //  "gender": "male",
        //  "created_at": "2025-11-10T20:01:12.000000Z",
        //  "updated_at": "2025-11-10T20:01:12.000000Z",
        //  "course": {
        //      "id": 1,
        //      "name": "arabic"
        //  }
