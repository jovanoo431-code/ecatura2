import { MessageCircle } from "lucide-react"

export function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/393533296926?text=Ciao%2C%20vorrei%20informazioni%20su%20un%20ricambio"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivici su WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 text-white shadow-2xl hover:bg-emerald-600 transition-all hover:scale-105 group"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden sm:inline font-semibold text-sm pr-1">Scrivici</span>
      <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-red-500 border-2 border-white animate-pulse" />
    </a>
  )
}
