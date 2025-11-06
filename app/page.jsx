'use client'

import { useRouter } from 'next/navigation'
import OpportunityList from './components/OpportunityList'
import AuthGuard from './components/AuthGuard'
import Footer from './components/Footer'
import { ArrowLeftRight, LogOut, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState, useEffect } from 'react'

export default function Home() {
  const router = useRouter()
  const [username, setUsername] = useState('')

  useEffect(() => {
    const user = localStorage.getItem('username')
    if (user) {
      setUsername(user)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('authenticated')
    localStorage.removeItem('username')
    router.push('/login')
  }

  return (
    <AuthGuard>
      <div className="w-full min-h-screen flex flex-col px-4 sm:px-6 lg:px-8 py-6">
        <header className="mb-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-xs text-gray-600 bg-white px-3 py-1.5 rounded-full border border-gray-200">
              <User className="w-3 h-3" />
              <span className="font-medium">{username}</span>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="gap-1.5 border-black text-black hover:bg-black hover:text-white h-8 text-xs"
            >
              <LogOut className="w-3 h-3" />
              Sair
            </Button>
          </div>
          
          <div className="text-center">
            <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 mb-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-black">
                Match CRM
              </h1>
              <ArrowLeftRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
              <h1 className="text-2xl sm:text-3xl font-bold text-black">
                Secretaria
              </h1>
            </div>
            <p className="text-gray-500 text-sm">
              Sistema de efetivação de matrículas
            </p>
          </div>
        </header>
        <OpportunityList />
        <Footer />
      </div>
    </AuthGuard>
  )
}
