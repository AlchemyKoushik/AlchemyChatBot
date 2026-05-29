import { ChatWidget } from './components/chat/ChatWidget'
import { ArrowRight, BarChart3, Briefcase, FileSpreadsheet } from 'lucide-react'

export default function App() {
  return (
    <main className="relative min-h-screen bg-[#F9FAFB] text-[#222222] font-sans antialiased overflow-x-hidden">
      {/* Decorative top ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[500px] pointer-events-none bg-gradient-to-b from-[#FFEFE3]/60 to-transparent blur-[120px] rounded-full" />

      {/* Header / Nav */}
      <header className="sticky top-0 z-40 w-full border-b border-[#E5E5E5] bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            {/* Custom SVG logo representing Alchemy Globe with dots */}
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F58634] to-[#FFA05E] text-white shadow-sm">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div>
              <span className="font-display text-[16px] font-extrabold tracking-wider text-[#303E60] uppercase">
                Alchemy
              </span>
              <span className="ml-1 text-[11px] font-semibold uppercase tracking-wider text-[#666666] hidden sm:inline-block">
                Research &amp; Analytics
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {['About Us', 'Team', 'Solutions', 'Who We Serve', 'Technology', 'Resources'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[14px] font-semibold text-[#4A5568] transition hover:text-[#F58634]"
              >
                {item}
              </a>
            ))}
          </nav>

          <div>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full bg-[#F58634] px-5 py-2 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#E27522] focus:outline-none focus:ring-2 focus:ring-[#F58634]/40"
            >
              Contact Us
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-4 pt-20 pb-16 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F58634]/30 bg-[#FFEFE3] px-3.5 py-1 text-[12px] font-semibold text-[#F58634]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F58634] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F58634]"></span>
            </span>
            Next-Gen Tech-Powered, Human-Led Solutions
          </div>

          {/* Heading */}
          <h1 className="mt-8 font-display text-[36px] font-extrabold tracking-tight text-[#303E60] sm:text-[54px] leading-tight">
            Act as an <span className="text-[#F58634]">Efficiency Enabler</span>. <br />
            Function as a <span className="text-[#303E60]">Growth Catalyst</span>.
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg leading-8 text-[#4A5568]">
            Since 2014, we serve a wide spectrum of global clients—including investment banks, private equity and venture capital firms, consulting practices, and corporates, across industries.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full bg-[#F58634] px-6 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-[#E27522] hover:-translate-y-0.5"
            >
              Explore Solutions
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full border border-[#E5E5E5] bg-white px-6 py-3.5 text-base font-bold text-[#303E60] shadow-sm transition hover:bg-[#F9FAFB] hover:border-[#303E60]/20"
            >
              Watch Video
            </a>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-[#E5E5E5]/60">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#303E60]">Our Solutions</h2>
          <p className="mt-4 text-base text-[#666666]">
            Empowering your growth with robust research, analytical support, and strategic advisory.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#F58634]/30 hover:-translate-y-1">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFEFE3] text-[#F58634]">
                <Briefcase size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#303E60]">Transactions Support</h3>
              <p className="mt-2 text-sm leading-6 text-[#666666]">
                Scalable deal advisory support for strategy, insight, and execution across investment pipelines.
              </p>
            </div>
            <a href="#" className="mt-6 flex items-center text-sm font-semibold text-[#F58634] hover:text-[#E27522]">
              Read More
              <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#F58634]/30 hover:-translate-y-1">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFEFE3] text-[#F58634]">
                <FileSpreadsheet size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#303E60]">Financial Research &amp; Valuation</h3>
              <p className="mt-2 text-sm leading-6 text-[#666666]">
                Valuation opinions, financial modeling, and benchmarking services tailored for transaction success.
              </p>
            </div>
            <a href="#" className="mt-6 flex items-center text-sm font-semibold text-[#F58634] hover:text-[#E27522]">
              Read More
              <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[#F58634]/30 hover:-translate-y-1">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFEFE3] text-[#F58634]">
                <BarChart3 size={22} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#303E60]">Insights &amp; Consulting</h3>
              <p className="mt-2 text-sm leading-6 text-[#666666]">
                Agile, data-dense market intelligence supporting strategic consulting and corporate excellence.
              </p>
            </div>
            <a href="#" className="mt-6 flex items-center text-sm font-semibold text-[#F58634] hover:text-[#E27522]">
              Read More
              <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E5E5E5] py-8 text-center text-xs text-[#666666]">
        <p>&copy; 2026 Alchemy Research &amp; Analytics. All rights reserved.</p>
      </footer>

      {/* Chat Bot Widget */}
      <ChatWidget />
    </main>
  )
}
