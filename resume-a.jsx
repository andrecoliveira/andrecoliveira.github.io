// Variation A — Editorial Serif (ATUALIZADO)
// Big serif display + Inter sans. Magazine-like, generous whitespace.
// Props: { lang, theme, density, heroVariant, timelineVariant, accent }
// Atualizações: posicionamento Senior Staff / Tech Lead Frontend & Mobile,
// seção de Skills de volta, nova seção de Projetos (RESUME.projects),
// links de Skills e Projetos na navegação.

function ResumeEditorialSerif({
  lang = 'en',
  theme = 'light',
  density = 'spacious',
  heroVariant = 'classic',
  timelineVariant = 'classic',
  accent = '#7dce94',
}) {
  const L = RESUME.labels[lang];
  const [navOpen, setNavOpen] = React.useState(false);
  const isDark = theme === 'dark';
  const compact = density === 'compact';
  const pdfPrimary = lang === 'pt' ? 'resume_pt.pdf' : 'resume_en.pdf';
  const pdfAlt = lang === 'pt' ? 'resume_en.pdf' : 'resume_pt.pdf';

  const bg = isDark ? 'oklch(0.18 0.008 150)' : 'oklch(0.985 0.004 95)';
  const fg = isDark ? 'oklch(0.96 0.005 95)' : 'oklch(0.18 0.01 250)';
  const dim = isDark ? 'oklch(0.65 0.01 250)' : 'oklch(0.5 0.01 250)';
  const faint = isDark ? 'oklch(0.3 0.008 250)' : 'oklch(0.88 0.008 95)';
  const rule = isDark ? 'oklch(0.28 0.008 250)' : 'oklch(0.88 0.008 95)';
  const panel = isDark ? 'oklch(0.22 0.008 150)' : 'oklch(0.96 0.005 95)';

  const pagePad = compact ? '40px 48px' : '64px 80px';
  const pagePadX = compact ? 48 : 80;
  const pagePadY = compact ? 40 : 64;
  const sectionGap = compact ? 96 : 160;

  const styles = {
    root: {
      background: bg,
      color: fg,
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      fontSize: 16,
      lineHeight: 1.55,
      padding: 0,
      minHeight: '100%',
      transition: 'background 0.4s ease, color 0.4s ease',
    },
    pageInner: {
      padding: `0 ${pagePadX}px ${pagePadY}px`,
    },
    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: `16px ${pagePadX}px`,
      borderBottom: `1px solid ${rule}`,
      marginBottom: compact ? 44 : 76,
      fontFamily: "'Inter', sans-serif",
      fontSize: 13,
      letterSpacing: 0.2,
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'color-mix(in oklch, ' + bg + ' 88%, transparent)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
    },
    brand: {
      fontFamily: "'Instrument Serif', 'Times New Roman', serif",
      fontSize: 22,
      fontWeight: 400,
      fontStyle: 'italic',
      letterSpacing: -0.3,
    },
    navLinks: {
      display: 'flex',
      gap: 28,
      alignItems: 'center',
    },
    navLink: {
      color: dim,
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'color 0.2s',
    },
    sectionLabel: {
      fontFamily: "'Inter', sans-serif",
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: 2.5,
      textTransform: 'uppercase',
      color: dim,
      marginBottom: 32,
      display: 'flex',
      alignItems: 'center',
      gap: 16,
    },
    sectionNumber: {
      display: 'inline-block',
      minWidth: 28,
      color: accent,
      fontFeatureSettings: '"tnum"',
    },
    displayLead: {
      fontFamily: "'Instrument Serif', 'Times New Roman', serif",
      fontSize: 'clamp(72px, 11vw, 180px)',
      fontWeight: 400,
      lineHeight: 0.95,
      letterSpacing: -2.5,
      margin: 0,
    },
    italicWord: {
      fontStyle: 'italic',
    },
    accentWord: {
      color: accent,
      fontStyle: 'italic',
    },
    heroMeta: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 32,
      marginTop: compact ? 56 : 88,
      paddingTop: 24,
      borderTop: `1px solid ${rule}`,
    },
    metaItem: {},
    metaLabel: {
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: 2,
      textTransform: 'uppercase',
      color: dim,
      marginBottom: 6,
    },
    metaValue: {
      fontSize: 15,
      color: fg,
    },
    availableBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 13,
      color: dim,
      marginBottom: 32,
    },
    availableDot: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: accent,
      boxShadow: `0 0 0 4px ${accent}33`,
      animation: 'pulse 2s ease-in-out infinite',
    },
    section: {
      marginTop: sectionGap,
    },
    aboutGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: 80,
      alignItems: 'start',
    },
    aboutText: {
      fontFamily: "'Instrument Serif', 'Times New Roman', serif",
      fontSize: 32,
      lineHeight: 1.3,
      letterSpacing: -0.5,
      fontWeight: 400,
      color: fg,
    },
    aboutPara: {
      marginBottom: 24,
    },
    aboutSmall: {
      fontFamily: "'Inter', sans-serif",
      fontSize: 14,
      lineHeight: 1.6,
      color: dim,
      marginTop: 24,
    },
    aboutList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    aboutListItem: {
      display: 'flex',
      padding: '14px 0',
      borderBottom: `1px solid ${rule}`,
      fontSize: 14,
    },
    aboutListKey: {
      width: 140,
      color: dim,
      textTransform: 'uppercase',
      letterSpacing: 1.5,
      fontSize: 11,
      fontWeight: 500,
      paddingTop: 2,
    },
    aboutListVal: {
      flex: 1,
      color: fg,
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: compact ? 32 : 56,
    },
    skillGroup: {},
    skillGroupTitle: {
      fontFamily: "'Instrument Serif', 'Times New Roman', serif",
      fontSize: 28,
      fontWeight: 400,
      letterSpacing: -0.3,
      marginBottom: 20,
      display: 'flex',
      alignItems: 'baseline',
      gap: 12,
    },
    skillGroupNumber: {
      fontSize: 13,
      fontFamily: "'Inter', sans-serif",
      color: dim,
      fontFeatureSettings: '"tnum"',
    },
    chips: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
    },
    chip: {
      fontSize: 13,
      padding: '6px 12px',
      borderRadius: 999,
      border: `1px solid ${rule}`,
      color: fg,
      background: 'transparent',
      transition: 'all 0.2s',
      cursor: 'default',
    },
    roleList: {
      display: 'grid',
      gap: 6,
      marginBottom: 16,
    },
    roleLine: {
      fontSize: 15,
      color: accent,
      fontWeight: 500,
    },
    roleDates: {
      color: dim,
      fontWeight: 400,
      fontSize: 14,
    },
    // Projects
    projectList: {
      display: 'grid',
      gap: compact ? 48 : 72,
    },
    projectItem: {
      padding: compact ? 32 : 48,
      background: panel,
      borderRadius: 2,
    },
    projectHeader: {
      display: 'grid',
      gridTemplateColumns: '180px 1fr',
      gap: 40,
      marginBottom: 16,
      alignItems: 'baseline',
    },
    projectPeriod: {
      fontSize: 13,
      color: dim,
      letterSpacing: 0.3,
      fontFeatureSettings: '"tnum"',
      paddingTop: 8,
    },
    projectName: {
      fontFamily: "'Instrument Serif', 'Times New Roman', serif",
      fontSize: 40,
      fontWeight: 400,
      letterSpacing: -0.8,
      lineHeight: 1.1,
      marginBottom: 8,
    },
    projectRole: {
      fontSize: 15,
      color: accent,
      fontWeight: 500,
      marginBottom: 16,
    },
    projectDesc: {
      fontSize: 16,
      color: dim,
      lineHeight: 1.65,
      maxWidth: 680,
      marginBottom: 20,
    },
    timelineClassic: {
      position: 'relative',
      paddingLeft: 40,
    },
    timelineLine: {
      position: 'absolute',
      left: 7,
      top: 8,
      bottom: 8,
      width: 1,
      background: rule,
    },
    expItem: {
      position: 'relative',
      paddingBottom: compact ? 48 : 80,
    },
    expDot: {
      position: 'absolute',
      left: -40,
      top: 10,
      width: 15,
      height: 15,
      borderRadius: '50%',
      background: bg,
      border: `2px solid ${accent}`,
    },
    expDotInner: {
      position: 'absolute',
      left: -36,
      top: 14,
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: accent,
    },
    expHeader: {
      display: 'grid',
      gridTemplateColumns: '180px 1fr',
      gap: 40,
      marginBottom: 16,
      alignItems: 'baseline',
    },
    expPeriod: {
      fontSize: 13,
      color: dim,
      fontFamily: "'Inter', sans-serif",
      letterSpacing: 0.3,
      fontFeatureSettings: '"tnum"',
      paddingTop: 8,
    },
    expMain: {},
    expCompany: {
      fontFamily: "'Instrument Serif', 'Times New Roman', serif",
      fontSize: 40,
      fontWeight: 400,
      letterSpacing: -0.8,
      lineHeight: 1.1,
      marginBottom: 8,
    },
    expRole: {
      fontSize: 15,
      color: accent,
      fontWeight: 500,
      marginBottom: 16,
    },
    expDesc: {
      fontSize: 16,
      color: dim,
      lineHeight: 1.65,
      maxWidth: 680,
      marginBottom: 20,
    },
    expSkills: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 16,
    },
    expSkill: {
      fontSize: 11,
      padding: '4px 10px',
      border: `1px solid ${rule}`,
      color: dim,
      borderRadius: 2,
      letterSpacing: 0.3,
    },
    // Dense timeline variant
    denseList: {
      borderTop: `1px solid ${rule}`,
    },
    denseRow: {
      display: 'grid',
      gridTemplateColumns: '120px 1fr 1fr',
      gap: 40,
      padding: '28px 0',
      borderBottom: `1px solid ${rule}`,
      alignItems: 'baseline',
      transition: 'background 0.2s',
      cursor: 'default',
    },
    densePeriod: {
      fontSize: 13,
      color: dim,
      fontFeatureSettings: '"tnum"',
    },
    denseCompany: {
      fontFamily: "'Instrument Serif', serif",
      fontSize: 26,
      fontWeight: 400,
      letterSpacing: -0.4,
    },
    denseRole: {
      fontSize: 13,
      color: dim,
      marginTop: 4,
    },
    eduBlock: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: 80,
      alignItems: 'baseline',
    },
    eduDegree: {
      fontFamily: "'Instrument Serif', serif",
      fontSize: 44,
      lineHeight: 1.1,
      letterSpacing: -0.8,
      fontWeight: 400,
    },
    eduSchool: {
      fontSize: 14,
      color: dim,
      marginTop: 12,
    },
    footer: {
      marginTop: sectionGap,
      paddingTop: 48,
      borderTop: `1px solid ${rule}`,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 40,
      alignItems: 'end',
    },
    footerSign: {
      fontFamily: "'Instrument Serif', serif",
      fontSize: 60,
      fontStyle: 'italic',
      letterSpacing: -1,
      lineHeight: 1,
    },
    footerLinks: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      fontSize: 14,
      textAlign: 'right',
    },
    footerLink: {
      color: fg,
      textDecoration: 'none',
      display: 'inline-flex',
      gap: 8,
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    downloadBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      padding: '14px 24px',
      borderRadius: 999,
      background: accent,
      color: '#0d1a0f',
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: 0.5,
      textDecoration: 'none',
      border: 'none',
      cursor: 'pointer',
      transition: 'transform 0.2s, box-shadow 0.2s',
    },
    externalLinks: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 10,
      marginTop: 20,
    },
    externalLink: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      minHeight: 44,
      padding: '10px 18px',
      borderRadius: 999,
      border: `1px solid ${rule}`,
      color: fg,
      textDecoration: 'none',
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: 0.3,
      transition: 'all 0.2s',
    },
    externalLinkMark: {
      fontSize: 12,
      lineHeight: 1,
      color: dim,
      fontFamily: "'Inter', sans-serif",
    },
  };

  // Hero variations
  const renderHero = () => {
  const headline = RESUME.hero.headline[lang];
  const [primary, secondary] = headline.includes('|')
    ? headline.split('|').map((s) => s.trim())
    : [headline, ''];
  if (heroVariant === 'story' || heroVariant === 'compact') {
    return (
      <>
        <h1 style={{ ...styles.displayLead, fontSize: 'clamp(44px, 6.5vw, 108px)' }}>
          <span style={styles.italicWord}>{primary}</span>
          {secondary && (
            <>
              <br />
              <span style={styles.accentWord}>{secondary}</span>
            </>
          )}
        </h1>
        <p style={{ fontSize: 20, color: dim, marginTop: 32, maxWidth: 640, lineHeight: 1.5 }}>
          {RESUME.hero.tagline[lang]}
        </p>
      </>
    );
  }
  return (
    <>
      <h1 style={styles.displayLead}>
        <span style={styles.italicWord}>{primary}</span>
        {secondary && (
          <>
            <br />
            <span style={styles.accentWord}>{secondary}</span>
          </>
        )}
      </h1>
    </>
  );
  };

  const renderRoles = (exp) => {
    if (exp.roles && exp.roles.length) {
      return (
        <div style={styles.roleList}>
          {exp.roles.map((r, ri) => (
            <div key={ri} style={styles.roleLine}>
              {r.role[lang]}
              <span style={styles.roleDates}> · {lang === 'pt' ? r.periodPt : r.period}</span>
            </div>
          ))}
        </div>
      );
    }
    return <div style={styles.expRole}>{exp.role[lang]}</div>;
  };

  const renderSkills = () => (
    <div style={styles.skillsGrid}>
      {RESUME.skillGroups[lang].map((group, i) => (
        <div key={i} style={styles.skillGroup}>
          <div style={styles.skillGroupTitle}>
            <span style={styles.skillGroupNumber}>{String(i + 1).padStart(2, '0')}</span>
            {group.title}
          </div>
          <div style={styles.chips}>
            {group.items.map((item, j) => (
              <span key={j} style={styles.chip} className="rs-chip">{item}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderBullets = (bullets) => (
    <ul style={{
      listStyle: 'none',
      padding: 0,
      margin: '16px 0 20px',
      display: 'grid',
      gap: 10,
    }}>
      {bullets.map((b, k) => (
        <li key={k} style={{
          display: 'grid',
          gridTemplateColumns: '16px 1fr',
          gap: 10,
          fontSize: 15,
          lineHeight: 1.6,
          color: dim,
        }}>
          <span style={{ color: accent, fontWeight: 700, lineHeight: 1.6 }}>—</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );

  const renderExternalLinks = (links) => {
    if (!links || !links.length) return null;
    return (
      <div style={styles.externalLinks} className="rs-external-links">
        {links.map((link, j) => {
          const label = link.label[lang];
          const aria = link.ariaLabel ? link.ariaLabel[lang] : label;
          return (
            <a
              key={j}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={aria}
              style={styles.externalLink}
              className="rs-external-link rs-hero-link"
            >
              {label}
              <span className="rs-external-link-mark" style={styles.externalLinkMark} aria-hidden="true">↗</span>
            </a>
          );
        })}
      </div>
    );
  };

  const renderProjects = () => {
    if (!RESUME.projects || !RESUME.projects.length) return null;
    return (
      <div style={styles.projectList}>
        {RESUME.projects.map((proj, i) => (
          <article key={i} style={styles.projectItem}>
            <div style={styles.projectHeader} className="rs-project-header">
              <div style={styles.projectPeriod}>
                {lang === 'pt' ? proj.periodPt : proj.period}
              </div>
              <div>
                <div style={styles.projectName}>{proj.name}</div>
                <div style={styles.projectRole}>{proj.role[lang]}</div>
              </div>
            </div>
            <p style={styles.projectDesc}>{proj.description[lang]}</p>
            {proj.bullets && proj.bullets[lang] && renderBullets(proj.bullets[lang])}
            <div style={styles.expSkills}>
              {proj.skills.map((s, j) => (
                <span key={j} style={styles.expSkill}>{s}</span>
              ))}
            </div>
            {renderExternalLinks(proj.links)}
          </article>
        ))}
      </div>
    );
  };

  const renderTimeline = () => {
    if (timelineVariant === 'dense') {
      return (
        <div style={styles.denseList}>
          {RESUME.experience.map((exp, i) => (
            <div key={i} style={styles.denseRow} className="rs-dense-row">
              <div style={styles.densePeriod}>{lang === 'pt' ? exp.periodPt : exp.period}</div>
              <div>
                <div style={styles.denseCompany}>{exp.company}</div>
                <div style={styles.denseRole}>{exp.role ? exp.role[lang] : (exp.roles && exp.roles.map((r) => r.role[lang]).join(' · '))}</div>
              </div>
              <div style={{ fontSize: 13, color: dim, lineHeight: 1.55 }}>
                {exp.description ? exp.description[lang] : ''}
              </div>
            </div>
          ))}
        </div>
      );
    }
    return (
      <div style={styles.timelineClassic}>
        <div style={styles.timelineLine}></div>
        {RESUME.experience.map((exp, i) => (
          <div key={i} style={styles.expItem}>
            <div style={styles.expDot}></div>
            <div style={styles.expHeader} className="rs-exp-header">
              <div style={styles.expPeriod}>
                {lang === 'pt' ? exp.periodPt : exp.period}
              </div>
              <div style={styles.expMain}>
                <div style={styles.expCompany}>{exp.company}</div>
                {renderRoles(exp)}
                {exp.description && <p style={styles.expDesc}>{exp.description[lang]}</p>}
                {exp.bullets && exp.bullets[lang] && renderBullets(exp.bullets[lang])}
                <div style={styles.expSkills}>
                  {(exp.skills || []).map((s, j) => (
                    <span key={j} style={styles.expSkill}>{s}</span>
                  ))}
                </div>
                {renderExternalLinks(exp.links)}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div style={styles.root} className="rs-a">
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        .rs-a .rs-dense-row:hover { background: ${isDark ? 'oklch(0.22 0.008 150)' : 'oklch(0.96 0.005 95)'}; padding-left: 12px !important; padding-right: 12px !important; }
        .rs-a .rs-chip:hover { background: ${accent}; color: #0d1a0f; border-color: ${accent}; }
        .rs-a .rs-navlink:hover { color: ${accent} !important; }
        .rs-a .rs-footer-link:hover { color: ${accent} !important; }
        .rs-a .rs-download:hover { transform: translateY(-1px); box-shadow: 0 8px 24px ${accent}55; }
        .rs-a .rs-hero-link:hover { border-color: ${accent}; color: ${accent}; transform: translateY(-1px); }
        .rs-a .rs-external-link:focus-visible { outline: 2px solid ${accent}; outline-offset: 3px; }
        .rs-a .rs-external-link:hover .rs-external-link-mark { color: ${accent}; }
        .rs-a .rs-fade { opacity: 0; transform: translateY(20px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .rs-a .rs-fade.rs-in { opacity: 1; transform: translateY(0); }
        @media (max-width: 960px) {
          .rs-a .rs-navpanel { display: none !important; flex-direction: column; align-items: stretch; position: absolute; top: 100%; left: 0; right: 0; padding: 16px 24px 24px; background: color-mix(in oklch, ${bg} 94%, transparent); border-bottom: 1px solid ${rule}; gap: 16px; box-shadow: 0 12px 40px rgba(0,0,0,0.25); }
          .rs-a .rs-navpanel.rs-open { display: flex !important; }
          .rs-a .rs-navlinks-row { flex-direction: column; align-items: flex-start; gap: 14px; }
          .rs-a .rs-menu-btn { display: inline-flex !important; }
          .rs-a .rs-navbar-inner { position: relative; }
          .rs-a .rs-about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .rs-a .rs-hero-meta { grid-template-columns: 1fr !important; }
          .rs-a .rs-exp-header, .rs-a .rs-project-header { grid-template-columns: 1fr !important; gap: 12px !important; }
          .rs-a .rs-edu-block { grid-template-columns: 1fr !important; gap: 12px !important; }
          .rs-a .rs-section-lead { font-size: clamp(32px, 8vw, 48px) !important; margin-bottom: 40px !important; }
        }
        @media (min-width: 961px) {
          .rs-a .rs-menu-btn { display: none !important; }
          .rs-a .rs-navpanel { display: flex !important; align-items: center; gap: 28px; }
          .rs-a .rs-navlinks-row { flex-direction: row; align-items: center; }
        }
      `}</style>

      {/* Nav */}
      <nav style={styles.navbar} aria-label={lang === 'pt' ? 'Navegação principal' : 'Main navigation'}>
        <div className="rs-navbar-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={styles.brand}>André Oliveira</div>
          <button
            type="button"
            className="rs-menu-btn"
            aria-expanded={navOpen}
            aria-label={navOpen ? L.closeMenu : L.openMenu}
            onClick={() => setNavOpen((o) => !o)}
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44,
              borderRadius: 8,
              border: `1px solid ${rule}`,
              background: 'transparent',
              color: fg,
              cursor: 'pointer',
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 0.5 }} aria-hidden="true">{navOpen ? (lang === 'pt' ? 'Fechar' : 'Close') : 'Menu'}</span>
          </button>
          <div className={`rs-navpanel${navOpen ? ' rs-open' : ''}`} style={{ ...styles.navLinks }} onClick={() => setNavOpen(false)}>
            <div className="rs-navlinks-row" style={styles.navLinks}>
              <a style={styles.navLink} className="rs-navlink" href="#about">{L.about}</a>
              <a style={styles.navLink} className="rs-navlink" href="#skills">{L.skills}</a>
              <a style={styles.navLink} className="rs-navlink" href="#experience">{L.experience}</a>
              <a style={styles.navLink} className="rs-navlink" href="#projects">{L.projects}</a>
              <a style={styles.navLink} className="rs-navlink" href="#education">{L.education}</a>
              <a style={styles.navLink} className="rs-navlink" href="#languages">{L.languages}</a>
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                border: `1px solid ${rule}`,
                borderRadius: 999,
                padding: 3,
                fontFamily: "'Inter', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 1,
              }}
              role="group"
              aria-label={L.langSwitch}
            >
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); window.__setLang && window.__setLang('pt'); }}
                aria-label={L.langPt}
                aria-pressed={lang === 'pt'}
                style={{
                  background: lang === 'pt' ? accent : 'transparent',
                  color: lang === 'pt' ? '#0d1a0f' : dim,
                  border: 'none',
                  padding: '5px 12px',
                  borderRadius: 999,
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: 11,
                  letterSpacing: 1,
                  transition: 'all 0.2s',
                }}
                className="rs-lang-btn"
              >PT</button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); window.__setLang && window.__setLang('en'); }}
                aria-label={L.langEn}
                aria-pressed={lang === 'en'}
                style={{
                  background: lang === 'en' ? accent : 'transparent',
                  color: lang === 'en' ? '#0d1a0f' : dim,
                  border: 'none',
                  padding: '5px 12px',
                  borderRadius: 999,
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: 11,
                  letterSpacing: 1,
                  transition: 'all 0.2s',
                }}
                className="rs-lang-btn"
              >EN</button>
            </div>
          </div>
        </div>
      </nav>

      <div style={styles.pageInner}>

      {/* Hero */}
      <section id="home">
        {renderHero()}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: compact ? 40 : 56, alignItems: 'center' }}>
          <a href={pdfPrimary} target="_blank" rel="noopener" download={pdfPrimary} style={styles.downloadBtn} className="rs-download">
            {L.downloadPDF}
          </a>
          <a href={pdfAlt} target="_blank" rel="noopener" download={pdfAlt} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 22px', borderRadius: 999, border: `1px solid ${rule}`, color: dim, textDecoration: 'none', fontSize: 13, fontWeight: 500, letterSpacing: 0.3, transition: 'all 0.2s' }} className="rs-hero-link">
            {L.downloadPDFAlt}
          </a>
          <a href={`https://${RESUME.github}`} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 22px', borderRadius: 999, border: `1px solid ${rule}`, color: fg, textDecoration: 'none', fontSize: 13, fontWeight: 500, letterSpacing: 0.3, transition: 'all 0.2s' }} className="rs-hero-link">
            GitHub
          </a>
          <a href={`https://${RESUME.linkedin}`} target="_blank" rel="noopener" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 22px', borderRadius: 999, border: `1px solid ${rule}`, color: fg, textDecoration: 'none', fontSize: 13, fontWeight: 500, letterSpacing: 0.3, transition: 'all 0.2s' }} className="rs-hero-link">
            LinkedIn
          </a>
        </div>
        <div style={styles.heroMeta} className="rs-hero-meta">
          <div style={styles.metaItem}>
            <div style={styles.metaLabel}>{L.basedIn}</div>
            <div style={styles.metaValue}>{RESUME.location[lang]}</div>
          </div>
          <div style={styles.metaItem}>
            <div style={styles.metaLabel}>{L.since}</div>
            <div style={styles.metaValue}>2008 · {RESUME.yearsOfExperience}+ {lang === 'pt' ? 'anos' : 'years'}</div>
          </div>
          <div style={styles.metaItem}>
            <div style={styles.metaLabel}>{L.focus}</div>
            <div style={styles.metaValue}>React · React Native · Next.js · TypeScript</div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" style={styles.section}>
        <div style={styles.sectionLabel}>
          <span style={styles.sectionNumber}>01</span> — {L.about}
        </div>
        <div style={styles.aboutGrid} className="rs-about-grid">
          <div>
            <ul style={styles.aboutList}>
              <li style={styles.aboutListItem}>
                <span style={styles.aboutListKey}>{L.basedIn}</span>
                <span style={styles.aboutListVal}>{RESUME.location[lang]}</span>
              </li>
              <li style={styles.aboutListItem}>
                <span style={styles.aboutListKey}>{L.phone}</span>
                <span style={styles.aboutListVal}>{RESUME.phone[lang]}</span>
              </li>
              <li style={styles.aboutListItem}>
                <span style={styles.aboutListKey}>Email</span>
                <span style={styles.aboutListVal}><a href={`mailto:${RESUME.email}`} style={{ color: fg, textDecoration: 'none' }}>{RESUME.email}</a></span>
              </li>
              <li style={styles.aboutListItem}>
                <span style={styles.aboutListKey}>{L.site}</span>
                <span style={styles.aboutListVal}><a href={`https://${RESUME.site}`} style={{ color: fg, textDecoration: 'none' }}>{RESUME.site}</a></span>
              </li>
            </ul>
          </div>
          <div>
            {RESUME.about[lang].map((p, i) => (
              <p key={i} style={{ ...styles.aboutText, ...styles.aboutPara, opacity: i === 0 ? 1 : 0.75 }}>
                {i === 0 && <span style={{ color: accent, fontStyle: 'italic' }}>— </span>}
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" style={styles.section}>
        <div style={styles.sectionLabel}>
          <span style={styles.sectionNumber}>02</span> — {L.skills}
        </div>
        <div className="rs-section-lead" style={{ fontFamily: "'Instrument Serif', serif", fontSize: 56, letterSpacing: -1.2, lineHeight: 1.05, marginBottom: 64, maxWidth: 900 }}>
          {L.skillsSub}
        </div>
        {renderSkills()}
      </section>

      {/* Experience */}
      <section id="experience" style={styles.section}>
        <div style={styles.sectionLabel}>
          <span style={styles.sectionNumber}>03</span> — {L.experience}
        </div>
        <div className="rs-section-lead" style={{ fontFamily: "'Instrument Serif', serif", fontSize: 56, letterSpacing: -1.2, lineHeight: 1.05, marginBottom: 64, maxWidth: 900 }}>
          {L.experienceSub}
        </div>
        {renderTimeline()}
      </section>

      {/* Projects */}
      <section id="projects" style={styles.section}>
        <div style={styles.sectionLabel}>
          <span style={styles.sectionNumber}>04</span> — {L.projects}
        </div>
        <div className="rs-section-lead" style={{ fontFamily: "'Instrument Serif', serif", fontSize: 56, letterSpacing: -1.2, lineHeight: 1.05, marginBottom: 64, maxWidth: 900 }}>
          {L.projectsSub}
        </div>
        {renderProjects()}
      </section>

      {/* Education */}
      <section id="education" style={{ ...styles.section }}>
        <div style={styles.sectionLabel}>
          <span style={styles.sectionNumber}>05</span> — {L.education}
        </div>
        <div style={{ display: 'grid', gap: compact ? 32 : 48 }}>
          {RESUME.education[lang].map((edu, i) => (
            <div key={i} style={styles.eduBlock} className="rs-edu-block">
              <div style={{ fontSize: 13, color: dim, letterSpacing: 0.5 }}>{edu.period}</div>
              <div>
                <div style={styles.eduDegree}>
                  <span style={{ fontStyle: 'italic' }}>{edu.degree}</span>
                </div>
                <div style={styles.eduSchool}>{edu.school}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section id="languages" style={{ ...styles.section, paddingBottom: compact ? 120 : 200 }}>
        <div style={styles.sectionLabel}>
          <span style={styles.sectionNumber}>06</span> — {L.languages}
        </div>
        <div style={{ display: 'grid', gap: compact ? 24 : 36 }}>
          {RESUME.languages[lang].map((l, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr',
              gap: 32,
              alignItems: 'baseline',
              borderBottom: `1px solid ${rule}`,
              paddingBottom: compact ? 20 : 28,
            }}>
              <div style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 36,
                lineHeight: 1.1,
                fontStyle: 'italic',
                color: fg,
              }}>
                {l.name}
              </div>
              <div style={{
                fontSize: 13,
                color: dim,
                letterSpacing: 0.5,
                textTransform: 'uppercase',
                fontWeight: 500,
              }}>
                {l.level}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer removed — content ends at Languages */}
      </div>
    </div>
  );
}

window.ResumeEditorialSerif = ResumeEditorialSerif;
