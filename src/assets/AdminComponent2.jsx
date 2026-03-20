import { Link } from "react-router-dom";
const Admincomponent2 = ({numberT , numberS ,numberA , numberC , id , grade_id}) => {
    return ( 
    <div class="bg-white w-80 h-[21rem]  rounded-lg flex flex-col gap-4 items-center pt-8 shadow-xl shadow-gray-400 transition transform hover:scale-110  duration-400">
<header>
    <p class="text-2xl font-medium" >{numberC}</p>
    
</header>

    <div class="w-[90%] h-12 bg-gray-200 items-center rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer"> 
      
      <Link to={`/Student?grade=${id}&grade_id=${grade_id}`}>
      
         <div class="flex flex-col ml-4" >
<h2 class="font-medium text-[15px]">Students :</h2>
<h2 class="font-medium">{numberS}</h2>
</div>
</Link>
    </div>

    <div class="w-[90%] h-12 bg-gray-200 items-center rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer"> 
<Link to="/teachers">
         <div class="flex flex-col ml-4">
<h2 class="font-medium text-[15px]">Teachers :</h2>
<h2 class="font-medium">{numberT}</h2>
</div>
</Link>
    </div>

<div class="w-[90%] h-12 bg-gray-200 items-center rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer"> 
   <Link to="/Amins">
        <div class="flex flex-col ml-4">
<h2 class="font-medium text-[15px]">Adminstrator :</h2>
<h2 class="font-medium">{numberA}</h2>

</div>
</Link>
    </div>

   

<div class="w-[90%] h-12 bg-gray-200 items-center rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer"> 
      <Link to="/weeklyProgramme">
        <div class="flex flex-col ml-4">
<h2 class="font-medium text-[15px]">programme </h2>
</div>
 </Link>
    </div>
   
    </div>

     );
}
 
export default Admincomponent2;