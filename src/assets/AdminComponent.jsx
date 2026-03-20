import { Link } from 'react-router-dom';
import { PencilIcon } from '@heroicons/react/24/outline'
const AdimnComponent = ({title, numberC , numberS ,grade_id}) => {
    console.log("this is the first componenw")
    console.log("the geade id from AdminComponent2 is " , grade_id)
    return ( 
      
     <div class="bg-white w-80 h-60  rounded-lg flex flex-col gap-4 items-center pt-8 shadow-xl shadow-gray-400 transition transform hover:scale-110  duration-400">
<header>
    <p class="text-2xl font-medium" >{title}</p>
</header>

    <div class="w-[90%] h-12 bg-gray-200 items-center flex flex-row rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer"> 
    <div class=" h-full rounded-lg">
         <PencilIcon className="w-10 h-11  text-[#014f82]" />
    </div>     
    <Link to={`/AdminDetailes?grade_id=${grade_id}`}>
         <div class="flex flex-col ml-4">
<h2 class="font-medium text-[15px]">number of Classes</h2>
<h2 class="font-medium">{numberC}</h2>
</div>
</Link>
    </div>

    <div class="w-[90%] h-12 bg-gray-200 items-center flex flex-row rounded-lg shadow-lg shadow-gray transition transform hover:scale-110  duration-400 hover:bg-gray-300 hover:cursor-pointer"> 
    <div class=" h-full rounded-lg">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-10 text-[#014f82] h-full">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
</svg>

    </div>     
    <Link to={`/AdminDetailes?grade_id=${grade_id}`}>
         <div class="flex flex-col ml-4">
<h2 class="font-medium text-[15px]">number of Students</h2>
<h2 class="font-medium">{numberS}</h2>
</div>
</Link>
    </div>
    
    </div>



     );
}
 
export default AdimnComponent;