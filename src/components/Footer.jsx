export default function Footer({ screen }) {
  return (
    <footer className="footer">
      <span><span style={{ color: '#E5483D' }}>●</span> {screen === 'about' || screen === 'projects' ? '←→' : '↑↓'} select</span>
      <span><span style={{ color: '#2FA864' }}>●</span> ENTER open</span>
      <span><span style={{ color: '#3577D4' }}>●</span> ESC back</span>
    </footer>
  );
}
