const CRUMBS = {
  menu: 'MAIN MENU',
  about: 'MAIN MENU / ABOUT',
  projects: 'MAIN MENU / PROJECTS',
  stack: 'MAIN MENU / STACK',
  archives: 'MAIN MENU / ARCHIVES',
  contact: 'MAIN MENU / CONTACT',
};

export default function Header({ screen, onTitle, onBack }) {
  return (
    <header className="header">
      <button type="button" className="brand" onClick={onTitle}>
        <span className="brand-dots"><span /><span /><span /></span>
        <span className="brand-name">DARREN CHRISTOPHER</span>
      </button>
      <span className="crumb">{CRUMBS[screen]}</span>
      <button type="button" className="back" onClick={onBack}>
        <span className="key">ESC</span>
        {screen === 'menu' ? 'Title' : 'Menu'}
      </button>
    </header>
  );
}
