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





