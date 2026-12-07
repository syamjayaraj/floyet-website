/** Flat illustration: GymTie Manager on a laptop for the owner, GymTie Fit on a phone for members. */
const GymTieIllustration = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 480 360"
    className={className}
    role="img"
    aria-labelledby="gymtie-ill-title"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="xMidYMid slice"
  >
    <title id="gymtie-ill-title">
      GymTie Manager on a laptop for gym owners and the free GymTie Fit app on a phone for members
    </title>
    {/* backdrop */}
    <rect width="480" height="360" fill="#E7EEE3" />
    <circle cx="380" cy="70" r="120" fill="#DCE6D6" />
    <rect x="0" y="292" width="480" height="68" fill="#D3DECC" />

    {/* plant */}
    <rect x="30" y="248" width="34" height="44" rx="6" fill="#C9B89A" />
    <path d="M47 250c-18-22-20-48-6-62 6 18 10 38 6 62Z" fill="#4E7248" />
    <path d="M47 250c4-26 18-44 34-46-4 20-16 36-34 46Z" fill="#6D8F5A" />
    <path d="M47 250c-12-12-30-16-42-10 10 10 26 14 42 10Z" fill="#6D8F5A" />

    {/* laptop: GymTie Manager */}
    <g>
      <rect x="92" y="96" width="236" height="152" rx="12" fill="#121512" />
      <rect x="102" y="106" width="216" height="132" rx="6" fill="#F6F8F4" />
      {/* top bar */}
      <circle cx="114" cy="118" r="5" fill="#2F4A35" />
      <rect x="124" y="114" width="54" height="8" rx="4" fill="#121512" opacity="0.8" />
      <rect x="262" y="113" width="46" height="10" rx="5" fill="#E4EF63" />
      {/* stat cards */}
      <rect x="112" y="132" width="60" height="38" rx="6" fill="#fff" />
      <rect x="118" y="139" width="26" height="5" rx="2.5" fill="#9AA29B" />
      <rect x="118" y="150" width="34" height="10" rx="3" fill="#2F4A35" />
      <rect x="180" y="132" width="60" height="38" rx="6" fill="#fff" />
      <rect x="186" y="139" width="30" height="5" rx="2.5" fill="#9AA29B" />
      <rect x="186" y="150" width="24" height="10" rx="3" fill="#121512" />
      <rect x="248" y="132" width="60" height="38" rx="6" fill="#fff" />
      <rect x="254" y="139" width="22" height="5" rx="2.5" fill="#9AA29B" />
      <rect x="254" y="150" width="38" height="10" rx="3" fill="#B8C94A" />
      {/* bar chart */}
      <rect x="112" y="178" width="110" height="52" rx="6" fill="#fff" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const h = [16, 24, 20, 32, 26, 38, 30][i];
        return (
          <rect
            key={i}
            x={120 + i * 14}
            y={222 - h}
            width="8"
            height={h}
            rx="2"
            fill={i === 5 ? "#E4EF63" : "#4E7248"}
          />
        );
      })}
      {/* member list */}
      <rect x="230" y="178" width="78" height="52" rx="6" fill="#fff" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="240" cy={189 + i * 15} r="4.5" fill={["#C9B89A", "#8FA48F", "#D9A66B"][i]} />
          <rect x="249" y={186 + i * 15} width="32" height="5" rx="2.5" fill="#9AA29B" />
          <rect x="288" y={185 + i * 15} width="13" height="7" rx="3.5" fill={i === 1 ? "#F2C7B8" : "#CFE3C4"} />
        </g>
      ))}
      {/* base */}
      <path d="M76 248h268l-12 18H88Z" fill="#2A2F2A" />
      <rect x="190" y="248" width="40" height="5" rx="2.5" fill="#4A514A" />
    </g>

    {/* phone: GymTie Fit */}
    <g>
      <rect x="318" y="118" width="96" height="182" rx="16" fill="#121512" />
      <rect x="325" y="125" width="82" height="168" rx="11" fill="#2F4A35" />
      <rect x="352" y="130" width="28" height="5" rx="2.5" fill="#121512" />
      <rect x="333" y="144" width="40" height="6" rx="3" fill="#fff" opacity="0.9" />
      <rect x="333" y="154" width="28" height="5" rx="2.5" fill="#fff" opacity="0.5" />
      {/* progress ring */}
      <circle cx="366" cy="196" r="22" fill="none" stroke="#3E5D40" strokeWidth="7" />
      <circle
        cx="366"
        cy="196"
        r="22"
        fill="none"
        stroke="#E4EF63"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="100 138"
        transform="rotate(-90 366 196)"
      />
      <rect x="356" y="191" width="20" height="10" rx="2" fill="#fff" />
      {/* workout rows */}
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x="333" y={230 + i * 24} width="66" height="18" rx="6" fill="#3E5D40" />
          <circle cx="342" cy={239 + i * 24} r="4" fill="#E4EF63" />
          <rect x="350" y={236 + i * 24} width="36" height="5" rx="2.5" fill="#fff" opacity="0.75" />
        </g>
      ))}
    </g>

    {/* free badge */}
    <g transform="rotate(-8 400 108)">
      <rect x="352" y="94" width="96" height="28" rx="14" fill="#E4EF63" />
      <text
        x="400"
        y="113"
        textAnchor="middle"
        fontFamily="Space Grotesk Variable, Space Grotesk, sans-serif"
        fontSize="13"
        fontWeight="600"
        fill="#121512"
      >
        Fit is free
      </text>
    </g>

    {/* dumbbell */}
    <g transform="translate(150 300) rotate(-6)">
      <rect x="0" y="6" width="80" height="6" rx="3" fill="#6B726B" />
      <rect x="6" y="-4" width="12" height="26" rx="3" fill="#121512" />
      <rect x="-6" y="0" width="12" height="18" rx="3" fill="#2A2F2A" />
      <rect x="62" y="-4" width="12" height="26" rx="3" fill="#121512" />
      <rect x="74" y="0" width="12" height="18" rx="3" fill="#2A2F2A" />
    </g>

    {/* labels */}
    <g fontFamily="Inter Variable, Inter, sans-serif" fontSize="11" fontWeight="600">
      <rect x="96" y="66" width="118" height="22" rx="11" fill="#fff" />
      <circle cx="108" cy="77" r="4" fill="#2F4A35" />
      <text x="117" y="81" fill="#121512">For gym owners</text>
      <rect x="296" y="312" width="128" height="22" rx="11" fill="#fff" />
      <circle cx="308" cy="323" r="4" fill="#B8C94A" />
      <text x="317" y="327" fill="#121512">For gym members</text>
    </g>
  </svg>
);

export default GymTieIllustration;
