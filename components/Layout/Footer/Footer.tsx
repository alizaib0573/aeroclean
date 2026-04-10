import Link from "next/link";
import { UpRightArrow } from "./Svgs";
import { companyLogos, socialLinks } from "./data";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="bg-black">
      <footer className="max-w-9xl 2xl:max-w-10xl px-7-percent 2xl:px-7.5-percent mx-auto flex flex-col bg-black pb-10 lg:pb-20">
        <div className="mb-6 flex items-center justify-between border-t border-white pt-10 lg:mb-12 lg:border-none lg:pt-20">
          {/* <div className="h-[52px] w-[52px] border-4 border-white lg:h-[90px] lg:w-[90px] lg:border-8"></div> */}
          <p className="text-xl text-white lg:text-[6rem] lg:leading-none">
            info@aeroclean.com
          </p>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex lg:justify-between">
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((elem, index) => {
                return (
                  <Link
                    className="flex items-center justify-center gap-1.5 text-white lg:text-xl"
                    href="/"
                    key={index}
                  >
                    {elem}
                    <span className="h-3 w-3">
                      <UpRightArrow />
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="hidden grid-cols-4 gap-4 lg:grid lg:max-w-[520px]">
              {companyLogos.map((elem, index) => {
                return (
                  <Image
                    className="h-9 invert-100"
                    key={index}
                    src={elem.src}
                    alt={elem.alt}
                    height={400}
                    width={400}
                  />
                );
              })}
            </div>
          </div>
          <div className="flex items-center lg:justify-between">
            <div className="flex gap-4 text-white lg:text-xl">
              <Link href="/contact">
                <p>Contact</p>
              </Link>
              <Link href="/#faq">
                <p>FAQs</p>
              </Link>
              <p>Privacy Policy</p>
            </div>
            {/* <button className="my-6 hidden w-fit cursor-pointer items-center justify-center gap-4 rounded-full border-2 border-white px-[18px] py-3 text-lg text-white lg:flex">
              Sign up to our newsletter{" "}
            </button> */}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-center gap-5">
              <p className="text-center text-lg text-white">
                &copy; AeroClean 2025
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
