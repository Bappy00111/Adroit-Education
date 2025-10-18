// SocialMediaSection.tsx
"use client";

// import { useMemo } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Mousewheel, Keyboard } from "swiper/modules";
import "swiper/css";
import Link from "next/link";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/adroiteducation/",
    icon: "https://adroit.education/images/instagram-dark.svg",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/adroiteducationbd",
    icon: "https://adroit.education/images/facebook-dark.svg",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/adroiteducation/",
    icon: "https://adroit.education/images/linkedin-dark.svg",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@AdroitEducation",
    icon: "https://adroit.education/images/youtube-dark.svg",
  },
];

const posts = [
  {
    platform: "instagram",
    href: "https://www.instagram.com/p/DFndPvtSI6A/?img_index=1",
    image: "https://adroitlive.blob.core.windows.net/social-media-image/host/e76585ad-e2dc-4ea5-ab0f-b99b0f33a036.jpg",
    headerImg: "https://adroit.education/images/adroit-social-header.png",
    headerAlt: "Social Media Post",
    ariaLabel: "Read post",
    id: "DFndPvtSI6A",
    imgIndex: 1
  },
  {
    platform: "instagram",
    href: "https://www.instagram.com/p/DF5YVpsoRPg/?img_index=1",
    image: "https://adroitlive.blob.core.windows.net/social-media-image/host/8487636e-b5ff-4e25-9922-859d49ec68fb.jpg",
    headerImg: "https://adroit.education/images/adroit-social-header.png",
    headerAlt: "Social Media Post",
    ariaLabel: "Read post",
    id: "DF5YVpsoRPg",
    imgIndex: 1
  },
  {
    platform: "instagram",
    href: "https://www.instagram.com/p/DHoVqsfT-Cw/?img_index=1",
    image: "https://adroitlive.blob.core.windows.net/social-media-image/host/43551822-727a-48bf-a411-de3e126e877d.jpg",
    headerImg: "https://adroit.education/images/adroit-social-header.png",
    headerAlt: "Social Media Post",
    ariaLabel: "Read post",
    id: "DHoVqsfT-Cw",
    imgIndex: 1
  },
  {
    platform: "instagram",
    href: "https://www.instagram.com/p/DHuyLqET79j/",
    image: "https://adroitlive.blob.core.windows.net/social-media-image/host/5b960469-d207-4b97-aa4b-515f69454ecd.jpeg",
    headerImg: "https://adroit.education/images/adroit-social-header.png",
    headerAlt: "Social Media Post",
    ariaLabel: "Read post",
    id: "DHuyLqET79j",
    imgIndex: null
  },
  {
    platform: "instagram",
    href: "https://www.instagram.com/p/DFndPvtSI6A/?img_index=1",
    image: "https://adroitlive.blob.core.windows.net/social-media-image/host/e76585ad-e2dc-4ea5-ab0f-b99b0f33a036.jpg",
    headerImg: "https://adroit.education/images/adroit-social-header.png",
    headerAlt: "Social Media Post",
    ariaLabel: "Read post",
    id: "DFndPvtSI6A",
    imgIndex: 1
  },
  {
    platform: "instagram",
    href: "https://www.instagram.com/p/DF5YVpsoRPg/?img_index=1",
    image: "https://adroitlive.blob.core.windows.net/social-media-image/host/8487636e-b5ff-4e25-9922-859d49ec68fb.jpg",
    headerImg: "https://adroit.education/images/adroit-social-header.png",
    headerAlt: "Social Media Post",
    ariaLabel: "Read post",
    id: "DF5YVpsoRPg",
    imgIndex: 1
  },
  {
    platform: "instagram",
    href: "https://www.instagram.com/p/DHoVqsfT-Cw/?img_index=1",
    image: "https://adroitlive.blob.core.windows.net/social-media-image/host/43551822-727a-48bf-a411-de3e126e877d.jpg",
    headerImg: "https://adroit.education/images/adroit-social-header.png",
    headerAlt: "Social Media Post",
    ariaLabel: "Read post",
    id: "DHoVqsfT-Cw",
    imgIndex: 1
  },
  {
    platform: "instagram",
    href: "https://www.instagram.com/p/DHuyLqET79j/",
    image: "https://adroitlive.blob.core.windows.net/social-media-image/host/5b960469-d207-4b97-aa4b-515f69454ecd.jpeg",
    headerImg: "https://adroit.education/images/adroit-social-header.png",
    headerAlt: "Social Media Post",
    ariaLabel: "Read post",
    id: "DHuyLqET79j",
    imgIndex: null
  },

];


export default function SocialMediaSection() {

  // const items = useMemo(
  //   () => cards.map((c, i) => ({ ...c, bg: COLORS[i % COLORS.length] })),
  //   []
  // );

  return (
    <section className="w-full bg-transparent mt-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 items-center gap-8">
          {/* Left: Title + Description (md: 8/12) */}
          <div className="col-span-12 md:col-span-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              <span className="font-extrabold">SOCIAL</span> MEDIA
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed">
              <strong>
                Stay updated with the latest scholarships, top college options,
                and test prep tips! Follow us on social media for regular
                insights to help you ace your college journey.
              </strong>
            </p>
          </div>

          {/* Right: Icons (md: 4/12) */}
          <div className="col-span-12 md:col-span-4">
            <ul className="flex md:justify-end items-center gap-5">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Go to ${s.name} page`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-black/10 hover:shadow transition"
                  >
                    <img
                      src={s.icon}
                      alt={s.name}
                      className="h-5 w-5 object-contain"
                      loading="lazy"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* carosecl */}
      <div className="py-10 px-2 sm:px-4 lg:px-6">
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
          {posts.map((p) => (
            <SwiperSlide key={p.id}>
              <article
                className="
                w-full h-[420px]
                rounded-[28px] overflow-hidden
                bg-white ring-1 ring-black/10 shadow-sm
                flex flex-col
              "
              >
                {/* Top black header like Instagram */}
                <div>
                  <Image className="object-cover h-20" src={p.headerImg} alt={p.headerAlt} width={400} height={100} />
                </div>
                {/*  */}

                {/* Main image area */}
                <Link
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open Instagram post ${p.id}`}
                  className="flex-1 h-full block"
                  style={{
                    backgroundImage: `url(${p.image})`,
                    backgroundSize: "cover",
                    // backgroundPosition: "center",
                  }}
                />

                {/* Optional: light footer to mimic rounded bottom (can remove) */}
                {/* <div className="h-4 bg-white" /> */}
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
