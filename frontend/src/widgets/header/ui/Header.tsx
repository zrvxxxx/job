import { useState } from 'react';
import { Link, NavLink } from 'react-router';

import useUserStore from '@/entities/user/model/useUserStore';
import ThemeSwitch from '@/features/themeSwitch/ui/ThemeSwitch';
import PeopleSvg from '@/shared/ui/peopleSvg/PeopleSvg';

import './styles.scss';

const Header = () => {
  const user = useUserStore((state) => state.user);

  const [isOpen, setIsOpen] = useState(false);

  const renderHeaderInfo = () => {
    if (user) {
      return (
        <div className="nav__user">
          <NavLink className="user__notifications" to={'/user/notifications'}>
            уведомления
          </NavLink>
          <NavLink className="user__responses" to={'/employer/responses'}>
            <PeopleSvg />
          </NavLink>
          <div className="user__name">{user.name}</div>
          <ThemeSwitch />
        </div>
      );
    }

    return (
      <div className="nav__account">
        <Link className="account__register-link" to={'/user/register'}>
          register
        </Link>
        <Link className="account__login-link primary-link" to={'/user/login'}>
          login
        </Link>
      </div>
    );
  };

  return (
    <header className="header">
      <Link className="header__logo" to={'/'}>
        JOB
      </Link>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`burger ${isOpen ? 'is-active' : ''}`}
        aria-label="открыть меню"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav className={`header__nav ${isOpen ? 'is-open' : ''}`}>
        <div className="nav__search-type">
          <NavLink to={'/'}>Ищу работу</NavLink>
          <NavLink to={user ? '/employer' : '/employer/get-started'}>Ищу сотрудника</NavLink>
        </div>
        {renderHeaderInfo()}
      </nav>
    </header>
  );
};

export default Header;
