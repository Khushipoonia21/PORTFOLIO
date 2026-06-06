export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
              Hi, I&apos;m{" "}
              <span className="text-accent">Khushi Poonia</span>
            </h1>

            <p className="mt-4 text-accent font-medium text-sm tracking-wide uppercase">
              Final Year Computer Science Engineering Student
            </p>

            <p className="mt-4 text-lg text-accent-muted font-medium">
              Software Developer &nbsp;|&nbsp; Backend Developer &nbsp;|&nbsp; AI Enthusiast
            </p>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-lg">
              I&apos;m a passionate computer science student focused on building
              scalable backend systems and intelligent applications. I enjoy
              solving complex problems with clean code, strong fundamentals, and
              a user-first mindset.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center bg-accent text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-[#6b5b9a] transition-all duration-200 hover:shadow-md hover:shadow-violet-200"
              >
                View Projects
              </a>
              <a
                href="/Khushi_Poonia_Resume.pdf"
                download="Khushi_Poonia_Resume.pdf"
                className="inline-flex items-center justify-center border border-violet-200 text-slate-700 px-6 py-3 rounded-xl text-sm font-medium hover:border-accent hover:text-accent transition-all duration-200"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-accent-light rounded-3xl rotate-3 scale-105" />
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl bg-gradient-to-br from-violet-100 to-violet-50 border border-violet-100 flex items-center justify-center overflow-hidden shadow-sm">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto rounded-full bg-white/80 border border-violet-100 flex items-center justify-center mb-3">
                    <svg
                      className="w-12 h-12 text-accent-muted"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-slate-500 font-medium">Profile Photo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
