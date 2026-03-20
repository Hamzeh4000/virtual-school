import { useState , useEffect } from "react";
import { useContext } from "react";
import { AdminCotext } from "../Context/AdminContext";
import { v4 as uuidv4 } from 'uuid';
const AddAdmin = () => {
const [AdminNewList , SetAdminNewList] = useState({
id:uuidv4(),
Name :"",
FatherName:"",
Address:"",
phoneNumber:"",
Number:"",
Birthday:"",
ClassNumber :"",
Gender:"",
})

const {AdminList ,SetAdminList,ShowAdminAdd , SetShowAdminAdd,EditAdminMode , SetEditAdminMode ,EditingAdmin , SetEdittingAdmin} = useContext(AdminCotext)

 const resetForm = () => {
  SetAdminNewList({
    id:uuidv4(),
    Name: "",
    FatherName: "",
    Address: "",
    phoneNumber:"",
    Number: "",
    Birthday: "",
    ClassNumber: "",
    Gender: "",
  })}

  

const isFormValid = () => {
  return (
    AdminNewList.Name &&
    AdminNewList.FatherName &&
    AdminNewList.Address &&
    AdminNewList.Number &&
    AdminNewList.phoneNumber&&
    AdminNewList.Birthday &&
    AdminNewList.ClassNumber &&
    AdminNewList.Gender
  )
}

useEffect(() => {
if(ShowAdminAdd){
    if(EditAdminMode && EditingAdmin){
        SetAdminNewList(EditingAdmin)
    }else{
        resetForm()
    }
}

  }, [ShowAdminAdd,EditAdminMode , EditingAdmin])



function handelClickButton(h)
{
h.preventDefault()
 
    if (EditAdminMode) {
    
      const updatedList = AdminList.map((t) =>
        t.id === AdminNewList.id ? AdminNewList : t
      )
      SetAdminList(updatedList)
      SetEditAdminMode(false)
      SetEdittingAdmin(null)
      SetShowAdminAdd(false)
      resetForm()

 } else{
const newTodo = {
id:uuidv4(),
Name:AdminNewList.Name,
FatherName:AdminNewList.FatherName,
Birthday : AdminNewList.Birthday,
Address: AdminNewList.Address,
phoneNumber: AdminNewList.phoneNumber,
Gender : AdminNewList.Gender,
Number : AdminNewList.Number,
ClassNumber : AdminNewList.ClassNumber
}
const updateList = [...AdminList , newTodo]
SetAdminList(updateList)
localStorage.setItem("Admins" , JSON.stringify(updateList))
console.log("the list edit from the child")
SetShowAdminAdd(false)
  resetForm()
 }
}
function CloseAdd(){
SetShowAdminAdd(false)
}



let Editbtn = `bg-blue-400 w-[40%] text-[20px] font-medium my-20 rounded-xl hover:bg-blue-600 hover:scale-110 duration-200 mb-2 cursor-pointer`


let btnclass1 = `bg-green-400 w-[40%] text-[20px] font-medium my-20 rounded-xl hover:bg-green-600 hover:scale-110 duration-200 mb-2 cursor-pointer`

let btnclass2 = ` bg-gray-200 w-[40%] text-[20px]  font-medium mt-20  rounded-xl mb-2`

let btnclass 

if(EditAdminMode){
btnclass = Editbtn
}else if (isFormValid()){
    btnclass = btnclass1
 }else 
    btnclass=btnclass2


if(!ShowAdminAdd) return null


    return ( <>
    
    
        <div className="min-w-screen min-h-screen bg-[#00000079] flex justify-center items-center absolute top-0 ">
           <div className="w-[600px] bg-gray-400 pl-5 pr-5  rounded-xl shadow-xl shadow-gray-900">
               <div className="
             w-100% flex justify-center items-center mt-2">
                  <h1 className="text-[23px] font-medium">Add Adminstrator</h1>
                </div>
             <form className="flex flex-col mt-3">
     
      <label className="text-[15px] font-medium mb-1.5">Adminstrator Name :</label>
       <input type="text" 
value={AdminNewList.Name}
onChange={(event)=>{
SetAdminNewList({...AdminNewList , Name:event.target.value})
}}
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7"/>




<label className="text-[15px] font-medium mb-1.5">Father Name :</label>
<input type="text"
value={
    AdminNewList.FatherName
}
onChange={(event)=>{
    SetAdminNewList({...AdminNewList,FatherName:event.target.value})
}}
className="bg-white rounded-lg border-none focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7" />



<label className="text-[15px] font-medium mb-1.5">Address :</label>
<input type="text"
className="bg-white rounded-lg border-none  focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 " 

value={AdminNewList.Address}
onChange={(event)=>{
SetAdminNewList({...AdminNewList , Address :event.target.value})

}}
/>

<label className="text-[15px] font-medium mb-1.5">Number :</label>
<input type="number" 
value={AdminNewList.Number}
onChange={(event)=>{
SetAdminNewList({...AdminNewList , Number:event.target.value})
}}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>


<label className="text-[15px] font-medium mb-1.5">Phone number:</label>
<input type="number" 
value={AdminNewList.phoneNumber}
onChange={(event)=>{
SetAdminNewList({...AdminNewList , phoneNumber:event.target.value})
}}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>

<label className="text-[15px] font-medium mb-1.5">Birthday :</label>
<input type="date"
value={AdminNewList.Birthday}
onChange={(event)=>{
    SetAdminNewList({...AdminNewList,Birthday:event.target.value})
}}
className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>



<label className="mb-1.5 text-[15px] font-medium">Gender :</label>
<div className="flex flex-row ml-5">


<label className="mr-4 ">Male</label>
<input type="radio" className="scale-150" required value="Male" checked={AdminNewList.Gender=='Male'}
onChange={(event)=>{
SetAdminNewList({...AdminNewList, Gender:event.target.value})
}}
>
</input>


<label className="mr-4 ml-4">Female</label>
<input type="radio" className="scale-150" required value="Female" checked={AdminNewList.Gender=='Female'}
onChange={(event)=>{
    SetAdminNewList({...AdminNewList,Gender:event.target.value})
}}
></input>

</div>

<label className="mt-3 text-[15px] font-medium mb-1.5">Class:</label>
<select className="bg-border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none h-7"
value={AdminNewList.ClassNumber}
onChange={(event)=>{
SetAdminNewList({...AdminNewList,ClassNumber:event.target.value})

}}
>
    <option>Choses Class</option>
    <option>4TH grade</option>
     <option>5TH grade</option>
      <option>6TH grade</option>
</select>
<div className="w-[100%] flex flex-col justify-center items-center ">

<button 
disabled={!isFormValid()}
onClick={handelClickButton}
className={btnclass}


>{EditAdminMode ? "Edit" : "Add"}</button>
<button 
onClick={CloseAdd}
className="bg-red-400 w-[40%] text-[20px] font-medium  rounded-xl hover:bg-red-600 hover:scale-110 duration-200 cursor-pointer mb-12">close</button>
</div>
    </form>
</div>

    </div>
    
    
    
    </> );
}
 
export default AddAdmin;






