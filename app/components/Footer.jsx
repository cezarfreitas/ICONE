import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full mt-8 py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-gray-600">
          <span>Feito com</span>
          <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
          <span>por</span>
          <span className="font-semibold text-black">
            IDE | Negócios Digitais
          </span>
        </div>
      </div>
    </footer>
  )
}

