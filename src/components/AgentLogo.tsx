import React from "react";

type AgentLogoProps = {
  className?: string;
};

const AgentLogo: React.FC<AgentLogoProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 512 512"
    role="img"
    aria-labelledby="agentLogoTitle agentLogoDesc"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title id="agentLogoTitle">Agentic Business Logo</title>
    <desc id="agentLogoDesc">
      Abstract human figure carrying a briefcase rendered in blue and silver
      corporate gradients.
    </desc>
    <defs>
      <linearGradient
        id="agent-gradient-primary"
        x1="66%"
        x2="20%"
        y1="12%"
        y2="86%"
      >
        <stop offset="0%" stopColor="#2C7BFF" />
        <stop offset="48%" stopColor="#1F5FE0" />
        <stop offset="100%" stopColor="#0E3AA8" />
      </linearGradient>
      <linearGradient
        id="agent-gradient-secondary"
        x1="20%"
        x2="85%"
        y1="18%"
        y2="88%"
      >
        <stop offset="0%" stopColor="#CBD4E3" />
        <stop offset="60%" stopColor="#A5B1C6" />
        <stop offset="100%" stopColor="#8B97AD" />
      </linearGradient>
      <linearGradient
        id="agent-gradient-accent"
        x1="12%"
        x2="94%"
        y1="0%"
        y2="94%"
      >
        <stop offset="0%" stopColor="#4CA8FF" />
        <stop offset="100%" stopColor="#1E5BFF" />
      </linearGradient>
      <filter id="agent-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="12" result="blur" />
        <feOffset dx="0" dy="10" result="offsetBlur" />
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.22" />
        </feComponentTransfer>
        <feMerge>
          <feMergeNode in="offsetBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g filter="url(#agent-soft-shadow)">
      <path
        fill="url(#agent-gradient-secondary)"
        d="M115 172c56-84 206-103 290-46 84 56 103 170 47 254-56 84-167 125-251 69s-142-193-86-277z"
        opacity="0.55"
      />
      <path
        fill="url(#agent-gradient-primary)"
        d="M240 130c25-21 59-21 90 8 22 20 31 46 32 74 1 28-6 58-23 88l-60 108c-7 13-23 18-36 11-13-7-18-23-11-36l52-93c9-17 11-31 9-43-3-17-17-25-29-23-12 3-22 19-26 40l-8 42c-3 16-18 27-34 24-16-3-27-18-24-34l9-46c11-59 34-97 59-121z"
      />
      <path
        fill="url(#agent-gradient-accent)"
        d="M176 334c18-31 52-48 88-44l36 4c6 1 11 6 12 12l9 53c2 10-5 20-16 21l-46 5c-36 4-71-10-93-35-4-4-5-11-2-16l12-20z"
        opacity="0.88"
      />
      <circle cx="301" cy="126" r="42" fill="url(#agent-gradient-secondary)" />
      <path
        fill="#0E3AA8"
        d="M352 318l63 8c10 1 18 9 19 19l5 40c1 11-7 21-18 22l-63 7c-11 1-21-7-22-18l-5-48c-1-11 7-21 18-22 1-0 2 0 3 0z"
      />
      <path
        fill="url(#agent-gradient-secondary)"
        d="M379 305l49 6c7 1 11 7 10 13l-5 41c-1 7-7 11-13 10l-49-6c-7-1-11-7-10-13l5-41c1-7 7-11 13-10z"
      />
      <path
        fill="#0F48C6"
        d="M247 226c24-5 46 9 51 33 5 23-10 46-34 51-24 5-46-9-51-33-5-24 10-46 34-51z"
        opacity="0.9"
      />
      <path
        fill="url(#agent-gradient-accent)"
        d="M187 210c10-16 36-34 70-33 13 0 25 3 36 8 6 3 7 11 2 16-23 23-45 33-65 33-18 0-31-8-39-13-5-3-6-10-4-15z"
        opacity="0.55"
      />
      <path
        fill="#F7F9FC"
        d="M288 179c-9-10-24-12-36-5-14 8-19 26-11 40s26 19 40 11c12-7 17-23 12-36 0-3-2-6-5-10z"
        opacity="0.35"
      />
      <path
        fill="url(#agent-gradient-secondary)"
        d="M284 82c14-8 32-3 40 11 8 14 3 32-11 40-14 8-32 3-40-11-8-14-3-32 11-40z"
      />
      <path
        fill="#102B5D"
        d="M266 110c3-5 9-7 14-4 5 3 7 9 4 14l-57 97c-3 5-9 7-14 4-5-3-7-9-4-14l57-97z"
        opacity="0.6"
      />
      <path
        fill="#133F91"
        d="M219 313l-21 37c-6 11-20 14-31 8-11-6-14-20-8-31l23-41c7-12 23-15 35-8 12 7 15 23 8 35l-6 10z"
      />
      <path
        fill="url(#agent-gradient-secondary)"
        d="M214 332l-11 20c-3 5-10 7-15 4l-14-8c-5-3-7-10-4-15l11-20c3-5 10-7 15-4l14 8c5 3 7 10 4 15z"
      />
    </g>
  </svg>
);

export default AgentLogo;

