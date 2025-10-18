"use client";
import React from 'react';
import BlogIntro from './BlogIntro';
import { useMemo } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Mousewheel, Keyboard } from "swiper/modules";
import "swiper/css";
import Link from 'next/link';

// === data (তোমার তালিকা) ===
// const ACCEPTANCES = [
//   { count: 30, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746526137-college-of-wooster.png", name: "College of Wooster" },
//   { count: 25, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525845-rit.png", name: "RIT" },
//   { count: 23, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528464-gettysburg-college.png", name: "Gettysburg College" },
//   { count: 16, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746533723-oberlin-college.png", name: "Oberlin College" },
//   { count: 15, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531412-rhodes-college.png", name: "Rhodes College" },
//   { count: 15, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525857-st.-lawrence-university.png", name: "St. Lawrence University" },
//   { count: 15, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746559447-texas-tech-university.png", name: "Texas Tech University" },
//   { count: 12, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525397-denison-university.png", name: "Denison University" },
//   { count: 10, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525334-bard-college.png", name: "Bard College" },
//   { count: 9, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529902-kenyon-college.png", name: "Kenyon College" },
//   { count: 9, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746524799-mount-holyoke-college.png", name: "Mount Holyoke College" },
//   { count: 9, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529825-new-york-university-abu-dhabi.png", name: "NYU Abu Dhabi" },
//   { count: 9, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531363-university-of-rochester.png", name: "University of Rochester" },
//   { count: 8, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746536032-bennington-college.png", name: "Bennington College" },
//   { count: 7, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529802-lehigh-university.png", name: "Lehigh University" },
//   { count: 7, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529980-rice-university.png", name: "Rice University" },
//   { count: 7, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746692720-university-of-florida.png", name: "University of Florida" },
//   { count: 6, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746526919-bryn-mawr-college.png", name: "Bryn Mawr College" },
//   { count: 6, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528325-dartmouth-college.png", name: "Dartmouth College" },
//   { count: 6, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529814-reed-college.png", name: "Reed College" },
//   { count: 6, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531372-vanderbilt-university.png", name: "Vanderbilt University" },
//   { count: 5, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528552-davidson-college.png", name: "Davidson College" },
//   { count: 5, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746525833-new-york-university.png", name: "New York University" },
//   { count: 5, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746692765-university-of-illinois-urbana-champaign.png", name: "UIUC" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746562509-boston-university.png", name: "Boston University" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528393-colby-college.png", name: "Colby College" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746692853-emory-university.png", name: "Emory University" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528580-georgia-tech.png", name: "Georgia Tech" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528343-grinnell-college.png", name: "Grinnell College" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746562549-sewanee.png", name: "Sewanee" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531340-smith-college.png", name: "Smith College" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746692830-university-of-north-carolina-chapel-hill.png", name: "UNC Chapel Hill" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531331-vassar-college.png", name: "Vassar College" },
//   { count: 4, logo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746531279-washington-and-lee-university.png", name: "Washington & Lee University" },
//   // ... (rest same as your array)
// ];

