const ShowResult =() =>{ function openFile() {
    const file = localStorage.getItem("examResult")
    if (!file) {
      alert("No result found")
      return
    }

 const byteCharacters = atob(file.split(',')[1])
  const byteNumbers = new Array(byteCharacters.length)

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i)
  }

  const byteArray = new Uint8Array(byteNumbers)
  const blob = new Blob([byteArray], { type: "application/pdf" })

  const url = URL.createObjectURL(blob)

  window.open(url)

  }

  return (
    <div className="flex justify-center items-center min-h-screen">
      <button
        onClick={openFile}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        View Result of Exam
      </button>
    </div>
  )









}
export default ShowResult;