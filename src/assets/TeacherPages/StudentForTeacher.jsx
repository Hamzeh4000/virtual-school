import { useContext } from "react";
import { StudentsCotext } from "../Context/StudentsContext";
import StudentForTeacherComp from "./StudentForTeachercomp";
import { useEffect } from "react";
import axios from "axios";

const StudentForTeacher = () => {
    const {StudentList , SetStudentList} = useContext(StudentsCotext)
const token = "2|GhCtKxiNlHwGOjmJpUPuZKnvtUoIe99QnXZ8EiaU"

  axios.get('http://192.168.1.102:8000/api/admins/students', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
  .then(function (response) {
 console.log("tgis is the first render")
 
    console.log(response.data.students[11])
    console.log(response.data.students[11].first_name)


  }).catch(function (error) {
 console.log("this is the erorr")
    console.log(error);
  })








 useEffect(()=>{
    console.log("this si the first render")
    const StorageStudents = JSON.parse(localStorage.getItem("students"))
    if (StorageStudents && Array.isArray(StorageStudents)) {
    SetStudentList(StorageStudents)
  }
  },[])



const TheList = StudentList.map((t)=>{
  return <StudentForTeacherComp key={t.id} List = {t} />
}) 


    return ( <>
    <div>

  <table className="table-auto border-collapse border border-gray-300 w-full text-center">
         <thead>
 
           <tr className="bg-gray-200">
                   <th className="border border-gray-300 px-4 py-2">Number </th>      
                   <th className="border border-gray-300 px-4 py-2">Name</th>
                   <th className="border border-gray-300 px-4 py-2">FatherName</th>
                   <th className="border border-gray-300 px-4 py-2">Address</th>
                   <th className="border border-gray-300 px-4 py-2">phoneNumber</th>
                   <th className="border border-gray-300 px-4 py-2">DaysOfJustifiedAbsence</th>
                   <th className="border border-gray-300 px-4 py-2">DaysOfUnjustifiedAbsence</th>
                   <th className="border border-gray-300 px-4 py-2">ClassNumber</th>
                   <th className="border border-gray-300 px-4 py-2">Birthday</th>
                   <th className="border border-gray-300 px-4 py-2">Gender</th>

                 
                
           </tr>
         </thead>
         <tbody>
     
{TheList}
          
         </tbody>
       </table>

    </div>
    </> );
}
 
export default StudentForTeacher;


