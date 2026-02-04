
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm">
      <h2 className="text-2xl font-heading font-bold text-accentGreen">
        Branddut
      </h2>

      <div className="flex gap-12 items-center">
        <a href="#core" className="text-gray-700 hover:text-accentGreen transition-colors duration-200 font-medium">
          Platform
        </a>
        <a href="#stakeholders" className="text-gray-700 hover:text-accentGold transition-colors duration-200 font-medium">
          For Everyone
        </a>
        <a href="#services" className="text-gray-700 hover:text-accentGreen transition-colors duration-200 font-medium">
          Services
        </a>
        <a
          href="#join-vendors"
          className="px-6 py-2.5 rounded-lg bg-accentGreen text-white font-semibold hover:bg-accentGold transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}
