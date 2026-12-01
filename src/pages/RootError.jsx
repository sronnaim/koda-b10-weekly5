import { isRouteErrorResponse, Link, useRouteError } from "react-router"
import { paths } from "../app/paths"

function Error() {
  const error = useRouteError()

  console.error(error)

  if (isRouteErrorResponse(error))
    return (
      <main className="h-screen flex items-center justify-center">
        <div className="grid gap-4 p-4">
          <h1 className="text-4xl font-semibold font-serif text-secondary">
            {error.status} {error.statusText}
          </h1>
          <p className="text-sm max-w-[30ch]">{error.data}</p>
          <Link to={paths.home} className="text-primary font-medium text-xs">Go back home</Link>
        </div>
      </main>
    )

  return (
    <main className="h-screen flex items-center justify-center">
      <div className="grid gap-4 p-4">
        <h1 className="text-4xl font-semibold font-serif text-secondary">Oops!</h1>
        <p className="text-sm max-w-[30ch]">You've hit an unexpected error, please try again or <Link to={"mailto://report@wargareport.id"} className="text-primary font-medium">contact us.</Link></p>
        <Link to={paths.home} className="text-primary font-medium text-xs">Go back home</Link>
      </div>
    </main>
  );
}

export default Error