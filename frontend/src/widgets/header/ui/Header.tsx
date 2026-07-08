import { Link, NavLink } from 'react-router';

import useUserStore from '@/entities/user/model/useUserStore';

import './styles.scss';

const Header = () => {
  const user = useUserStore((state) => state.user);

  const renderHeaderInfo = () => {
    if (user) {
      return <div className="header-info">{user.name}</div>;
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
      <div className="header__left-side">
        <Link className="header-logo" to={'/'}>
          JOB
        </Link>
        <div className="left-side__search-type">
          <NavLink to={'/'}>Ищу работу</NavLink>
          <NavLink to={user ? '/employer' : '/employer/get-started'}>Ищу сотрудника</NavLink>
        </div>
      </div>
      {renderHeaderInfo()}
    </header>
  );
};

export default Header;
