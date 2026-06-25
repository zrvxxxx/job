import { Link } from 'react-router';

import useUserStore from '@/entities/user/model/useUserStore';

import './styles.scss';

const Header = () => {
  const user = useUserStore((state) => state.user)

  const renderHeaderInfo = () => {
    if(user) {
      return <div className="header-info">{user.name}</div>
    }

    return <div className="header-info">вы не зарегестрированы</div>
  }

  return (
    <header className="header">
      <div className="header-logo">
        <Link className="header-logo__link" to={'/'}>
          JOB
        </Link>
      </div>
      {renderHeaderInfo()}
    </header>
  );
};

export default Header;
