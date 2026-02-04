
export default function Hero() {
  return (
    <section className="py-32 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-1/4 w-80 h-80 bg-accentGreen/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 w-96 h-96 bg-accentGold/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-8 relative z-10 grid gap-12 md:grid-cols-2 items-center">
        <div className="flex flex-col gap-6 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 leading-tight">
            Connect Spaces,<br />
            <span className="text-accentGreen">Create Value,</span><br />
            Thrive Together
          </h1>
          <p className="text-lg text-gray-600 max-w-md">
            The marketplace connecting vendors, organizers, and agencies. Book premium spaces, host thriving events, and scale your business.
          </p>
          <div className="flex gap-4 pt-4">
            <button className="px-6 py-3 bg-accentGreen text-white rounded-lg font-semibold hover:bg-accentGold transition-all duration-300 shadow-md hover:shadow-lg">
              For Vendors
            </button>
            <button className="px-6 py-3 border-2 border-accentGreen text-accentGreen rounded-lg font-semibold hover:bg-accentGreen hover:text-white transition-all duration-300">
              For Organizers
            </button>
          </div>
        </div>

        <div className="relative h-96 hidden md:block">
          <div className="absolute inset-0 bg-gradient-to-br from-accentGreen/5 to-accentGold/5 rounded-3xl border-2 border-accentGreen/20" />
          <div className="absolute top-10 right-10 w-32 h-32 bg-accentGreen/10 rounded-full" />
          <div className="absolute bottom-10 left-10 w-40 h-40 bg-accentGold/10 rounded-full" />
        </div>
      </div>
    </section>
  );
}
