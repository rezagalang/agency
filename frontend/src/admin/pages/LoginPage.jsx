import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { api } from '../../lib/api.js'
import { Btn, Field, inputCls } from '../ui.jsx'
import { errMsg } from '../lib.js'

const schema = z.object({ email: z.string().trim().email('Masukkan alamat email yang valid'), password: z.string().min(1, 'Masukkan kata sandi Anda') })

export default function LoginPage() {
  const nav = useNavigate()
  const qc = useQueryClient()
  useEffect(() => { document.title = 'Masuk — Admin' }, [])
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) })
  const login = useMutation({
    mutationFn: (v) => api.post('/auth/login', v).then((r) => r.data.user),
    onSuccess: (user) => { qc.setQueryData(['me'], user); nav('/admin', { replace: true }) },
  })
  return (
    <div className="flex min-h-screen items-center justify-center bg-soft p-4">
      <form onSubmit={handleSubmit((v) => login.mutate(v))} noValidate className="w-full max-w-sm space-y-5 border border-line bg-white p-8 shadow-card">
        <h1 className="text-2xl">Masuk</h1>
        {login.isError && <p role="alert" className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errMsg(login.error)}</p>}
        <Field label="Email" htmlFor="email" error={errors.email?.message}><input id="email" type="email" autoComplete="username" className={`${inputCls} h-10`} {...register('email')} /></Field>
        <Field label="Kata sandi" htmlFor="password" error={errors.password?.message}><input id="password" type="password" autoComplete="current-password" className={`${inputCls} h-10`} {...register('password')} /></Field>
        <Btn type="submit" busy={login.isPending} className="w-full">Masuk</Btn>
      </form>
    </div>
  )
}
