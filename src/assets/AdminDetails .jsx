import { PencilIcon } from '@heroicons/react/24/outline'
import Admincomponent2 from './AdminComponent2'
import { useLocation } from 'react-router-dom'
import axios from 'axios';
import { useEffect, useState } from 'react';
const AdminDetails = () => {
  const query = new URLSearchParams(useLocation().search)
  const grade_id = query.get("grade_id")

  useEffect(()=>{

GetStudents()
GetTeachers()
  },[])
const [FirstclassStudent , SetFirstClassStudent] = useState(0)
const [SecondclassStudent , SetSecondClassStudent] = useState(0)
const [TotalTeacher , SetTotalTeacher] = useState(0)
  const GetStudents = ()=>{
const token="14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"
   axios.get("http://127.0.0.1:8000/api/admins/students", {
  headers: {
    Authorization: `Bearer ${token}`
  }
})

.then((response) => {
  console.log("this is the first all student" ,  response.data.students) 

const AllStudent = response.data.students

const First = AllStudent.filter(e => {

if(grade_id==1){
  return e.section_id==1
}
if(grade_id==2){
  return e.section_id==3
}
if(grade_id==3){
  return e.section_id==5
}

})

const Second = AllStudent.filter(e=>{

if(grade_id==1){
  return e.section_id==2
}
if(grade_id==2){
  return e.section_id==4
}
if(grade_id==3){
  return e.section_id==6
}
})
SetFirstClassStudent(First.length)
SetSecondClassStudent(Second.length)


})

}
  // GetStudents()





const GetTeachers = ()=>{
const token="14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"
   axios.get("http://127.0.0.1:8000/api/admins/teachers", {
  headers: {
    Authorization: `Bearer ${token}`
  }
})

.then((response) => {
  console.log("This is The List of Teachers" ,  response.data.teachers)
let total_teacher = response.data.teachers
console.log( "This is the count of teachers",total_teacher.length)

SetTotalTeacher(total_teacher.length)
})
.catch((error) => {
  console.error(error);
});
  }

// GetTeachers()

// const GetTeachers = ()=>{
// const token="14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"
//    axios.get("http://127.0.0.1:8000/api/admins/teachers", {
//   headers: {
//     Authorization: `Bearer ${token}`
//   }
// })

// .then((response) => {
//   console.log("This is The List of Teachers" ,  response.data.teachers)
//   SetTeachersList(response.data.teachers)
//   console.log("this is The Course " , response.data.teachers[0].course.id)
// })
// .catch((error) => {
//   console.error(error);
// });
//   }










  
  
console.log ("the grade id from the detailss is " , grade_id)
let SecondID;
let First_id;
if (grade_id == 1){
  First_id = 1
  SecondID = 2
}else if (grade_id==2){
First_id=3
SecondID = 4
}else {
First_id=5
SecondID=6
}
    return (
<div className="min-h-screen min-w-screen bg-gray-300 border-t border-b border-transparent">
<div className="flex flex-col md:flex-row min-w-screen  justify-evenly items-center min-h-screen pt gap-10 " >
 {/* <Admincomponent2 numberS="38" numberT="7" numberA="2" numberC="Class 4" id="4" />
   <Admincomponent2 numberS="28" numberT="7" numberA="2" numberC="Class 3" id="3"/> */}
     <Admincomponent2 numberS={SecondclassStudent} numberT={TotalTeacher} numberA="0" numberC="Class 2"  id={SecondID} grade_id={grade_id}/>
<Admincomponent2 numberS={FirstclassStudent} numberT={TotalTeacher} numberA="0" numberC="Class 1" id={First_id} grade_id={grade_id} />
 
    
      
    </div>



    </div>
      );
}
 
export default AdminDetails;