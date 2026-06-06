export default function Resume() {
  return (
    <section id="resume" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
            Resume
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            My experience at a glance
          </h2>
          <p className="mt-4 text-slate-600">
            Download my resume to learn more about my education, skills, and projects.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="group p-8 rounded-2xl bg-white border border-violet-100 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/50 transition-all duration-300 text-center">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-accent-light flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
              <svg
                className="w-8 h-8 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
            </div>

            <h3 className="text-lg font-semibold text-slate-900">
              Khushi Poonia — Resume
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Computer Science Engineering &nbsp;·&nbsp; Final Year
            </p>

            <a
              href="/Khushi_Poonia_Resume.pdf"
              download="Khushi_Poonia_Resume.pdf"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-[#6b5b9a] transition-all duration-200 hover:shadow-md hover:shadow-violet-200"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
