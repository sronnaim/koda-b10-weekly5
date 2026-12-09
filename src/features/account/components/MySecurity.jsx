import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import FieldError from '../../../components/ui/FieldError'
import PasswordField from '../../../components/ui/PasswordField'
import { UpdatePasswordSchema } from '../../../entities/users/users.schema'
import { usePasswordUpdate } from '../hooks/usePasswordUpdate'

function MySecurity() {
  const { register, handleSubmit, setError, reset, formState: { errors } } = useForm({
    resolver: yupResolver(UpdatePasswordSchema),
  })

  const update = usePasswordUpdate()

  async function onSubmit(data) {
    try {
      await update(data)
      window.alert('Password updated!')
      reset()
    } catch (err) {
      console.error(err)
      if (err.status === 403)
        return setError('currentPassword', { message: 'Invalid password' })

      setError('form', { message: 'Password could not be updated, try again later.' })
    }
  }

  return (
    <div className="flex flex-col gap-4 bg-surface-container rounded-2xl px-8 py-6 border border-outline md:max-w-160 mt-4"
      id="security">
      <hgroup>
        <h2 className="text-lg font-serif font-semibold text-secondary">Security
        </h2>
        <p className="text-xs">Change the password used to sign in to your WargaReport account.</p>
      </hgroup>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <PasswordField label='Current Password' placeholder="Current password" {...register('currentPassword')}>
          <FieldError error={errors.currentPassword} />
        </PasswordField>
        <PasswordField label='New Password' placeholder="At least 8 characters" {...register('newPassword')}>
          <FieldError error={errors.newPassword} />
        </PasswordField>
        <PasswordField label='Confirm New Password' placeholder="Confirm new password" {...register('confirm')}>
          <FieldError error={errors.confirm} />
        </PasswordField>
        <button type="submit"
          className="w-fit font-semibold px-4 py-2 bg-primary mt-2 text-on-primary rounded-full">Update
          password</button>
        <FieldError error={errors.form} />
      </form>
    </div>
  )
}

export default MySecurity