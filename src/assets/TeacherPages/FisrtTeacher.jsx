import { Link } from "react-router-dom";
const FirstTeacher = () => {
    return ( <>
    <div className="min-h-screen min-w-screen bg-gray-300 flex justify-center items-center gap-10 ">

<div className="md:w-[20%] md:h-[20%] w-[80%] h-[80%] bg-white rounded-sm flex flex-col justify-center items-center">


<Link to="/SetExam" className="block w-full">
<div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">Set Exam</h2>


</div>
</Link>

<Link to="/SetResult" className="block w-full">

<div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">Set Results</h2>


</div>
</Link>


<Link to="/Admin" className="block w-full" >

<div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">About Classes</h2>



</div>
</Link>

{/* <div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">About Teachers</h2>



</div> */}


{/* <div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">About Admins</h2>



</div> */}

<Link to="/ProgrammeStudent" className="block w-full" >

<div class="w-[90%] h-12 bg-gray-200 flex justify-center items-center  rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer m-3"> 
        
<h2 class="font-medium text-[15px] text-center">Programme</h2>



</div>
</Link>

</div>













    </div>
    
    
    
    
    </> );
}
 
export default FirstTeacher;