import { useState ,useEffect } from "react";
import { useContext } from "react";
import { ProgrammeContext } from "../Context/ProgrammeContext";
import { v4 as uuidv4 } from 'uuid';


const AddProgramme = () => {
const [ProgrammeNewList, SetProgrammeNewList] = useState({
id:uuidv4(),
Day :"" ,
Firstlesson:"",
Secondlesson:"",
Thirdlesson:"",
Fourthlesson:"",
Fifthlesson:"",
Sixthlesson:"",
})




const {ProgrammeList , SetProgrammeList,ShowProgrammeAdd , SetShowProgrammeAdd , EditProgrammeMode , SetEditProgrammeMode,EditingProgramme , SetEdittingProgramme} = useContext(ProgrammeContext)

 const resetForm = () => {
  SetProgrammeNewList({
    Day :"" ,
Firstlesson:"",
Secondlesson:"",
Thirdlesson:"",
Fourthlesson:"",
Fifthlesson:"",
Sixthlesson:"",
  })}
useEffect(() => {
if(ShowProgrammeAdd){
    if(EditProgrammeMode && EditingProgramme){
        SetProgrammeNewList(EditingProgramme)
    }else{
        resetForm()
    }
}

  }, [ShowProgrammeAdd,EditProgrammeMode , EditingProgramme]);









function handelClickButton(h)
{
h.preventDefault()
 
    if (EditProgrammeMode) {
    
      const updatedList = ProgrammeList.map((t) =>
        t.id === ProgrammeNewList.id ? ProgrammeNewList : t
      )
      SetProgrammeList(updatedList)
      SetEditProgrammeMode(false)
      SetEdittingProgramme(null)
      SetShowProgrammeAdd(false)
      resetForm()

 } else{
const newTodo = {
id:uuidv4(),
Day:ProgrammeNewList.Day,
Firstlesson:ProgrammeNewList.Firstlesson,
Secondlesson : ProgrammeNewList.Secondlesson,
Thirdlesson: ProgrammeNewList.Thirdlesson,
Fourthlesson: ProgrammeNewList.Fourthlesson,
Fifthlesson:ProgrammeNewList.Fifthlesson,
Sixthlesson:ProgrammeNewList.Sixthlesson,

}
const updateList = [...ProgrammeList , newTodo]
SetProgrammeList(updateList)
localStorage.setItem("Programme" , JSON.stringify(updateList))
console.log("the list edit from the child")
SetShowProgrammeAdd(false)
  resetForm()
 }
}
function CloseAdd(){
SetShowProgrammeAdd(false)
}



const isFormValid = () => {
  return (
    ProgrammeNewList.Day &&
    ProgrammeNewList.Firstlesson &&
    ProgrammeNewList.Secondlesson &&
    ProgrammeNewList.Thirdlesson &&
    ProgrammeNewList.Fourthlesson&&
    ProgrammeNewList.Fifthlesson&&
    ProgrammeNewList.Sixthlesson
    // ProgrammeNewList.Birthday &&
    // ProgrammeNewList.ClassNumber &&
    // ProgrammeNewList.Gender
  );
};

let Editbtn = `bg-blue-400 w-[40%] text-[20px] font-medium my-20 rounded-xl hover:bg-blue-600 hover:scale-110 duration-200 mb-2 cursor-pointer`


let btnclass1 = `bg-green-400 w-[40%] text-[20px] font-medium my-20 rounded-xl hover:bg-green-600 hover:scale-110 duration-200 mb-2 cursor-pointer`

let btnclass2 = ` bg-gray-200 w-[40%] text-[20px]  font-medium mt-20  rounded-xl mb-2`


let btnclass 

if(EditProgrammeMode){
btnclass = Editbtn
}else if (isFormValid()){
    btnclass = btnclass1
 }else 
    btnclass=btnclass2


if(!ShowProgrammeAdd) return null


    return ( <>
  
    <div className="min-w-screen min-h-screen bg-[#00000079] flex justify-center items-center absolute top-0 ">
<div className="w-[600px] bg-gray-400 pl-5 pr-5  rounded-xl shadow-xl shadow-gray-900">
    <div className="
    w-100% flex justify-center items-center mt-2">
       <h1 className="text-[23px] font-medium">Set Programme</h1>
       </div>
    <form className="flex flex-col mt-3">
     
<label className="text-[15px] font-medium mb-1.5">Day :</label>
<input type="text" 
value={ProgrammeNewList.Day}
onChange={(event)=>{
SetProgrammeNewList({...ProgrammeNewList , Day:event.target.value})
}}
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7"/>




<label className="text-[15px] font-medium mb-1.5">First Lesson :</label>
<input type="text"
value={
    ProgrammeNewList.Firstlesson
}
onChange={(event)=>{
    SetProgrammeNewList({...ProgrammeNewList,Firstlesson:event.target.value})
}}
className="bg-white rounded-lg border-none focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7" />



<label className="text-[15px] font-medium mb-1.5">Second Lesson :</label>
<input type="text"
className="bg-white rounded-lg border-none  focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 " 

value={ProgrammeNewList.Secondlesson}
onChange={(event)=>{
SetProgrammeNewList({...ProgrammeNewList , Secondlesson :event.target.value})

}}
/>

<label className="text-[15px] font-medium mb-1.5">Third Lesson :</label>
<input type="text" 
value={ProgrammeNewList.Thirdlesson}
onChange={(event)=>{
SetProgrammeNewList({...ProgrammeNewList , Thirdlesson:event.target.value})
}}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>


<label className="text-[15px] font-medium mb-1.5">Fourth Lesson :</label>
<input type="text" 
value={ProgrammeNewList.Fourthlesson}
onChange={(event)=>{
SetProgrammeNewList({...ProgrammeNewList , Fourthlesson:event.target.value})
}}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>


<label className="text-[15px] font-medium mb-1.5">Fifth Lesson :</label>
<input type="text" 
value={ProgrammeNewList.Fifthlesson}
onChange={(event)=>{
SetProgrammeNewList({...ProgrammeNewList , Fifthlesson:event.target.value})
}}


className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>

<label className="text-[15px] font-medium mb-1.5">Sixth Lesson :</label>
<input type="text" 
value={ProgrammeNewList.Sixthlesson}
onChange={(event)=>{
SetProgrammeNewList({...ProgrammeNewList , Sixthlesson:event.target.value})
 }}

className= " border-none bg-white rounded-lg  focus:ring-1 ring-gray-700  focus:outline-none  mb-3 h-7"/>

<div className="w-[100%] flex flex-col justify-center items-center ">

<button 
disabled={!isFormValid()}
onClick={handelClickButton}
className={btnclass}


>{EditProgrammeMode ? "Edit" : "Add"}</button>
<button 
onClick={CloseAdd}
className="bg-red-400 w-[40%] text-[20px] font-medium  rounded-xl hover:bg-red-600 hover:scale-110 duration-200 cursor-pointer mb-12">close</button>
</div>
    </form>
</div>

    </div>
    </> )
}
 
