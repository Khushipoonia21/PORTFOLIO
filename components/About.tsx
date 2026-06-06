export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Building reliable software with purpose
          </h2>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-[#faf9fc] border border-violet-100 hover:border-violet-200 transition-colors duration-300">
            <p className="text-slate-600 leading-relaxed">
              I&apos;m a final-year Computer Science Engineering student with a
              strong interest in backend development and artificial intelligence.
              I enjoy designing systems that are efficient, maintainable, and
              solve real-world problems at scale.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#faf9fc] border border-violet-100 hover:border-violet-200 transition-colors duration-300">
            <p className="text-slate-600 leading-relaxed">
              From RESTful APIs with Spring Boot to AI-powered applications in
              Python, I bring a problem-solving mindset rooted in solid computer
              science fundamentals. I&apos;m actively seeking internship and
              full-time opportunities where I can contribute, learn, and grow as
              a software engineer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
