import React from 'react';

const AccProdigiesSection = () => {
  return (
    <div className=' bg-[#97664e] pt-[300px] mt-[-175px] pb-[300px]'>

       <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16 text-white">
          {/* Left column */}
          <div className="md:pr-16">
            <h2 className="leading-none">
              <span className="block text-3xl font-semibold tracking-[0.25em] md:text-4xl lg:text-5xl">
                ACCELERATING
              </span>
              <strong className="mt-2 block text-4xl font-extrabold tracking-[0.25em] md:text-5xl lg:text-6xl">
                PRODIGIES
              </strong>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">
              At Adroit, you’ll gain more than just an acceptance letter to an
              elite university—you’ll build lifelong connections, develop
              multidimensional skills, and gain transformative experiences to
              thrive in college and beyond.
            </p>
          </div>

          {/* Right column */}
          <div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {/* Stat 1 */}
              <div className="border-white/20">
                <h5 className="text-4xl font-extrabold md:text-5xl">850+</h5>
                <label className="mt-2 block text-xs font-semibold uppercase tracking-widest text-white/80 md:text-sm">
                  Acceptances Received
                </label>
              </div>

              {/* Stat 2 */}
              <div className="border-white/20">
                <h5 className="text-4xl font-extrabold md:text-5xl">
                  100+ Million USD
                </h5>
                <label className="mt-2 block text-xs font-semibold uppercase tracking-widest text-white/80 md:text-sm">
                  Total Financial Aid Received
                </label>
              </div>

              {/* Stat 3 */}
              <div className="border-white/20">
                <h5 className="text-4xl font-extrabold md:text-5xl">500+</h5>
                <label className="mt-2 block text-xs font-semibold uppercase tracking-widest text-white/80 md:text-sm">
                  T-50 University Offers
                </label>
              </div>

              {/* Stat 4 */}
              <div className="border-white/20">
                <h5 className="text-4xl font-extrabold md:text-5xl">300+</h5>
                <label className="mt-2 block text-xs font-semibold uppercase tracking-widest text-white/80 md:text-sm">
                  Students Served In Total
                </label>
              </div>
            </div>
          </div>
        </div>
       
      </div>

    </div>
  );
};

export default AccProdigiesSection;
