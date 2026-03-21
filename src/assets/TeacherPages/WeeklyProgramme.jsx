
import { useContext ,useEffect} from 'react';
import { ProgrammeContext } from '../Context/ProgrammeContext';
import ProgrammeComp from './ProgrammeComp';
import AddProgramme from './AddPRogramme';

const WeeklyProgramme = () => {
 
     const {ProgrammeList , SetProgrammeList,ShowProgrammeAdd , SetShowProgrammeAdd , EditProgrammeMode , SetEditProgrammeMode,EditingProgramme , SetEdittingProgramme } =useContext(ProgrammeContext)
    const role = localStorage.getItem("role")
 const ProgrammeJsx = ProgrammeList.map((t)=>{
     return < ProgrammeComp key={t.id} Programme={t}
     />
 })
 function handelShowClick(){
     if(ShowProgrammeAdd == false){
 SetShowProgrammeAdd(true)
     }
 
 
 }
 
  
 
    useEffect(()=>{
    
     const StorageProgramme = JSON.parse(localStorage.getItem("Programme"))
     if (StorageProgramme && Array.isArray(StorageProgramme)) {
     SetProgrammeList(StorageProgramme)
   }
   },[])
 
     return (
     
     <div className="min-h-screen min-w-screen bg-white" onClick={()=>{
         // handelDivclick()
     }}>
 
       {role === "admin" && (     <div className="min-w-screen h-20 bg-white flex justify-between">
             
             <h1 className="font-medium text-[20px] ml-10 mt-3">Weekly Programme</h1>
 
             <div className="flex flex-row w-40 h-10 bg-green-400 justify-center items-center gap-3 
             rounded transition hover:bg-green-700 hover:scale-110 duration-400 mt-4 mr-10 cursor-pointer" >
             <button className="cursor-pointer" onClick={()=>{
                 handelShowClick()
             }}>Set Programme</button>
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
 </svg>
 </div>
         </div> )}
 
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
           {role === "admin" && (             <th className="border border-gray-300 px-4 py-2">Edit</th> )}
              {role === "admin" && (        <th className="border border-gray-300 px-4 py-2">Remove</th> )}
              
           </tr>
         </thead>
         <tbody>
     
{ProgrammeJsx}
          
         </tbody>
       </table>
<AddProgramme/>
 
 
         </div>      
 );
 }
 
export default WeeklyProgramme;


// import { useContext, useEffect } from 'react';
// import { ProgrammeContext } from '../Context/ProgrammeContext';
// import ProgrammeComp from './ProgrammeComp';
// import AddProgramme from './AddProgramme';

// const WeeklyProgramme = ({ classId }) => {
//   const {
//     ProgrammeList,
//     SetProgrammeList,
//     ShowProgrammeAdd,
//     SetShowProgrammeAdd
//   } = useContext(ProgrammeContext);

//   const role = localStorage.getItem("role");

//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("Programmes")) || {};
//     SetProgrammeList(data[classId] || []);
//   }, [classId]);

//   const ProgrammeJsx = ProgrammeList.map((t) => (
//     <ProgrammeComp key={t.id} Programme={t} classId={classId} />
//   ));

//   return (
//     <div className="min-h-screen w-full bg-white">

//       {role === "admin" && (
//         <div className="w-full h-20 flex justify-between items-center px-6">
//           <h1 className="font-medium text-[20px]">
//             Weekly Programme for {classId}
//           </h1>

//           <button
//             onClick={() => SetShowProgrammeAdd(true)}
//             className="flex items-center gap-2 bg-green-400 px-4 py-2 rounded transition hover:bg-green-700 hover:scale-105 duration-300"
//           >
//             Set Programme
//           </button>
//         </div>
//       )}

//       <table className="table-auto border-collapse border w-full text-center">
//         <thead>
//           <tr className="bg-gray-200">
//             <th>Day</th>
//             <th>First</th>
//             <th>Second</th>
//             <th>Third</th>
//             <th>Fourth</th>
//             <th>Fifth</th>
//             <th>Sixth</th>
//             {role === "admin" && <th>Edit</th>}
//             {role === "admin" && <th>Remove</th>}
//           </tr>
//         </thead>
//         <tbody>{ProgrammeJsx}</tbody>
//       </table>

//       <AddProgramme classId={classId} />
//     </div>
//   );
// };

// export default WeeklyProgramme;
