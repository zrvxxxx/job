import { useState } from 'react';
import { Link, NavLink } from 'react-router';

import useUserStore from '@/entities/user/model/useUserStore';
import PeopleSvg from '@/shared/ui/peopleSvg/PeopleSvg';

import './styles.scss';

const Header = () => {
  const user = useUserStore((state) => state.user);

  const [isOpen, setIsOpen] = useState(false);

  const renderHeaderInfo = () => {
    if (user) {
      return (
        <div className="header-user">
          <NavLink className="header-user__responses" to={'/employer/responses'}>
            <PeopleSvg />
          </NavLink>
          <div className="header-user__name">{user.name}</div>
        </div>
      );
    }

    return (
      <div className="header-info">
        <Link className="header__register-link" to={'/user/register'}>
          register
        </Link>
        <Link className="header__login-link primary-link" to={'/user/login'}>
          login
        </Link>
      </div>
    );
  };

  return (
    <header className="header">
      <Link className="header-logo" to={'/'}>
        JOB
      </Link>
      <button onClick={() => setIsOpen(!isOpen)} className={`burger ${isOpen ? 'is-active' : ''}`} aria-label="открыть меню">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav className={`burger-menu ${isOpen ? 'is-open' : ''}`}>
        <div className="left-side__search-type">
          <NavLink to={'/'}>Ищу работу</NavLink>
          <NavLink to={user ? '/employer' : '/employer/get-started'}>Ищу сотрудника</NavLink>
        </div>
        {renderHeaderInfo()}
      </nav>
    </header>
  );
};

export default Header;