export default AddProgramme;



// import { useState, useEffect, useContext } from "react";
// import { ProgrammeContext } from "../Context/ProgrammeContext";
// import { v4 as uuidv4 } from "uuid";

// const AddProgramme = ({ classId }) => {
//   const {
//     ProgrammeList,
//     SetProgrammeList,
//     ShowProgrammeAdd,
//     SetShowProgrammeAdd,
//     EditProgrammeMode,
//     SetEditProgrammeMode,
//     EditingProgramme,
//     SetEdittingProgramme
//   } = useContext(ProgrammeContext);

//   const [form, setForm] = useState(getEmptyForm());

//   function getEmptyForm() {
//     return {
//       id: uuidv4(),
//       Day: "",
//       Firstlesson: "",
//       Secondlesson: "",
//       Thirdlesson: "",
//       Fourthlesson: "",
//       Fifthlesson: "",
//       Sixthlesson: "",
//     };
//   }

//   useEffect(() => {
//     if (ShowProgrammeAdd) {
//       if (EditProgrammeMode && EditingProgramme) {
//         setForm(EditingProgramme);
//       } else {
//         setForm(getEmptyForm());
//       }
//     }
//   }, [ShowProgrammeAdd, EditProgrammeMode, EditingProgramme]);

//   const saveToStorage = (list) => {
//     const data = JSON.parse(localStorage.getItem("Programmes")) || {};
//     data[classId] = list;
//     localStorage.setItem("Programmes", JSON.stringify(data));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (EditProgrammeMode) {
//       const updated = ProgrammeList.map((p) =>
//         p.id === form.id ? form : p
//       );

//       SetProgrammeList(updated);
//       saveToStorage(updated);

//       SetEditProgrammeMode(false);
//       SetEdittingProgramme(null);
//     } else {
//       const newList = [...ProgrammeList, form];
//       SetProgrammeList(newList);
//       saveToStorage(newList);
//     }

//     SetShowProgrammeAdd(false);
//   };

//   if (!ShowProgrammeAdd) return null;

//   return (
//     <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//       <div className="bg-white p-6 rounded-xl w-[500px]">

//         <h2 className="text-xl mb-4 text-center">Set Programme</h2>

//         <form className="flex flex-col gap-2">
//           {Object.keys(form).map((key) =>
//             key !== "id" ? (
//               <input
//                 key={key}
//                 placeholder={key}
//                 value={form[key]}
//                 onChange={(e) =>
//                   setForm({ ...form, [key]: e.target.value })
//                 }
//                 className="border p-2 rounded"
//               />
//             ) : null
//           )}

//           <button
//             onClick={handleSubmit}
//             className="bg-green-500 text-white py-2 rounded hover:scale-105"
//           >
//             {EditProgrammeMode ? "Edit" : "Add"}
//           </button>

//           <button
//             type="button"
//             onClick={() => SetShowProgrammeAdd(false)}
//             className="bg-red-400 py-2 rounded"
//           >
//             Close
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddProgramme;
