import { LuDatabaseBackup } from "react-icons/lu"

function ResetStoreBtn() {
  const handleClick = () => {
    localStorage.clear()
    window.location.reload()
  }

  return (
    <button onClick={handleClick} className="fixed inset-0 inline-block w-fit h-fit p-2 m-2 rounded-full bg-primary text-on-primary" type="button">
      <LuDatabaseBackup />
    </button>
  )
}

export default ResetStoreBtn