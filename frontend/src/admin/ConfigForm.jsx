import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FieldRenderer } from './fields.jsx'
import { Btn } from './ui.jsx'

export default function ConfigForm({ fields, defaultValues, schema, onSubmit, busy, submitLabel = 'Simpan perubahan', onCancel, parentOptions, optionSets, children }) {
  const { register, control, handleSubmit, formState: { errors } } = useForm({ defaultValues, resolver: schema ? zodResolver(schema) : undefined })
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {children}
      {fields.map((f) => <FieldRenderer key={f.name} f={f} control={control} register={register} errors={errors} parentOptions={parentOptions} optionSets={optionSets} />)}
      <div className="flex justify-end gap-2 border-t border-line pt-5">
        {onCancel && <Btn type="button" variant="secondary" onClick={onCancel}>Batal</Btn>}
        <Btn type="submit" busy={busy}>{submitLabel}</Btn>
      </div>
    </form>
  )
}