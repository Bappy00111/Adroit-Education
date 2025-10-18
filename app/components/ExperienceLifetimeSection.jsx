import StudentCarousel from "./StudentCarousel";

// components/ExperienceLifetimeHeader.jsx
export default function ExperienceLifetimeHeader() {
  return (
    <section className="w-full bg-[#352f50]  py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-8">
        {/* row align-items-end -> grid + items-end */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-end gap-8 text-white">
          {/* Left col */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium leading-tight ">
            AN EXPERIENCE OF AND FOR A{" "}
            <strong className="font-extrabold ">LIFETIME</strong>
          </h2>

          {/* Right col (right aligned on lg+) */}
          <p className=" text-base sm:text-lg font-semibold lg:text-right">
            <strong>
              With tailored resources, personalized guidance, and a supportive community, we help
              students achieve success while making their application journey a fulfilling
              experience
            </strong>
          </p>
        </div>
      </div>
      <div>
        <StudentCarousel />
      </div>
    </section>
  );
}
