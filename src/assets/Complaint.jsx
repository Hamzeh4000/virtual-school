import { CiInboxIn } from "react-icons/ci";
import { useState } from "react";
import FacebookIcon from "./icons/Facebook.svg";
import Instgram from "./icons/instagram.svg";
import { PiPhoneLight } from "react-icons/pi";

const   Complaint = () => {

const [Message , SetMessage] = useState({
FullName :"",
Email :"" , 
SnendMessage :"" ,
})

let btnclass1 = `bg-linear-to-r  from-[#9474dd]  to-[#2ac6e5]  w-[70%]  text-[20px] font-medium  rounded-xl hover:scale-110 duration-200 cursor-pointer mb-6 mt-5 py-1`

let btnclass2 = ` bg-gray-200 w-[70%] text-[20px]  font-medium  rounded-xl mb-6 mt-5 py-1`
function handelSendMessage (h){
    h.preventDefault()
    console.log("true Message")
    SetMessage({FullName:"" ,Email:"" , SnendMessage:"" })
}
const isFormValid = () => {
return(
         Message.Email&&
    Message.FullName &&
    Message.SnendMessage
)

}




 return(<>
 <div className="min-h-screen w-full overflow-x-hidden bg-gray-300  overflow-y-hidden">
<div className="min-w-screen h-[30%]  bg-gray-300 flex justify-center items-center md:pt-10 pt-2.5 overflow-hidden"> 

{/* md:h-[25%] lg:h-[20%] xl:h-[10%] */}
<div className="flex flex-col justify-center items-center">
    <h1 className="font-medium text-[30px] ">Contact Us</h1>
 <h1 className="text-[20px] font-medium">You can reach us by sending a message or submitting a complaint through the box below</h1>
 <h1 className="text-[20px] font-medium">You can also contact us via the phone numbers listed below or through our official social media pages</h1>
</div>

</div>
<div className="w-full h-auto flex flex-col md:flex-row  justify-center items-center md:pt-16 pt-4 md:gap-20 gap-4">
{/* //md:flex-col w-[70%] md:w-[50%] */}
<img src="/images/30.png" className="max-w-[300px] md:max-w-[400px] object-contain"></img>



 <div className="w-[80%] md:w-[30%]   flex justify-center items-center  rounded-2xl">
    

         <form className="w-full flex flex-col">

 <div className="flex flex-row justify-center items-center gap-4 w-full h-[40px]">

 <h1 className=" font-medium text-[20px] mt-2 ">Message Box</h1>
 <CiInboxIn  className="w-[40px] h-[40px] "/>

 </div>

 <label className="text-[15px] font-medium mb-1.5 mx-2">Full Name :</label>
<input type="text"
value={Message.FullName}
onChange={(e)=>{
    SetMessage({...Message , FullName : e.target.value})
}} 
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 mx-2"/>


<label className="text-[15px] font-medium mb-1.5 mx-2">Email Address :</label>
<input type="text" 
value={Message.Email}
onChange={(e)=>{
    SetMessage({...Message , Email:e.target.value})
}}
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 mx-2"/>

<label className="text-[15px] font-medium mb-1.5 mx-2">Your Message :</label>
<textarea name="complaint" 

value={Message.SnendMessage}
onChange={(e)=>{
    SetMessage({...Message , SnendMessage : e.target.value})
}}
className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 mx-2"/> 
<div className="w-full flex justify-center items-center">
    <button className={!isFormValid() ? btnclass2 : btnclass1}
    disabled={!isFormValid()}
    onClick={handelSendMessage}
    >Send Message</button>
    </div>

</form>
</div>


</div>
<div className="flex flex-col gap-4 pt-2.5 pl-6">
    <h1 className="font-medium text-[15px]">Contact with Us : </h1> 

    <div className="flex flex-row gap-4"> 
    <img src={FacebookIcon} alt="" width="40" height="40"/>
    <a className="pt-2" href="https://www.facebook.com/">facebook.com/eliteeschool</a>
    </div>
    <div className="flex flex-row gap-4">
      <img src={Instgram} alt="" width="40" height="40"/>
      <a href="https://www.instagram.com/" className="pt-2">instagram.com/elitee__school</a>
      </div>

      <div className="flex flex-row gap-4">
      <PiPhoneLight className="text-[40px]"/>
      <span className="pt-1">+963 951 814 259</span>
      </div>
      
      
      </div>
</div>









 
 
 
 
 </>)

}
export default Complaint;


//#0092ab فاتح 
// 
//#004d79 غامق 



// const [Message , SetMessage] = useState({
// FullName :"",
// Email :"" , 
// SnendMessage :"" ,
// })


// let btnclass1 = `bg-green-500 w-[40%] text-[20px] font-medium  rounded-xl hover:scale-110 duration-200 cursor-pointer mb-8 mt-6`

// let btnclass2 = ` bg-gray-200 w-[40%] text-[20px]  font-medium  rounded-xl mb-8 mt-6`
// function handelSendMessage (h){
//     h.preventDefault()
//     console.log("true Message")
//     SetMessage({FullName:"" ,Email:"" , SnendMessage:"" })
// }
// const isFormValid = () => {
// return(
//          Message.Email&&
//     Message.FullName &&
//     Message.SnendMessage
// )

// }

//     return ( <>
    
//     <div className="min-h-screen min-w-screen bg-gray-300 ">
// <div className="w-full h-[30vh] ml-10 pt-10">
// <h1 className="text-[20px] text-black" >You can reach us by sending a message or submitting a complaint through the box below</h1>
// <h1 className="text-[20px]">You can also contact us via the phone numbers listed below or through our official social media pages</h1>
// </div>

// <img src="/images/30.png"></img>


// <div className="w-[100%] flex justify-center items-center" >
// <div className="w-[40%] bg-gray-400 flex justify-center items-center  rounded-2xl">
    

//         <form className="w-full flex flex-col">

// <div className="flex flex-row justify-center items-center gap-4 w-full h-[40px]">

// <h1 className=" font-medium text-[20px] mt-2 ">Message Box</h1>
// <CiInboxIn  className="w-[40px] h-[40px] "/>

// </div>

// <label className="text-[15px] font-medium mb-1.5 mx-2">Full Name :</label>
// <input type="text"
// value={Message.FullName}
// onChange={(e)=>{
//     SetMessage({...Message , FullName : e.target.value})
// }} 
// className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 mx-2"/>


// <label className="text-[15px] font-medium mb-1.5 mx-2">Email Address :</label>
// <input type="text" 
// value={Message.Email}
// onChange={(e)=>{
//     SetMessage({...Message , Email:e.target.value})
// }}
// className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 mx-2"/>

// <label className="text-[15px] font-medium mb-1.5 mx-2">Your Message :</label>
// <textarea name="complaint" 
// value={Message.SnendMessage}
// onChange={(e)=>{
//     SetMessage({...Message , SnendMessage : e.target.value})
// }}
// className="bg-white rounded-lg focus:ring-1 ring-gray-700  focus:outline-none mb-3 h-7 mx-2"/> 
// <div className="w-full flex justify-center items-center">
//     <button className={!isFormValid() ? btnclass2 : btnclass1}
//     disabled={!isFormValid()}
//     onClick={handelSendMessage}
//     >Submit</button>
//     </div>

// </form>
// </div>




// </div>
//     </div>
    
    
    
    
//     </> );
// }