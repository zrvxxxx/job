import { Link, NavLink } from 'react-router';

import useUserStore from '@/entities/user/model/useUserStore';
import PeopleSvg from '@/shared/ui/peopleSvg/PeopleSvg';

import './styles.scss';

const Header = () => {
  const user = useUserStore((state) => state.user);

  const renderHeaderInfo = () => {
    if (!user) {
      return (
        <div className='header-user'>
          <NavLink
            className='header-user__responses'
            to={'/employer/responses'}
          >
            <PeopleSvg />
          </NavLink>
          <div className="header-user__name">asdfasdfasdf</div>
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
