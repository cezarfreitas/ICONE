'use client'

import { useState } from 'react'
import axios from 'axios'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DollarSign, User, GraduationCap, BookOpen, Calendar, School, Phone, CheckCircle2, XCircle, Clock, UserCheck } from 'lucide-react'

export default function OpportunityCard({ opportunity }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [idEscolar, setIdEscolar] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Função para capitalizar nomes corretamente
  const capitalizeName = (text) => {
    if (!text) return ''
    
    // Converter para string caso não seja
    const textStr = String(text)
    if (!textStr || textStr.trim() === '') return ''
    
    // Lista de palavras que devem ficar em minúscula (exceto no início)
    const exceptions = ['de', 'da', 'do', 'dos', 'das', 'e']
    
    return textStr
      .toLowerCase()
      .split(' ')
      .map((word, index) => {
        // Primeira palavra sempre maiúscula, demais verificar exceções
        if (index === 0 || !exceptions.includes(word)) {
          return word.charAt(0).toUpperCase() + word.slice(1)
        }
        return word
      })
      .join(' ')
  }

  const handleMatriculaEfetivada = () => {
    setIsModalOpen(true)
  }

  const handleConfirmar = async () => {
    if (!idEscolar.trim()) {
      alert('Por favor, informe o ID Escolar')
      return
    }

    setIsSubmitting(true)
    
    try {
      const apiToken = process.env.NEXT_PUBLIC_SPRINTHUB_API_TOKEN
      const instance = process.env.NEXT_PUBLIC_SPRINTHUB_INSTANCE
      const apiUrl = process.env.NEXT_PUBLIC_SPRINTHUB_API_URL || 'https://sprinthub-api-master.sprinthub.app'
      
      // Fazer requisição PUT para atualizar a oportunidade
      const response = await axios.put(
        `${apiUrl}/crmopportunity/${opportunity.id}?i=${instance}&apitoken=${apiToken}`,
        {
          status: 'gain',
          fields: {
            'ID Escolar': idEscolar.trim()
          }
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )
      
      // Fechar modal e limpar
      setIsModalOpen(false)
      setIdEscolar('')
      
      alert('Matrícula efetivada com sucesso!')
      
      // Recarregar a página para atualizar a lista
      window.location.reload()
    } catch (error) {
      console.error('Erro ao efetivar matrícula:', error)
      const errorMessage = error.response?.data?.message || error.message || 'Erro ao efetivar matrícula'
      alert(`Erro ao efetivar matrícula: ${errorMessage}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancelar = () => {
    setIsModalOpen(false)
    setIdEscolar('')
  }

  const getStatusConfig = (status) => {
    const statusMap = {
      open: { 
        label: 'Aberta', 
        variant: 'default',
        icon: Clock,
        gradient: 'bg-black'
      },
      gain: { 
        label: 'Ganha', 
        variant: 'success',
        icon: CheckCircle2,
        gradient: 'bg-black'
      },
      lost: { 
        label: 'Perdida', 
        variant: 'destructive',
        icon: XCircle,
        gradient: 'bg-black'
      }
    }
    return statusMap[status] || { 
      label: status, 
      variant: 'outline',
      icon: Clock,
      gradient: 'bg-black'
    }
  }

  const formatCurrency = (value) => {
    if (!value) return 'R$ 0,00'
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Não definida'
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  const statusConfig = getStatusConfig(opportunity.status)
  const StatusIcon = statusConfig.icon
  const lead = opportunity.dataLead || {}

  return (
    <Card className="overflow-hidden flex flex-col h-full bg-white border border-gray-200 rounded-lg">
      <div className={`h-0.5 ${statusConfig.gradient}`} />
      
      <CardHeader className="pb-3 space-y-2">
        {opportunity.fields?.Unidade && (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <School className="w-3 h-3 text-orange-500" />
            <span className="font-medium">{capitalizeName(opportunity.fields.Unidade)}</span>
          </div>
        )}
        
        <CardTitle className="text-lg font-semibold line-clamp-2 leading-tight">
          {capitalizeName(opportunity.title) || 'Sem título'}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3 text-sm flex-1 pb-3">
        {/* Informações Principais - Duas Colunas */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-start gap-2">
            <GraduationCap className="w-4 h-4 text-orange-500 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Aluno</p>
              <p className="font-medium text-sm truncate">
                {capitalizeName(lead.nome_do_aluno) || <span className="text-gray-400">Não informado</span>}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <User className="w-4 h-4 text-orange-500 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Responsável</p>
              <p className="font-medium text-sm truncate">
                {capitalizeName(`${lead.firstname || ''} ${lead.lastname || ''}`.trim()) || 
                 <span className="text-gray-400">Não informado</span>}
              </p>
            </div>
          </div>
        </div>

        {/* Informações Acadêmicas */}
        <div className="pt-2 border-t border-gray-100 space-y-3">
          {/* Curso */}
          <div className="flex items-start gap-2">
            <BookOpen className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Curso</p>
              <p className="font-medium text-sm truncate">
                {capitalizeName(lead.curso || lead.Cursos || lead.curso_nome) || <span className="text-gray-400">Não informado</span>}
              </p>
            </div>
          </div>

          {/* Unidade */}
          <div className="flex items-start gap-2">
            <School className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Unidade</p>
              <p className="font-medium text-sm truncate">
                {capitalizeName(lead.unidade_icone || lead.unidade || lead.Unidade || opportunity.fields?.Unidade) || <span className="text-gray-400">Não informado</span>}
              </p>
            </div>
          </div>

          {/* Série */}
          <div className="flex items-start gap-2">
            <BookOpen className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Série</p>
              <p className="font-medium text-sm truncate">
                {capitalizeName(lead.ano || lead.Ano || lead.serie || lead.Serie || lead.ano_serie || lead['Ano  Serie'] || opportunity.fields?.['Ano  Serie']) || <span className="text-gray-400">Não informado</span>}
              </p>
            </div>
          </div>

          {/* Consultor (a) */}
          <div className="flex items-start gap-2">
            <User className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Consultor (a)</p>
              <p className="font-medium text-sm truncate">
                {(() => {
                  // Se user for um número (ID), não exibir, senão exibir o nome
                  const userValue = opportunity.user
                  if (typeof userValue === 'number' || (typeof userValue === 'string' && /^\d+$/.test(userValue))) {
                    return <span className="text-gray-400">Não informado</span>
                  }
                  return capitalizeName(userValue) || <span className="text-gray-400">Não informado</span>
                })()}
              </p>
            </div>
          </div>
        </div>

        {/* Informações extras */}
        <div className="pt-2 border-t border-gray-100 text-xs text-gray-500 space-y-2">
          <div className="flex items-center gap-1.5">
            <Phone className="w-3 h-3 text-orange-500" />
            {lead.whatsapp ? (
              <a 
                href={`https://wa.me/${lead.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-black transition-colors truncate"
              >
                {lead.whatsapp}
              </a>
            ) : (
              <span className="text-gray-400">Não informado</span>
            )}
          </div>
          {(lead.unidade_agendamento || lead.unidadeAgendamento || lead.unidade_de_agendamento) && (
            <div className="flex items-center gap-1.5">
              <School className="w-3 h-3 text-orange-500" />
              <span className="truncate">{capitalizeName(lead.unidade_agendamento || lead.unidadeAgendamento || lead.unidade_de_agendamento)}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="py-3 px-4 flex-col gap-1.5 mt-auto border-t border-gray-100">
        <Button 
          onClick={handleMatriculaEfetivada}
          className="w-full bg-black hover:bg-gray-800 text-white font-medium text-sm h-9"
          size="sm"
        >
          <UserCheck className="w-4 h-4 mr-1.5" />
          Efetivar Matrícula
        </Button>
        <p className="text-[10px] text-gray-400 text-center">
          #{opportunity.id}
        </p>
      </CardFooter>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Efetivar Matrícula</DialogTitle>
            <DialogDescription>
              Confirme a efetivação da matrícula e informe o ID Escolar.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <p className="text-sm">
                <span className="font-semibold">Oportunidade:</span> {capitalizeName(opportunity.title)}
              </p>
              {opportunity.dataLead && (
                <p className="text-sm">
                  <span className="font-semibold">Aluno:</span>{' '}
                  {capitalizeName(opportunity.dataLead.nome_do_aluno) || 
                   capitalizeName(`${opportunity.dataLead.firstname || ''} ${opportunity.dataLead.lastname || ''}`.trim())}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="idEscolar" className="text-sm font-semibold">
                ID Escolar *
              </Label>
              <Input
                id="idEscolar"
                placeholder="Digite o ID Escolar"
                value={idEscolar}
                onChange={(e) => setIdEscolar(e.target.value)}
                disabled={isSubmitting}
                className="w-full"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancelar}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={handleConfirmar}
              disabled={isSubmitting}
              className="bg-black hover:bg-gray-800"
            >
              {isSubmitting ? 'Processando...' : 'Confirmar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
