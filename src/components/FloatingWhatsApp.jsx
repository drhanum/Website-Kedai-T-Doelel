import { MessageCircle } from 'lucide-react'
import { Button } from 'react-bootstrap'

function FloatingWhatsApp() {
  return (
    <Button as="a" variant="success" href="https://wa.me/6281315002696" target="_blank" rel="noreferrer" aria-label="Chat WhatsApp" className="floating-whatsapp">
      <MessageCircle size={26} />
    </Button>
  )
}

export default FloatingWhatsApp
