import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Scale,
  Target,
  UserRound,
  ClipboardList,
  BarChart3,
  FileText,
  Calculator,
  GitMerge,
  Trophy,
  ChevronDown,
  Star,
} from 'lucide-react';

export const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '#' },
  { id: 'manajemen-pengguna', label: 'Manajemen Pengguna', icon: Users, href: '#' },
  { id: 'faktor-kriteria', label: 'Manajemen Faktor & Kriteria', icon: Scale, href: '#' },
  { id: 'alternatif-strategi', label: 'Manajemen Alternatif Strategi', icon: Target, href: '#' },
  { id: 'manajemen-pakar', label: 'Manajemen Pakar', icon: UserRound, href: '#' },
  { id: 'kuisioner-dematel', label: 'Kuisioner DEMATEL', icon: ClipboardList, href: '#' },
  { id: 'analisis-dematel', label: 'Analisis DEMATEL', icon: BarChart3, href: '#' },
  { id: 'visualisasi-dematel', label: 'Visualisasi DEMATEL', icon: FileText, href: '#' },
  { id: 'kuisioner-anp', label: 'Kuisioner ANP', icon: ClipboardList, href: '#' },
  { id: 'analisis-anp', label: 'Analisis ANP', icon: Calculator, href: '#' },
  { id: 'integrasi', label: 'Integrasi DEMATEL-ANP', icon: GitMerge, href: '#' },
  { id: 'perangkingan', label: 'Perangkingan Strategi', icon: Trophy, href: '#' },
];

const BaseItemStyle = {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  padding: '12px 22px',
  border: 'none',
  borderRadius: '0',
  fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif",
  fontSize: '15px',
  fontWeight: '400',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'background 0.15s ease, color 0.15s ease',
  outline: 'none',
};

const Sidebar = ({ onMenuChange }) => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  const handleClick = (item) => {
    setActiveMenu(item.id);
    onMenuChange?.(item.label);
  };

  return (
    <aside
      style={{
        width: '260px',
        height: '100vh',
        backgroundColor: '#1e3a5f',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        overflowY: 'auto',
        overflowX: 'hidden',
        fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif",
        zIndex: 100,
        flexShrink: 0,
      }}
    >
      {/* ── Brand Header ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '26px 22px',
          borderBottom: '2px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '9px',
            backgroundColor: '#3b82f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Star size={18} fill="#ffffff" color="#ffffff" />
        </div>
        <span
          style={{
            color: '#ffffff',
            fontSize: '18px',
            fontWeight: '700',
            letterSpacing: '0.5px',
            lineHeight: 1,
          }}
        >
          DEMATEL-ANP
        </span>
      </div>

      {/* ── Menu Items ── */}
      <nav style={{ flex: 1, padding: '10px 0', display: 'flex', flexDirection: 'column' }}>
        {menuItems.map((item) => {
          const isActive = activeMenu === item.id;
          const isHovered = hoveredItem === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => handleClick(item)}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              style={{
                ...BaseItemStyle,
                justifyContent: 'flex-start',
                paddingLeft: '22px',
                background: isActive
                  ? 'rgba(59, 130, 246, 0.22)'
                  : isHovered
                    ? 'rgba(255, 255, 255, 0.07)'
                    : 'transparent',
                color: isActive ? '#ffffff' : isHovered ? '#ffffff' : 'rgba(255,255,255,0.72)',
                fontWeight: isActive ? '600' : '400',
                borderLeft: isActive ? '3px solid #60a5fa' : '3px solid transparent',
                width: '100%',
              }}
            >
              <Icon
                size={19}
                color={isActive ? '#60a5fa' : isHovered ? '#ffffff' : 'rgba(255,255,255,0.72)'}
                style={{ flexShrink: 0 }}
              />
              <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {item.label}
              </span>
            </button>
          );
        })}

        {/* ── Admin ── */}
        {(() => {
          const adminKeys = ['pengaturan-sistem', 'log-aktivitas'];
          const adminHovered = hoveredItem === 'admin-group';
          const bg = isAdminOpen
            ? 'rgba(59, 130, 246, 0.15)'
            : adminHovered
              ? 'rgba(255, 255, 255, 0.07)'
              : 'transparent';
          const titleColor = isAdminOpen || adminHovered ? '#ffffff' : 'rgba(255,255,255,0.72)';

          return (
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: '6px', paddingTop: '4px' }}>
              <button
                onClick={() => setIsAdminOpen(!isAdminOpen)}
                onMouseEnter={() => setHoveredItem('admin-group')}
                onMouseLeave={() => setHoveredItem(null)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '12px 22px',
                  border: 'none',
                  borderRadius: '0',
                  background: bg,
                  color: titleColor,
                  fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif",
                  fontSize: '15px',
                  fontWeight: '400',
                  cursor: 'pointer',
                  textAlign: 'left',
                  justifyContent: 'flex-start',
                  transition: 'background 0.15s ease, color 0.15s ease',
                }}
              >
                <Users size={19} color={titleColor} style={{ flexShrink: 0 }} />
                <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Admin</span>
                <ChevronDown
                  size={16}
                  color={titleColor}
                  style={{
                    flexShrink: 0,
                    transition: 'transform 0.2s ease',
                    transform: isAdminOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>

              {isAdminOpen && (
                <div style={{ display: 'flex', flexDirection: 'column', background: 'rgba(0,0,0,0.12)' }}>
                  {adminKeys.map((key) => {
                    const labels = { 'pengaturan-sistem': 'Pengaturan Sistem', 'log-aktivitas': 'Log Aktivitas' };
                    const isSubHovered = hoveredItem === key;
                    return (
                      <button
                        key={key}
                        onMouseEnter={() => setHoveredItem(key)}
                        onMouseLeave={() => setHoveredItem(null)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          padding: '10px 22px 10px 50px',
                          border: 'none',
                          borderRadius: '0',
                          background: isSubHovered ? 'rgba(255, 255, 255, 0.07)' : 'transparent',
                          color: isSubHovered ? '#ffffff' : 'rgba(255,255,255,0.6)',
                          fontFamily: "'Inter', 'Segoe UI', Roboto, sans-serif",
                          fontSize: '14px',
                          fontWeight: '400',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'background 0.15s ease, color 0.15s ease',
                        }}
                      >
                        <span>{labels[key]}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}
      </nav>
    </aside>
  );
};

export default Sidebar;
