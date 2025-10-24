'use client'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

function DashboardPage() {

  const router = useRouter();
  const [session, setSession] = useState<any>(null)

  const clickLogout = async () => { 
          await supabase.auth.signOut()
          router.push('/login')}

  useEffect(() => {
    const currentSession = supabase.auth.getSession()

    currentSession.then(({ data }) => {
      console.log('data: ', data)
      if (!data.session) router.push('/login')
      else setSession(data.session)
    })
  }, [router])


  if (!session) return <p>Loading...</p>

    return (
        <div>
          <h1>Welcome back!</h1>
          <p>Your productivity dashboard is ready</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/tasks" className="p-4 border rounded shadow hover:bg-gray-50">Tasks</a>
            <a href="/notes" className="p-4 border rounded shadow hover:bg-gray-50">Notes</a>
            <a href="/goals" className="p-4 border rounded shadow hover:bg-gray-50">Goals</a>
            <a href="/analytics" className="p-4 border rounded shadow hover:bg-gray-50">Analytics</a>
          </div>

          <button className="mt-6 bg-red-500 text-white px-4 py-2 rounded" onClick={clickLogout}>Logout</button>
        </div>
    )
}

export default DashboardPage