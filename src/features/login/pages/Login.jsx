import { LuArrowRight, LuMail } from "react-icons/lu"
import FieldError from "../../../components/ui/FieldError"
import PasswordField from "../../../components/PasswordField"
import { useForm } from "react-hook-form"
import { Link, Navigate, useNavigate } from "react-router"
import { yupResolver } from "@hookform/resolvers/yup"
import { LoginSchema } from "../../../schemas/auth"
import { login } from "../../session/session.api"
import { useSessionToken } from "../../session/session.hooks"
import { paths } from "../../../app/paths"

function Login() {
  const token = useSessionToken()

  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: yupResolver(LoginSchema) })

  async function onSubmit(data) {
    try {
      await login(data.email, data.password)

      window.alert('Logged in successfully!')
      navigate('/account')
    } catch (err) {
      if (err.status === 401)
        return setError('password', { message: "Incorrect credentials" })

      setError('password', { message: 'Login failed, try again later' })
    }
  }

  if (token)
    return <Navigate to={paths.myAccountRoot} replace />

  return (
    <div className="h-screen w-screen grid items-center justify-center">
      <div className="bg-surface-container p-8 border border-outline shadow-lg rounded-2xl">
        <header className="relative grid grid-cols-[1fr_auto]">
          <h1 className="text-lg text-secondary font-semibold font-serif">Sign In to WargaReport</h1>
          <p className="text-xs col-span-2">Sign in to lodge a complaint or upvote issues</p>
        </header>
        <main>
          <form className="mt-4 flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <label className="font-mono uppercase text-xs flex flex-col font-medium">
              Email Address
              <span className="focus-within:shadow-[0_0_0_3px_black] focus-within:shadow-primary/50 focus-within:outline-primary focus-within:outline-1 flex items-center text-on-surface-low gap-2 border px-3 mt-2 border-outline rounded-xl">
                <LuMail />
                <input type="email" autoComplete="email" name="email"
                  placeholder="Enter your Email" className="py-3 w-full focus:shadow-none! focus:outline-none! focus:border-none!" {...register('email')} />
              </span>
              <FieldError error={errors.email} />
            </label>
            <PasswordField type="password" autoComplete="current-password" name="password"
              placeholder="Enter your password" label="Password" {...register('password')}>
              <FieldError error={errors.password} />
            </PasswordField>
            <button type="submit" className="flex items-center w-full justify-center bg-primary text-on-primary text-xs rounded-full gap-2 p-2">Sign In <LuArrowRight /></button>
          </form>
          <span className="flex flex-wrap justify-between w-full">
            <Link to={paths.register} className="text-xs text-primary mt-4 inline-block">Don't have an account?</Link>
            <Link to={paths.home} className="text-xs text-primary mt-4 inline-block">Home</Link>
          </span>
        </main>
      </div>
    </div>
  )
}

export default Login