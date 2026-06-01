import { BsWhatsapp } from 'react-icons/bs'

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918233220267?text=Hi! I want to discuss a project with OOPS WE-EDIT."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      title="Chat on WhatsApp"
    >
      <BsWhatsapp size={26} className="text-white" />
    </a>
  )
}
