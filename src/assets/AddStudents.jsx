import { useState ,useEffect } from "react";
import { useContext } from "react";
import { StudentsCotext } from "./Context/StudentsContext";
import axios from "axios";
const AddStudent = ({getstudent,grade,grade_id}) => {
   console.log( "The section Id is ",grade)
   console.log( "The grade Id is " , grade_id)
const [StudentNewList , SetStudentNewList] = useState({
first_name :"",
last_name:"",
middle_name:"",
address:"",
phone_number:"",
date_of_birth:"",
grade_id :grade_id,
gender:"",
bio:"",
section_id: grade,
})

const {StudentList , SetStudentList ,SetEditMode ,EditMode , SetShowAdd , ShowAdd ,EditingStudent , SetEdittingStudent} = useContext(StudentsCotext)

 const resetForm = () => {
  SetStudentNewList({
  first_name :"",
middle_name:"",
last_name:"",
address:"",
phone_number:"",
section_id: grade,
date_of_birth:"",
grade_id :grade_id,
gender:"",
bio:"",
  })
SetEditMode(false)
SetEdittingStudent(null)
}
useEffect(() => {
if(ShowAdd){
    if(EditMode && EditingStudent){
        SetStudentNewList(EditingStudent)
    }else{
        resetForm()
    }
}

  }, [ShowAdd]);









function handelClickButton(h)
{
h.preventDefault()

    if (EditMode) {
       const token = "14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"

 axios.patch(`http://127.0.0.1:8000/api/admins/students/${StudentNewList.id}`, {
      first_name: StudentNewList.first_name,
      middle_name: StudentNewList.middle_name,
      last_name:StudentNewList.last_name,
      date_of_birth: StudentNewList.date_of_birth,
      address: StudentNewList.address,
      phone_number: StudentNewList.phone_number,
      gender: StudentNewList.gender,
      grade_id: StudentNewList.grade_id,
      bio:StudentNewList.bio,
      section_id:StudentNewList.section_id
    }, {
      headers: {
        Authorization: `Bearer ${token}`,
  Accept: "application/json"

      },
    }).then((response)=>{

console.log("this is the data after Editing" , response.data)
  const updatedStudent = response.data.student || StudentNewList

               SetStudentList(prev => prev.map(t => Number(t.id) === Number(updatedStudent.id) ? updatedStudent : t))
         
   
 
        SetEditMode(false)
    
        SetEdittingStudent(null)
    resetForm()
    SetShowAdd(false)
    })
    .catch((error)=>{
console.log("this is the error" , error)
    })
    
    
 } else{
SetEditMode(false)
SetEdittingStudent(null)
const newTodo = {
first_name:StudentNewList.first_name,
middle_name:StudentNewList.middle_name,
last_name: StudentNewList.last_name,
date_of_birth : StudentNewList.date_of_birth,
address: StudentNewList.address,
phone_number: StudentNewList.phone_number,
gender : StudentNewList.gender,
grade_id :StudentNewList.grade_id ,
 section_id: grade,
  bio: StudentNewList.bio,
   type:"basic" ,
      username: "hamzah65717hammad",
guardian_id: "1"
}
const token =  "14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"

axios.post("http://127.0.0.1:8000/api/admins/students" ,newTodo , {headers:{
  Authorization: `Bearer ${token}`,
  Accept: "application/json"
}}).then((response)=>{
const created = response.data.student
if(created){
SetStudentList(prev =>{
        const updated = [...prev , created].sort((a,b)=> Number(a.id) - Number(b.id))
return updated 
})

}else{

getstudent()

}
console.log(response.data.student)
resetForm()
SetShowAdd(false)
}).catch(error=>{
console.error(error)
alert("Add failed There is No Student ADD")

})
 }
}
function CloseAdd(){
  resetForm()
SetShowAdd(false)
}



const isFormValid = () => {
  return (
    StudentNewList.first_name &&
   StudentNewList.middle_name&&
    StudentNewList.address&&
    StudentNewList.phone_number&&
   StudentNewList.date_of_birth &&
    StudentNewList.gender&&
    StudentNewList.last_name
  
  );
};

let Editbtn = `bg-blue-400 w-[40%] text-[20px] font-medium my-20 rounded-xl hover:bg-blue-600 hover:scale-110 duration-200 mb-2 cursor-pointer`


let btnclass1 = `bg-green-400 w-[40%] text-[20px] font-medium my-20 rounded-xl hover:bg-green-600 hover:scale-110 duration-200 mb-2 cursor-pointer`

let btnclass2 = ` bg-gray-200 w-[40%] text-[20px]  font-medium mt-20  rounded-xl mb-2`


let btnclass 

if(EditMode){
btnclass = Editbtn
}else if (isFormValid()){
    btnclass = btnclass1
 }else 
    btnclass=btnclass2


if(!ShowAdd) return null


    return ( <>
  
    <div className="fixed inset-0 bg-[#00000079] flex justify-center items-center z-50 overflow-hidden">
<div className="w-[600px] bg-gray-400 pl-5 pr-5  rounded-xl shadow-xl shadow-gray-900 mt-10">
    <div className="
    w-100% flex justify-center items-center mt-2">
       <h1 className="text-[23px] font-medium">Add Student</h1>
       </div>
    <form className="flex flex-col mt-3">
     
<label className="text-[15px] font-medium mb-1.5">Student Name :</label>
<input type="text" 
value={StudentNewList.first_name}
onChange={(event)=>{
SetStudentNewList({...StudentNewList , first_name:event.target.value})
}}
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7"/>




<label className="text-[15px] font-medium mb-1.5">Father Name :</label>
<input type="text"
value={
    StudentNewList.middle_name
}
onChange={(event)=>{
    SetStudentNewList({...StudentNewList,middle_name:event.target.value})
}}
className="bg-white rounded-lg border-none focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7" />


<label className="text-[15px] font-medium mb-1.5">Last Name :</label>
<input type="text"
value={
    StudentNewList.last_name
}
onChange={(event)=>{
    SetStudentNewList({...StudentNewList,last_name:event.target.value})
}}
className="bg-white rounded-lg border-none focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7" />

<label className="text-[15px] font-medium mb-1.5">Address :</label>
<input type="text"
className="bg-white rounded-lg border-none  focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 " 

value={StudentNewList.address}
onChange={(event)=>{
SetStudentNewList({...StudentNewList , address :event.target.value})

}}
/>

<label className="text-[15px] font-medium mb-1.5">Bio :</label>
<input type="text" 
value={StudentNewList.bio}
onChange={(event)=>{
SetStudentNewList({...StudentNewList , bio:event.target.value})
}}

// className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>


// <label className="text-[15px] font-medium mb-1.5">class Number :</label>
// <input type="number" 
// value={StudentNewList.grade_id}
// onChange={(event)=>{
// SetStudentNewList({...StudentNewList , grade_id:event.target.value})
// }}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>


<label className="text-[15px] font-medium mb-1.5">Phone number:</label>
<input type="number" 
value={StudentNewList.phone_number}
onChange={(event)=>{
SetStudentNewList({...StudentNewList , phone_number:event.target.value})
}}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>




<label className="text-[15px] font-medium mb-1.5">Birthday :</label>
<input type="date"
value={StudentNewList.date_of_birth}
onChange={(event)=>{
    SetStudentNewList({...StudentNewList,date_of_birth:event.target.value})
}}
className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>



<label className="mb-1.5 text-[15px] font-medium">Gender :</label>
<div className="flex flex-row ml-5">


<label className="mr-4 ">Male</label>
<input type="radio" className="scale-150" required value="male" checked={StudentNewList.gender=='male'}
onChange={(event)=>{
SetStudentNewList({...StudentNewList, gender:event.target.value})
}}
>
</input>


<label className="mr-4 ml-4">Female</label>
<input type="radio" className="scale-150" required value="female" checked={StudentNewList.gender=='female'}
onChange={(event)=>{
    SetStudentNewList({...StudentNewList,gender:event.target.value})
}}
></input>

</div>


<div className="w-[100%] flex flex-col justify-center items-center ">

<button 
disabled={!isFormValid()}
onClick={handelClickButton}
className={btnclass}


>{EditMode ? "Edit" : "Add"}</button>
<button 
onClick={CloseAdd}
className="bg-red-400 w-[40%] text-[20px] font-medium  rounded-xl hover:bg-red-600 hover:scale-110 duration-200 cursor-pointer mb-12">close</button>
</div>
    </form>
</div>

    </div>
    </> )
}
 
export default AddStudent;






{/* <label className="text-[15px] font-medium mb-1.5">Days of justified absence:</label>
<input type="number" 
value={StudentNewList.DaysOfJustifiedAbsence}
onChange={(event)=>{
SetStudentNewList({...StudentNewList , DaysOfJustifiedAbsence:event.target.value})
}}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>

<label className="text-[15px] font-medium mb-1.5">Days of unjustified absence:</label>
<input type="number" 
value={StudentNewList.DaysOfUnjustifiedAbsence}
onChange={(event)=>{
SetStudentNewList({...StudentNewList , DaysOfUnjustifiedAbsence:event.target.value})
}}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/> */}




{/* <label className="mt-3 text-[15px] font-medium mb-1.5">Class:</label>
<select className="bg-border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none h-7"
value={StudentNewList.ClassNumber}
onChange={(event)=>{
SetStudentNewList({...StudentNewList,ClassNumber:event.target.value})

}}
>
    <option>Choses Class</option>
    <option>4TH grade</option>
     <option>5TH grade</option>
      <option>6TH grade</option>
</select> */}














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