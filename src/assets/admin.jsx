import { PencilIcon } from '@heroicons/react/24/outline'
import AdimnComponent from './AdminComponent';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import { useLocation } from "react-router-dom";
import { useEffect } from 'react';
const Admin = () => {

  useEffect(()=>{
    Getcount()
  },[])
const [FirstStudent,SetFirstStudent] = useState(0)
const [SecondtStudent,SetSecondStudent] = useState(0)
const [ThirdStudent,SetThirdStudent] = useState(0)


const [First , SetFirst] = useState(0)
const [Second , SetSecond] = useState(0)
const [Third , Setthird] = useState(0)

const location = useLocation();
  const query = new URLSearchParams(location.search)
  const roleFromURL = query.get("role")
  



   if (roleFromURL) {
    localStorage.setItem("role", roleFromURL)
  }



const Getcount = ()=>{
const token ="18|9SEZvHXzlLiUI03gNtVYPPMEx6RaF7cKmktGz3bX"
 axios.get("http://127.0.0.1:8000/api/admins/grades", {
  headers: {
    Authorization: `Bearer ${token}`
  }
})
.then((response) => {
 console.log("The count of the First grade is" , response.data.grades[0].students_count)
 SetFirst(response.data.grades[0].students_count)
 console.log("The count of the Second grade is" , response.data.grades[1].students_count)
  SetSecond(response.data.grades[1].students_count)
  console.log("The count of the Second grade is" , response.data.grades[2].students_count)
  Setthird(response.data.grades[2].students_count)
})
.catch((error) => {
  console.error(error)
})
  }

// Getcount()


//     const GetStudents = ()=>{
// const token="14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"
//    axios.get("http://127.0.0.1:8000/api/admins/students", {
//   headers: {
//     Authorization: `Bearer ${token}`
//   }
// })

// .then((response) => {
//   console.log("this is the first all student" ,  response.data.students)

//   const AllStudents = response.data.students
 
//   const First = AllStudents.filter(e => e.grade_id == 1)
//   const Second = AllStudents.filter(e => e.grade_id ==2)
//  const Third = AllStudents.filter(e => e.grade_id ==3)
// console.log( "The number of the student in grade one is " ,First.length)
// console.log( "The number of the student in grade tow is " ,Second.length)
// console.log( "The number of the student in grade three is " ,Third.length)
// SetFirstStudent(First.length)
// SetSecondStudent(Second.length)
// SetThirdStudent(Third.length)

// })
// .catch((error) => {
//   console.error(error)
// });
//   }

// GetStudents()
    return ( 
 <div className="min-h-screen min-w-screen bg-gray-300 border-t border-b border-transparent">
<div className="flex flex-col md:flex-row min-w-screen  justify-evenly items-center min-h-screen pt gap-10 " >

<AdimnComponent title="6TH grade (basic)" numberC="2" numberS={Third} grade_id = "3"/>
<AdimnComponent title="5TH grade (basic)" numberC="2" numberS={Second} grade_id ="2"/>
<AdimnComponent title="4TH grade (basic)" numberC="2" numberS={First} grade_id="1"/>
      </div>
</div>


     );
}
 
export default Admin;



