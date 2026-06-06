import Image from "next/image";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight">
              Hi, I&apos;m{" "}
              <span className="text-accent">Khushi Poonia</span>
            </h1>

            <p className="mt-4 text-accent font-medium text-sm tracking-wide uppercase">
              Computer Science Engineering Student
            </p>

            <p className="mt-4 text-lg text-accent-muted font-medium">
              Software Developer &nbsp;|&nbsp; Backend Developer
              &nbsp;|&nbsp; AI Enthusiast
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

          {/* Right Image */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">

              {/* Rotated Background Card */}
              <div className="absolute inset-0 bg-violet-100 rounded-[36px] rotate-3 scale-105" />

              {/* White Frame */}
              <div className="relative bg-white p-4 rounded-[36px] shadow-xl">

                {/* Image Container */}
                <div className="relative w-72 sm:w-80 lg:w-96 aspect-[3/4] overflow-hidden rounded-[28px]">
                  <Image
                    src="/khushi-profile.jpeg"
                    alt="Khushi Poonia"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 384px"
                  />
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}