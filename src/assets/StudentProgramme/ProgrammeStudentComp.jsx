const ProgrammeStudentComp = ({Programme}) => {
    return ( <>
    

 
          
           <tr>
            <td className="border border-gray-300 px-4 py-2 w-32 font-bold">{Programme.Day}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Firstlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Secondlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Thirdlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Fourthlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Fifthlesson}</td>
             <td className="border border-gray-300 px-4 py-2">{Programme.Sixthlesson}</td>
             </tr>

    
    
    </> );
}
 
export default ProgrammeStudentComp;