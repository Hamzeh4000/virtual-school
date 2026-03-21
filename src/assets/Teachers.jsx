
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






           