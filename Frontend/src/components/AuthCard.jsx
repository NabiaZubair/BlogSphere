import React from 'react'

const AuthCard = ({ title, subtitle, children, footer }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl shadow-purple-100/50 border-slate-50 sm:p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            {title}
            </h1>
          {subtitle && <p className="text-sm text-slate-500 mt-2">
            {subtitle}
            </p>}
        </div>
        <div>
          {children}
        </div>

        {footer && <div className="text-center text-sm text-slate-500 mt-6">
          {footer}
        </div>}
      </div>
    </div>
  )
}

export default AuthCard
