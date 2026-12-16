export default function Logo({ light = false, className = "" }) {
  const textColor = light ? "#FFFFFF" : "#2A2A28";
  const subColor = light ? "#FF7CC4" : "#D61793";
  const heartColor = light ? "#FFFFFF" : "#D61793";
  const shoeColor = light ? "#FF7CC4" : "#D61793";

  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 64"
      fill="none"
      role="img"
      aria-label="Люблю обувь"
    >
      <path
        d="M28 54C12 42 4 30 4 20.5 4 12.7 10.2 7 17.5 7c4.6 0 8.4 2.3 10.5 5.8C30.1 9.3 33.9 7 38.5 7 45.8 7 52 12.7 52 20.5 52 30 44 42 28 54Z"
        stroke={heartColor}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M17 27h6.4c1.2 0 2.1 1 2.1 2.1v2.6l9.2 4.4c2.2 1 3.6 3.1 3.6 5.5V44H16.5v-5.8c0-1.2.4-2.4 1.1-3.4L17 27Z"
        fill={shoeColor}
      />
      <text
        x="68"
        y="31"
        fontFamily="Manrope, Inter, Arial, Helvetica, sans-serif"
        fontWeight="800"
        fontSize="27"
        letterSpacing="0.5"
        fill={textColor}
      >
        ЛЮБЛЮ
      </text>
      <text
        x="68"
        y="50"
        fontFamily="Manrope, Inter, Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="13"
        letterSpacing="6.4"
        fill={subColor}
      >
        ОБУВЬ
      </text>
    </svg>
  );
}
