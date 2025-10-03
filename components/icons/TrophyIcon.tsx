
import React from 'react';

const TrophyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    {...props}>
    <path d="M12.75 21a.75.75 0 01-.75-.75v-2.023l-3.003.858a.75.75 0 01-.84-1.034l3.25-8.667a.75.75 0 011.378-.002l3.25 8.667a.75.75 0 01-.84 1.034l-3.003-.858v2.023a.75.75 0 01-.75.75zM9.5 4.5a.75.75 0 000 1.5h.01a.75.75 0 000-1.5H9.5zM6.75 6a.75.75 0 000 1.5h.01a.75.75 0 000-1.5H6.75zM17.25 6a.75.75 0 000 1.5h.01a.75.75 0 000-1.5h-.01zM14.5 4.5a.75.75 0 000 1.5h.01a.75.75 0 000-1.5h-.01zM12 2.25a.75.75 0 000 1.5h.01a.75.75 0 000-1.5H12zM3.75 9a.75.75 0 000 1.5h.01a.75.75 0 000-1.5H3.75zm16.5 0a.75.75 0 000 1.5h.01a.75.75 0 000-1.5h-.01z" />
  </svg>
);

export default TrophyIcon;
