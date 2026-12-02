import { isRouteErrorResponse, Link, useRouteError } from "react-router"
import { paths } from "../app/paths"
import { FakeError } from "../lib/fakeServer/error"

export function RouteError({ className }) {
  const error = useRouteError()

  console.error(error)

  return (
    <main className={`${className} flex items-center justify-center`}>
      <div className="grid gap-4 p-4">
        {isRouteErrorResponse(error) || error instanceof FakeError
          ? (
            <>
              <h1 className="text-4xl font-semibold font-serif text-secondary">
                {error.status} {error.statusText}
              </h1>
              <p className="text-sm max-w-[30ch]">{error.data}</p>
            </>
          ) : (
            <>
              <h1 className="text-4xl font-semibold font-serif text-secondary">Oops!</h1>
              <p className="text-sm max-w-[30ch]">
                You've hit an unexpected error, please try again or{" "}
                <a href="mailto:report@wargareport.id" className="text-primary font-medium">
                  contact us.
                </a>
              </p>
            </>
          )}
        <Link to={paths.home} className="text-primary font-medium text-xs">
          Go back home
        </Link>
      </div>
    </main>
  )
}
