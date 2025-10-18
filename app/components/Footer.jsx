'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-[30px]">
        {/* top row */}
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <Image
              src="https://adroit.education/images/adroit-education-white-logo.png"
              alt="Adroit Education"
              width={125}
              height={40}
              priority
            />
          </div>
          <div className="w-full md:w-auto text-right" />
        </div>

        {/* sitemap */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4">
            <h6 className="text-sm font-semibold text-white uppercase tracking-wide">Explore</h6>
            <ul className="space-y-2">
              <li><Link href="/about#ourteam" className="hover:text-white">Our Team</Link></li>
              <li><Link href="/about#ourstory" className="hover:text-white">Our Story</Link></li>
              <li><Link href="/about#whatwedo" className="hover:text-white">What We Do</Link></li>
              <li><Link href="" className="hover:text-white">Career at Adroit</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h6 className="text-sm font-semibold text-white uppercase tracking-wide">Services</h6>
            <ul className="space-y-2">
              <li><Link href="/services/junior-cohort" className="hover:text-white">The Junior Cohort</Link></li>
              <li><Link href="/services/senior-cohort" className="hover:text-white">The Senior Cohort</Link></li>
              <li><Link href="" className="hover:text-white">Our Selection Process</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h6 className="text-sm font-semibold text-white uppercase tracking-wide">Success</h6>
            <ul className="space-y-2">
              <li><Link href="/success/by-college" className="hover:text-white">By College</Link></li>
              <li><Link href="/success/by-year" className="hover:text-white">By Year</Link></li>
              <li><Link href="" className="hover:text-white">Reviews</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h6 className="text-sm font-semibold text-white uppercase tracking-wide">Resources</h6>
            <ul className="space-y-2">
              <li><Link href="/resources" className="hover:text-white">The Adroit Blog</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link></li>
              <li><Link href="/contact-us" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h6 className="text-sm font-semibold text-white uppercase tracking-wide">Follow Us</h6>
            <ul className="flex items-center gap-4">
              <li>
                <a
                  href="https://www.instagram.com/adroiteducation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Image src="https://adroit.education/images/Instagram-icon.svg" alt="instagram" width={24} height={24} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/adroiteducationbd"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Image src="https://adroit.education/images/facebook-icon.svg" alt="facebook" width={24} height={24} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/adroiteducation/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Image src="https://adroit.education/images/linkedin-icon.svg" alt="linkedin" width={24} height={24} />
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@AdroitEducation"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <Image src="https://adroit.education/images/youtube-icon.svg" alt="youtube" width={24} height={24} />
                </a>
              </li>
            </ul>

            <Link
              href="/account/login"
              className="inline-flex items-center rounded-md border border-gray-600 px-3 py-1.5 text-sm font-medium text-gray-200 hover:border-gray-400 hover:text-white"
            >
              Admin Login
            </Link>
          </div>
        </div>

        {/* copyright */}
        <div className="mt-10 border-t border-gray-700 pt-6 text-sm">
          <p>
            Copyright © <strong className="font-semibold text-white">Adroit Education</strong>. All
            rights reserved {year}. Developed and managed by{" "}
            <a
              href="https://www.creativitix.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-gray-500 hover:text-white"
            >
              Creativitix Software Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
