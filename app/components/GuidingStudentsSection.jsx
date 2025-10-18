// components/GuidingStudentsSection.jsx
export default function GuidingStudentsSection() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          {/* Left: Big stacked heading */}
          <div>
            <h2
              className="
                text-slate-800 uppercase
                tracking-[0.12em] leading-[1.05]
                text-5xl sm:text-6xl
              "
            >
              <span className="block font-light]">Guiding</span>
              <span className="block">Students</span>
              <span className="block">From the</span>
              <span className="block font-black">Ground-Up</span>
            </h2>
          </div>

          {/* Right: Tagline */}
          <div className="lg:text-right">
            <p className="text-slate-800 font-semibold text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl lg:ml-auto">
              We Help You Stand Out With Impactful Extracurriculars, Top Test
              Scores And, A Compelling Application
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
