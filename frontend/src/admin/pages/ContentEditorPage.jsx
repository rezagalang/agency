import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../../lib/api.js'
import { sectionDefs, settingDefs } from '../config.js'
import { errMsg, toDefaults } from '../lib.js'
import { ErrorState, Spinner } from '../ui.jsx'
import ConfigForm from '../ConfigForm.jsx'
import { useToast } from '../ToastProvider.jsx'

export default function ContentEditorPage({ kind }) {
  const { key } = useParams()
  const def = (kind === 'sections' ? sectionDefs : settingDefs)[key]
  if (!def) return <ErrorState error={new Error('This section does not exist.')} />
  return <Editor key={`${kind}/${key}`} kind={kind} k={key} def={def} />
}

function Editor({ kind, k, def }) {
  const qc = useQueryClient()
  const toast = useToast()
  const isSection = kind === 'sections'
  const q = useQuery({ queryKey: ['admin', kind, k], queryFn: () => api.get(`/admin/${kind}/${k}`).then((r) => r.data) })
  const [published, setPublished] = useState(null)

  const save = useMutation({
    mutationFn: (body) => api.put(`/admin/${kind}/${k}`, body),
    onSuccess: () => { toast.success('Saved'); qc.invalidateQueries({ queryKey: ['admin', kind, k] }); qc.invalidateQueries({ queryKey: ['home'] }); qc.invalidateQueries({ queryKey: ['about'] }) },
    onError: (e) => toast.error(errMsg(e)),
  })

  if (q.isLoading) return <Spinner />
  if (q.isError) return <ErrorState error={q.error} onRetry={q.refetch} />

  const existing = (isSection ? q.data.content : q.data.value) ?? {}
  const isPublished = published ?? q.data.published ?? true
  const onSubmit = (values) => {
    const merged = { ...existing, ...values } // simpan field lain yang tidak ada di form
    save.mutate(isSection ? { content: merged, published: isPublished } : { value: merged })
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl">{def.title}</h1>
      <div className="mt-6 border border-line p-6">
        <ConfigForm fields={def.fields} defaultValues={toDefaults(def.fields, existing)} onSubmit={onSubmit} busy={save.isPending}>
          {isSection && (
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-heading">
                <input type="checkbox" className="h-4 w-4 accent-[#10265d]" checked={isPublished} onChange={(e) => setPublished(e.target.checked)} />Show this section on the website
              </label>
            </div>
          )}
        </ConfigForm>
      </div>
    </div>
  )
}
