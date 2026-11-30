import { yupResolver } from "@hookform/resolvers/yup"
import PasswordField from "../../../components/PasswordField"
import FieldError from "../../../components/ui/FieldError"
import { registerUser } from "../../users/users.api"
import { useForm } from "react-hook-form"
import { Link, Navigate, useNavigate } from "react-router"
import { CreateUserSchema } from "../../users/schema/users.schema"
import { LuCircleCheckBig, LuUser } from "react-icons/lu"
import { paths } from "../../../app/paths"
import { useSessionToken } from "../../session/session.hooks"

function Register() {
  const navigate = useNavigate()
  const token = useSessionToken()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ resolver: yupResolver(CreateUserSchema) })

  async function onSubmit(data) {
    try {
      await registerUser(data)
      window.alert('Account created successfully!')
      navigate('/feed')
    } catch (err) {
      if (err.status === 409) {
        if (err.message.toLowerCase().includes('nik'))
          setError('nik', { message: 'NIK already registered' })
        else
          setError('email', { message: 'Email already registered' })
      }
      console.error(err)
    }
  }

  if (token)
    return <Navigate to={paths.myAccountRoot} replace />

  return (
    <div className="h-screen w-screen grid items-center justify-center p-2">
      <div className="bg-surface-container p-8 border border-outline shadow-lg rounded-2xl container max-w-lg">
        <header className="relative grid grid-cols-[1fr_auto]">
          <h1 className="text-lg text-secondary font-semibold font-serif">Register to WargaReport</h1>
          <p className="text-xs col-span-2">Register to start filing a complaint or upvote issues</p>
        </header>
        <main>
          <form className="mt-4 flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <label className="font-mono uppercase text-xs flex flex-col font-medium">
              Full Name (Nama Lengkap) *
              <span className="focus-within:shadow-[0_0_0_3px_black] focus-within:shadow-primary/50 focus-within:outline-primary focus-within:outline-1 flex items-center text-on-surface-low gap-2 border px-3 mt-2 border-outline rounded-xl">
                <LuUser />
                <input type="text" autoComplete="name"
                  placeholder="e.g Budi Santoso" name="name" className="py-3 w-full focus:shadow-none! focus:outline-none! focus:border-none!"
                  {...register('fullName')}
                />
              </span>
              <FieldError error={errors.fullName} />
            </label>
            <div className="grid md:grid-cols-2 items-center gap-4">
              <label className="font-mono uppercase text-xs flex flex-col font-medium">
                Email Address *
                <input type="email" autoComplete="email" className="border p-3 mt-2 border-outline rounded-xl text-on-surface-low"
                  placeholder="e.g. budi@wargareport.id" name="email" {...register('email')} />
                <FieldError error={errors.email} />
              </label>
              <label className="font-mono uppercase text-xs flex flex-col font-medium">
                Phone / Whatsapp *
                <input type="tel" autoComplete="tel" className="border p-3 mt-2 border-outline rounded-xl text-on-surface-low"
                  placeholder="+62 851-6666-7777" name="phone" {...register('phone')} />
                <FieldError error={errors.phone} />
              </label>
            </div>
            <label className="font-mono uppercase text-xs flex flex-col font-medium">
              NIK
              <input type="text" className="border p-3 mt-2 border-outline rounded-xl text-on-surface-low"
                placeholder="16 digits for verified resident badge (e.g. 3174...)" name="nik" {...register('nik')} />
              <FieldError error={errors.nik} />
            </label>
            <PasswordField type="password" autoComplete="new-password"
              placeholder="Create a password" name="password" label="Password *" {...register('password')}>
              <FieldError error={errors.password} />
            </PasswordField>
            <button type="submit" className="flex items-center w-full justify-center bg-primary text-on-primary text-xs rounded-full gap-2 p-2">
              <LuCircleCheckBig /> Create Account & Continue</button>
          </form>
          <span className="flex flex-wrap justify-between w-full">
            <Link to={paths.login} className="text-xs text-primary mt-2 inline-block">Already have an account?</Link>
            <Link to={paths.home} className="text-xs text-primary mt-4 inline-block">Home</Link>
          </span>
        </main>
      </div>
    </div>
  )
}

export default Register