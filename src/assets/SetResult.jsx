import { useState } from "react";

function SetResult() {

const[ExamFile , SetExamFile] = useState(null) 

function handelFileChange(event){
const SelectedFile = event.target.files[0]
if(SelectedFile && SelectedFile.type == 'application/pdf'){
    SetExamFile(SelectedFile)
}else{
    alert("the file is not pdf")
}
}

// function handelUpload(){
//     if(!ExamFile){
//         alert("there is no file")
//         return
//     } 
    
//     const fileURL = URL.createObjectURL(ExamFile);
//     window.open(fileURL)
// }


function handelUpload() {
  if (!ExamFile) {
    alert("there is no file")
    return
  }

  const reader = new FileReader()

  reader.onload = () => {
    localStorage.setItem("examResult", reader.result)
    alert("File saved successfully")
    console.log("File saved succsed")
  }

  reader.readAsDataURL(ExamFile)
}







    return(
       <div className="min-h-screen min-w-screen bg-gray-300  flex justify-center items-center">
    <div className="flex flex-col items-center mt-10 bg-white p-6 rounded-xl shadow-lg w-[400px] mx-auto">
      <h2 className="text-xl font-semibold mb-4">Set Result :(PDF)</h2>

      <input
        type="file"
        accept="application/pdf"
        onChange={handelFileChange}
        className="border border-gray-400 p-2 rounded w-full"
      />

      {ExamFile && (
        <p className="mt-3 text-green-700">The Selected File : {ExamFile.name}</p>
      )}

      <button
        onClick={handelUpload}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800"
      >
   Upload File
      </button>
    </div>

</div>
    )
}

export default SetResult;



//  const [file, setFile] = useState(null);


//   // عند الرفع (هنا فقط نعرضه محليًا)
//   function handleUpload() {
//     if (!file) {
//       alert("لم يتم اختيار أي ملف!");
//       return;
//     }

//     // إنشاء رابط مؤقت لعرض الـ PDF
//     const fileURL = URL.createObjectURL(file);
//     window.open(fileURL); // يفتح الملف في تبويب جديد
//   }

//   return (
//     <div className="flex flex-col items-center mt-10 bg-white p-6 rounded-xl shadow-lg w-[400px] mx-auto">
//       <h2 className="text-xl font-semibold mb-4">رفع نتائج الطلاب (PDF)</h2>

//       <input
//         type="file"
//         accept="application/pdf"
//         onChange={handleFileChange}
//         className="border border-gray-400 p-2 rounded w-full"
//       />

//       {file && (
//         <p className="mt-3 text-green-700">📄 تم اختيار الملف: {file.name}</p>
//       )}

//       <button
//         onClick={handleUpload}
//         className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800"
//       >
//         رفع الملف
//       </button>
//     </div>
//   );
// }