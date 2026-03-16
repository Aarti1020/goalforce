import React, { useState } from 'react';
import { Home, Lock, LogOut, Settings, Users, DollarSign, BadgeMinus, Menu, X } from 'lucide-react';

const Sidebar = ({ isAdmin, currentPath = '/' }) => {
  const [openSections, setOpenSections] = useState({
    home: false,
    settings: false,
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const userMenuItems = [
    {
      icon: <Home className="w-5 h-5" />,
      label: 'Dashboard',
      isCollapsible: true,
      sectionKey: 'home',
      subItems: [
        { icon: <span className="w-5 h-5">📊</span>, label: 'Dashboard', href: '/userdashboard' },
        { icon: <span className="w-5 h-5">📊</span>, label: 'My Income', href: '/level-bonus' },
        { icon: <span className="w-5 h-5">📊</span>, label: 'Withdrawal', href: '/user-withdrawal' },
      ]
    },
  ];

  const adminMenuItems = [
    {
      icon: <Home className="w-5 h-5" />,
      label: 'Admin-dashboard',
      isCollapsible: true,
      sectionKey: 'home',
      subItems: [
        { icon: <span className="w-5 h-5">📊</span>, label: 'Admin Dashboard', href: '/admin-dashboard' },
      ]
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: 'Manage Users',
      isCollapsible: true,
      sectionKey: 'users',
      subItems: [
        { icon: <Users className="w-5 h-5" />, label: 'View Members', href: '/members' },
        { icon: <Users className="w-5 h-5" />, label: 'Pending Request', href: '/pending-request' },
        { icon: <BadgeMinus className="w-5 h-5" />, label: 'Pending Withdrawal', href: 'withdrawal' },
      ]
    },
    {
      icon: <Settings className="w-5 h-5" />,
      label: 'Settings',
      isCollapsible: true,
      sectionKey: 'settings',
      subItems: [
        { icon: <Users className="w-5 h-5" />, label: 'Joining', href: '/joining' },
        { icon: <Users className="w-5 h-5" />, label: 'Level Income', href: '/setting-income' },
        // { icon: <DollarSign className="w-5 h-5" />, label: 'Withdrawal', href: '/withdrawal' },
         { icon: <DollarSign className="w-5 h-5" />, label: 'Add Plan Details', href: '/add-plan-details' },
      ]
    },
    // {
    //   icon: <LogOut className="w-5 h-5" />,
    //   label: 'Logout',
    //   isCollapsible: true,
    //   sectionKey: 'logout',
    //   onClick: () => {
    //     // Handle logout logic here
    //     console.log('Logout clicked');
    //   }
    // }
  ];

  const menuItems = isAdmin ? adminMenuItems : userMenuItems;

  const SidebarContent = () => (
    <nav className="space-y-2 overflow-y-auto max-h-[calc(100vh-8rem)] mt-20">
      {menuItems.map((item, index) => (
        <div key={index}>
          <div
            className="text-gray-300 px-4 py-2 cursor-pointer flex items-center hover:bg-gray-800 rounded-lg transition-colors duration-200"
            onClick={item.isCollapsible ? () => toggleSection(item.sectionKey) : item.onClick}
          >
            <div className="flex items-center space-x-4 w-full">
              <div className="flex-shrink-0">{item.icon}</div>
              <div className="flex-grow">{item.label}</div>
            </div>
          </div>

          {item.isCollapsible && openSections[item.sectionKey] && item.subItems && (
            <div className="pl-4">
              {item.subItems.map((subItem, subIndex) => (
                <a
                  key={subIndex}
                  href={subItem.href}
                  className={`text-gray-300 px-4 py-2 flex items-center hover:bg-cyan-500 rounded-lg ml-4 transition-colors duration-200 ${
                    currentPath === subItem.href ? 'bg-green-800' : ''
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="flex-shrink-0">{subItem.icon}</div>
                  <div className="flex-grow ml-4">{subItem.label}</div>
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-purple-900 text-white"
        onClick={toggleMobileMenu}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Sidebar Container */}
      <div
        className={`fixed md:static top-0 left-0 z-40 w-64 bg-purple-900 min-h-screen p-4 transition-transform duration-300 ease-in-out transform ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-cyan-400 text-2xl font-bold">GOALFORCE</h1>
          <button
            className="md:hidden text-white hover:text-cyan-400"
            onClick={toggleMobileMenu}
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <SidebarContent />
      </div>
    </>
  );
};

export default Sidebar;