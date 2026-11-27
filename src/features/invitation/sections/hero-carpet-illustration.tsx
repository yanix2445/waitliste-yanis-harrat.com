import mascotCarpet from "../images/mascot-with-carpet.png";
import { AnimatedMascot } from "../animated-mascot";
import styles from "../invitation.module.css";

export function HeroCarpetIllustration() {
  return (
    <div className="relative z-2 max-lg:mt-auto max-lg:-mr-[6vw] max-lg:ml-auto max-lg:w-[min(108vw,640px)] max-lg:pt-2 lg:absolute lg:right-[max(0px,calc(50vw-760px))] lg:bottom-[9.5%] lg:w-[min(57vw,880px)]">
      <div className={`${styles.heroIllustration} relative`}>
        {/* The SVG and the source image share the same 800 × 450 coordinates.
            The band's sloped edges continue the carpet under the image. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 450"
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          <defs>
            <filter id="hero-band-shadow">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <linearGradient
              id="hero-band-felt"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="378.6"
              x2="0"
              y2="456.7"
              gradientTransform="skewY(-5.71)"
            >
              <stop offset="0" stopColor="#F59A55" />
              <stop offset=".04" stopColor="#FCA92D" />
              <stop offset=".085" stopColor="#FD9019" />
              <stop offset=".14" stopColor="#FC7913" />
              <stop offset=".32" stopColor="#FC7518" />
              <stop offset=".8" stopColor="#FC721E" />
              <stop offset=".85" stopColor="#FA6E1C" />
              <stop offset=".888" stopColor="#FDA14A" />
              <stop offset=".912" stopColor="#FD5C02" />
              <stop offset=".95" stopColor="#EE4A02" />
              <stop offset="1" stopColor="#D23E02" />
            </linearGradient>
          </defs>
          <path
            d="M-2200 608.6 300 358.6 300 440.7 -2200 713.4Z"
            filter="url(#hero-band-shadow)"
            className="fill-[rgb(150_60_10/0.24)]"
          />
          <path d="M-2200 598.6 66 372 66 449.7 -2200 691.4Z" fill="url(#hero-band-felt)" />
        </svg>

        <AnimatedMascot
          src={mascotCarpet}
          origin="0% 86%"
          alt="La mascotte de Yanis, une gelée orange, déroule un tapis orange."
          fetchPriority="high"
          loading="eager"
          sizes="(min-width: 1544px) 880px, (min-width: 1024px) 57vw, (min-width: 593px) 640px, 108vw"
          className="w-full"
        />
      </div>
    </div>
  );
}
