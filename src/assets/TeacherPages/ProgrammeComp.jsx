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
             {/* <td className="border border-gray-300 px-4 py-2">   <button
                 command="show-modal" commandfor="dialog"
             className="bg-red-500 text-white px-3 py-1 rounded
              hover:bg-red-600 transition 
              hover:scale-110  cursor-pointer"
        
              >
             Remove
             </button></td>
         */}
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



// Firstlesson:"",
// Secondlesson:"",
// Thirdlesson:"",
// Fourthlesson:"",
// Fifthlesson:"",
// Sixthlesson:"",

//      <td>
// <el-dialog>
//   <dialog id="dialog" aria-labelledby="dialog-title" className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
//     <el-dialog-backdrop className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

//     <div tabindex="0" className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
//       <el-dialog-panel className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">
//         <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
//           <div className="sm:flex sm:items-start">
//             <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:size-10">
//               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="size-6 text-red-600">
//                 <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" stroke-linecap="round" stroke-linejoin="round" />
//               </svg>
//             </div>
//             <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
//               <h3 id="dialog-title" className="text-base font-semibold text-gray-900">Delete a student</h3>
//               <div className="mt-2">
//                 <p className="text-sm text-gray-500">Are you sure you want to delete this student from the List </p>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
//           <button 
//              onClick={handeldelete}
//           type="button" command="close" commandfor="dialog" className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 sm:ml-3 sm:w-auto cursor-pointer">Remove</button>
//           <button type="button" command="close" commandfor="dialog" className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto cursor-pointer">Cancel</button>
//         </div>
//       </el-dialog-panel>
//     </div>
//   </dialog>
// </el-dialog>
//              </td>
// import { useContext, useState } from "react";
// import { ProgrammeContext } from "../Context/ProgrammeContext";

// const ProgrammeComp = ({ Programme }) => {
//   const { ProgrammeList, SetProgrammeList, SetShowProgrammeAdd, SetEditProgrammeMode, SetEdittingProgramme } = useContext(ProgrammeContext);
  
//   const [isDeleting, setIsDeleting] = useState(false);

//   const handelEditProramme = () => {
//     SetEdittingProgramme(Programme);
//     SetEditProgrammeMode(true);
//     SetShowProgrammeAdd(true);
//   };

//   const handeldelete = () => {
//     if (!ProgrammeList || !Programme?.id) return;
//     const updatedList = ProgrammeList.filter(t => t.id !== Programme.id);
//     SetProgrammeList(updatedList);
//     localStorage.setItem("Programme", JSON.stringify(updatedList));
//     setIsDeleting(false);
//   };

//   return (
//     <>
//       <tr>
//         <td className="border px-4 py-2 w-32 font-bold">{Programme.Day}</td>
//         <td className="border px-4 py-2">{Programme.Firstlesson}</td>
//         <td className="border px-4 py-2">{Programme.Secondlesson}</td>
//         <td className="border px-4 py-2">{Programme.Thirdlesson}</td>
//         <td className="border px-4 py-2">{Programme.Fourthlesson}</td>
//         <td className="border px-4 py-2">{Programme.Fifthlesson}</td>
//         <td className="border px-4 py-2">{Programme.Sixthlesson}</td>
//         <td className="border px-4 py-2">
//           <button
//             className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
//             onClick={handelEditProramme}
//           >
//             Edit
//           </button>
//         </td>
//         <td className="border px-4 py-2">
//           <button
//             className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//             onClick={() => setIsDeleting(true)}
//           >
//             Remove
//           </button>
//         </td>
//       </tr>

//       {/* شاشة تأكيد الحذف */}
//       {isDeleting && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
//           <div className="bg-white p-6 rounded shadow-lg w-80 text-center">
//             <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
//             <p className="text-sm mb-6">
//               Are you sure you want to delete this Programme?
//             </p>
//             <div className="flex justify-between">
//               <button
//                 className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500"
//                 onClick={handeldelete}
//               >
//                 Remove
//               </button>
//               <button
//                 className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
//                 onClick={() => setIsDeleting(false)}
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
