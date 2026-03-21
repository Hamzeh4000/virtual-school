import { PencilIcon } from '@heroicons/react/24/outline'
import { motion } from "framer-motion";
import MainPageComponent from './MainPageCompnent';
import { Link } from 'react-router-dom';
const HomePage = () => {
  // jjjjjjj
    return ( 
<div class="min-h-screen min-w-screen bg-[#FFF9AF] overflow-auto">
    <header>
        <div class="min-w-screen min-h-20 bg-[#FFF9AF] flex md:flex-row justify-evenly flex-col  items-center  rounded-xl ">
           <Link to="/AboutUS"> <h2 class="text-center text-gray-500 font-bold mt-3 transition transform hover:scale-110 hover:text-gray-700 duration-400"> about us  </h2>    </Link> 
          <Link to="/Admission"> 
          <h2 class="text-center text-gray-500 transition transform hover:scale-110 hover:text-gray-700 font-bold mt-3 duration-400"> Admission </h2>         
          
           </Link>
            <div style={{display:"flex" , flexDirection:"row" }}> 
                    
                    <div>
                        <h1 class="text-[#014f82] text-center text-4xl font-bold">Elite School</h1>
                        <div style={{width:"130px"  , height:"5px" , marginLeft:"20%" , borderRadius:"4px" , marginTop:"7px"}} class="bg-[#014f82]"></div>
                    </div>
                        <PencilIcon className="w-7 h-7  text-[#014f82] mt-2"  style={{}}/>   
 
            </div>
            <Link to= "/complaint">        <h2 class="text-center text-gray-500 font-bold mt-3 transition transform hover:scale-110 hover:text-gray-700 duration-400"> contact with us </h2>     </Link>
    <Link to="/calendar">
 <h2 class="text-center mt-3 flex flex-row gap-1.5 justify-center items-center  text-gray-500 font-bold text transition transform hover:scale-110 hover:text-gray-700 duration-400"> <span>
  calendar
    </span> 
    
    <span>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 ">
  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5 transition transform hover:scale-110 hover:text-gray-700 duration-400" />
</svg>

    </span>
    </h2>         </Link>
        </div>
    {/* <hr class="border-blue-500"></hr> */}
    </header>


        <h1 class="text-8xl font-extrabold text-center mt-8" >
<span class="text-[#014f82]">We Are </span>
<span class="text-[#014f82] text-[clamp(2rem,20vw,6rem)] overflow-hidden">Better Together</span>
        </h1>




{/* First div  */}

        <div class="flex md:flex-row flex-col mt-[100px] w-full min-h-[100vh] relative  ">

            <h1 class="text-[30px] font-medium text-[#1a2d3a]  md:absolute left-[100px] ">We go behond starndars education...</h1>


<img src="/images/1.jpg" class="w-[260px] h-[360px]  md:absolute top-[100px] left-[80px] mt-5 rounded-xl" />
<motion.h1 class="text-[50px] font-extrabold text-[#014f82] my-10 md:absolute top-[120px] left-[450px]"
    initial={{ opacity: 0, y: 40}}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}>

    
    <span class="ml-14">...So you'll be</span>
    <br/> ready for <span class="bg-cyan-300">college</span> <br/> and <span class="bg-cyan-300">everything</span> <br/> 
    <span class="bg-cyan-300">
    after
  </span>
  .
</motion.h1>
<img src="/images/5.png" class="w-[600px] h-[700px]  md:absolute right-0" />
</div>


{/* ==The First div ==  */}




{/* The Second div */}
     <div class="flex md:flex-row flex-col mt-[100px] w-full min-h-[100vh] relative ">

            <h1 class="text-[30px] font-medium text-[#1a2d3a]  md:absolute left-[100px] ">We believe learning should be expansive and exciting...</h1>


<img src="/images/7.jpg" class="w-[260px] h-[360px]  md:absolute top-[100px] mt-5 left-[80px] rounded-xl" />
<motion.h1 class="text-[50px] font-extrabold text-[#014f82] my-10 md:absolute top-[120px] left-[450px]" 
  initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 2, ease: "easeOut" }}>

    
    <span class="ml-14">...So you can</span>
    <br/> be the <span class="bg-green-400">architect</span> <br/> of your <span class="bg-green-400">own</span> <br/> 
    <span class="bg-green-400">
 adventure
  </span>
  .
