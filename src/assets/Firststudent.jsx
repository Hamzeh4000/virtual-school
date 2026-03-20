import { Link } from "react-router-dom";
const FirstStudent = () => {
    return ( 
           <div className="min-h-screen min-w-screen bg-gray-300 flex justify-center items-center gap-10 ">

<div className="md:w-[20%] md:h-[20%] w-[80%] h-[80%] bg-white rounded-sm flex flex-col justify-center items-center">


<Link to={`/Admin?role=student`} className="block w-full">
<div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">My class</h2>


</div>
</Link>

{/* 
<div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">My teachers</h2>


</div> */}

<Link to="/ShowResult" className="block w-full" >

<div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">My results</h2>



</div>
</Link>

{/* <div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">My Admin</h2>



</div> */}


{/* <div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">Programme</h2>



</div> */}



</div>













    </div>
     );
}
 
export default FirstStudent;