import { Link } from 'react-router';

import './styles.scss';

const Header = () => {
  return (
    <header className="header">
      <div className="header-logo">
        <Link className="header-logo__link" to={'/'}>
          JOB
        </Link>
      </div>
      <div className="header-info">oleg</div>
    </header>
  );
};

export default Header;