</motion.h1>
<img src="/images/6.png" class="w-[600px] h-[700px]  md:absolute right-0" />
</div>

{/* == The Second div == */}




{/*  The third div  */}

     <div class="flex md:flex-row flex-col mt-[100px] w-full min-h-[100vh] relative ">

            <h1 class="text-[30px] font-medium text-[#1a2d3a]  md:absolute left-[100px] ">We empower teachers who love teaching...</h1>


<img src="/images/8.jpg" class="w-[260px] h-[360px]  md:absolute top-[100px] mt-5 left-[80px] rounded-xl" />
<motion.h1 class="text-[50px] font-extrabold text-[#014f82] my-10 md:absolute top-[120px] left-[450px]"
    initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 2, ease: "easeOut" }}>

    
    <span class="ml-14">...So you can</span>
    <br/> feel the <span class="bg-yellow-300">joy</span> in <br></br>
    <span class="bg-yellow-300">
 every    classroom
  </span>
  .
</motion.h1>
<img src="/images/9.png" class="w-[600px] h-[700px]  md:absolute right-0" />
</div>

{/*  == The third div == */}


<div class="flex md:flex-row  flex-col w-full min-h-96 justify-center items-center mb-20 mt-40 gap-1 ">
  <Link to="/Firststudent"> 
<MainPageComponent title="Students"
 iconid="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
 color="bg-[#D1FAE5]"
 hoverColor="bg-[#10B981]"
 text = "Students can take a look at the exam results and classroom distribution."
 />
</Link>
<Link to={`/Admin?role=admin`}>
<MainPageComponent title="Admin"
 iconid="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
 color="bg-[#FEE2E2]"
 hoverColor="bg-[#EF4444]"
 text = "Only the administrator can access this page."
 />
 </Link>

 <Link to="/FirstTeacher">
<MainPageComponent title="Teachers"
 iconid="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
 color="bg-[#EDE9FE]"
 hoverColor="bg-[#7C3AED]"
 text = "Teachers can take a look at Distribution of lessons and classes."
 />
</Link>

</div>
</div>

     );
}
 
export default HomePage
;

//519.763px

{/* <div class="bg-green-600 w-full h-[500px] relative mb-40">



<div class="bg-amber-400 w-[200px] h-[200px] absolute top-[30px] right-[0px]"></div>

<div class="bg-black w-[100px] h-[100px] absolute  top-40"></div>
<div class="bg-orange-500 w-[50px] h-[50px] absolute top-56"></div>
<div class="bg-fuchsia-500 w-[100px] h-[20px] absolute top-96"></div>
</div>


<div class="bg-green-600 w-full h-[500px] flex flex-row">



<div class="bg-amber-400 w-[200px] h-[200px]  transform translate-y-[70px] translate-x-[50px]"></div>

<div class="bg-black w-[100px] h-[100px] "></div>
<div class="bg-orange-500 w-[50px] h-[50px]  "></div>
<div class="bg-fuchsia-500 w-[100px] h-[20px]"></div>
</div>
 */}

//
// teacher
//  ...so you can feel the joy in every classroom.

//bg-[#ccd5ae]


// /*  */}

