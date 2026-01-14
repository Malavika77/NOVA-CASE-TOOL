import React, { useState } from "react";

function Notifications() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications] = useState([
    { id: 1, text: "Requirement RS-05 status changed to 'Completed'", time: "5m ago", unread: true },
    { id: 2, text: "New document uploaded: 'Architecture_v2.pdf'", time: "1h ago", unread: true },
    { id: 3, text: "Traceability Matrix updated by Admin", time: "3h ago", unread: false },
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div style={{ position: "relative" }}>
      {/* Bell Icon with Badge */}
      <div 
        onClick={() => setIsOpen(!isOpen)} 
        style={{ cursor: 'pointer', fontSize: '20px', position: 'relative' }}
      >
        🔔
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute', top: '-5px', right: '-5px',
            background: '#ef4444', color: 'white', fontSize: '10px',
            padding: '2px 5px', borderRadius: '50%', fontWeight: 'bold'
          }}>
            {unreadCount}
          </span>
        )}
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div style={{
          position: 'absolute', top: '40px', right: '0',
          width: '300px', background: 'white', borderRadius: '12px',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e2e8f0', zIndex: 1000, overflow: 'hidden'
        }}>
          <div style={{ padding: '12px', borderBottom: '1px solid #f1f5f9', fontWeight: 'bold', color: 'var(--secondary)' }}>
            Notifications
          </div>
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {notifications.map(n => (
              <div key={n.id} style={{
                padding: '12px', borderBottom: '1px solid #f8fafc',
                background: n.unread ? '#f0f7ff' : 'white',
                cursor: 'pointer'
              }}>
                <div style={{ fontSize: '13px', color: '#1e293b' }}>{n.text}</div>
                <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>{n.time}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: '10px', textAlign: 'center', fontSize: '12px', color: 'var(--primary)', cursor: 'pointer', background: '#f8fafc' }}>
            View All Alerts
          </div>
        </div>
      )}
    </div>
  );
}

export default Notifications;