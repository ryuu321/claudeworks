import { useState } from 'react';
import { X, Shield, Lock } from 'lucide-react';

interface GoogleSyncModalProps {
  onClose: () => void;
  onSuccess: (email: string) => void;
}

export default function GoogleSyncModal({ onClose, onSuccess }: GoogleSyncModalProps) {
  const [step, setStep] = useState<'select' | 'loading' | 'success'>('select');
  const [selectedEmail, setSelectedEmail] = useState('');

  const handleAccountSelect = (_name: string, email: string) => {
    setSelectedEmail(email);
    setStep('loading');
    
    // Simulate API authorization process
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onSuccess(email);
      }, 1000);
    }, 1800);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass-panel" style={{ position: 'relative' }}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        {step === 'select' && (
          <div className="oauth-container">
            <div className="oauth-logo-circle">
              <span className="oauth-logo-g">G</span>
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.25rem' }}>アカウントの選択</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <strong>StudioReserve Sync</strong> に進む
              </p>
            </div>

            <div className="oauth-account-list">
              <div 
                className="oauth-account-item"
                onClick={() => handleAccountSelect('山田 太郎', 'taro.yamada@gmail.com')}
              >
                <div className="account-profile">
                  <div className="account-avatar">T</div>
                  <div className="account-details">
                    <span className="account-name">山田 太郎</span>
                    <span className="account-email">taro.yamada@gmail.com</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--success)' }}>前回のログイン</div>
              </div>

              <div 
                className="oauth-account-item"
                onClick={() => handleAccountSelect('太郎ポートフォリオ', 'portfolio.user@gmail.com')}
              >
                <div className="account-profile">
                  <div className="account-avatar" style={{ backgroundColor: '#a855f7' }}>P</div>
                  <div className="account-details">
                    <span className="account-name">太郎ポートフォリオ</span>
                    <span className="account-email">portfolio.user@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>

            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                marginTop: '0.5rem',
                textAlign: 'left',
                lineHeight: '1.3'
              }}
            >
              <Shield size={14} style={{ flexShrink: 0 }} />
              <span>
                続行するには、Googleがあなたの名前、メールアドレス、プロフィール写真を StudioReserve Sync と共有することに同意するものとします。
              </span>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.75rem', marginTop: '0.5rem' }}>
              <a href="#" style={{ color: 'var(--text-link)', textDecoration: 'none' }}>プライバシーポリシー</a>
              <a href="#" style={{ color: 'var(--text-link)', textDecoration: 'none' }}>利用規約</a>
            </div>
          </div>
        )}

        {step === 'loading' && (
          <div className="oauth-container" style={{ padding: '2rem 0' }}>
            <div className="spinner"></div>
            <div style={{ marginTop: '1rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.5rem' }}>Googleと接続中...</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                カレンダー同期サービスに必要なアクセス許可を確認しています。
              </p>
            </div>
            
            <div 
              style={{ 
                marginTop: '1rem',
                padding: '0.75rem', 
                background: 'rgba(255, 255, 255, 0.02)', 
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--text-secondary)'
              }}
            >
              <Lock size={14} />
              <span>SSLで暗号化された安全な接続です</span>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="oauth-container" style={{ padding: '2rem 0' }}>
            <div className="success-checkmark-wrapper">
              ✓
            </div>
            <div style={{ marginTop: '1rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--success)', marginBottom: '0.5rem' }}>
                連携が完了しました！
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {selectedEmail} との予約同期が開始されます。
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
