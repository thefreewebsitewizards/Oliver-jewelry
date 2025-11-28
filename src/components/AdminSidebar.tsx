import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const iconStyle: React.CSSProperties = {
    fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24",
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="flex w-64 flex-col border-r border-white/10 bg-[#111814] p-4 flex-shrink-0">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            data-alt="Admin user avatar"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAbLX00pcPAtgxm3iZHdY0k6M_TjbJkeQARpp0J6QlZdejcGyEOaILbAF-9DCKEgpxgVLfsfCl1R5GHRVh1lAg2yqwR9re4q9fgthruS4SN0WTScPHN9dTT-d8cDJ_Ueal_zKiGs4BO-l6OEc37R8PYMdrpAI7U502g5pY4jJru0W1KRM_lxyz2X069P1y6_C0Ea_evP527bPD-I-x8npH96W1QUBw-bEhpYc9U2YAhn1zrx6gv9Qs6SikvGeq7MxMih8zR9ThKD9c")',
            }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-base font-medium leading-normal text-slate-200">admin@jewelry.com</h1>
            <p className="text-sm font-normal leading-normal text-slate-400">Admin</p>
          </div>
        </div>
        <nav className="flex flex-col gap-2 mt-4">
          <Link
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              isActive('/admin') ? 'bg-[#28392f]' : 'hover:bg-white/5'
            }`}
            to="/admin"
          >
            <span className={`material-symbols-outlined ${isActive('/admin') ? 'text-white' : 'text-slate-300'}`} style={iconStyle}>dashboard</span>
            <p className={`text-sm font-medium leading-normal ${isActive('/admin') ? 'text-white' : 'text-slate-300'}`}>Dashboard</p>
          </Link>
          <Link
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              isActive('/admin-products') ? 'bg-[#28392f]' : 'hover:bg-white/5'
            }`}
            to="/admin-products"
          >
            <span className={`material-symbols-outlined ${isActive('/admin-products') ? 'text-white' : 'text-slate-300'}`} style={iconStyle}>diamond</span>
            <p className={`text-sm font-medium leading-normal ${isActive('/admin-products') ? 'text-white' : 'text-slate-300'}`}>Products</p>
          </Link>
        </nav>
      </div>
      <div className="mt-auto flex flex-col gap-1">
        <Link className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors" to="/sign-in">
          <span className="material-symbols-outlined text-slate-300" style={iconStyle}>logout</span>
          <p className="text-sm font-medium leading-normal text-slate-300">Sign Out</p>
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