{/* <div className="min-h-screen flex items-center justify-center p-8 bg-gray-100">
      <div className="flex gap-6 max-w-5xl w-full">
        {/* Card 1 */}
        // <div className="group relative flex-1 rounded-xl overflow-hidden shadow-lg">
        //   {/* الصورة أو الخلفية */}
        //   <div className="absolute inset-0 bg-blue-600"></div> */}

          {/* محتوى الكرت الأساسي (above bg, under overlay) */}
          {/* <div className="relative z-10 p-6 text-white">
            <h3 className="text-2xl font-bold mb-2">عنوان الكرت</h3>
            <p className="text-sm opacity-90">هذا وصف قصير داخل الكرت.</p>
          </div> */}

          {/* OVERLAY: يبدأ مخفيًا، ويظهر عند تمرير الماوس على الأب (group-hover) */}
          {/* <div
            className={
              "absolute inset-0 z-20 flex items-center justify-center " +
              "bg-black/50 opacity-0 translate-y-4 " +
              "group-hover:opacity-100 group-hover:translate-y-0 " +
              "transition-all duration-300 ease-in-out pointer-events-none"
            }
          > */}
            {/* اجعل المحتوى داخل overlay لا يلتقط pointer إذا أردت أن يبقى click يعمل على الكرت */}
            {/* <div className="pointer-events-auto">
              <p className="text-white text-lg font-medium">نص يظهر عند hover</p>
            </div>
          </div>
    </div>
    </div> */}



 {/* <div className="relative flex-1 bg-blue-500 text-white p-6 rounded-xl
                  transform-gpu transition-transform transition-opacity transition-shadow duration-500 ease-in-out
                  group-hover:opacity-70 hover:opacity-100
                  hover:scale-110 hover:z-10 hover:shadow-2xl">

    {/* المحتوى الأساسي */}
    {/* <h3 className="text-xl font-bold">عنوان الكرت</h3>
    // <p>نص قصير يصف الكرت</p> */}

    {/* النص الذي يظهر عند hover */}
    {/* <div className="absolute bottom-4 left-1/2 -translate-x-1/2
//                     opacity-0 translate-y-4
//                     transition-all duration-500 ease-in-out
//                     group-hover:opacity-0 hover:opacity-100 hover:translate-y-0">
//       <span className="bg-white/20 px-4 py-2 rounded-lg text-sm">
//         هذا النص يظهر عند المرور بالماوس
//       </span>
//     </div>
//   </div>


// </div> */}

 {/* <div class=" group w-[200px] h-[400px] text-center bg-[#D1FAE5] p-6 rounded-xl 
                  transition-all duration-500 ease-in-out  
                  hover:opacity-100 
                hover:bg-[#10B981]
                  hover:scale-115 hover:z-10 hover:shadow-2x
                  flex flex-col  items-center justify-center
                  ">
<p class="text-2xl font-medium text-black mb-2">Students</p>
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-15 text-center">
  <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
</svg>

<div class="h-3/4">
        <p class="mt-4 opacity-0 text-[15px] font-medium transition-all duration-500
        group-hover:text-[#e8e5f5] group-hover:opacity-100 ">Students can take a look at the exam results and classroom distribution.</p>

</div>
 </div> */}

{/* <div class="group bg-[#FEE2E2] w-[200px] h-[400px] text-center
                  p-6 rounded-xl 
                  transition-all duration-500 ease-in-out 
                   hover:opacity-100 
                  hover:scale-115 hover:z-10 hover:shadow-2x
                  hover:bg-[#EF4444] flex flex-col items-center justify-center">
<p class="text-2xl font-medium text-black mb-2">Admin</p>
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-15">
  <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
</svg>


<div class="h-3/4">
      <p class="opacity-0 text-[15px] font-medium transition-all duration-500
        group-hover:text-[#e8e5f5]  group-hover:opacity-100 mt-4">Only the administrator can access this page.</p>
</div>
              
</div> */}

{/* <div class="group bg-[#EDE9FE] w-[200px] h-[400px] text-center
                  p-6 rounded-xl 
                  transition-all duration-500 ease-in-out 
                   hover:opacity-100 
                  hover:scale-115 hover:z-10 hover:shadow-2x
                  hover:bg-[#7C3AED] flex flex-col items-center justify-center">
            <p class="text-2xl font-medium text-black mb-2">Teachers</p>
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-15">
  <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
</svg>

<div class="h-3/4" >
             <p class="opacity-0 text-[15px] font-medium transition-all duration-500
        group-hover:text-[#e8e5f5] group-hover:opacity-100 mt-4">Teachers can take a look at Distribution of lessons and classes.</p>

</div>
</div> */}