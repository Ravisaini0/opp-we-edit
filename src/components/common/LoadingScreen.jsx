export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#0A0A0A] flex items-center justify-center z-[9999]">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="relative mb-8 loader-logo">
          <div className="w-24 h-24 mx-auto relative">
            <div className="absolute inset-0 rounded-full border-4 border-[#F5C518] opacity-20 animate-ping"></div>
            <div className="absolute inset-2 rounded-full border-2 border-[#F5C518] opacity-40 animate-spin" style={{animationDuration:'3s'}}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-[#F5C518]" style={{fontFamily:'Bebas Neue'}}>OO</span>
            </div>
          </div>
        </div>
        <div style={{fontFamily:'Bebas Neue'}} className="text-[#F5C518] text-3xl tracking-widest mb-2">OOPS! WE-EDIT</div>
        <p className="text-gray-500 text-sm">Creative Design & Editing Studio</p>
        <div className="mt-6 flex justify-center gap-1">
          {[0,1,2].map(i => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-[#F5C518]"
              style={{
                animation: `bounce 1s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`
              }}
            ></div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-8px); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
