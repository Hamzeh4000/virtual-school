import { useContext } from "react";
import { AdminCotext } from "../Context/AdminContext";

const AdminComponent33 = ({Admin}) => {

    const {AdminList ,SetAdminList,ShowAdminAdd , SetShowAdminAdd,EditAdminMode , SetEditAdminMode ,EditingAdmin , SetEdittingAdmin} = useContext(AdminCotext)
   const role = localStorage.getItem("role")
function handelEditAdmin(){
SetEdittingAdmin(Admin)
SetEditAdminMode(true)
SetShowAdminAdd(true)
}
  // function handeldelete() {
  //   const updatedList = AdminList.filter((t) => t.id !== Admin.id);
  //   SetAdminList(updatedList);
  //   localStorage.setItem("Admins", JSON.stringify(updatedList));
  // }
function handeldelete(id) {
  const updatedList = AdminList.filter((t) => t.id !== id);
  SetAdminList(updatedList);
  localStorage.setItem("Admins", JSON.stringify(updatedList));
}


   
  const  gh = Admin.Gender
 const classes = gh === "Female" ?  "bg-fuchsia-200" : "bg-green-200"



    return ( <>
     <tr className={classes}>
            <td className="border border-gray-300 px-4 py-2 w-32">{Admin.Number}</td>
            <td className="border border-gray-300 px-4 py-2">{Admin.Name}</td>
            <td className="border border-gray-300 px-4 py-2">{Admin.FatherName}</td>
            <td className="border border-gray-300 px-4 py-2">{Admin.Address}</td>
            <td className="border border-gray-300 px-4 py-2">{Admin.phoneNumber}</td>
            <td className="border border-gray-300 px-4 py-2">{Admin. ClassNumber}</td>
            <td className="border border-gray-300 px-4 py-2">{Admin.Birthday}</td>
            <td className="border border-gray-300 px-4 py-2">{Admin.Gender}</td>
      {role === "admin" && (      <td className="border border-gray-300 px-4 py-2">   <button 
             className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition hover:scale-110 cursor-pointer"
             onClick={handelEditAdmin}
            
             >
             Edit
             </button></td>)}
       {role === "admin" && (      <td className="border border-gray-300 px-4 py-2">   <button
       
                 command="show-modal" commandfor={`dialog-${Admin.id}`}
             className="bg-red-500 text-white px-3 py-1 rounded
              hover:bg-red-600 transition 
              hover:scale-110  cursor-pointer"
        
              >
             Remove
             </button></td>)}
</tr>
<el-dialog>
  <dialog id={`dialog-${Admin.id}`} aria-labelledby="dialog-title" class="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
    <el-dialog-backdrop class="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

    <div tabindex="0" class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
      <el-dialog-panel class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div class="sm:flex sm:items-start">
            <div class="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:size-10">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" class="size-6 text-red-600">
                <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
              <h3 id="dialog-title" class="text-base font-semibold text-gray-900">Delete a student</h3>
              <div class="mt-2">
                <p class="text-sm text-gray-500">Are you sure you want to delete this student from the List </p>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
          <button 
             onClick={() => handeldelete(Admin.id)}
          type="button" command="close" commandfor={`dialog-${Admin.id}`} class="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 sm:ml-3 sm:w-auto cursor-pointer">Remove</button>
          <button type="button" command="close" commandfor={`dialog-${Admin.id}`} class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto cursor-pointer">Cancel</button>
        </div>
      </el-dialog-panel>
    </div>
  </dialog>
</el-dialog>
    
    
    
    </> );
}
 
export default AdminComponent33;