import React from 'react'
import { useApp } from '../../Context/AppContext'

const CONFIGS = {
  success: {
    icon:    '✅',
    wrapper: 'bg-white/10 backdrop-blur-xl border border-emerald-400/30 shadow-xl shadow-emerald-500/20',
    title:   'text-emerald-300',
    msg:     'text-white/70',
    bar:     'bg-gradient-to-r from-emerald-400 to-teal-400',
  },
  error: {
    icon:    '❌',
    wrapper: 'bg-white/10 backdrop-blur-xl border border-rose-400/30 shadow-xl shadow-rose-500/20',
    title:   'text-rose-300',
    msg:     'text-white/70',
    bar:     'bg-gradient-to-r from-rose-400 to-pink-400',
  },
  info: {
    icon:    'ℹ️',
    wrapper: 'bg-white/10 backdrop-blur-xl border border-violet-400/30 shadow-xl shadow-violet-500/20',
    title:   'text-violet-300',
    msg:     'text-white/70',
    bar:     'bg-gradient-to-r from-violet-400 to-blue-400',
  },
}

const ToastItem = ({ toast }) => {
  const cfg = CONFIGS[toast.type] ?? CONFIGS.info

  return (
    <div className={`relative overflow-hidden w-80 rounded-2xl p-4 flex gap-3 items-start animate-slide-in-right ${cfg.wrapper}`}>
      <span className="text-lg flex-shrink-0 mt-0.5">{cfg.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-sm leading-snug ${cfg.title}`}>{toast.title}</p>
        <p className={`text-xs mt-0.5 leading-relaxed ${cfg.msg}`}>{toast.message}</p>
      </div>
      {/* Animated progress bar */}
      <span className={`absolute bottom-0 left-0 h-[3px] rounded-b-2xl animate-shrink-bar ${cfg.bar}`} />
    </div>
  )
}

const Toast = () => {
  const { toasts } = useApp()

  return (
    <div className="fixed bottom-5 right-5 z-[200] flex flex-col gap-2.5 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} />
        </div>
      ))}
    </div>
  )
}

export default Toast
