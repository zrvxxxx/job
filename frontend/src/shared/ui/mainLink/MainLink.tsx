import { memo } from 'react';
import { Link } from 'react-router';

import './styles.scss';

const MainLink = ({ to, children }: { to: string; children?: React.ReactNode }) => {
  return (
    <Link to={to} className="main-link">
      {children}
    </Link>
  );
};

export default memo(MainLink);
