import { useTheme } from '../contexts/ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme, isLoading } = useTheme();

  if (isLoading) {
    return (
      <div className="nav-link" style={{ opacity: 0.5 }}>
        <i className="fas fa-circle-notch fa-spin" style={{ fontSize: '1.2rem' }}></i>
      </div>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-link nav-link theme-toggle"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      style={{ 
        border: 'none', 
        background: 'none', 
        color: 'inherit',
        transition: 'transform 0.2s ease, color 0.2s ease'
      }}
    >
      <i 
        className={`fas ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`} 
        style={{ 
          fontSize: '1.2rem', 
          color: theme === 'light' ? 'var(--text-secondary)' : 'var(--accent-gold)'
        }}
        aria-hidden="true"
      ></i>
      <span className="visually-hidden">
        {theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      </span>
    </button>
  );
}

export default ThemeToggle;