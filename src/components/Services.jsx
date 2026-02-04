

export default function Services() {
  return (
    <section id="core" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-0 w-96 h-96 bg-accentGreen/30 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 right-0 w-96 h-96 bg-accentGold/25 rounded-full blur-3xl animate-pulse-subtle" />
      </div>

      <div className="max-w-6xl mx-auto px-8 grid gap-16 relative z-10">
        <div>
          <div className="flex items-center gap-4 mb-6 animate-fade-in-up">
            <div className="w-1.5 h-16 bg-accentGold rounded-full" />
            <h2 className="text-6xl md:text-7xl font-heading font-black text-black">
              <span className="text-accentGold">CORE</span> PLATFORM
            </h2>
          </div>
          <p className="text-xl text-gray-700 font-semibold max-w-xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>Two powerhouse features. Infinite possibilities.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="relative group animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-accentGreen to-accentGold rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300 animate-gradient-shift" style={{ backgroundSize: '200% 100%' }} />
            <div className="relative bg-black rounded-3xl p-10 flex flex-col gap-6">
              <div className="w-16 h-16 bg-accentGreen rounded-2xl flex items-center justify-center">
                <span className="text-2xl font-black text-black">📍</span>
              </div>
              <h3 className="text-3xl font-black text-white">Stall Booking</h3>
              <p className="text-lg text-gray-300">
                Connect with flea markets, pop-up events, and experience spaces. Book stalls, manage inventory, and grow your customer base in minutes.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3 group-hover:translate-x-2 transition-transform duration-300">
                  <span className="w-3 h-3 bg-accentGold rounded-full" />
                  Multi-event discovery and booking
                </li>
                <li className="flex items-center gap-3 group-hover:translate-x-2 transition-transform duration-300">
                  <span className="w-3 h-3 bg-accentGold rounded-full" />
                  Real-time availability and pricing
                </li>
                <li className="flex items-center gap-3 group-hover:translate-x-2 transition-transform duration-300">
                  <span className="w-3 h-3 bg-accentGold rounded-full" />
                  Integrated analytics and sales tracking
                </li>
              </ul>
            </div>
          </div>

          <div className="relative group animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-accentGold to-accentGreen rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-300 animate-gradient-shift" style={{ backgroundSize: '200% 100%' }} />
            <div className="relative bg-black rounded-3xl p-10 flex flex-col gap-6">
              <div className="w-16 h-16 bg-accentGold rounded-2xl flex items-center justify-center">
                <span className="text-2xl font-black text-black">⚙️</span>
              </div>
              <h3 className="text-3xl font-black text-white">Organizer Management</h3>
              <p className="text-lg text-gray-300">
                Create, manage, and scale physical and event-based spaces. Curate vendors, track performance, and build a thriving marketplace ecosystem.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3 group-hover:translate-x-2 transition-transform duration-300">
                  <span className="w-3 h-3 bg-accentGreen rounded-full" />
                  Event creation and vendor management
                </li>
                <li className="flex items-center gap-3 group-hover:translate-x-2 transition-transform duration-300">
                  <span className="w-3 h-3 bg-accentGreen rounded-full" />
                  Dynamic pricing and commission control
                </li>
                <li className="flex items-center gap-3 group-hover:translate-x-2 transition-transform duration-300">
                  <span className="w-3 h-3 bg-accentGreen rounded-full" />
                  Real-time dashboards and reporting
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
