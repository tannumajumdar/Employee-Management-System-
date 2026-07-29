import React, { useState, useEffect, useCallback } from 'react'
import { useApp } from '../../Context/AppContext'

const inputBase   = 'w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white/10 text-white placeholder-white/30 outline-none transition-all'
const inputNormal = `${inputBase} border-white/15 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/15 focus:bg-white/15`
const inputError  = `${inputBase} border-rose-400/50 focus:ring-2 focus:ring-rose-400/15`

const Field = ({ label, error, children }) => (
  <div>
    <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-1.5">
      {label}
    </label>
    {children}
    {error && <p className="text-xs text-rose-300 mt-1.5">{error}</p>}
  </div>
)

const AssignTaskModal = ({ employee, onClose }) => {
  const { addTask, showToast } = useApp()

  const [form,   setForm]   = useState({ title: '', description: '', category: '', date: '' })
  const [errors, setErrors] = useState({})

  const handleKey = useCallback((e) => { if (e.key === 'Escape') onClose() }, [onClose])
  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    setErrors(err => ({ ...err, [field]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.title.trim())       errs.title       = 'Task title is required.'
    if (!form.description.trim()) errs.description = 'Description is required.'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    addTask(employee.id, {
      title:       form.title.trim(),
      description: form.description.trim(),
      category:    form.category.trim() || 'General',
      date:        form.date || '',
    })
    showToast('success', 'Task Assigned!', `"${form.title.trim()}" → ${employee.name}`)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Blurred backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md pointer-events-none" />

      {/* Glass modal */}
      <div
        className="relative bg-white/[0.1] backdrop-blur-2xl border border-white/20 rounded-2xl shadow-2xl shadow-black/50 w-full max-w-md animate-fade-scale-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-white/10">
          <div>
            <h2 className="text-lg font-bold text-white">Assign New Task</h2>
            <p className="text-sm text-white/50 mt-0.5">
              To&nbsp;
              <span className="font-semibold" style={{ color: employee.color }}>
                {employee.name}
              </span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white/50 hover:text-white transition-all text-base leading-none ml-4 flex-shrink-0"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">

          <Field label="Task Title *" error={errors.title}>
            <input
              autoFocus
              value={form.title}
              onChange={set('title')}
              placeholder="e.g. Redesign the dashboard hero"
              maxLength={90}
              className={errors.title ? inputError : inputNormal}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Category">
              <input
                value={form.category}
                onChange={set('category')}
                placeholder="Design, Dev…"
                className={inputNormal}
              />
            </Field>
            <Field label="Due Date">
              <input
                type="date"
                value={form.date}
                onChange={set('date')}
                className={`${inputNormal} [color-scheme:dark]`}
              />
            </Field>
          </div>

          <Field label="Description *" error={errors.description}>
            <textarea
              value={form.description}
              onChange={set('description')}
              placeholder="Describe the requirements and expected deliverables…"
              rows={3}
              maxLength={600}
              className={`${errors.description ? inputError : inputNormal} resize-none`}
            />
          </Field>

          {/* Footer buttons */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-white/15 text-white/60 font-semibold text-sm hover:bg-white/10 hover:text-white transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 hover:from-blue-400 hover:to-violet-500 text-white font-semibold text-sm transition-all shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/50"
            >
              Assign Task →
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AssignTaskModal
