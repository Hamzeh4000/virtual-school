import { useState } from "react"

const Admission = () => {
function handelSendRequest (h){
    h.preventDefault()
    SetAdmission({Name:"" ,Email:"" , AdmissionRequest:"" })
}

    const isFormValid = () => {
return(
         Admission.Name&&
    Admission.Email &&
    Admission.AdmissionRequest
)

}
const [Admission , SetAdmission]= useState({
Name :"",
Email :"", 
AdmissionRequest :"",
}
)
let btnclass1 = `bg-green-400 w-[70%]  text-[20px] font-medium  rounded-xl hover:scale-110 duration-200 cursor-pointer mb-6 mt-5 py-1 hover:bg-green-500`

let btnclass2 = ` bg-gray-200 w-[70%] text-[20px]  font-medium  rounded-xl mb-6 mt-5 py-1`

    return ( <>
{/* bg-gray-300 */}
{/*  text-[#030e12] */}
{/* text-[#014f82]  */}
    <div className="min-w-screen min-h-screen  bg-gray-300  flex felx-col justify-center items-center">
        <div className="w-full absolute top-6 flex justify-center items-center">

<h1 className="font-medium text-[20px] text-[#030e12]  ">
 <p>  In the box below, you can apply for approval to enroll in the Elite School classes, provided that all the required conditions are met,</p>
 <p>  that is, the age is between 8 and 11 years,</p>
 <p>  and that there is a clear academic sequence for the student in the primary stage.</p>
 <p>  Please enter all details in the space of Admission Requesst.</p>
 <p>  Your request will be responded to within a maximum period of one week.</p>
     </h1>
</div>



 <div className="w-[80%] md:w-[30%]   flex justify-center items-center  rounded-2xl mt-32">
    
         <form className="w-full flex flex-col">

 <div className="flex flex-row justify-center items-center gap-4 w-full h-[40px]">

 <h1 className=" font-medium text-[20px] mt-2 ">Message Box</h1>
 

 </div>

 <label className="text-[15px] font-medium mb-1.5 mx-2">Full Name :</label>
<input type="text"
value={Admission.Name}
onChange={(e)=>{
    SetAdmission({...Admission , Name : e.target.value})


}} 
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 mx-2"/>


<label className="text-[15px] font-medium mb-1.5 mx-2">Email Address :</label>
<input type="text" 
value={Admission.Email}
onChange={(e)=>{
    SetAdmission({...Admission , Email:e.target.value})
}}
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 mx-2"/>

<label className="text-[15px] font-medium mb-1.5 mx-2">Admission Request :</label>
<textarea name="complaint" 

value={Admission.AdmissionRequest}
onChange={(e)=>{
    SetAdmission({...Admission , AdmissionRequest : e.target.value})
}}
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 mx-2"/> 
<div className="w-full flex justify-center items-center">
    <button

    className={!isFormValid() ? btnclass2 : btnclass1}
    disabled={!isFormValid()}
    onClick={handelSendRequest}
    >Admission Request</button>
    </div>

</form>
</div>

    </div>
    
    </> );
}
 
export default Admission;