const cards = [
  {
    title: "Stanford Pre-Collegiate Summer Institutes",
    href: "/resources/summer-programs/1740978950-stanford-pre-collegiate-summer-institutes",
    img: "https://adroitlive.blob.core.windows.net/blog-featured-photo/host/1746386611-stanford-p.png",
    alt: "Stanford Pre-Collegiate Summer Institutes",
    category: "Summer Programs",
    backgroundColor: "#E17F00",
    ariaLabel: "Read about Stanford Pre-Collegiate Summer Institutes"
  },
  {
    title: "Yale Summer Program in Astrophysics",
    href: "/resources/summer-programs/1740978914-yale-summer-program-in-astrophysics",
    img: "https://adroitlive.blob.core.windows.net/blog-featured-photo/host/1746386595-yale-summe.png",
    alt: "Yale Summer Program in Astrophysics",
    category: "Summer Programs",
    backgroundColor: "#7E4C8B",
    ariaLabel: "Read about Yale Summer Program in Astrophysics"
  },
  {
    title: "British Biology Olympiad 2025",
    href: "/resources/olympiads/1740978831-british-biology-olympiad-2024",
    img: "https://adroitlive.blob.core.windows.net/blog-featured-photo/host/1746386579-british-bi.png",
    alt: "British Biology Olympiad 2025",
    category: "Olympiads",
    backgroundColor: "#254863",
    ariaLabel: "Read about British Biology Olympiad 2025"
  },
  {
    title: "US Medicine and Disease Olympiad 2025",
    href: "/resources/olympiads/1740978805-us-medicine-and-disease-olympiad-2024",
    img: "https://adroitlive.blob.core.windows.net/blog-featured-photo/host/1746386948-us-medicin.png",
    alt: "US Medicine and Disease Olympiad 2025",
    category: "Olympiads",
    backgroundColor: "#B34F34",
    ariaLabel: "Read about US Medicine and Disease Olympiad 2025"
  },
  {
    title: "USA Astrophysics Olympiad 2025",
    href: "/resources/olympiads/1740976737-usa-astronomy-astrophysics-olympiad-2024",
    img: "https://adroitlive.blob.core.windows.net/blog-featured-photo/host/1746386968-usa-astron.png",
    alt: "USA Astrophysics Olympiad 2025",
    category: "Olympiads",
    backgroundColor: "#E17F00",
    ariaLabel: "Read about USA Astrophysics Olympiad 2025"
  },
  {
    title: "5 Must-Enter Biology Olympiads",
    href: "/resources/olympiads/1742187216-5-biology-olympiads-for-international-high-school-",
    img: "https://adroitlive.blob.core.windows.net/blog-featured-photo/host/1746387310-5-biology-.png",
    alt: "5 Must-Enter Biology Olympiads",
    category: "Olympiads",
    backgroundColor: "#E17F00",
    ariaLabel: "Read about 5 Must-Enter Biology Olympiads"
  },
  {
    title: "Gold Medal Blueprint: Physics Olympiad",
    href: "/resources/olympiads/1742123573-how-to-win-a-gold-medal-at-the-international-physi",
    img: "https://adroitlive.blob.core.windows.net/blog-featured-photo/host/1746387631-gold-medal.png",
    alt: "Gold Medal Blueprint: Physics Olympiad",
    category: "Olympiads",
    backgroundColor: "#7E4C8B",
    ariaLabel: "Read about Gold Medal Blueprint: Physics Olympiad"
  },
  {
    title: "Stanford Medicine Summer Program",
    href: "/resources/summer-programs/1740979016-stanford-institute-for-medicine-summer-program",
    img: "https://adroitlive.blob.core.windows.net/blog-featured-photo/host/1746386667-stanford-m.png",
    alt: "Stanford Medicine Summer Program",
    category: "Summer Programs",
    backgroundColor: "#254863",
    ariaLabel: "Read about Stanford Medicine Summer Program"
  },
  {
    title: "Summer Science Program 2025",
    href: "/resources/summer-programs/1740978977-summer-science-program-2025",
    img: "https://adroitlive.blob.core.windows.net/blog-featured-photo/host/1746385240-summer-sci.png",
    alt: "Summer Science Program 2025",
    category: "Summer Programs",
    backgroundColor: "#B34F34",
    ariaLabel: "Read about Summer Science Program 2025"
  }
];



const COLORS = ["#7E4C8B", "#254863", "#B34F34", "#E17F00"];
const HomeBlogSection = () => {

  const items = useMemo(
    () => cards.map((c, i) => ({ ...c, bg: COLORS[i % COLORS.length] })),
    []
  );
  return (
    <div className='w-full bg-[#97664e] h-full pt-[230px] -mt-[207px] pb-[100px]'>
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-white'>
        <BlogIntro />

        {/* Carousel */}
        <div className="">
          <Swiper
            modules={[Autoplay, Mousewheel, Keyboard]}
            loop
            autoplay={{ delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true }}
            mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
            keyboard={{ enabled: true }}
            grabCursor
            slidesPerView={4}
            spaceBetween={28}
            centeredSlides={false}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 14 },
              480: { slidesPerView: 2, spaceBetween: 18 },
              768: { slidesPerView: 3, spaceBetween: 22 },
              1024: { slidesPerView: 4, spaceBetween: 28 },
              1440: { slidesPerView: 4, spaceBetween: 36 },
            }}
            className="!px-0"
          >
            {cards.map((c, i) => (
              <SwiperSlide key={`${c.title}-${i}`}>
                <article
                  className="
            w-full h-[360px] sm:h-[340px]
            rounded-[28px] overflow-hidden
            bg-white shadow-md ring-1 ring-black/10
            flex flex-col
          "
                >
                  {/* Top (white) */}
                  <div className="flex-1 bg-white grid place-items-center h-full w-full">
                    <Image
                      src={c.img}
                      alt={c.alt ?? c.title}
                      width={450}
                      height={400}
                      className="h-[200px] w-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* Bottom (colored band) */}
                  <div
                    className="p-4 text-white rounded-t-[0] rounded-b-[28px]"
                    style={{ backgroundColor: c.backgroundColor }}
                  >
                    <Link
                      href={c.href}
                      aria-label={c.ariaLabel ?? `Read about ${c.title}`}
                      className="block text-center text-sm sm:text-base font-medium "
                    >
                      {c.title}
                    </Link>

                    <div className="mt-2 text-center text-xs sm:text-sm text-white/95">
                      <span className="font-semibold">Category</span>
                      <span className="mx-1">|</span>
                      <span>{c.category}</span>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>


      </div>

    </div>
  );
};

export default HomeBlogSection;
