import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

export function WhatsAppButton() {
  const [isExpanded, setIsExpanded] = useState(false);
  const phoneNumber = "918756293808"; // WhatsApp number without + or spaces
  const defaultMessage = "Hello! I'm interested in Structure Buildify's services.";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, "_blank");
  };

  return (
    <>
      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {isExpanded && (
          <div className="absolute bottom-20 right-0 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border-2 border-green-500 p-6 w-80 animate-in slide-in-from-bottom-4 duration-300">
            <button
              onClick={() => setIsExpanded(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Chat with us!</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">We typically reply instantly</div>
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300">
                Have questions about our services? We're here to help! Click below to start a WhatsApp conversation.
              </p>

              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Start WhatsApp Chat</span>
              </button>

              <div className="text-xs text-slate-500 dark:text-slate-400 text-center">
                Available: Mon-Sat 9AM-7PM, Sun 10AM-5PM
              </div>
            </div>
          </div>
        )}

        {/* Main Button with Animation */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="relative bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white w-16 h-16 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 flex items-center justify-center group hover:scale-110"
          aria-label="Contact us on WhatsApp"
          style={{
            animation: "bounceGentle 3s ease-in-out infinite"
          }}
        >
          <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
        </button>

        {/* Pulse Animation Ring */}
        <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20 pointer-events-none"></div>
      </div>

      <style jsx global>{`
        @keyframes bounceGentle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </>
  );
}
