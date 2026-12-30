import './App.css'
import Cards from './components/Cards'

function App() {
  return (
    <div className="page-grid min-h-screen">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between border-b border-white/10 py-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-[#c9ff8f] text-lg font-bold text-[#142019]">
              D.
            </span>
            <span className="text-xl font-bold tracking-tight">
              dev.collective
            </span>
          </div>
          <span className="hidden text-xs font-semibold uppercase tracking-[0.24em] text-[#a9b7ac] sm:block">
            Meet the people behind the pixels
          </span>
          <span className="rounded-full border border-[#c9ff8f]/40 px-3 py-1 text-xs font-semibold text-[#c9ff8f]">
            2026 EDITION
          </span>
        </header>

        <main>
          <section className="grid gap-9 border-b border-white/10 py-16 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:py-24">
            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-[#c9ff8f]">
                <span className="h-px w-8 bg-[#c9ff8f]" />
                Our team / 001
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.065em] text-white sm:text-7xl lg:text-[5.6rem]">
                The minds behind{" "}
                <span className="text-[#c9ff8f]">great interfaces.</span>
              </h1>
            </div>
            <div className="lg:pb-3">
              <p className="max-w-md text-base leading-8 text-[#a8b6ad]">
                A small team of builders who care about thoughtful design, clean
                code, and useful digital experiences.
              </p>
              <div className="mt-9 flex items-center gap-4">
                <span className="text-4xl font-semibold text-white">04</span>
                <span className="h-10 w-px bg-white/20" />
                <span className="text-xs uppercase leading-5 tracking-[0.18em] text-[#a8b6ad]">
                  Creative minds
                  <br />
                  one shared vision
                </span>
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16" aria-labelledby="team-heading ">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#c9ff8f]">
                  The lineup
                </p>
                <h2
                  id="team-heading"
                  className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                >
                  People who make it happen
                </h2>
              </div>
              <p className="text-sm text-[#a8b6ad]">
                Different skills. One direction.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <Cards
                user="Aarav Sharma"
                image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=85&fit=crop"
                userdesig="Frontend Developer"
                userlocation="Delhi, India"
                userExp="2 years exp."
                userbio="Turns complex ideas into clear, accessible interfaces people enjoy using."
              />
              <Cards
                user="Meera Kapoor"
                image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=85&fit=crop"
                userdesig="UX Researcher"
                userlocation="Chennai, India"
                userExp="3 years exp."
                userbio="Explores how people interact with products to inform design decisions."
              />
              <Cards
                user="Kabir Sethi"
                image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85&fit=crop"
                userdesig="Full Stack Developer"
                userlocation="Pune, India"
                userExp="3 years exp."
                userbio="Builds reliable systems and keeps the experience fast from server to screen."
              />
              <Cards
                user="Riya Nair"
                image="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=85&fit=crop"
                userdesig="Creative Developer"
                userlocation="Bengaluru, India"
                userExp="2 years exp."
                userbio="Brings personality to the web with thoughtful motion and playful details."
              />
            </div>
          </section>
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-7 text-xs text-[#819086]">
          <span>© 2026 dev.collective</span>
          <span>Built with care, curiosity, and a lot of coffee.</span>
        </footer>
      </div>
    </div>
  );
}

export default App
