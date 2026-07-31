import { Link } from 'react-router';

import './styles.scss';

const CreateLink = ({ to }: { to: string }) => {
  return (
    <Link to={to} className="create-link">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke="#fff"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M4 12h16m-8-8v16"
        />
      </svg>
    </Link>
  );
};

export default CreateLink;
