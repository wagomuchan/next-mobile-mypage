import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="logo">Next Mobile</div>
      <div className="header-user">マイページ</div>
    </header>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      <main>{children}</main>
    </div>
  );
};
