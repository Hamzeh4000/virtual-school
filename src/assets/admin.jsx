import { PencilIcon } from '@heroicons/react/24/outline'
import AdimnComponent from './AdminComponent';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';
import { useLocation } from "react-router-dom";
const Admin = () => {

const [FirstStudent,SetFirstStudent] = useState(0)
const [SecondtStudent,SetSecondStudent] = useState(0)
const [ThirdStudent,SetThirdStudent] = useState(0)

const location = useLocation();
  const query = new URLSearchParams(location.search)
  const roleFromURL = query.get("role")


   if (roleFromURL) {
    localStorage.setItem("role", roleFromURL)
  }
    const GetStudents = ()=>{
const token="14|IfplYGdAK5p4xT76O6ooLqO17yarKYBODb6DyZRG"
   axios.get("http://127.0.0.1:8000/api/admins/students", {
  headers: {
    Authorization: `Bearer ${token}`
  }
})

.then((response) => {
  console.log("this is the first all student" ,  response.data.students)

  const AllStudents = response.data.students
 
  const First = AllStudents.filter(e => e.grade_id == 1)
  const Second = AllStudents.filter(e => e.grade_id ==2)
 const Third = AllStudents.filter(e => e.grade_id ==3)
console.log( "The number of the student in grade one is " ,First.length)
console.log( "The number of the student in grade tow is " ,Second.length)
console.log( "The number of the student in grade three is " ,Third.length)
SetFirstStudent(First.length)
SetSecondStudent(Second.length)
SetThirdStudent(Third.length)

})
.catch((error) => {
  console.error(error)
});
  }

GetStudents()
    return ( 
 <div className="min-h-screen min-w-screen bg-gray-300 border-t border-b border-transparent">
<div className="flex flex-col md:flex-row min-w-screen  justify-evenly items-center min-h-screen pt gap-10 " >

<AdimnComponent title="6TH grade (basic)" numberC="2" numberS={ThirdStudent} grade_id = "3"/>
<AdimnComponent title="5TH grade (basic)" numberC="2" numberS={SecondtStudent} grade_id ="2"/>
<AdimnComponent title="4TH grade (basic)" numberC="2" numberS={FirstStudent} grade_id="1"/>
      </div>
</div>


     );
}
 
export default Admin;



