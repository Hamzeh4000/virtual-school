import { useContext } from "react";
import { ProgrammeContext } from "../Context/ProgrammeContext";
import ProgrammeStudentComp from "./ProgrammeStudentComp";
import { useEffect } from "react";
const ProgrammeStudent = () => {
    const {ProgrammeList ,SetProgrammeList} = useContext(ProgrammeContext)

 useEffect(()=>{
    
     const StorageProgramme = JSON.parse(localStorage.getItem("Programme"))
     if (StorageProgramme && Array.isArray(StorageProgramme)) {
     SetProgrammeList(StorageProgramme)
   }
   },[])



const Prgramme = ProgrammeList.map((t)=>{
return <ProgrammeStudentComp key={t.id} Programme={t} />

})

function handelchange(){
    console.log(ProgrammeList)
}

    return ( <>
    <div>

  <table className="table-auto border-collapse border border-gray-300 w-full text-center">
         <thead>
 
           <tr className="bg-gray-200">
                   <th className="border border-gray-300 px-4 py-2"> Day </th>      
                   <th className="border border-gray-300   px-4 py-2">First lesson</th>
                   <th className="border border-gray-300 px-4 py-2">Second lesson</th>
                   <th className="border border-gray-300 px-4 py-2">Third lesson</th>
                   <th className="border border-gray-300 px-4 py-2">Fourth lesson</th>
                   <th className="border border-gray-300 px-4 py-2">Fifth lesson</th>
                   <th className="border border-gray-300 px-4 py-2">Sixth lesson</th>
           </tr>
         </thead>
         <tbody>
     
{Prgramme}
          
         </tbody>
       </table>

    </div>
    </> );
}
 
export default ProgrammeStudent;