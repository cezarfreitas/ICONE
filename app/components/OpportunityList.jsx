'use client'

import { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import OpportunityCard from './OpportunityCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { RefreshCw, Search, X } from 'lucide-react'

export default function OpportunityList() {
  const [opportunities, setOpportunities] = useState([])
  const [rawOpportunities, setRawOpportunities] = useState([]) // Oportunidades brutas da API
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchOpportunities()
  }, [])

  const fetchOpportunities = async () => {
    setLoading(true)
    setError(null)

    try {
      const apiToken = process.env.NEXT_PUBLIC_SPRINTHUB_API_TOKEN
      const instance = process.env.NEXT_PUBLIC_SPRINTHUB_INSTANCE
      const apiUrl = process.env.NEXT_PUBLIC_SPRINTHUB_API_URL

      const response = await axios.post(
        `${apiUrl}/crm/opportunities/9?apitoken=${apiToken}&i=${instance}`,
        {
          filterByUsers: null,
          filterByStatus: ['open'],
          filterByExpectedCloseDate: null,
          filters: [],
          search: '',
          page: 0,
          limit: 100,
          columnId: 49,
          onlyArchived: false,
          searchBy: 'opportunity'
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )

      const opportunitiesData = Array.isArray(response.data) ? response.data : []
      setRawOpportunities(opportunitiesData)
    } catch (err) {
      setError(err.message || 'Erro ao carregar oportunidades')
      console.error('Erro ao buscar oportunidades:', err)
    } finally {
      setLoading(false)
    }
  }

  // Buscar todos os usuários e enriquecer oportunidades
  useEffect(() => {
    if (rawOpportunities.length > 0) {
      const enrichOpportunities = async () => {
        const apiToken = process.env.NEXT_PUBLIC_SPRINTHUB_API_TOKEN
        const instance = process.env.NEXT_PUBLIC_SPRINTHUB_INSTANCE
        const apiUrl = 'https://sprinthub-api-master.sprinthub.app'
        
        try {
          // Buscar todos os usuários de uma vez
          const response = await axios.get(
            `${apiUrl}/user?apitoken=${apiToken}&i=${instance}`
          )
          
          // Criar mapa de ID -> nome completo
          const users = Array.isArray(response.data) ? response.data : []
          const newUsersMap = {}
          
          users.forEach(user => {
            if (user && user.id) {
              // Usar completName se disponível, senão montar com name e lastName
              const fullName = user.completName || 
                               `${user.name || user.firstName || ''} ${user.lastName || ''}`.trim() || 
                               'Não informado'
              
              newUsersMap[user.id] = fullName
              newUsersMap[String(user.id)] = fullName
              newUsersMap[Number(user.id)] = fullName
            }
          })

          // Enriquecer oportunidades com os nomes
          const enrichedOpportunities = rawOpportunities.map(opp => {
            // Tentar encontrar o ID do usuário em diferentes campos possíveis
            const userId = opp.user || opp.userId || opp.assignedTo || opp.owner || opp.assigned_user_id || opp.user_id
            let userName = 'Não informado'
            
            if (userId !== undefined && userId !== null) {
              // Tentar encontrar o nome em diferentes formatos do ID
              userName = newUsersMap[userId] || 
                        newUsersMap[String(userId)] || 
                        newUsersMap[Number(userId)] || 
                        'Não informado'
              
              // Se ainda não encontrou e user já é uma string (pode ser nome), manter
              if (userName === 'Não informado' && typeof opp.user === 'string' && !/^\d+$/.test(opp.user)) {
                userName = opp.user
              }
            }
            
            return {
              ...opp,
              user: userName,
              userOriginalId: userId
            }
          })
          
          setOpportunities(enrichedOpportunities)
        } catch (err) {
          console.error('Erro ao buscar usuários:', err)
          // Se falhar, usar os dados brutos sem enriquecer
          setOpportunities(rawOpportunities)
        }
      }

      enrichOpportunities()
    }
  }, [rawOpportunities])

  // Filtrar oportunidades com base no termo de busca
  const filteredOpportunities = useMemo(() => {
    if (!searchTerm.trim()) return opportunities

    const term = searchTerm.toLowerCase()
    return opportunities.filter(opp => {
      const title = (opp.title || '').toLowerCase()
      const aluno = (opp.dataLead?.nome_do_aluno || '').toLowerCase()
      const responsavel = `${opp.dataLead?.firstname || ''} ${opp.dataLead?.lastname || ''}`.toLowerCase()
      const curso = (opp.fields?.Cursos || '').toLowerCase()
      const serie = (opp.fields?.['Ano  Serie'] || '').toLowerCase()
      const unidade = (opp.fields?.Unidade || '').toLowerCase()
      const whatsapp = (opp.dataLead?.whatsapp || '').toLowerCase()
      
      const cursoLead = (opp.dataLead?.curso || opp.dataLead?.Cursos || opp.dataLead?.curso_nome || '').toLowerCase()
      const unidadeLead = (opp.dataLead?.unidade_icone || opp.dataLead?.unidade || opp.dataLead?.Unidade || '').toLowerCase()
      const unidadeAgendamento = (opp.dataLead?.unidade_agendamento || opp.dataLead?.unidadeAgendamento || opp.dataLead?.unidade_de_agendamento || '').toLowerCase()
      const anoLead = (opp.dataLead?.ano || opp.dataLead?.Ano || '').toLowerCase()
      
      return title.includes(term) || 
             aluno.includes(term) || 
             responsavel.includes(term) ||
             curso.includes(term) ||
             cursoLead.includes(term) ||
             serie.includes(term) ||
             anoLead.includes(term) ||
             unidade.includes(term) ||
             unidadeLead.includes(term) ||
             unidadeAgendamento.includes(term) ||
             whatsapp.includes(term)
    })
  }, [opportunities, searchTerm])

  const clearSearch = () => {
    setSearchTerm('')
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px] bg-white rounded-xl sm:rounded-2xl p-8 sm:p-12 border">
        <RefreshCw className="w-10 h-10 sm:w-12 sm:h-12 text-black animate-spin mb-3 sm:mb-4" />
        <p className="text-base sm:text-lg text-gray-600">Carregando oportunidades...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px] bg-white rounded-xl sm:rounded-2xl p-8 sm:p-12 border text-center">
        <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">⚠️</div>
        <h3 className="text-xl sm:text-2xl font-bold text-destructive mb-2">Erro ao carregar dados</h3>
        <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">{error}</p>
        <Button onClick={fetchOpportunities} className="gap-2">
          <RefreshCw className="w-4 h-4" />
          Tentar Novamente
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Barra de Busca */}
      <div className="bg-white rounded-lg p-4 sm:p-5 border border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar por nome, aluno, curso, série, unidade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-10 h-10 text-sm bg-white border border-gray-200 focus:border-black transition-colors rounded-md"
          />
          {searchTerm && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {searchTerm && (
          <div className="mt-2 text-xs text-gray-500">
            <span className="font-medium text-black">{filteredOpportunities.length}</span> resultado(s)
          </div>
        )}
      </div>

      {filteredOpportunities.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] sm:min-h-[400px] bg-white rounded-xl sm:rounded-2xl p-8 sm:p-12 border text-center">
          <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">🔍</div>
          <h3 className="text-xl sm:text-2xl font-bold mb-2">Nenhuma oportunidade encontrada</h3>
          <p className="text-sm sm:text-base text-muted-foreground">
            {searchTerm ? 'Tente ajustar sua busca.' : 'Não há oportunidades disponíveis.'}
          </p>
          {searchTerm && (
            <Button 
              onClick={clearSearch} 
              variant="outline" 
              className="mt-4"
            >
              Limpar busca
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6">
          {filteredOpportunities.map((opportunity) => (
            <OpportunityCard 
              key={opportunity.id} 
              opportunity={opportunity} 
            />
          ))}
        </div>
      )}
    </div>
  )
}
