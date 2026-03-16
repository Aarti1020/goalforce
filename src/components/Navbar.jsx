// import React, { useState } from 'react';
// import { Menu, X } from 'lucide-react';

// const Navbar = ({ user, onLogout, currentPath }) => {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const toggleMobileMenu = () => {
//     setIsMobileMenuOpen(!isMobileMenuOpen);
//   };

//   const NavLink = ({ href, children, className = '' }) => (
//     <a
//       href={href}
//       className={`text-white hover:text-cyan-400 font-semibold transition-colors duration-200 ${
//         currentPath === href ? 'text-cyan-400' : ''
//       } ${className}`}
//     >
//       {children}
//     </a>
//   );

//   const publicLinks = [
//     { href: '/', label: 'Home' },
//     { href: '/about', label: 'About' },
//     { href: '/plan', label: 'Plan' },
//     { href: '/opportunity', label: 'Opportunity' },
//     { href: '/contact', label: 'Contact' },
//     { href: '/login', label: 'User Login' },
//     { href: '/admin-login', label: 'Admin Login' },
//   ];

//   const adminLinks = [
//     { href: '/admin/dashboard', label: 'Admin Dashboard' },
//     { href: '/admin/users', label: 'Manage Users' },
//     { href: '/admin/settings', label: 'Settings' },
//   ];

//   return (
//     <nav className={`${user ? 'bg-purple-900' : 'bg-black'} py-5 fixed top-0 left-0 right-0 z-50`}>
//       <div className="container mx-auto px-4 lg:px-6">
//         <div className="flex justify-between items-center">
//           {/* Logo */}
//           <a
//             href={!user ? '/' : user.isAdmin ? '/admin-dashboard' : '/userdashboard'}
//             className="text-cyan-400 text-xl md:text-2xl font-bold flex-shrink-0 "
//           >
//             GOALFORCE
//           </a>

//           {/* Desktop Menu */}
//           <div className="hidden lg:flex items-center space-x-6">
//             {!user ? (
//               publicLinks.map((link) => (
//                 <NavLink key={link.href} href={link.href}>
//                   {link.label}
//                 </NavLink>
//               ))
//             ) : user.isAdmin ? (
//               <>
//                 {adminLinks.map((link) => (
//                   <NavLink key={link.href} href={link.href}>
//                     {link.label}
//                   </NavLink>
//                 ))}
//                 <button
//                   onClick={onLogout}
//                   className="text-white hover:text-cyan-400 font-semibold transition-colors duration-200"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <button
//                 onClick={onLogout}
//                 className="text-white hover:text-cyan-400 font-semibold transition-colors duration-200"
//               >
//                 Logout
//               </button>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={toggleMobileMenu}
//             className="lg:hidden text-white p-2 rounded-lg hover:bg-purple-800 transition-colors duration-200"
//             aria-label="Toggle menu"
//           >
//             {isMobileMenuOpen ? (
//               <X className="w-6 h-6" />
//             ) : (
//               <Menu className="w-6 h-6" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         <div
//           className={`lg:hidden ${
//             isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
//           } overflow-hidden transition-all duration-300 ease-in-out`}
//         >
//           <div className="py-4 space-y-3">
//             {!user ? (
//               publicLinks.map((link) => (
//                 <NavLink
//                   key={link.href}
//                   href={link.href}
//                   className="block py-2 text-center"
//                   onClick={() => setIsMobileMenuOpen(false)}
//                 >
//                   {link.label}
//                 </NavLink>
//               ))
//             ) : user.isAdmin ? (
//               <>
//                 {adminLinks.map((link) => (
//                   <NavLink
//                     key={link.href}
//                     href={link.href}
//                     className="block py-2 text-center"
//                     onClick={() => setIsMobileMenuOpen(false)}
//                   >
//                     {link.label}
//                   </NavLink>
//                 ))}
//                 <button
//                   onClick={() => {
//                     onLogout();
//                     setIsMobileMenuOpen(false);
//                   }}
//                   className="w-full text-white hover:text-cyan-400 font-semibold py-2 text-center transition-colors duration-200"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <button
//                 onClick={() => {
//                   onLogout();
//                   setIsMobileMenuOpen(false);
//                 }}
//                 className="w-full text-white hover:text-cyan-400 font-semibold py-2 text-center transition-colors duration-200"
//               >
//                 Logout
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom

const Navbar = ({ user, onLogout, currentPath }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const NavLink = ({ to, children, className = '' }) => (
    <Link
      to={to}
      className={`text-white hover:text-cyan-400 font-semibold transition-colors duration-200 ${
        currentPath === to ? 'text-cyan-400' : ''
      } ${className}`}
    >
      {children}
    </Link>
  );

  const publicLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/plan', label: 'Plan' },
    { to: '/opportunity', label: 'Opportunity' },
    { to: '/contact', label: 'Contact' },
    { to: '/login', label: 'User Login' },
    { to: '/admin-login', label: 'Admin Login' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Admin Dashboard' },
    { to: '/admin/users', label: 'Manage Users' },
    { to: '/admin/settings', label: 'Settings' },
  ];

  return (
    <nav className={`${user ? 'bg-purple-900' : 'bg-black'} py-5 fixed top-0 left-0 right-0 z-50`}>
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to={!user ? '/' : user.isAdmin ? '/admin-dashboard' : '/userdashboard'}
            className="text-cyan-400 text-xl md:text-2xl font-bold flex-shrink-0 "
          >
            GOALFORCE
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {!user ? (
              publicLinks.map((link) => (
                <NavLink key={link.to} to={link.to}>
                  {link.label}
                </NavLink>
              ))
            ) : user.isAdmin ? (
              <>
                {adminLinks.map((link) => (
                  <NavLink key={link.to} to={link.to}>
                    {link.label}
                  </NavLink>
                ))}
                <button
                  onClick={onLogout}
                  className="text-white hover:text-cyan-400 font-semibold transition-colors duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={onLogout}
                className="text-white hover:text-cyan-400 font-semibold transition-colors duration-200"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden text-white p-2 rounded-lg hover:bg-purple-800 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'} overflow-hidden transition-all duration-300 ease-in-out`}
        >
          <div className="py-4 space-y-3">
            {!user ? (
              publicLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className="block py-2 text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))
            ) : user.isAdmin ? (
              <>
                {adminLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className="block py-2 text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                ))}
                <button
                  onClick={() => {
                    onLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-white hover:text-cyan-400 font-semibold py-2 text-center transition-colors duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  onLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-white hover:text-cyan-400 font-semibold py-2 text-center transition-colors duration-200"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
