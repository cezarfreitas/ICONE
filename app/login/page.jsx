'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock, User, AlertCircle, ArrowLeftRight, Heart } from 'lucide-react'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Credenciais das variáveis de ambiente
    const validUsername = process.env.NEXT_PUBLIC_LOGIN_USERNAME || 'icone'
    const validPassword = process.env.NEXT_PUBLIC_LOGIN_PASSWORD || 'admin@2025'

    // Simular delay de autenticação
    await new Promise(resolve => setTimeout(resolve, 500))

    if (username === validUsername && password === validPassword) {
      // Salvar no localStorage
      localStorage.setItem('authenticated', 'true')
      localStorage.setItem('username', username)
      
      // Redirecionar para home
      router.push('/')
    } else {
      setError('Usuário ou senha incorretos')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md border mb-6">
        <CardHeader className="space-y-2 text-center pb-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-black">
              Match CRM
            </h1>
            <ArrowLeftRight className="w-5 h-5 text-gray-700" />
            <h1 className="text-2xl font-bold text-black">
              Secretaria
            </h1>
          </div>
          <CardDescription className="text-sm text-gray-600">
            Entre com suas credenciais
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="username" className="text-xs font-medium">
                Usuário
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Digite seu usuário"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10 h-10 focus-visible:ring-gray-700"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="password" className="text-xs font-medium">
                Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-10 focus-visible:ring-gray-700"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-2 bg-red-50 border border-red-200 rounded-lg text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <p className="text-xs font-medium">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-10 bg-black text-white font-bold hover:bg-gray-800"
              disabled={loading}
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>
          
          <div className="mt-6 pt-4 border-t flex items-center justify-center gap-1.5 text-xs text-gray-600">
            <span>Feito com</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
            <span>por</span>
            <span className="font-semibold text-black">
              IDE | Negócios Digitais
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

