import { useContext ,useEffect} from 'react';
import { AdminCotext } from '../Context/AdminContext';
import AddAdmin from './AddAdmin';
import AdminComponent33 from './Admincomponent33';

const Adminstrators = () => {
    
    //{role === "admin" && (
    const role = localStorage.getItem("role")
    const {AdminList ,SetAdminList,ShowAdminAdd , SetShowAdminAdd,EditAdminMode , SetEditAdminMode } = useContext(AdminCotext)

const AdminListShow = AdminList.map((t)=>{
return <AdminComponent33 key={t.id} Admin ={t}/>
})


function handelShowClick(){
    if(ShowAdminAdd == false){
SetShowAdminAdd(true)
    }
}
       useEffect(()=>{

    const StorageAdmin = JSON.parse(localStorage.getItem("Admins"))
    if (StorageAdmin && Array.isArray(StorageAdmin)) {
    SetAdminList(StorageAdmin)
  }
  },[])




    return ( <>
    
        <div className="min-h-screen min-w-screen bg-white" onClick={()=>{
        // handelDivclick()
    }}>

 {role === "admin" && (       <div className="min-w-screen h-20 bg-white flex justify-between">
            
            <h1 className="font-medium text-[20px] ml-10 mt-3">Adminstrators List</h1>

            <div className="flex flex-row w-40 h-10 bg-green-400 justify-center items-center gap-3 
            rounded transition hover:bg-green-700 hover:scale-110 duration-400 mt-4 mr-10 cursor-pointer" >
            <button className="cursor-pointer" onClick={()=>{
                handelShowClick()
            }}>Add Admin</button>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
             <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
</svg>
</div>
        </div>)}

  <table className="table-auto border-collapse border border-gray-300 w-full text-center">
        <thead>

          <tr className="bg-gray-200">
                  <th className="border border-gray-300 px-4 py-2">Adminstrator Number</th>      
                  <th className="border border-gray-300   px-4 py-2">Adminstrator Name</th>
                  <th className="border border-gray-300 px-4 py-2">Father Name</th>
                  <th className="border border-gray-300 px-4 py-2">Address</th>
                  <th className="border border-gray-300 px-4 py-2">Phone Number</th>
                  {/* <th className="border border-gray-300 px-4 py-2"></th>
                  <th className="border border-gray-300 px-4 py-2"></th> */}
                  <th className="border border-gray-300 px-4 py-2">Class</th>
                  <th className="border border-gray-300 px-4 py-2">Birthday</th>
                  <th className="border border-gray-300 px-4 py-2">Gender</th>
              {role === "admin" && (    <th className="border border-gray-300 px-4 py-2">Edit</th>)}
               {role === "admin" && (   <th className="border border-gray-300 px-4 py-2">Remove</th>)}
          </tr>
        </thead>
        <tbody>
    

{AdminListShow}
         
        </tbody>
      </table>
<AddAdmin/>

        </div>  
    
    
    </> )
}
 
export default Adminstrators;











