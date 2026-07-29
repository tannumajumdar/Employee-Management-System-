import React, { useState } from 'react'

const Register = ({ onRegister, onBack }) => {
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [confirm,  setConfirm]  = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim())           { setError('Full name is required.'); return }
    if (password.length < 3)    { setError('Password must be at least 3 characters.'); return }
    if (password !== confirm)   { setError('Passwords do not match.'); return }
    setLoading(true)
    setTimeout(() => {
      const ok = onRegister(name.trim(), email.trim(), password)
      if (!ok) setError('An account with this email already exists.')
      setLoading(false)
    }, 420)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center p-4">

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
          <h1 className="text-white text-2xl font-bold mb-1">Create account</h1>
          <p className="text-slate-400 text-sm mb-7">Register as a new employee.</p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                required
                autoComplete="name"
                className="w-full px-4 py-3 rounded-xl bg-white border border-white/20 text-[#1e293b] placeholder-slate-400 outline-none text-sm transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@company.com"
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
                placeholder="Min. 3 characters"
                required
                autoComplete="new-password"
                className="w-full px-4 py-3 rounded-xl bg-white border border-white/20 text-[#1e293b] placeholder-slate-400 outline-none text-sm transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                placeholder="Repeat your password"
                required
                autoComplete="new-password"
                className="w-full px-4 py-3 rounded-xl bg-white border border-white/20 text-[#1e293b] placeholder-slate-400 outline-none text-sm transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/25"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-2.5">
                <span className="text-rose-400 text-xs font-medium">{error}</span>
              </div>
            )}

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
                  Creating account…
                </>
              ) : 'Create Account →'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/8 text-center">
            <p className="text-xs text-slate-500">
              Already have an account?{' '}
              <button
                type="button"
                onClick={onBack}
                className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
