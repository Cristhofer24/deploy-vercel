import React, { useState, useEffect } from 'react';
import MenuItem from '../../react/ui/MenuItem';
import DashboardIcon from '../icons/DashboardIcon';
import UserGroupIcon from '../../icons/react/UserGroupIcon';

import OrganizationIcon from '../../icons/react/OrganizationIcon';
import CloseSideBarIcon from '../icons/CloseSideBarIcon';

import { useSidebar } from '../hook/useSidebar';
import { authService } from '../../services/AuthServices';
import LogOut from '@/icons/react/LogOut';
import BookIcon from '@/icons/react/BookIcon';

const Sidebar: React.FC = () => {
  const [role, setRole] = useState<string>('USER');
  const { closeSidebar, sidebarOpen, isDesktop } = useSidebar();
  
  useEffect(() => {
    const userRole = localStorage.getItem('role') || 'USER';
    setRole(userRole);
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logoutUser();
      // Redirigir al login
      window.location.href = '/Login';
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <>
      {/* Overlay para móvil */}
      <div 
        id="sidebar-overlay"
        className="fixed inset-0 bg-black bg-opacity-50 z-30 sm:hidden hidden"
        onClick={closeSidebar}
      />
      
      <aside
        id="default-sidebar"
        className="fixed top-0 left-0 z-40 w-full sm:w-64 h-screen bg-gradient-to-t from-vibrantBlue via-purpleEssence to-vibrantBlue"
        aria-label="Sidenav"
      >
      <div className="h-full px-3 py-4 flex flex-col">
        <div className="flex items-center justify-between mb-8 gap-3 p-4">
          <div className="flex items-center gap-3">
            <div className="bg-cincWhite w-14 h-14 rounded-full flex items-center justify-center shadow-lg  shadow-pixelBlack/50">
              <img src="/images/logo/optifaceLogo.png" alt="Optiface Logo" className="w-12 h-12 object-cover rounded-full" />
            </div>
            <div className="text-white text-xl font-bold uppercase">OptiFace</div>
          </div>
          
          {/* Botón de cerrar solo visible en móvil */}
          <button
            onClick={closeSidebar}
            className="sm:hidden w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-200"
            aria-label="Cerrar sidebar"
          >
            <CloseSideBarIcon className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="border-b border-white/50 mb-4"></div>

        <ul className="flex flex-col gap-2 text-lg tracking-wider flex-1 overflow-y-auto">
          <MenuItem href="/Dashboard">
            <DashboardIcon />
            Dashboard
          </MenuItem>
          <MenuItem href="/Users">
            <UserGroupIcon />
            Usuarios
          </MenuItem>
          <MenuItem href="/Invitation">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Invitaciones
          </MenuItem>
          <MenuItem href="/Course">
            <BookIcon className="h-6 w-6" />
            Cursos
          </MenuItem>

          {role === 'SUPERADMIN' || role === 'Superadministrador' ? (
            <MenuItem href="/SuperAdmin">
              <OrganizationIcon className="h-6 w-6" />
              Organizaciones
            </MenuItem>
          ) : null}

          {/* Botón de cerrar sesión visible en responsive */}
          <li className="sm:hidden">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-white/10 rounded-lg transition-colors duration-200 group"
            >
              <LogOut className="w-6 h-6 group-hover:text-red-300" />
              <span className="text-lg tracking-wider">Cerrar Sesión</span>
            </button>
          </li>
        </ul>

        {/* Botón de cerrar sesión en la parte inferior - solo desktop */}
        <div className="mt-auto pt-4 border-t border-white/20 hidden sm:block">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-white/10 rounded-lg transition-colors duration-200 group"
          >
            <LogOut className="w-6 h-6 group-hover:text-red-300" />
            <span className="text-lg tracking-wider">Cerrar Sesión</span>
          </button>
        </div>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;