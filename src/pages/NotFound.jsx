import { Link } from "react-router"
import { paths } from "../app/paths"

function NotFound() {
  return (
    <main className="grow flex items-center justify-center">
      <div className="grid gap-4 p-4">
        <h1 className="text-4xl font-semibold font-serif text-secondary">
          Page not found!
        </h1>
        <p className="text-sm max-w-[30ch]">The page could not be found, it may have been moved or deleted permanently.</p>
        <Link to={paths.home} className="text-primary font-medium text-xs">Go back home</Link>
      </div>
    </main>
  )
}

export default NotFound