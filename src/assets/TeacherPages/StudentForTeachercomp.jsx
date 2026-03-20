const StudentForTeacherComp = ({List}) => {
    return ( <>
     <tr>
            <td className="border border-gray-300 px-4 py-2 w-32 font-bold">{List.Number}</td>
             <td className="border border-gray-300 px-4 py-2">{List.Name}</td>
             <td className="border border-gray-300 px-4 py-2">{List.FatherName}</td>
             <td className="border border-gray-300 px-4 py-2">{List.Address}</td>
             <td className="border border-gray-300 px-4 py-2">{List.phoneNumber}</td>
             <td className="border border-gray-300 px-4 py-2">{List.DaysOfJustifiedAbsence}</td>
             <td className="border border-gray-300 px-4 py-2">{List.DaysOfUnjustifiedAbsence}</td>
              <td className="border border-gray-300 px-4 py-2">{List.ClassNumber}</td>
             <td className="border border-gray-300 px-4 py-2">{List.Birthday}</td>
             <td className="border border-gray-300 px-4 py-2">{List.Gender}</td>
         
             </tr>
    </> );
}
 
export default StudentForTeacherComp;

//    <td className="border border-gray-300 px-4 py-2 w-32">{student.Number}</td>
//              <td className="border border-gray-300 px-4 py-2">{student.Name}</td>
//              <td className="border border-gray-300 px-4 py-2">{student.FatherName}</td>
//              <td className="border border-gray-300 px-4 py-2">{student.Address}</td>
//              <td className="border border-gray-300 px-4 py-2">{student.phoneNumber}</td>
//              <td className="border border-gray-300 px-4 py-2">{student.DaysOfJustifiedAbsence}</td>
//              <td className="border border-gray-300 px-4 py-2">{student.DaysOfUnjustifiedAbsence}</td>
//              <td className="border border-gray-300 px-4 py-2">{student. ClassNumber}</td>
//              <td className="border border-gray-300 px-4 py-2">{student.Birthday}</td>
//              <td className="border border-gray-300 px-4 py-2">{student.Gender}</td>