import './App.css'
import FirstPage from './assets/FirstPage'
import HomePage from './assets/HomePage' 
import AboutUs from './assets/about-us'
import Admin from './assets/admin'
import Contact from './assets/Contact'
import AdimnComponent from './assets/AdminComponent'
import { PencilIcon } from '@heroicons/react/24/outline'
import AdminDetails from './assets/AdminDetails '
import Admincomponent2 from './assets/AdminComponent2'
import Students from './assets/Students'
import AddStudent from './assets/AddStudents'
import { useState } from 'react'
import { StudentsCotext } from './assets/Context/StudentsContext'
import { Route, Routes } from 'react-router-dom'
import Teachers from './assets/Teachers'
import { TeachersContext } from './assets/Context/TeachersContext'
import Complaint from './assets/Complaint'
import { AdminCotext } from './assets/Context/AdminContext'
import Adminstrators from './assets/Admin/Adminstrators'
import WeeklyProgramme from './assets/TeacherPages/WeeklyProgramme'
import { ProgrammeContext } from './assets/Context/ProgrammeContext'
import ProgrammeStudent from './assets/StudentProgramme/ProgrammeStudent'
import FirstTeacher from './assets/TeacherPages/FisrtTeacher'
import Calendar from './assets/calendar'
// import { v4 as uuidv4 } from 'uuid';
import AddImage from './assets/AddImage'
import Admission from './assets/Admission'
import AddAdmin from './assets/Admin/AddAdmin'
import StudentForTeacher from './assets/TeacherPages/StudentForTeacher'
import FirstStudent from './assets/Firststudent'
import SecondStudent from './assets/Secondstudent.jsx'
import SetResult from './assets/SetResult.jsx'
import Token from './assets/token.jsx'
import ShowResult from './assets/ShowResult.jsx'
const initial = []
const initialTeacher =[]
const initialAdmin = [
// {
// id:uuidv4(),
// Name :"Hamzah",
// FatherName:"Fayez",
// Address:"Damascus",
// phoneNumber:"0944",
// Number:"1",
// Birthday:"2/11/2001",
// ClassNumber :"6",
// Gender:"Male",
// }
]
const initialProgramme = [
{
Day :"" ,
Firstlesson:"",
Secondlesson:"",
Thirdlesson:"",
Fourthlesson:"",
Fifthlesson:"",
Sixthlesson:"",

}
]
function App() {
  // Student part 
  const [StudentList , SetStudentList] = useState(initial)
  const[ShowAdd , SetShowAdd] = useState(false)
  const [EditMode , SetEditMode] = useState(false)
const [EditingStudent , SetEdittingStudent] = useState(null)
 // == Studetn part ==

 //Teachers part 
const [TeachersList , SetTeachersList] = useState(initialTeacher)
  const[ShowTAdd , SetShowTAdd] = useState(false)
  const [EditTMode , SetEditTMode] = useState(false)
const [EditingTeacher , SetEdittingTeacher] = useState(null)


 //== Teachers part ==

// Admin part 

const [AdminList ,SetAdminList] = useState(initialAdmin)
  const[ShowAdminAdd , SetShowAdminAdd] = useState(false)
  const [EditAdminMode , SetEditAdminMode] = useState(false)
const [EditingAdmin , SetEdittingAdmin] = useState(null)

//===Admin part ==

// Programme Part 
const [ProgrammeList , SetProgrammeList] = useState(initialProgramme)
const[ShowProgrammeAdd , SetShowProgrammeAdd] = useState(false)
  const [EditProgrammeMode , SetEditProgrammeMode] = useState(false)
const [EditingProgramme , SetEdittingProgramme] = useState(null)
//== Programme Part ==
  
  return (
    <ProgrammeContext.Provider value={{ProgrammeList , SetProgrammeList,ShowProgrammeAdd , SetShowProgrammeAdd , EditProgrammeMode , SetEditProgrammeMode,EditingProgramme , SetEdittingProgramme}}>
    <AdminCotext.Provider value={{AdminList ,SetAdminList,ShowAdminAdd , SetShowAdminAdd,EditAdminMode , SetEditAdminMode ,EditingAdmin , SetEdittingAdmin}}>
    <TeachersContext.Provider value={{TeachersList , SetTeachersList ,ShowTAdd , SetShowTAdd ,EditTMode , SetEditTMode ,EditingTeacher , SetEdittingTeacher}}>
  <StudentsCotext.Provider  value={{StudentList , SetStudentList ,ShowAdd,SetShowAdd ,EditMode,SetEditMode ,EditingStudent , SetEdittingStudent }}>
    <>
{/* <Adminstrators/> */}
 {/* <Teachers/> */}
{/* <Students/> */}
{/* <Complaint/> */}
{/* <SecondStudent/> */}
{/* <Token/> */}


  <Routes>
 <Route path="/" element={<HomePage/> } />
 <Route path="/Firststudent" element = {<FirstStudent/>}/>
<Route path="/Student" element = {<Students/>}/>
<Route path="/ShowResult" element = {<ShowResult/>}/>
<Route path="/Admin" element={<Admin/>}/>
<Route path="/AdminDetailes"  element={<AdminDetails/>}/>
<Route path="/AboutUS" element={<AboutUs/>}/>
<Route path="/teachers"  element={<Teachers/>}/>
<Route path="/complaint" element={<Complaint/>}/>
<Route path="/Admission" element={<Admission/>}/>
<Route path="/FirstTeacher" element={<FirstTeacher/>}/>
<Route path="/SetExam" element={<AddImage/>}/>
<Route path="/ProgrammeStudent" element={<ProgrammeStudent/>}/>
<Route path="/Calendar" element={<Calendar/>}/>
<Route path="/weeklyProgramme" element={<WeeklyProgramme/>}/>
<Route path="/Amins" element={<Adminstrators/>}/>
<Route path="/SetResult" element={<SetResult/>}/>
  </Routes>


  {/* <FirstStudent/> */}
  {/* <SetResult/> */}
{/*   
<Calendar/> */}
{/* <StudentForTeacher/> */}

{/* <AddAdmin/>  */}
{/* 
<Admin/> */}
{/* <FirstPage/> */}

{/* <AdminDetails/>  */}
{/* <AdimnComponent/>  */}
{/* <FirstTeacher/> */}
 {/* <Admincomponent2/> */}
{/* <AdminDetails/> */}
  {/* <AddImage/> */}
{/* <WeeklyProgramme/> */}
{/* <ProgrammeStudent/> */}
{/* 
<Admission/> */}
{/* <calendar/> */}
</>
</StudentsCotext.Provider>
</TeachersContext.Provider>
</AdminCotext.Provider>
</ProgrammeContext.Provider>
)
}

export default App
// Damascus suburb
//phone numbe
//Days of absence
//Days of justified absence
//Days of unjustified absence





{/* //<AboutUs/> */}


{/* 






//<Contact/>




//<AddStudent/> */}

{/* <Students/> */}
{/* 
<MainPageComponent/> */}


  // {/* //<FirstPage/>






//Please enter your complaint
//Complaints box






{/* 
 <HomePage/> */}
{/* <Routes>
 <Route path="/" element={<HomePage/> } />
<Route path="/Student" element = {<Students/>}/>
<Route path="/Admin" element={<Admin/>}/>
<Route path="/AdminDetailes"  element={<AdminDetails/>}/>
<Route path="/AboutUS" element={<AboutUs/>}/>
  </Routes> */}