import React from "react";
import Notifications from "./Notifications";

function TopBar() {
  return (
    <div style={{
      height: '60px', display: 'flex', justifyContent: 'flex-end',
      alignItems: 'center', padding: '0 30px', background: 'white',
      borderBottom: '1px solid #e2e8f0', marginBottom: '20px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Notifications />
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '14px', fontWeight: 'bold' }}>Demo User</div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>Project Member</div>
          </div>
          <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>U</div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;