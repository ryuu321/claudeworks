import type { Booking, Subscription } from '../types';
import { Clock, Calendar, ShieldCheck, Trash2, CalendarRange, ArrowRight, Sparkles } from 'lucide-react';

interface DashboardProps {
  subscription: Subscription;
  bookings: Booking[];
  googleEmail: string;
  onCancelBooking: (id: string) => void;
  onNavigateToBook: () => void;
  onOpenSyncModal: () => void;
  onDisconnectGoogle: () => void;
}

export default function Dashboard({
  subscription,
  bookings,
  googleEmail,
  onCancelBooking,
  onNavigateToBook,
  onOpenSyncModal,
  onDisconnectGoogle
}: DashboardProps) {
  
  // Calculate percentage for progress bar
  const remainingHours = subscription.maxHours - subscription.usedHours;
  const progressPercent = (remainingHours / subscription.maxHours) * 100;

  return (
    <div className="grid-container grid-container-dashboard">
      {/* Left Column: Welcome & Bookings */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Welcome Banner */}
        <div className="welcome-banner glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
                <Sparkles size={14} /> Creator Portal
              </div>
              <h1 className="welcome-title">おかえりなさい、山田 様</h1>
              <p className="welcome-subtitle">
                本日もクリエイティブな撮影をサポートします。スタジオ予約状況をご確認ください。
              </p>
            </div>
            <button className="btn btn-primary" onClick={onNavigateToBook} style={{ flexShrink: 0 }}>
              新規スタジオ予約 <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Bookings Section */}
        <div>
          <div className="card-section-title">
            <CalendarRange size={20} className="text-gradient-primary" />
            <span>現在のご予約状況 ({bookings.length}件)</span>
          </div>

          {bookings.length === 0 ? (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                <Calendar size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>予約がありません</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '300px', margin: '0 auto' }}>
                  サブスクリプションの利用可能時間を消費して、お好きな撮影スタジオを予約できます。
                </p>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={onNavigateToBook}>
                スタジオの空き枠を探す
              </button>
            </div>
          ) : (
            <div className="booking-list">
              {bookings.map((booking) => (
                <div key={booking.id} className="booking-card glass-panel">
                  <div className="booking-studio-info">
                    <div 
                      className="studio-avatar-mock" 
                      style={{ backgroundImage: `url(${booking.studioImage})` }}
                    />
                    <div className="booking-details-text">
                      <span className="booking-studio-name">{booking.studioName}</span>
                      
                      <div className="booking-time-info">
                        <Calendar size={14} style={{ color: 'var(--primary)' }} />
                        <span>{booking.date}</span>
                        <Clock size={14} style={{ marginLeft: '0.5rem', color: 'var(--primary)' }} />
                        <span>{booking.timeSlot} ({booking.hours}時間分消費)</span>
                      </div>

                      {booking.equipment.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginTop: '0.4rem' }}>
                          {booking.equipment.map((eq, idx) => (
                            <span key={idx} className="booking-addons">
                              {eq}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="booking-actions">
                    {googleEmail ? (
                      <div className="google-colors-dot" style={{ marginRight: '0.5rem' }}>
                        <span 
                          className="sync-status-badge status-synced" 
                          style={{ cursor: 'pointer', fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}
                          title="Google Calendar Synced"
                        >
                          <span className="g-colors-dot" style={{ display: 'inline-flex', gap: '1.5px', marginRight: '3px' }}>
                            <span className="g-dot g-blue" style={{ width: '3px', height: '3px' }}></span>
                            <span className="g-dot g-red" style={{ width: '3px', height: '3px' }}></span>
                            <span className="g-dot g-yellow" style={{ width: '3px', height: '3px' }}></span>
                            <span className="g-dot g-green" style={{ width: '3px', height: '3px' }}></span>
                          </span>
                          同期済
                        </span>
                      </div>
                    ) : (
                      <button 
                        className="btn btn-secondary btn-sm" 
                        onClick={onOpenSyncModal}
                        style={{ fontSize: '0.75rem', padding: '0.35rem 0.7rem' }}
                      >
                        Calendar同期
                      </button>
                    )}
                    
                    <button 
                      className="btn btn-danger-outline btn-sm"
                      onClick={() => onCancelBooking(booking.id)}
                      title="予約キャンセル"
                    >
                      <Trash2 size={14} /> <span>キャンセル</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Sidebar Stats */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Subscription Info Panel */}
        <div className="sub-stats-card glass-panel">
          <div className="stat-header">
            <span className="stat-title">サブスクリプション利用状況</span>
            <span className="user-plan" style={{ fontSize: '0.8rem', background: 'rgba(0, 242, 254, 0.08)', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(0, 242, 254, 0.15)' }}>
              {subscription.planName}
            </span>
          </div>

          <div>
            <div className="stat-value">
              {remainingHours}
              <span className="stat-unit">/ {subscription.maxHours} 時間残</span>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>今月利用可能なスタジオ時間</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <div className="progress-container">
              <div 
                className="progress-bar" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="stat-details">
              <span>残り時間: {remainingHours}時間</span>
              <span>消費済: {subscription.usedHours}時間</span>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>月額料金</span>
              <span style={{ fontWeight: 600 }}>{subscription.price}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>次回更新日</span>
              <span style={{ fontWeight: 600 }}>{subscription.billingDate}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>現在予約中のコマ</span>
              <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{bookings.length} 枠</span>
            </div>
          </div>
        </div>

        {/* Google Calendar Link Panel */}
        <div className="google-sync-card glass-panel">
          <div className="google-sync-header">
            <div className="google-brand">
              <span className="oauth-logo-g" style={{ fontSize: '1.2rem' }}>G</span>
              <span>Google Calendar</span>
            </div>
            
            {googleEmail ? (
              <span className="sync-status-badge status-synced">
                <span className="google-colors-dot">
                  <span className="g-dot g-blue"></span>
                  <span className="g-dot g-red"></span>
                  <span className="g-dot g-yellow"></span>
                  <span className="g-dot g-green"></span>
                </span>
                連携中
              </span>
            ) : (
              <span className="sync-status-badge status-unsynced">
                未連携
              </span>
            )}
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            予約の確定・変更時に、お使いのGoogleカレンダーに自動で予定を反映します。撮影前のリマインダー通知も受け取れます。
          </p>

          {googleEmail ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div 
                style={{ 
                  padding: '0.6rem 0.8rem', 
                  borderRadius: '8px', 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid var(--border-color)',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                <ShieldCheck size={16} style={{ color: 'var(--success)', flexShrink: 0 }} />
                <span style={{ color: 'var(--text-secondary)', wordBreak: 'break-all' }}>
                  {googleEmail}
                </span>
              </div>
              <button 
                className="btn btn-secondary btn-sm btn-block" 
                onClick={onDisconnectGoogle}
                style={{ fontSize: '0.8rem' }}
              >
                連携を解除する
              </button>
            </div>
          ) : (
            <button 
              className="btn btn-secondary btn-block" 
              onClick={onOpenSyncModal}
              style={{ 
                background: '#fff', 
                color: '#1f2937', 
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                fontSize: '0.8rem'
              }}
            >
              <span className="oauth-logo-g" style={{ fontSize: '1.1rem' }}>G</span>
              Googleアカウントと連携
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
