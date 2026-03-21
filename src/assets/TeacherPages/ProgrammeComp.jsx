import { useContext } from "react";
import { ProgrammeContext } from "../Context/ProgrammeContext";
import { useState } from "react";

const ProgrammeComp = ({Programme}) => {

const {ProgrammeList , SetProgrammeList,ShowProgrammeAdd , SetShowProgrammeAdd , EditProgrammeMode , SetEditProgrammeMode,EditingProgramme , SetEdittingProgramme} = useContext(ProgrammeContext)
 const role = localStorage.getItem("role")
function handelEditProramme(){
SetEdittingProgramme(Programme)
SetEditProgrammeMode(true)
SetShowProgrammeAdd(true)
}

 const [isDeleting, setIsDeleting] = useState(false)

// function handeldelete(){
// const updatedList = ProgrammeList.filter((t)=>{
//     if(t.id == Programme.id){
//         return false
//     }else{
//         return true
//     }

// })
// SetProgrammeList(updatedList)
// localStorage.setItem("Programme",JSON.stringify(updatedList))
// }


function handeldelete() {
    const updatedList = ProgrammeList.filter(t => t.id !== Programme.id)
    SetProgrammeList(updatedList)
    localStorage.setItem("Programme", JSON.stringify(updatedList))
    setIsDeleting(false)
  };








   
    return ( 
    <>
<tr>
             <td className="border border-gray-300 px-4 py-2 w-32 font-bold">{Programme.Day}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Firstlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Secondlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Thirdlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Fourthlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Fifthlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Sixthlesson}</td>
       {role === "admin" && (          <td className="border border-gray-300 px-4 py-2">   <button 
             className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition hover:scale-110 cursor-pointer"
             onClick={handelEditProramme}
            
             >
             Edit
             </button></td>)}
            
     {role === "admin" && (        <td>
         <button
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            onClick={() => setIsDeleting(true)}
          >
            Remove
          </button></td>)}
</tr>
 {isDeleting && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-80 text-center">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="text-sm mb-6">
              Are you sure you want to delete this Programme?
            </p>
            <div className="flex justify-between">
              <button
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500"
                onClick={handeldelete}
              >
                Remove
              </button>
              <button
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                onClick={() => setIsDeleting(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
    
    );
}
export default ProgrammeComp;


// import { useContext, useState } from "react";
// import { ProgrammeContext } from "../Context/ProgrammeContext";

// const ProgrammeComp = ({ Programme, classId }) => {
//   const {
//     ProgrammeList,
//     SetProgrammeList,
//     SetShowProgrammeAdd,
//     SetEditProgrammeMode,
//     SetEdittingProgramme
//   } = useContext(ProgrammeContext);

//   const role = localStorage.getItem("role");
//   const [confirmDelete, setConfirmDelete] = useState(false);

//   const saveToStorage = (list) => {
//     const data = JSON.parse(localStorage.getItem("Programmes")) || {};
//     data[classId] = list;
//     localStorage.setItem("Programmes", JSON.stringify(data));
//   };

//   const handleDelete = () => {
//     const updated = ProgrammeList.filter(p => p.id !== Programme.id);
//     SetProgrammeList(updated);
//     saveToStorage(updated);
//     setConfirmDelete(false);
//   };

//   return (
//     <>
//       <tr>
//         <td>{Programme.Day}</td>
//         <td>{Programme.Firstlesson}</td>
//         <td>{Programme.Secondlesson}</td>
//         <td>{Programme.Thirdlesson}</td>
//         <td>{Programme.Fourthlesson}</td>
//         <td>{Programme.Fifthlesson}</td>
//         <td>{Programme.Sixthlesson}</td>

//         {role === "admin" && (
//           <>
//             <td>
//               <button
//                 onClick={() => {
//                   SetEdittingProgramme(Programme);
//                   SetEditProgrammeMode(true);
//                   SetShowProgrammeAdd(true);
//                 }}
//                 className="bg-blue-500 text-white px-2 py-1 rounded"
//               >
//                 Edit
//               </button>
//             </td>

//             <td>
//               <button
//                 onClick={() => setConfirmDelete(true)}
//                 className="bg-red-500 text-white px-2 py-1 rounded"
//               >
//                 Remove
//               </button>
//             </td>
//           </>
//         )}
//       </tr>

//       {confirmDelete && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white p-5 rounded text-center">
//             <p>Confirm delete?</p>

//             <div className="flex gap-4 mt-4 justify-center">
//               <button
//                 onClick={handleDelete}
//                 className="bg-red-500 text-white px-4 py-2 rounded"
//               >
//                 Yes
//               </button>
//               <button
//                 onClick={() => setConfirmDelete(false)}
//                 className="bg-gray-300 px-4 py-2 rounded"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default ProgrammeComp;
