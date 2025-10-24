'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'


export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState('')


const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setError('')
  const { error } = isSignUp  ? await supabase.auth.signUp({ email, password })
    : await supabase.auth.signInWithPassword({ email, password })
    if (error) setError(error.message)
    else router.push('/')
  }


return (
  <div className="flex flex-col items-center justify-center h-screen">
    <form onSubmit={handleSubmit} className="w-full max-w-sm p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4 text-center">
        {isSignUp ? 'Create Account' : 'Login'}
      </h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 w-full mb-3 rounded"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 w-full mb-3 rounded"
      />
      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
      <button type="submit" className="bg-blue-600 text-white w-full p-2 rounded">
        {isSignUp ? 'Sign Up' : 'Login'}
      </button>
      <p className="text-center mt-3 text-sm">
      {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button type="button" className="text-blue-600" onClick={() => setIsSignUp(!isSignUp)}>
        {isSignUp ? 'Login' : 'Sign Up'}
        </button>
      </p>
    </form>
  </div>
)}