function FieldError({ error }) {
  if (!error) return null

  if (Array.isArray(error) && error.length > 0)
    return <span className="text-xs text-danger mt-2 text-2xs">{error[0].message}</span>

  return <span className="text-xs text-danger mt-2 text-2xs">{error.message}</span>
}

export default FieldError