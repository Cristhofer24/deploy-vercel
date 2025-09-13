import React from 'react';

interface MenuItemProps {
  href?: string;
  id?: string;
  children: React.ReactNode;
}

const MenuItem: React.FC<MenuItemProps> = ({ href = "", id, children }) => {
  return (
    <div className="group rounded-md w-full">
      <li id={id}>
        <a
          href={href}
          className="gap-2 flex group-hover:gap-3 text-cincWhite items-center py-3 px-5 font-medium transition-all duration-300"
        >
          {children}
        </a>
      </li>
    </div>
  );
};

export default MenuItem;
