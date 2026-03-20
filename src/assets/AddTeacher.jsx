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



// const CourseMap = {
// null:null,
// arabic:1,
// english:2,
// maths:3,
// science:4,
// geography:5,
// french:6,
// history:7,
// chemistry:8,
// philosophy:9,
// religion:10,
// }



{/* <label className="mt-3 text-[15px] font-medium mb-1.5">Class:</label>
<select className="bg-border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none h-7"
value={TeacherNewList.course_id}
onChange={(event)=>{
SetTeacherNewList({...TeacherNewList,course_id:event.target.value , 
course: {
      ...TeacherNewList.course,
      name: event.target.value
    }
})

}}
>
    <option>Choses Class</option>
    <option>4TH grade</option>
     <option>5TH grade</option>
      <option>6TH grade</option>
</select> */}



// 0
// : 
// address
// : 
// "38721 Nick Plains\nMckennaton, IL 16046"
// bio
// : 
// "Voluptatibus molestias quaerat et tempora similique. Beatae corrupti et incidunt illum hic. Cupiditate vel iste vitae tempora qui minus. Voluptatem quae qui adipisci nobis aut non itaque."
// course
// : 
// {id: 1, name: 'arabic'}
// course_id
// : 
// 1
// created_at
// : 
// "2025-11-10T20:01:12.000000Z"
// date_of_birth
// : 
// "2007-06-01"
// first_name
// : 
// "Anita"
// gender
// : 
// "male"
// id
// : 
// 1
// image_url
// : 
// "https://i.pravatar.cc/150?u=kpfeffer"
// is_principle
// : 
// 0
// last_name
// : 
// "Jast"
// phone_number
// : 
// "0948654101"
// updated_at
// : 
// "2025-11-10T20:01:12.000000Z"
// username
// : 
// "kpfeffer"
// [[Prototype]]
// : 
// Object
// 1
// : 
// address
// : 
// "10552 Louvenia Roads\nBartolettifort, LA 33084"
// bio
// : 
// "Enim cumque iure qui placeat. Consequuntur sed possimus ab. Doloremque consequatur voluptatem quis quas consequatur ea. Similique eum illo blanditiis."
// course
// : 
// {id: 2, name: 'english'}
// course_id
// : 
// 2
// created_at
// : 
// "2025-11-10T20:01:12.000000Z"
// date_of_birth
// : 
// "1996-04-06"
// first_name
// : 
// "Taya"
// gender
// : 
// "female"
// id
// : 
// 2
// image_url
// : 
// "https://i.pravatar.cc/150?u=ernser.gladys"
// is_principle
// : 
// 0
// last_name
// : 
// "Miller"
// phone_number
// : 
// "0940880604"
// updated_at
// : 
// "2025-11-10T20:01:12.000000Z"
// username
// : 
// "ernser.gladys"
// [[Prototype]]
// : 
// Object
// 2
// : 
// {id: 3, course_id: 3, username: 'angela70', first_name: 'Allan', last_name: 'McKenzie', …}
// 3
// : 
// {id: 4, course_id: 4, username: 'olson.hassan', first_name: 'Humberto', last_name: 'Bode', …}
// 4
// : 
// {id: 5, course_id: 5, username: 'mueller.madilyn', first_name: 'Amiya', last_name: 'Barrows', …}
// 5
// : 
// {id: 6, course_id: 6, username: 'kuvalis.terry', first_name: 'Corene', last_name: 'Reynolds', …}
// 6
// : 
// {id: 7, course_id: 7, username: 'brooke51', first_name: 'Jalen', last_name: 'Emmerich', …}
// 7
// : 
// {id: 8, course_id: 8, username: 'jairo.kuhic', first_name: 'Eli', last_name: 'Graham', …}
// 8
// : 
// {id: 9, course_id: 9, username: 'tromp.kale', first_name: 'Arnulfo', last_name: 'Brakus', …}
// 9
// : 
// {id: 10, course_id: 10, username: 'heathcote.jaquelin', first_name: 'Anibal', last_name: 'McGlynn', …}
// 10
// : 
// address
// : 
// "77290 Ewald Centers\nDachchester, NC 67577-0312"
// bio
// : 
// "Necessitatibus excepturi enim ut inventore aut et aut. Aliquam ad sint nostrum. Minima dolores ut dicta praesentium sit enim placeat."
// course
// : 
// null
// course_id
// : 
// null
// created_at
// : 
// "2025-11-10T20:01:12.000000Z"
// date_of_birth
// : 
// "2025-08-25"
// first_name
// : 
// "Fleta"
// gender
// : 
// "female"
// id
// : 
// 11
// image_url
// : 
// "https://i.pravatar.cc/150?u=alta.ohara"
// is_principle
// : 
// 1
// last_name
// : 
// "Raynor"
// phone_number
// : 
// "0958806079"
// updated_at
// : 
// "2025-11-10T20:01:12.000000Z"
// username
// : 
// "alta.ohara"
// [[Prototype]]
// : 
// Object
// 11
// : 
// {id: 12, course_id: null, username: 'will.armstrong', first_name: 'Eleanora', last_name: 'DuBuque', …}
// 12
// : 
// {id: 13, course_id: null, username: 'cathrine.sporer', first_name: 'Aylin', last_name: 'Swift', …}
// 13
// : 
// {id: 14, course_id: null, username: 'gino.fritsch', first_name: 'Elbert', last_name: 'Yundt', …}
// 14
// : 
// {id: 15, course_id: null, username: 'jaquelin50', first_name: 'Jennifer', last_name: 'Smith', …}
// 15
// : 
// {id: 16, course_id: 6, username: 'obayism', first_name: 'obay', last_name: 'ismail', …}
// 16
// : 
// {id: 17, course_id: 1, username: 'majdham', first_name: 'majd', last_name: 'hammad', …}