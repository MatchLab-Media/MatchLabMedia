/* @ds-bundle: {"format":4,"namespace":"MatchLabMediaDesignSystem_4c2f90","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"OfferCard","sourcePath":"components/core/OfferCard.jsx"},{"name":"SectionHeading","sourcePath":"components/core/SectionHeading.jsx"},{"name":"StatBlock","sourcePath":"components/core/StatBlock.jsx"},{"name":"ContentGallery","sourcePath":"ui_kits/website/ContentGallery.jsx"},{"name":"Footer","sourcePath":"ui_kits/website/Footer.jsx"},{"name":"Hero","sourcePath":"ui_kits/website/Hero.jsx"},{"name":"OffersSection","sourcePath":"ui_kits/website/OffersSection.jsx"},{"name":"ProofBand","sourcePath":"ui_kits/website/ProofBand.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"5ba340c3293c","components/core/Button.jsx":"a6fa7af81304","components/core/OfferCard.jsx":"799a53a40ee0","components/core/SectionHeading.jsx":"07fd790e4271","components/core/StatBlock.jsx":"dfd3924c05a4","ui_kits/website/ContentGallery.jsx":"31f58602d238","ui_kits/website/Footer.jsx":"b40b79b70de0","ui_kits/website/Hero.jsx":"2230cce09bc0","ui_kits/website/OffersSection.jsx":"fb61160df2d7","ui_kits/website/ProofBand.jsx":"ee789870bad6"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MatchLabMediaDesignSystem_4c2f90 = window.MatchLabMediaDesignSystem_4c2f90 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
const tones = {
  accent: {
    background: 'var(--accent)',
    color: 'var(--text-on-accent)'
  },
  live: {
    background: 'var(--status-live)',
    color: '#fff'
  },
  win: {
    background: 'var(--status-win)',
    color: '#fff'
  },
  info: {
    background: 'var(--status-info)',
    color: '#fff'
  },
  neutral: {
    background: 'var(--surface-raised-2)',
    color: 'var(--text-secondary)'
  }
};
function Badge({
  children,
  tone = 'neutral'
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '4px 10px',
      borderRadius: 'var(--radius-pill)',
      font: 'var(--text-label-sm)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      ...tones[tone]
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const sizes = {
  sm: {
    padding: '8px 16px',
    font: 'var(--text-label-sm)'
  },
  md: {
    padding: '12px 24px',
    font: 'var(--text-label-md)'
  },
  lg: {
    padding: '16px 32px',
    font: 'var(--text-label-lg)'
  }
};
let shineStyleInjected = false;
function injectShineStyle() {
  if (shineStyleInjected || typeof document === 'undefined') return;
  shineStyleInjected = true;
  const style = document.createElement('style');
  style.textContent = `
    .ml-btn-solid { position: relative; overflow: hidden; }
    .ml-btn-shine {
      position: absolute; top: 0; left: -60%; width: 45%; height: 100%;
      background: linear-gradient(115deg, transparent, rgba(255,255,255,0.65), transparent);
      transform: skewX(-20deg);
      transition: left 0.65s var(--ease-out);
      pointer-events: none;
    }
    .ml-btn-solid:hover .ml-btn-shine { left: 130%; }
  `;
  document.head.appendChild(style);
}
function Button({
  children,
  variant = 'solid',
  size = 'md',
  disabled = false,
  onClick
}) {
  injectShineStyle();
  const base = {
    fontFamily: 'var(--font-label)',
    letterSpacing: 'var(--tracking-wide)',
    textTransform: 'uppercase',
    borderRadius: 'var(--radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: '1px solid transparent',
    transition: 'all var(--dur-fast) var(--ease-out)',
    opacity: disabled ? 0.45 : 1,
    ...sizes[size],
    font: sizes[size].font
  };
  const variants = {
    solid: {
      background: 'var(--accent)',
      color: 'var(--text-on-accent)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-primary)',
      borderColor: 'var(--border-strong)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--accent)',
      borderColor: 'transparent'
    }
  };
  return /*#__PURE__*/React.createElement("button", {
    disabled: disabled,
    onClick: onClick,
    className: variant === 'solid' && !disabled ? 'ml-btn-solid' : undefined,
    style: {
      ...base,
      ...variants[variant]
    },
    onMouseEnter: e => {
      if (disabled) return;
      if (variant === 'solid') e.currentTarget.style.background = 'var(--accent-hi)';
      if (variant === 'outline') e.currentTarget.style.borderColor = 'var(--accent)';
      if (variant === 'ghost') e.currentTarget.style.color = 'var(--accent-hi)';
    },
    onMouseLeave: e => {
      if (disabled) return;
      if (variant === 'solid') e.currentTarget.style.background = 'var(--accent)';
      if (variant === 'outline') e.currentTarget.style.borderColor = 'var(--border-strong)';
      if (variant === 'ghost') e.currentTarget.style.color = 'var(--accent)';
    }
  }, variant === 'solid' && !disabled && /*#__PURE__*/React.createElement("span", {
    className: "ml-btn-shine"
  }), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/OfferCard.jsx
try { (() => {
function OfferCard({
  name,
  tagline,
  features,
  featured = false,
  ctaLabel = 'Enquire'
}) {
  return /*#__PURE__*/React.createElement("div", {
    "data-featured": featured ? 'true' : undefined,
    style: {
      background: 'var(--surface-card)',
      border: `1px solid ${featured ? 'var(--accent)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      boxShadow: 'var(--shadow-card)',
      position: 'relative',
      minWidth: 260
    }
  }, featured && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -14,
      left: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "accent"
  }, "Most Booked")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      font: 'var(--text-display-md)',
      color: 'var(--text-primary)',
      textTransform: 'uppercase',
      margin: '0 0 6px'
    }
  }, name), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-md)',
      color: 'var(--text-secondary)',
      margin: 0
    }
  }, tagline)), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)',
      display: 'flex',
      gap: 8,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, "\u2014"), f))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: featured ? 'solid' : 'outline'
  }, ctaLabel));
}
Object.assign(__ds_scope, { OfferCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/OfferCard.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeading.jsx
try { (() => {
function SectionHeading({
  eyebrow,
  heading,
  supporting,
  align = 'left'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: align,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)'
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label-sm)',
      color: 'var(--accent)',
      letterSpacing: 'var(--tracking-wider)',
      textTransform: 'uppercase'
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--text-display-lg)',
      color: 'var(--text-primary)',
      textTransform: 'uppercase',
      margin: 0
    }
  }, heading), supporting && /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--text-secondary)',
      margin: 0,
      maxWidth: 560
    }
  }, supporting));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/core/StatBlock.jsx
try { (() => {
function StatBlock({
  value,
  label,
  accent = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '800 3rem/1 var(--font-label)',
      color: accent ? 'var(--accent)' : 'var(--text-primary)'
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-label-sm)',
      color: 'var(--text-muted)',
      letterSpacing: 'var(--tracking-wider)',
      textTransform: 'uppercase'
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatBlock.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContentGallery.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const posts = [{
  tag: 'Team List',
  tone: 'info',
  title: 'Starting XV',
  sub: 'Saturday · Home'
}, {
  tag: 'Matchday',
  tone: 'accent',
  title: 'Kick Off 3:00PM',
  sub: 'Riverside Park'
}, {
  tag: 'Result',
  tone: 'win',
  title: '3 — 1',
  sub: 'Full Time'
}, {
  tag: 'Sponsor',
  tone: 'neutral',
  title: 'Thanks, Riverside Builders',
  sub: 'Proud Partner'
}];
function PostMock({
  tag,
  tone,
  title,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '1 / 1',
      background: 'var(--ml-black)',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-subtle)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 20,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(ellipse at 20% 100%, rgba(200,53,61,0.28), transparent 65%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: tone
  }, tag)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '800 1.6rem/1.05 var(--font-display)',
      color: 'var(--text-primary)',
      textTransform: 'uppercase'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-muted)',
      marginTop: 4
    }
  }, sub)));
}
function ContentGallery() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-page)',
      padding: '96px 64px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SectionHeading, {
    eyebrow: "What You Get",
    heading: "One Feed, Every Week.",
    supporting: "A rhythm of posts that keeps players, members and fans locked in."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 20
    }
  }, posts.map(p => /*#__PURE__*/React.createElement(PostMock, _extends({
    key: p.tag
  }, p)))));
}
Object.assign(__ds_scope, { ContentGallery });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContentGallery.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--ml-black)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '64px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      flexWrap: 'wrap',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '800 1.8rem/1 var(--font-display)',
      color: 'var(--text-primary)',
      textTransform: 'uppercase'
    }
  }, "MatchLab", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, ".")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-muted)',
      marginTop: 8
    }
  }, "Quality. Professionalism. Loyalty.")), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "solid",
    size: "lg"
  }, "Start The Conversation")));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
function Hero({
  eyebrow,
  heading,
  supporting
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      background: 'var(--ml-black)',
      padding: '120px 64px 96px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'radial-gradient(ellipse 900px 500px at 15% 110%, rgba(200,53,61,0.30), transparent 60%), radial-gradient(ellipse 700px 400px at 85% -10%, rgba(232,166,61,0.14), transparent 60%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexWrap: 'wrap',
      alignContent: 'center',
      gap: '18px 48px',
      padding: '0 32px',
      overflow: 'hidden',
      opacity: 0.05,
      mixBlendMode: 'overlay',
      pointerEvents: 'none'
    }
  }, Array.from({
    length: 18
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      font: '800 2rem/1 var(--font-display)',
      color: 'var(--text-primary)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-wide)',
      whiteSpace: 'nowrap'
    }
  }, supporting))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 780,
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-label-md)',
      color: 'var(--ml-crimson-hi)',
      letterSpacing: 'var(--tracking-wider)',
      textTransform: 'uppercase'
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--text-display-xl)',
      color: 'var(--text-primary)',
      textTransform: 'uppercase',
      margin: 0,
      textShadow: '0 0 40px rgba(232,166,61,0.35), 0 8px 32px rgba(0,0,0,0.6)'
    }
  }, heading), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 4,
      background: 'var(--accent)'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'Raleway',
      color: 'var(--text-secondary)',
      margin: 0,
      maxWidth: 520
    }
  }, supporting), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "solid",
    size: "lg"
  }, "Book a Season"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "outline",
    size: "lg"
  }, "See Our Work"))));
}
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/OffersSection.jsx
try { (() => {
function OffersSection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-page)',
      padding: '96px 64px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.SectionHeading, {
    eyebrow: "Our Offers",
    heading: "Pick Your Level.",
    supporting: "Every package includes photography. Scale up as your club grows."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.OfferCard, {
    name: "Starter",
    tagline: "Weekly essentials.",
    features: ['Team lists', 'Results each week', 'Photography'],
    ctaLabel: "Enquire"
  }), /*#__PURE__*/React.createElement(__ds_scope.OfferCard, {
    name: "Semi-Professional",
    tagline: "Matchday-ready, every week.",
    features: ['Team lists', 'Matchday posts', 'Results', 'Sponsor messages', 'Photography'],
    featured: true,
    ctaLabel: "Enquire"
  }), /*#__PURE__*/React.createElement(__ds_scope.OfferCard, {
    name: "Professional",
    tagline: "Full broadcast treatment.",
    features: ['Team lists', 'Matchday posts', 'Results', 'Sponsor messages', 'Interactive player videos', 'Highlight reels', 'Photography'],
    ctaLabel: "Enquire"
  })));
}
Object.assign(__ds_scope, { OffersSection });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/OffersSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProofBand.jsx
try { (() => {
function ProofBand() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-sunken)',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)',
      padding: '56px 64px',
      display: 'flex',
      justifyContent: 'space-around'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.StatBlock, {
    value: "40+",
    label: "Clubs Served"
  }), /*#__PURE__*/React.createElement(__ds_scope.StatBlock, {
    value: "3\u20131",
    label: "Last Result",
    accent: true
  }), /*#__PURE__*/React.createElement(__ds_scope.StatBlock, {
    value: "120K",
    label: "Posts Reached"
  }), /*#__PURE__*/React.createElement(__ds_scope.StatBlock, {
    value: "6",
    label: "Sports Covered"
  }));
}
Object.assign(__ds_scope, { ProofBand });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProofBand.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.OfferCard = __ds_scope.OfferCard;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.ContentGallery = __ds_scope.ContentGallery;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.OffersSection = __ds_scope.OffersSection;

__ds_ns.ProofBand = __ds_scope.ProofBand;

})();
