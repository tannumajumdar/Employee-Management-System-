import React, { useState } from 'react'

const Login = ({ onLogin, onRegister }) => {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      const ok = onLogin(email.trim(), password)
      if (!ok) setError('Invalid email or password. Please try again.')
      setLoading(false)
    }, 420)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center p-4">

      {/* Decorative blur blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[-80px] w-80 h-80 rounded-full bg-violet-600/20 blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-sm animate-slide-down">

        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-900/60">
            W
          </div>
          <div>
            <p className="text-white font-bold text-xl leading-none tracking-tight">WorkFlow</p>
            <p className="text-indigo-400 text-xs font-medium mt-0.5">EMS Platform</p>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-2xl p-8 shadow-2xl">
          <h1 className="text-white text-2xl font-bold mb-1">Welcome back</h1>
          <p className="text-slate-400 text-sm mb-7">Sign in to access your workspace.</p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
                autoComplete="email"
                className="w-full px-4 py-3 rounded-xl bg-white border border-white/20 text-[#1e293b] placeholder-slate-400 outline-none text-sm transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete="current-password"
                className="w-full px-4 py-3 rounded-xl bg-white border border-white/20 text-[#1e293b] placeholder-slate-400 outline-none text-sm transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-2.5">
                <span className="text-rose-400 text-xs font-medium">{error}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-900/50 mt-1 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Signing in…
                </>
              ) : 'Sign in →'}
            </button>
          </form>

          {/* Register link */}
          <div className="mt-5 text-center">
            <p className="text-xs text-slate-500">
              New employee?{' '}
              <button
                type="button"
                onClick={onRegister}
                className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
              >
                Create an account
              </button>
            </p>
          </div>

          {/* Demo credentials */}
          <div className="mt-4 pt-5 border-t border-white/8">
            <p className="text-xs text-slate-500 text-center mb-3">Demo credentials</p>
            <div className="flex flex-col gap-2">

              {/* Admin */}
              <button
                type="button"
                onClick={() => { setEmail('admin@example.com'); setPassword('123') }}
                className="w-full bg-indigo-600/15 border border-indigo-500/25 hover:bg-indigo-600/25 rounded-xl px-3 py-2.5 text-left transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-indigo-300 font-bold">Admin</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">admin@example.com &nbsp;·&nbsp; 123</p>
                  </div>
                  <span className="text-[10px] text-indigo-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Fill ↗
                  </span>
                </div>
              </button>

              {/* Employee sample */}
              <button
                type="button"
                onClick={() => { setEmail('aarav1@example.com'); setPassword('123') }}
                className="w-full bg-white/5 border border-white/8 hover:bg-white/10 rounded-xl px-3 py-2.5 text-left transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-300 font-bold">Employee (Aarav)</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">aarav1@example.com &nbsp;·&nbsp; 123</p>
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    Fill ↗
                  </span>
                </div>
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
