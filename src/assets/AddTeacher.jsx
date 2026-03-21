import { useState ,useEffect } from "react";
import { useContext } from "react";
import { TeachersContext } from './Context/TeachersContext';
import axios from "axios";
const AddTeacher = ({getteachers}) => {



const [TeacherNewList , SetTeacherNewList] = useState({
first_name :"",
last_name:"",
address:"",
phone_number:"",
course_id:"",
date_of_birth:"",
gender:"",
bio:"",
is_principle:0,
})
const {TeachersList , SetTeachersList ,ShowTAdd , SetShowTAdd ,EditTMode , SetEditTMode ,EditingTeacher , SetEdittingTeacher} = useContext(TeachersContext)

 const resetForm = () => {
  SetTeacherNewList({
  first_name :"",
last_name:"",
address:"",
phone_number:"",
course_id:"",
date_of_birth:"",
gender:"",
bio:"",
is_principle:"",

  })
SetEditTMode(false);
  SetEdittingTeacher(null);}
useEffect(() => {
if(ShowTAdd){
    if(EditTMode && EditingTeacher){
        SetTeacherNewList(EditingTeacher)
    }else{
        resetForm()
    }
}

  }, [ShowTAdd]);


function handelClickButton(h)
{
h.preventDefault()
 
    if (EditTMode) {
           const token = "14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"

 axios.patch(`http://127.0.0.1:8000/api/admins/teachers/${TeacherNewList.id}`, {
first_name :TeacherNewList.first_name,
last_name:TeacherNewList.last_name,
address:TeacherNewList.address,
phone_number:TeacherNewList.phone_number,
// course:TeacherNewList.course || { id: null, name: "No Course" },
course_id:TeacherNewList.course_id,
date_of_birth:TeacherNewList.date_of_birth,
gender:TeacherNewList.gender,
bio:TeacherNewList.bio

    }, {
      headers: {
        Authorization: `Bearer ${token}`,
  Accept: "application/json"

      },
    })
//     .then((response)=>{

// console.log("this is the data after Editing" , response.data)
//   const updatedTeachers = response.data.student || TeacherNewList
//   SetTeachersList(prev => prev.map(t => Number(t.id) === Number(updatedTeachers.id) ? updatedTeachers : t))


//       // const updatedList = TeachersList.map((t) =>
//       //   t.id === TeacherNewList.id ? TeacherNewList : t
//       // )
//       // SetTeachersList(updatedList)
//       SetEditTMode(false)
//       SetEdittingTeacher(null)
     
//       resetForm()

//     }).catch((error)=>{
// console.log("this is the error" , error)
//     })
       .then(() => {
         resetForm()
          SetShowTAdd(false)
         
getteachers()
        })
        .catch((error) => {
          console.error("Edit error:", error);
        })
 } else{
const newTodo = {

first_name:TeacherNewList.first_name,
last_name:TeacherNewList.last_name,
course_id:TeacherNewList.course_id,
date_of_birth : TeacherNewList.date_of_birth,
address: TeacherNewList.address,
phone_number: TeacherNewList.phone_number,
bio: TeacherNewList.bio,
// created_at: "2025-11-10T20:01:12.000000Z",
// updated_at: "2025-11-10T20:01:12.000000Z",
is_principle:0,
gender : TeacherNewList.gender,

}
const token =  "14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"

axios.post("http://127.0.0.1:8000/api/admins/teachers" ,newTodo , {headers:{
  Authorization: `Bearer ${token}`,
  Accept: "application/json"

// .then((response)=>{
// const created = response.data.student
// if(created){
// SetStudentList(prev =>{
//         const updated = [...prev , created].sort((a,b)=> Number(a.id) - Number(b.id))
// return updated 
// })
// }else{
// getstudent()
// }
// console.log(response.data.student)
// resetForm()
// SetShowAdd(false)
// }).catch(error=>{
// console.error(error)
// alert("Add failed There is No Student ADD")
// })

}}).then((response)=>{
  const created = response.data.teacher
  if(created){
    SetTeachersList(prev =>{
        const updated = [...prev , created].sort((a,b)=> Number(a.id) - Number(b.id))
return updated 
})
  }else{
    getteachers()
  }
  resetForm()
  SetShowTAdd(false)
}).catch(error=>{
  console.error(error)
  alert("Add Failed There is No Teacher Add")
})
// const updateList = [...TeachersList , newTodo].sort((a,b)=> a.id - b.id)
// SetTeachersList(updateList)
// localStorage.setItem("Teachers" , JSON.stringify(updateList))
// console.log("the list edit from the child")
// SetShowTAdd(false)
//   resetForm()
  
 }
}
function CloseAdd(){
resetForm()
  SetShowTAdd(false)
}



const isFormValid = () => {
  return (
    TeacherNewList.first_name &&
    TeacherNewList.last_name &&
    TeacherNewList.address &&
    TeacherNewList.phone_number&&

    TeacherNewList.date_of_birth &&
    TeacherNewList.course_id &&
    TeacherNewList.gender&&
    TeacherNewList.bio
  )
}

let Editbtn = `bg-blue-400 w-[40%] text-[20px] font-medium my-20 rounded-xl hover:bg-blue-600 hover:scale-110 duration-200 mb-2 cursor-pointer`


let btnclass1 = `bg-green-400 w-[40%] text-[20px] font-medium my-10 rounded-xl hover:bg-green-600 hover:scale-110 duration-200 mb-2 cursor-pointer`

let btnclass2 = ` bg-gray-200 w-[40%] text-[20px]  font-medium mt-10  rounded-xl mb-2`


let btnclass 

if(EditTMode){
btnclass = Editbtn
}else if (isFormValid()){
    btnclass = btnclass1
 }else 
    btnclass=btnclass2


if(!ShowTAdd) return null










    return ( <>
  <div className="fixed inset-0 bg-[#00000079] flex justify-center items-center z-50 overflow-hidden">
<div className="w-[600px] bg-gray-400 pl-5 pr-5  rounded-xl shadow-xl shadow-gray-900">
    <div className="
    w-100% flex justify-center items-center mt-2">
       <h1 className="text-[23px] font-medium">Add Teacher</h1>
       </div>
    <form className="flex flex-col mt-3">
     
<label className="text-[15px] font-medium mb-1.5">Teacher Name :</label>
<input type="text" 
value={TeacherNewList.first_name}
onChange={(event)=>{
SetTeacherNewList({...TeacherNewList , first_name:event.target.value})
}}
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7"/>




<label className="text-[15px] font-medium mb-1.5">Last Name :</label>
<input type="text"
value={
    TeacherNewList.last_name
}
onChange={(event)=>{
    SetTeacherNewList({...TeacherNewList,last_name:event.target.value})
}}
className="bg-white rounded-lg border-none focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7" />



<label className="text-[15px] font-medium mb-1.5">Address :</label>
<input type="text"
className="bg-white rounded-lg border-none  focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 " 

value={TeacherNewList.address}
onChange={(event)=>{
SetTeacherNewList({...TeacherNewList , address :event.target.value})

}}
/>

<label className="text-[15px] font-medium mb-1.5">Bio :</label>
<input type="text" 
value={TeacherNewList.bio}
onChange={(event)=>{
SetTeacherNewList({...TeacherNewList , bio:event.target.value})
}}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>


<label className="text-[15px] font-medium mb-1.5">Phone number:</label>
<input type="number" 
value={TeacherNewList.phone_number}
onChange={(event)=>{
SetTeacherNewList({...TeacherNewList , phone_number:event.target.value})
}}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>



<label className="text-[15px] font-medium mb-1.5">Birthday :</label>
<input type="date"
value={TeacherNewList.date_of_birth}
onChange={(event)=>{
    SetTeacherNewList({...TeacherNewList,date_of_birth:event.target.value})
}}
className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>




<label className="mb-1.5 text-[15px] font-medium">Gender :</label>
<div className="flex flex-row ml-5">


<label className="mr-4 ">Male</label>
<input type="radio" className="scale-150" required value="male" checked={TeacherNewList.gender=='male'}
onChange={(event)=>{
SetTeacherNewList({...TeacherNewList, gender:event.target.value})
}}
>
</input>


<label className="mr-4 ml-4">Female</label>
<input type="radio" className="scale-150" required value="female" checked={TeacherNewList.gender=='female'}
onChange={(event)=>{
    SetTeacherNewList({...TeacherNewList,gender:event.target.value})
}}
></input>

</div>

<label className="mt-3 text-[15px] font-medium mb-1.5">Course :</label>
<select className="bg-border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none h-7"
value={TeacherNewList.course_id ?? ""}
 onChange={(e) => {
    const value = e.target.value

    SetTeacherNewList({
      ...TeacherNewList,
      course_id: value === "" ? null : Number(value),
    })
  }}
>
    <option value="">null</option>
    <option value="1">arabic</option>
     <option value="2">english</option>
      <option value="3">maths</option>
       <option value="4">science</option>
        <option value="5">geography</option>
         <option value="6">french</option>
          <option value="7">history</option>
           <option value="8">chemistry</option>
            <option value="9">philosophy</option>
             <option value="10">religion</option>
</select>



<div className="w-[100%] flex flex-col justify-center items-center ">

<button 
disabled={!isFormValid()}
onClick={handelClickButton}
className={btnclass}


>{EditTMode ? "Edit" : "Add"}</button>
<button 
onClick={CloseAdd}
className="bg-red-400 w-[40%] text-[20px] font-medium  rounded-xl hover:bg-red-600 hover:scale-110 duration-200 cursor-pointer mb-12">close</button>
</div>
    </form>
</div>

    </div>
    </> )
}
 
export default AddTeacher;




 