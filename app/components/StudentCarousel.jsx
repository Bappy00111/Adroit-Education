"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Mousewheel, Keyboard } from "swiper/modules";
import StudentCard from "./StudentCard";

const students = [
  {
    name: "Sanjida N.",
    klass: "Class of 2027",
    bg: "#B34F34",
    photo: "https://adroitlive.blob.core.windows.net/student-image/host/1743231235-sanjida-n..png",
    uniLogo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746528305-california-institute-of-technology.png",
    uniName: "California Institute of Technology",
  },
  {
    name: "Fairuz I.",
    klass: "Class of 2022",
    bg: "#E17F00",
    photo: "https://adroitlive.blob.core.windows.net/student-image/host/1743224129-fairuz-i..png",
    uniLogo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746534317-princeton-university.png",
    uniName: "Princeton University",
  },
  {
    name: "Farhan A.",
    klass: "Class of 2028",
    bg: "#7E4C8B",
    photo: "https://adroitlive.blob.core.windows.net/student-image/host/1743218252-farhan-a..png",
    uniLogo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529930-mit.png",
    uniName: "MIT",
  },
  {
    name: "Ahmed F.",
    klass: "Class of 2027",
    bg: "#254863",
    photo: "https://adroitlive.blob.core.windows.net/student-image/host/1743218077-ahmed-f..png",
    uniLogo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529915-harvard-university.png",
    uniName: "Harvard University",
  },
  {
    name: "Pallob P.",
    klass: "Class of 2027",
    bg: "#B34F34",
    photo: "https://adroitlive.blob.core.windows.net/student-image/host/1743217256-pallob-p..png",
    uniLogo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746529980-rice-university.png",
    uniName: "Rice University",
  },
  {
    name: "Sazzad I.",
    klass: "Class of 2026",
    bg: "#E17F00",
    photo: "https://adroitlive.blob.core.windows.net/student-image/host/1740978425-sazzad-i..png",
    uniLogo: "https://adroitlive.blob.core.windows.net/college-logo/host/1746533460-stanford-university.png",
    uniName: "Stanford University",
  },
];

export default function StudentCarousel() {
  return (
    <section className="pt-10 ">
      <Swiper
        modules={[Autoplay, Mousewheel, Keyboard]}
        loop={true}
        autoplay={{ delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true }}
        mousewheel={{ forceToAxis: true, releaseOnEdges: true, sensitivity: 1 }}
        keyboard={{ enabled: true }}
        allowTouchMove
        grabCursor
        speed={450}
        // মোবাইলে ১টা, তারপর ধাপে ধাপে বাড়বে
        breakpoints={{
          0:    { slidesPerView: 1, spaceBetween: 12 },
          480:  { slidesPerView: 1, spaceBetween: 16 },   // মোবাইল বড় হলেও ১টাই
          640:  { slidesPerView: 2, spaceBetween: 20 },
          768:  { slidesPerView: 3, spaceBetween: 24 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
          1280: { slidesPerView: 5, spaceBetween: 24 },
        }}
        className="mySwiper !px-3 sm:!px-6 md:!px-12"
      >
        {students.map((s, i) => (
          <SwiperSlide key={i} className="!h-auto">
            {/* স্লাইডের ভিতরে কার্ড সবসময় একই সাইজে থাকবে */}
            <div className="h-full w-full flex justify-center">
              <StudentCard
                name={s.name}
                klass={s.klass}
                photo={s.photo}
                bg={s.bg}
                uniLogo={s.uniLogo}
                uniName={s.uniName}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
