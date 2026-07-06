import { useState } from 'react';
import type { Booking } from '../types';
import { Calendar, Info, ShieldCheck, ChevronLeft, ChevronRight, Clock, MapPin, ExternalLink } from 'lucide-react';

interface CalendarViewProps {
  bookings: Booking[];
  googleEmail: string;
  onOpenSyncModal: () => void;
}

export default function CalendarView({ bookings, googleEmail, onOpenSyncModal }: CalendarViewProps) {
  // We lock calendar to July 2026 to align with mock data & user current time (2026-07-07)
  const monthName = '2026年 7月';

  // State
  const [selectedDateStr, setSelectedDateStr] = useState<string>('2026-07-07');

  // Days in July 2026: 31 days
  // July 1, 2026 is a Wednesday (3rd day of the week, index 3 if Sun=0, Mon=1, Tue=2, Wed=3)
  const totalDays = 31;
  const startDayOfWeek = 3; // Wednesday

  const daysArray: (number | null)[] = [];
  
  // Padding for previous month
  for (let i = 0; i < startDayOfWeek; i++) {
    daysArray.push(null);
  }
  
  // Days of the month
  for (let i = 1; i <= totalDays; i++) {
    daysArray.push(i);
  }

  // Group bookings by day
  const getBookingsForDay = (day: number) => {
    const formattedDay = day.toString().padStart(2, '0');
    const dateStr = `2026-07-${formattedDay}`;
    return bookings.filter(b => b.date === dateStr);
  };

  // Find bookings for currently selected day
  const activeBookings = bookings.filter(b => b.date === selectedDateStr);

  const handleCellClick = (day: number | null) => {
    if (!day) return;
    const formattedDay = day.toString().padStart(2, '0');
    setSelectedDateStr(`2026-07-${formattedDay}`);
  };

  return (
    <div className="calendar-container">
      <div className="welcome-banner glass-panel" style={{ padding: '1.5rem 2rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={22} className="text-gradient-primary" /> スケジュールカレンダー
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            月間の予約状況をカレンダーで確認できます。日付をクリックすると詳細が表示されます。
          </p>
        </div>

        {/* Sync Settings Widget */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {googleEmail ? (
            <div 
              style={{ 
                padding: '0.5rem 1rem', 
                borderRadius: '30px', 
                background: 'rgba(16, 185, 129, 0.08)', 
                border: '1px solid rgba(16, 185, 129, 0.15)',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <ShieldCheck size={16} style={{ color: 'var(--success)' }} />
              <span style={{ color: 'var(--text-secondary)' }}>
                Google同期中: <strong style={{ color: 'var(--text-primary)' }}>{googleEmail}</strong>
              </span>
            </div>
          ) : (
            <button 
              className="btn btn-secondary btn-sm"
              onClick={onOpenSyncModal}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.4rem',
                fontSize: '0.8rem'
              }}
            >
              <span className="oauth-logo-g" style={{ fontSize: '0.95rem' }}>G</span>
              Googleカレンダーと同期する
            </button>
          )}
        </div>
      </div>

      <div className="grid-container grid-container-two-cols">
        {/* Calendar Grid */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div className="calendar-header" style={{ marginBottom: '1.25rem' }}>
            <span className="calendar-month-year">{monthName}</span>
            <div className="calendar-nav-buttons">
              <button className="btn btn-secondary btn-sm" style={{ padding: '0.35rem 0.5rem' }} disabled>
                <ChevronLeft size={16} />
              </button>
              <button className="btn btn-secondary btn-sm" style={{ padding: '0.35rem 0.5rem' }} disabled>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="calendar-grid">
            {/* Week Labels */}
            {['日', '月', '火', '水', '木', '金', '土'].map((lbl, idx) => (
              <div key={idx} className="calendar-day-label" style={{ color: idx === 0 ? 'var(--danger)' : idx === 6 ? 'var(--secondary)' : 'var(--text-secondary)' }}>
                {lbl}
              </div>
            ))}

            {/* Calendar Cells */}
            {daysArray.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="calendar-cell calendar-cell-other-month" />;
              }

              const formattedDay = day.toString().padStart(2, '0');
              const dateStr = `2026-07-${formattedDay}`;
              const isSelected = selectedDateStr === dateStr;
              const isToday = day === 7; // Metadata says July 7, 2026
              const dayBookings = getBookingsForDay(day);

              return (
                <div
                  key={`day-${day}`}
                  className={`calendar-cell calendar-cell-active ${isToday ? 'calendar-cell-today' : ''}`}
                  onClick={() => handleCellClick(day)}
                  style={{
                    backgroundColor: isSelected ? 'rgba(0, 242, 254, 0.05)' : '',
                    borderColor: isSelected ? 'var(--primary)' : isToday ? 'var(--border-glow)' : 'transparent'
                  }}
                >
                  <span className="calendar-day-num">{day}</span>
                  
                  {/* Render event markers */}
                  <div className="calendar-events">
                    {dayBookings.length > 0 && (
                      <div className="calendar-event-pill" title={`${dayBookings.length}件の予約`}>
                        {dayBookings[0].studioName.split(' ')[0]}
                      </div>
                    )}
                    {dayBookings.length > 1 && (
                      <div className="calendar-event-pill" style={{ background: 'rgba(217, 70, 239, 0.12)', borderLeftColor: 'var(--accent)', color: 'var(--accent)' }}>
                        +他 {dayBookings.length - 1}件
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Details Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, fontSize: '1.05rem' }}>
                {selectedDateStr.replace(/-/g, '/')} のスケジュール
              </span>
              {selectedDateStr === '2026-07-07' && (
                <span style={{ fontSize: '0.7rem', color: 'var(--primary)', border: '1px solid var(--border-glow)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>本日</span>
              )}
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {activeBookings.length === 0 ? (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)' }}>
                  <Info size={32} style={{ marginBottom: '0.5rem' }} />
                  <p style={{ fontSize: '0.85rem' }}>この日の予約はありません</p>
                </div>
              ) : (
                activeBookings.map((booking) => (
                  <div 
                    key={booking.id} 
                    style={{ 
                      padding: '1rem', 
                      background: 'rgba(255,255,255,0.02)', 
                      border: '1px solid var(--border-color)', 
                      borderRadius: '10px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{booking.studioName}</span>
                      
                      {googleEmail && (
                        <span 
                          style={{ 
                            fontSize: '0.65rem', 
                            background: 'rgba(16, 185, 129, 0.08)', 
                            border: '1px solid rgba(16, 185, 129, 0.2)',
                            color: 'var(--success)', 
                            padding: '0.1rem 0.4rem', 
                            borderRadius: '4px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.15rem'
                          }}
                        >
                          Google同期済
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Clock size={12} />
                        <span>時間枠: {booking.timeSlot}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <MapPin size={12} />
                        <span>場所: 都内提携スタジオ</span>
                      </div>
                    </div>

                    {booking.equipment.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginTop: '0.25rem', borderTop: '1px dashed var(--border-color)', paddingTop: '0.5rem' }}>
                        {booking.equipment.map((eq, i) => (
                          <span key={i} className="feature-pill" style={{ background: 'rgba(0, 242, 254, 0.04)', color: 'var(--primary)', borderColor: 'rgba(0, 242, 254, 0.15)' }}>
                            {eq}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {googleEmail && activeBookings.length > 0 && (
              <div 
                style={{ 
                  marginTop: 'auto', 
                  padding: '0.75rem', 
                  background: 'rgba(255,255,255,0.01)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: '8px', 
                  fontSize: '0.75rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  color: 'var(--text-secondary)'
                }}
              >
                <ShieldCheck size={16} style={{ color: 'var(--success)', flexShrink: 0 }} />
                <span>
                  予約は自動的にカレンダーと同期されています。
                  <a 
                    href="https://calendar.google.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ color: 'var(--text-link)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '1px', marginLeft: '3px' }}
                  >
                    Google Calendarで開く <ExternalLink size={10} />
                  </a>
                </span>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
