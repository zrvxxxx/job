import useThemeStore from '../model/useThemeStore';

import './styles.scss';

const ThemeSwitch = () => {
  const theme = useThemeStore((store) => store.theme);
  const toggleTheme = useThemeStore((store) => store.toggleTheme);

  return (
    <button
      className="theme-switch"
      type="button"
      onClick={toggleTheme}
      aria-label={`Переключить тему. Сейчас: ${theme}`}
    >
      {theme === 'light' ? (
        <svg
          className="theme-switch__icon"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2V4" />
          <path d="M12 20V22" />
          <path d="M4.93 4.93L6.34 6.34" />
          <path d="M17.66 17.66L19.07 19.07" />
          <path d="M2 12H4" />
          <path d="M20 12H22" />
          <path d="M4.93 19.07L6.34 17.66" />
          <path d="M17.66 6.34L19.07 4.93" />
        </svg>
      ) : (
        <svg
          className="theme-switch__icon"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3C10.93 3.69 10.8 4.44 10.8 5.2A7 7 0 0 0 17.8 12.2C18.56 12.2 19.31 12.07 20 11.79A9 9 0 0 1 21 12.79Z" />
        </svg>
      )}
    </button>
  );
};

export default ThemeSwitch;