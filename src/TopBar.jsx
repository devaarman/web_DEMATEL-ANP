import { Bell, Menu, User } from 'lucide-react';

const TopBar = ({ currentPage, onMenuClick }) => {
  return (
    <header
      style={{
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 24px',
        backgroundColor: '#ffffff',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={onMenuClick}
          style={{
            padding: '8px',
            borderRadius: '8px',
            backgroundColor: '#f3f4f6',
            color: '#6b7280',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <Menu size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', paddingLeft: '4px' }}>
          <span style={{ color: '#9ca3af', fontSize: '14px' }}>Home</span>
          <span style={{ color: '#d1d5db', fontSize: '14px' }}>/</span>
          <span style={{ color: '#111827', fontSize: '14px', fontWeight: '600' }}>
            {currentPage}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <button
          style={{
            position: 'relative',
            padding: '8px',
            borderRadius: '8px',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: '#4b5563',
            transition: 'background-color 0.2s',
          }}
        >
          <Bell size={20} />
          <span
            style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '20px',
              height: '20px',
              fontSize: '12px',
              color: '#ffffff',
              borderRadius: '50%',
              backgroundColor: '#ef4444',
            }}
          >
            5
          </span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ textAlign: 'right' }}>
            <span style={{ color: '#111827', fontSize: '14px', fontWeight: '500' }}>
              Admin
            </span>
          </div>
          <div
            style={{
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              backgroundColor: '#e5e7eb',
              border: '2px solid #f3f4f6',
            }}
          >
            <User size={20} style={{ color: '#6b7280' }} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;