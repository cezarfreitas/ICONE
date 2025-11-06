import './globals.css'

export const metadata = {
  title: 'CRM - Oportunidades',
  description: 'Sistema de gestão de oportunidades de vendas',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}



