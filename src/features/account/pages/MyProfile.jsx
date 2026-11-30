import { yupResolver } from "@hookform/resolvers/yup"
import { useForm } from "react-hook-form"
import { useOutletContext } from "react-router"
import { UpdateProfileSchema } from "../../users/schema/users.schema"
import FieldError from "../../../components/ui/FieldError"
import { updateProfile } from "../account.api"
import { fileToDataUrl } from "../../../utils/fileToDataUrl"
import { useEffect } from "react"


function MyProfile() {
  const { user } = useOutletContext()
  const { register, handleSubmit, trigger, watch, formState: { errors } } = useForm({
    mode: 'onSubmit',
    resolver: yupResolver(UpdateProfileSchema)
  })

  async function onSubmit({ avatar, ...rest }) {
    try {
      const updates = { ...rest }
      if (avatar)
        updates.avatar = await fileToDataUrl(avatar)

      await updateProfile(updates)
      window.alert('Profile Updated')
    } catch (err) {
      console.error(err)
      console.alert('Profile could not be saved')
    }
  }

  const initial = user.fullName.split(' ').length > 1 ? user.fullName.split(' ').splice(0, 2).reduce((prev, c) => `${prev}${c[0]}`, '') : user.fullName[0]

  const ava = watch('avatar')?.[0]
  const url = ava && URL.createObjectURL(ava)

  useEffect(() => () => url && URL.revokeObjectURL(url), [url])

  const { onChange, ...avatar } = register('avatar')

  return (
    <div className="bg-surface-container rounded-2xl px-8 py-6 border border-outline md:max-w-160 mt-4"
      id="profile">
      <hgroup>
        <h2 className="text-lg font-serif font-semibold text-secondary">Filer Identity & Preferences</h2>
        <p className="text-xs">Used to pre-fill future complaint forms and verify status inquiries.</p>
      </hgroup>
      <form className="flex flex-col gap-4 mt-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label className="flex flex-wrap gap-4 items-center cursor-pointer">
            {
              url
                ? <img src={url} alt="Avatar preview" className="h-18 w-18 rounded-full overflow-hidden object-cover" />
                : user.avatar
                  ? <img src={user.avatar} alt="Avatar preview" className="h-18 w-18 rounded-full overflow-hidden object-cover" />
                  : <span
                    className="w-18 h-18 bg-success-container text-on-success-container border-2 border-on-success-container/35 rounded-full inline-flex items-center justify-center uppercase">{initial}</span>
            }
            <span className="flex flex-col text-xs gap-1">
              <span className="font-semibold text-secondary">Profile photo</span>
              <span className="text-on-surface-low">JPG, PNG, or WebP. Square images work best.</span>
              <span className="text-secondary px-4 py-2 border border-outline w-fit rounded-full">Upload
                photo</span>
              <input type="file" className="hidden" multiple={false} {...avatar} onChange={(e) => {
                onChange(e)
                trigger('avatar')
              }} />
            </span>
          </label>
          <FieldError error={errors.avatar} />
        </div>
        <div>
          <label className="border-t border-outline font-mono pt-4 uppercase text-xs flex flex-col font-medium">
            Full Legal Name
            <input type="text" name="fullName" autoComplete="name" defaultValue={user.fullName}
              className="border p-3 mt-2 border-outline rounded-xl" {...register('fullName')} />
          </label>
          <FieldError error={errors.fullName} />
        </div>
        <div>
          <label className="font-mono uppercase text-xs flex flex-col font-medium">
            Primary Notification Email
            <input type="email" name="email" autoComplete="email" defaultValue={user.email}
              className="border p-3 mt-2 border-outline rounded-xl" {...register('email')} />
          </label>
          <FieldError error={errors.email} />
        </div>
        <div>
          <label className="font-mono uppercase text-xs flex flex-col font-medium">
            SMS Contact Number
            <input type="tel" name="phone" autoComplete="tel-local" defaultValue={user.phone}
              className="border p-3 mt-2 border-outline rounded-xl" {...register('phone')} />
          </label>
          <FieldError error={errors.phone} />
        </div>
        <div>
          <label className="font-mono uppercase text-xs flex flex-col font-medium">
            NIK
            <input type="text" name="nik" defaultValue={user.nik}
              className="border p-3 mt-2 border-outline rounded-xl" {...register('nik')} />
          </label>
          <FieldError error={errors.nik} />
        </div>
        <button type="submit"
          className="w-fit font-semibold px-4 py-2 bg-primary text-on-primary rounded-full">Save
          profile
          change</button>
      </form>
    </div>
  )
}

export default MyProfile