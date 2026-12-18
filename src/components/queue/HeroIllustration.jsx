import React from 'react';
import { BellRing, CheckCircle2, Clock } from 'lucide-react';
import './HeroIllustration.css';

/**
 * Modern SaaS vector illustration of a visitor checking their live QueueLess
 * position on a smartphone, accompanied by live queue status chips.
 */
export function HeroIllustration() {
  return (
    <div className="ql-hero-illus" aria-label="Person checking live queue position on a smartphone">
      <div className="ql-hero-illus__glow" aria-hidden="true" />

      {/* Floating Top-Left Live Alert Chip */}
      <div className="ql-hero-illus__chip ql-hero-illus__chip--top">
        <span className="ql-hero-illus__chip-icon">
          <BellRing size={16} />
        </span>
        <div>
          <span className="ql-hero-illus__chip-label">Live Notification</span>
          <strong className="ql-hero-illus__chip-val">2 visitors ahead of you</strong>
        </div>
      </div>

      {/* Main SVG Scene: Person + Smartphone Live Queue Screen */}
      <svg
        className="ql-hero-illus__svg"
        viewBox="0 0 460 390"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="ql-hero-svg-title"
      >
        <title id="ql-hero-svg-title">
          Illustration of a visitor checking digital token A-047 on a smartphone
        </title>

        {/* Soft Background Card */}
        <rect x="24" y="24" width="412" height="342" rx="28" fill="#EFF6FF" />
        <circle cx="382" cy="84" r="46" fill="#DBEAFE" />
        <circle cx="76" cy="306" r="34" fill="#DBEAFE" />

        {/* Stylized Person Sitting / Relaxing Comfortably */}
        {/* Chair / Lounge Silhouette */}
        <rect x="52" y="254" width="144" height="22" rx="11" fill="#BFDBFE" />
        <rect x="64" y="274" width="12" height="62" rx="6" fill="#93C5FD" />
        <rect x="172" y="274" width="12" height="62" rx="6" fill="#93C5FD" />

        {/* Person Legs */}
        <path
          d="M116 248L178 248C190 248 198 256 198 268L198 326"
          stroke="#1E3A8A"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="184" y="322" width="32" height="14" rx="7" fill="#0F172A" />

        {/* Person Torso (Blue SaaS Sweater) */}
        <path
          d="M84 166C84 146 100 132 120 132H138C156 132 170 146 170 166V250H84V166Z"
          fill="#2563EB"
        />
        {/* Collar accent */}
        <path d="M114 132H144L129 148L114 132Z" fill="#FFFFFF" />

        {/* Person Head & Hair */}
        <circle cx="130" cy="98" r="26" fill="#FDBA74" />
        <path
          d="M104 96C104 78 118 68 134 68C149 68 158 78 156 94C146 84 126 84 104 96Z"
          fill="#0F172A"
        />
        {/* Friendly Eye & Smile */}
        <circle cx="141" cy="98" r="2.3" fill="#0F172A" />
        <path
          d="M135 108C138 111 143 111 146 108"
          stroke="#0F172A"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Arm holding smartphone */}
        <path
          d="M148 168L196 196L236 184"
          stroke="#1D4ED8"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="238" cy="184" r="10" fill="#FDBA74" />

        {/* Large Smartphone Mockup */}
        <rect
          x="234"
          y="64"
          width="174"
          height="284"
          rx="26"
          fill="#0F172A"
        />
        <rect
          x="242"
          y="72"
          width="158"
          height="268"
          rx="20"
          fill="#FFFFFF"
        />
        {/* Phone Notch */}
        <rect x="296" y="80" width="50" height="7" rx="3.5" fill="#E2E8F0" />

        {/* App Top Header inside Phone */}
        <rect x="256" y="98" width="130" height="24" rx="8" fill="#EFF6FF" />
        <circle cx="268" cy="110" r="5" fill="#2563EB" />
        <rect x="280" y="106" width="66" height="8" rx="4" fill="#1E40AF" />

        {/* Token Card inside Phone */}
        <rect x="256" y="132" width="130" height="94" rx="14" fill="#2563EB" />
        <rect x="268" y="144" width="62" height="7" rx="3.5" fill="#BFDBFE" />
        <text
          x="268"
          y="178"
          fill="#FFFFFF"
          fontSize="26"
          fontWeight="800"
          fontFamily="Inter, sans-serif"
        >
          A-047
        </text>
        <rect x="268" y="192" width="104" height="20" rx="10" fill="#1D4ED8" />
        <text
          x="282"
          y="206"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
        >
          Position: #3 · 10m
        </text>

        {/* Live Progress Bar inside Phone */}
        <rect x="256" y="238" width="130" height="8" rx="4" fill="#E2E8F0" />
        <rect x="256" y="238" width="96" height="8" rx="4" fill="#2563EB" />

        {/* Counter Rows inside Phone */}
        <rect x="256" y="258" width="130" height="32" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
        <circle cx="272" cy="274" r="6" fill="#16A34A" />
        <rect x="286" y="268" width="62" height="6" rx="3" fill="#0F172A" />
        <rect x="286" y="278" width="44" height="5" rx="2.5" fill="#64748B" />

        <rect x="256" y="298" width="130" height="30" rx="10" fill="#EFF6FF" />
        <rect x="284" y="309" width="74" height="7" rx="3.5" fill="#2563EB" />
      </svg>

      {/* Floating Bottom-Right Verified Token Chip */}
      <div className="ql-hero-illus__chip ql-hero-illus__chip--bottom">
        <span className="ql-hero-illus__chip-icon ql-hero-illus__chip-icon--green">
          <CheckCircle2 size={16} />
        </span>
        <div>
          <span className="ql-hero-illus__chip-label">Now Serving · Counter 01</span>
          <strong className="ql-hero-illus__chip-val">
            <Clock size={12} /> Token A-045 · ~10 min wait
          </strong>
        </div>
      </div>
    </div>
  );
}
