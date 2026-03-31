import { useState } from 'react';
import { RxHamburgerMenu } from 'react-icons/rx';

export const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const handleBtnToggle = () => {
    setShowMenu(!showMenu);
  };
  return (
    <header>
      <div className='container'>
        <div className='grid navbar-grid'>
          <div className='logo'>
            <h1>React Navbar</h1>
          </div>
          <nav className={showMenu ? 'menu-mobile' : 'menu-web'}>
            <ul>
              <li>
                <a href='#'>Home</a>
              </li>
              <li>
                <a href='#'>About</a>
              </li>
              <li>
                <a href='#'>Services</a>
              </li>
              <li>
                <a target='_blank' href='#'>
                  Contact
                </a>
              </li>
            </ul>
          </nav>
          <div className='ham-menu'>
            <button onClick={handleBtnToggle}>
              <RxHamburgerMenu />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
