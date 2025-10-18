"use client";

import { useMemo } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Mousewheel, Keyboard } from "swiper/modules";
import "swiper/css";

// === data (তোমার তালিকা) ===
const ACCEPTANCES = [
  { count: 30, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746526137-college-of-wooster.png", name: "College of Wooster" },
  { count: 25, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525845-rit.png", name: "RIT" },
  { count: 23, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528464-gettysburg-college.png", name: "Gettysburg College" },
  { count: 16, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746533723-oberlin-college.png", name: "Oberlin College" },
  { count: 15, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531412-rhodes-college.png", name: "Rhodes College" },
  { count: 15, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525857-st.-lawrence-university.png", name: "St. Lawrence University" },
  { count: 15, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746559447-texas-tech-university.png", name: "Texas Tech University" },
  { count: 12, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525397-denison-university.png", name: "Denison University" },
  { count: 10, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525334-bard-college.png", name: "Bard College" },
  { count: 9, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529902-kenyon-college.png", name: "Kenyon College" },
  { count: 9, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746524799-mount-holyoke-college.png", name: "Mount Holyoke College" },
  { count: 9, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529825-new-york-university-abu-dhabi.png", name: "NYU Abu Dhabi" },
  { count: 9, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531363-university-of-rochester.png", name: "University of Rochester" },
  { count: 8, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746536032-bennington-college.png", name: "Bennington College" },
  { count: 7, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529802-lehigh-university.png", name: "Lehigh University" },
  { count: 7, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529980-rice-university.png", name: "Rice University" },
  { count: 7, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746692720-university-of-florida.png", name: "University of Florida" },
  { count: 6, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746526919-bryn-mawr-college.png", name: "Bryn Mawr College" },
  { count: 6, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528325-dartmouth-college.png", name: "Dartmouth College" },
  { count: 6, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529814-reed-college.png", name: "Reed College" },
  { count: 6, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531372-vanderbilt-university.png", name: "Vanderbilt University" },
  { count: 5, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528552-davidson-college.png", name: "Davidson College" },
  { count: 5, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525833-new-york-university.png", name: "New York University" },
  { count: 5, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746692765-university-of-illinois-urbana-champaign.png", name: "UIUC" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746562509-boston-university.png", name: "Boston University" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528393-colby-college.png", name: "Colby College" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746692853-emory-university.png", name: "Emory University" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528580-georgia-tech.png", name: "Georgia Tech" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528343-grinnell-college.png", name: "Grinnell College" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746562549-sewanee.png", name: "Sewanee" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531340-smith-college.png", name: "Smith College" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746692830-university-of-north-carolina-chapel-hill.png", name: "UNC Chapel Hill" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531331-vassar-college.png", name: "Vassar College" },
  { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531279-washington-and-lee-university.png", name: "Washington & Lee University" },
  // ... (rest same as your array)
];

const COLORS = ["#7E4C8B", "#254863", "#B34F34", "#E17F00"];

export default function FinestAcceptances() {
  const items = useMemo(
    () => ACCEPTANCES.map((c, i) => ({ ...c, bg: COLORS[i % COLORS.length] })),
    []
  );

  return (
    <section className="w-full ">
      {/* Header */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="max-w-4xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900">
            <strong className="text-amber-600 font-extrabold">FINEST</strong> ACCEPTANCES
          </h2>
          <p className="mt-4 text-slate-700 text-base sm:text-lg font-semibold">
            <strong>
              Since 2017, we’ve mentored 300+ exceptional high school students, guiding them to top
              National Research Universities and Liberal Arts Colleges—securing over 100 million USD in scholarships
            </strong>
          </p>
        </div>
      </div>

      {/* Carousel */}
      <div className="mx-auto max-w-6xl px-2 sm:px-4 lg:px-6 mt-[90px]">
        <Swiper
          modules={[Autoplay, Mousewheel, Keyboard]}
          loop
          autoplay={{ delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true }}
          mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
          keyboard={{ enabled: true }}
          grabCursor
          // keep exactly 4 on desktop, but wider because container is wider
          slidesPerView={4}
          spaceBetween={28}
          centeredSlides={false}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 14 },
            480: { slidesPerView: 2, spaceBetween: 18 },
            768: { slidesPerView: 3, spaceBetween: 22 },
            1024: { slidesPerView: 4, spaceBetween: 28 },   // 4-ta
            1440: { slidesPerView: 4, spaceBetween: 36 },   // extra wide screens -> even wider cards
          }}
          className="!px-0"
        >
          {items.map((c, i) => (
            <SwiperSlide key={`${c.name}-${i}`}>
              <article
                className="h-[420px] w-full  ring-1 ring-black/10  flex flex-col justify-between"

              >
                <div className="text-center   h-full w-full rounded-t-2xl shadow"  style={{ backgroundColor: c.bg }}>
                  <div className="text-white text-7xl md:text-8xl font-extrabold leading-none">
                    {c.count}
                  </div>
                  <div className="text-white/90 text-xs sm:text-sm uppercase tracking-wider mt-2">
                    Acceptances
                  </div>
                </div>
                <div className="grid place-items-center bg-white h-full w-full rounded-b-2xl shadow">
                  <Image
                    src={c.logo}
                    alt={c.name}
                    className="h-14 w-auto object-contain"
                    width={100}
                    height={100}
                    loading="lazy"
                  />
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
