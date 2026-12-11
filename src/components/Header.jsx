const SECTIONS = {
  about: 'ABOUT',
  projects: 'PROJECTS',
  stack: 'STACK',
  archives: 'ARCHIVES',
  contact: 'CONTACT',
};

export default function Header({ screen, onTitle, onBack }) {
  const section = SECTIONS[screen];
  return (
    <header className="header">
      <button type="button" className="brand" onClick={onTitle}>
        <span className="brand-dots"><span /><span /><span /></span>
        <span className="brand-name">DARREN CHRISTOPHER</span>
      </button>
      <nav className="crumb" aria-label="Breadcrumb">
        {section ? (
          <>
            {/* Dari sub-halaman, "kembali" selalu berarti ke main menu. */}
            <button type="button" className="crumb-link" onClick={onBack}>MAIN MENU</button>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{section}</span>
          </>
        ) : (
          <span aria-current="page">MAIN MENU</span>
        )}
      </nav>
      <button type="button" className="back" onClick={onBack}>
        <span className="key">ESC</span>
        {screen === 'menu' ? 'Title' : 'Menu'}
      </button>
    </header>
  );
}
