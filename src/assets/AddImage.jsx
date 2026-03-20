import { useState } from "react";
import { useRef } from "react";
const AddImage = () => {
    const [preview , setPreview] = useState(null)
const [WideFile , SetWideFile] = useState(false)
const [SecondPreview , setSecondPreview] =useState(null)
const [WideSecondFile , SetWideSecondFile] = useState(false)
  const FirstfileInputRef = useRef(null)
  const SecondfileInput = useRef(null)
function handleFileChange(e){
const file = e.target.files[0]
if(file){
const previewURL = URL.createObjectURL(file)
setPreview(previewURL)
}

}

function handleRemoveImage(){
    if (preview) {
      URL.revokeObjectURL(preview)
      setPreview(null)
      SetWideFile(false)
if (FirstfileInputRef.current) {
        FirstfileInputRef.current.value = "";
      }
}}
function handelEditImage(){
SetWideFile(true)

}
function handelEditSecondImage(){
SetWideSecondFile(true)

}
function handelChangeWide(){
    SetWideFile(false)
}
function handelChangeSecondWide(){
    SetWideSecondFile(false)
}
function handleFileSecondChange(e){
const file = e.target.files[0]
if(file){
const SecondPreviewURL = URL.createObjectURL(file)
setSecondPreview(SecondPreviewURL)
}

}
function handleRemoveSecondImage(){
   if (SecondPreview) {
      URL.revokeObjectURL(SecondPreview)
      setSecondPreview(null)
      SetWideSecondFile(false)
if (SecondfileInput.current) {
        SecondfileInput.current.value = "";
      }
}}



    return(
<>
<div className="min-w-screen min-h-screen bg-gray-300  flex flex-col md:flex-row justify-center items-center md:justify-items-start md:items-start">


<div className="md:w-[35%] w-[80%] flex flex-col pt-20 pl-8
 
 bg-gray-300 
 
 gap-2"> 

<h1 className="font-medium text-[20px] pb-10">Here Can Teacher Enter Exam Files</h1>
    
    <div className="flex flex-col pb-4">
<label className="font-medium text-[20px]">Enter Exam File
    
</label>
<button className="bg-white  rounded-[10px] hover:scale-105 transition duration-200 cursor-pointer w-[60%]">
    <div className="flex felx-row">
 <input
        type="file"
        accept="image/*"
         ref={FirstfileInputRef} 
        onChange={handleFileChange}
        className=" cursor-pointer h-8 text-center w-[90%] "
      />
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 mt-1 mr-1.5">
             <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
</svg>
      
</div>
</button>
    


    {preview && (
        <div className="flex flex-col pt-6">
          <img
            src={preview}
            alt="Preview"
            className="w-64 h-64 object-cover rounded-lg shadow-lg border cursor-pointer"
            onClick={handelEditImage}
          />
          <button
            onClick={handleRemoveImage}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 cursor-pointer w-64 hover:scale-105 transition duration-200"
          >
            Delete File 
          </button>


        </div>
      )}

</div>
   
<div className="flex flex-col pb-4">
<label className="font-medium text-[20px]">Enter Extra Exam File
    
</label>
<button className="bg-white  rounded-[10px] hover:scale-105 transition duration-200 cursor-pointer w-[60%]">
    <div className="flex felx-row">
 <input
        type="file"
        accept="image/*"
        ref={SecondfileInput}
        onChange={handleFileSecondChange}
        className=" cursor-pointer h-8 text-center w-[90%] "
      />
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6 mt-1 mr-1.5">
             <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
</svg>
      
</div>
</button>
    


    {SecondPreview && (
        <div className="flex flex-col pt-6">
          <img
            src={SecondPreview}
            alt="Preview"
            className="w-64 h-64 object-cover rounded-lg shadow-lg border cursor-pointer"
            onClick={handelEditSecondImage}
          />
          <button
            onClick={handleRemoveSecondImage}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 cursor-pointer w-64 hover:scale-105 transition duration-200"
          >
            Delete File 
          </button>


        </div>
      )}
      </div>

</div>
 
   
 {/* </div>  */}

<div className="flex flex-col md:w-[60%] md:h-[60%] w-[80%] h-[80%] gap-10 pt-5 ">
{WideFile && (
<div className="h-full w-full bg-[#FFF9AF] flex justify-center items-center flex-col border-1">

 <img
            src={preview}
            alt="Preview"
            className=" object-cover shadow-lg  max-w-full max-h-full "
          />
<div className="flex flex-row gap-3 pb-4">
<button className="mt-4 px-4 py-2 bg-blue-500 text-white round cursor-pointer md:w-64  w-32 rounded-sm "
 onClick={handelChangeWide}
 
 >
Back

</button>

<button className="mt-4 px-4 py-2 bg-green-500 text-white round cursor-pointer md:w-64  w-32 rounded-sm ">

    Save
</button>
</div>



</div>






)}

{WideSecondFile && (
<div className="h-full w-full bg-[#FFF9AF] flex justify-center items-center flex-col border-1">

 <img
            src={SecondPreview}
            alt="Preview"
            className=" object-cover shadow-lg  max-w-full max-h-full"
          />

<div className="flex flex-row gap-3 pb-4">
<button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-sm cursor-pointer md:w-64 w-32 "
 onClick={handelChangeSecondWide}
 >
Back
</button>

<button className=" mt-4 px-4 py-2 bg-green-500 text-white rounded-sm cursor-pointer md:w-64 w-32 ">
    Save
</button>

</div>
</div>






)}
</div>

  </div>
</>
    )
}
 
export default AddImage;


//   const [preview, setPreview] = useState(null); // لتخزين رابط الصورة المؤقت

//   // الدالة التي تتعامل مع اختيار الملف
//   function handleFileChange(e) {
//     const file = e.target.files[0]; // نحصل على أول ملف فقط
//     if (file) {
//       const previewURL = URL.createObjectURL(file); // ننشئ رابط مؤقت
//       setPreview(previewURL); // نخزن الرابط في state
//     }
//   }

//   // دالة لإزالة الصورة وإلغاء الرابط المؤقت
//   function handleRemoveImage() {
//     if (preview) {
//       URL.revokeObjectURL(preview); // نحذف الرابط المؤقت من الذاكرة
//       setPreview(null); // نحذف الصورة من العرض
//     }
//   }

//   return (
//     <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
//       <h1 className="text-2xl font-semibold mb-6">رفع صورة وعرضها</h1>

//       {/* اختيار الصورة */}
//       <input
//         type="file"
//         accept="image/*"
//         onChange={handleFileChange}
//         className="mb-4"
//       />

//       {/* عرض الصورة إذا وُجدت */}
//       {preview && (
//         <div className="flex flex-col items-center">
//           <img
//             src={preview}
//             alt="Preview"
//             className="w-64 h-64 object-cover rounded-lg shadow-lg border"
//           />
//           <button
//             onClick={handleRemoveImage}
//             className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
//           >
//             حذف الصورة
//           </button>
//         </div>
//       )}
//     </div>
//   );