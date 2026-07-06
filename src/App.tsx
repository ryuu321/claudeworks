import { useState, useEffect } from 'react';
import { LayoutDashboard, Camera, Calendar, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import Dashboard from './components/Dashboard';
import BookingForm from './components/BookingForm';
import CalendarView from './components/CalendarView';
import GoogleSyncModal from './components/GoogleSyncModal';
import type { Booking, Subscription } from './types';
import { 
  INITIAL_STUDIOS, 
  INITIAL_EQUIPMENT, 
  DEFAULT_SUBSCRIPTION, 
  INITIAL_BOOKINGS 
} from './mockData';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'book' | 'calendar'>('dashboard');

  // Core App States
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [subscription, setSubscription] = useState<Subscription>(DEFAULT_SUBSCRIPTION);
  const [googleEmail, setGoogleEmail] = useState<string>('');

  // UI States
  const [showSyncModal, setShowSyncModal] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'warning' | 'info' } | null>(null);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedBookings = localStorage.getItem('studio_bookings');
    const savedSub = localStorage.getItem('studio_subscription');
    const savedEmail = localStorage.getItem('studio_google_email');

    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    } else {
      setBookings(INITIAL_BOOKINGS);
      localStorage.setItem('studio_bookings', JSON.stringify(INITIAL_BOOKINGS));
    }

    if (savedSub) {
      setSubscription(JSON.parse(savedSub));
    } else {
      setSubscription(DEFAULT_SUBSCRIPTION);
      localStorage.setItem('studio_subscription', JSON.stringify(DEFAULT_SUBSCRIPTION));
    }

    if (savedEmail) {
      setGoogleEmail(savedEmail);
    }
  }, []);

  // Show Toast helper
  const triggerToast = (message: string, type: 'success' | 'warning' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Add booking
  const handleCreateBooking = (newBookingData: Omit<Booking, 'id' | 'googleSynced'>) => {
    const newBooking: Booking = {
      ...newBookingData,
      id: `booking-${Date.now()}`,
      googleSynced: !!googleEmail
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem('studio_bookings', JSON.stringify(updatedBookings));

    // Deduct subscription hours
    const updatedSub: Subscription = {
      ...subscription,
      usedHours: subscription.usedHours + newBooking.hours
    };
    setSubscription(updatedSub);
    localStorage.setItem('studio_subscription', JSON.stringify(updatedSub));

    triggerToast(`${newBooking.studioName} の予約を完了しました。`, 'success');
  };

  // Cancel booking
  const handleCancelBooking = (id: string) => {
    const bookingToCancel = bookings.find(b => b.id === id);
    if (!bookingToCancel) return;

    // Remove booking
    const updatedBookings = bookings.filter(b => b.id !== id);
    setBookings(updatedBookings);
    localStorage.setItem('studio_bookings', JSON.stringify(updatedBookings));

    // Return subscription hours
    const updatedSub: Subscription = {
      ...subscription,
      usedHours: Math.max(0, subscription.usedHours - bookingToCancel.hours)
    };
    setSubscription(updatedSub);
    localStorage.setItem('studio_subscription', JSON.stringify(updatedSub));

    triggerToast('予約をキャンセルし、クレジット時間を返還しました。', 'warning');
  };

  // Connect Google Calendar
  const handleSyncSuccess = (email: string) => {
    setGoogleEmail(email);
    localStorage.setItem('studio_google_email', email);
    setShowSyncModal(false);

    // Sync all existing bookings
    const updatedBookings = bookings.map(b => ({ ...b, googleSynced: true }));
    setBookings(updatedBookings);
    localStorage.setItem('studio_bookings', JSON.stringify(updatedBookings));

    triggerToast(`Googleカレンダー (${email}) と同期しました。`, 'success');
  };

  // Disconnect Google Calendar
  const handleDisconnectGoogle = () => {
    setGoogleEmail('');
    localStorage.removeItem('studio_google_email');

    // Mark all as unsynced
    const updatedBookings = bookings.map(b => ({ ...b, googleSynced: false }));
    setBookings(updatedBookings);
    localStorage.setItem('studio_bookings', JSON.stringify(updatedBookings));

    triggerToast('Googleカレンダーの連携を解除しました。', 'info');
  };

  return (
    <div className="app-container">
      {/* Premium Header */}
      <header className="main-header">
        <div className="nav-container">
          {/* Logo */}
          <div className="logo-section">
            <div className="logo-icon-wrapper">
              <Sparkles size={20} />
            </div>
            <span className="text-gradient">StudioReserve</span>
          </div>

          {/* Navigation Links */}
          <nav className="nav-links">
            <button 
              className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <LayoutDashboard size={16} />
              <span>ダッシュボード</span>
            </button>
            
            <button 
              className={`nav-link ${activeTab === 'book' ? 'active' : ''}`}
              onClick={() => setActiveTab('book')}
            >
              <Camera size={16} />
              <span>スタジオ予約</span>
            </button>
            
            <button 
              className={`nav-link ${activeTab === 'calendar' ? 'active' : ''}`}
              onClick={() => setActiveTab('calendar')}
            >
              <Calendar size={16} />
              <span>カレンダー</span>
            </button>
          </nav>

          {/* User Badge */}
          <div className="user-profile-badge">
            <div className="avatar">山</div>
            <div className="user-info">
              <span className="user-name">山田 太郎 様</span>
              <span className="user-plan">{subscription.planName}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        {activeTab === 'dashboard' && (
          <Dashboard 
            subscription={subscription}
            bookings={bookings}
            googleEmail={googleEmail}
            onCancelBooking={handleCancelBooking}
            onNavigateToBook={() => setActiveTab('book')}
            onOpenSyncModal={() => setShowSyncModal(true)}
            onDisconnectGoogle={handleDisconnectGoogle}
          />
        )}

        {activeTab === 'book' && (
          <BookingForm 
            studios={INITIAL_STUDIOS}
            equipmentList={INITIAL_EQUIPMENT}
            remainingHours={subscription.maxHours - subscription.usedHours}
            googleEmail={googleEmail}
            onCreateBooking={handleCreateBooking}
            onNavigateToDashboard={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'calendar' && (
          <CalendarView 
            bookings={bookings}
            googleEmail={googleEmail}
            onOpenSyncModal={() => setShowSyncModal(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '2rem 1rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', background: 'rgba(6, 8, 19, 0.4)' }}>
        <p>© 2026 StudioReserve. All Rights Reserved. サブスク予約管理システム ポートフォリオデモ</p>
      </footer>

      {/* Google Sync Dialog Modal */}
      {showSyncModal && (
        <GoogleSyncModal 
          onClose={() => setShowSyncModal(false)}
          onSuccess={handleSyncSuccess}
        />
      )}

      {/* Interactive Toast Notifications */}
      {toast && (
        <div 
          className={`toast-notification ${
            toast.type === 'success' 
              ? 'toast-success' 
              : toast.type === 'warning' 
                ? 'toast-error' 
                : 'toast-warning'
          }`}
        >
          {toast.type === 'success' && <CheckCircle2 size={18} style={{ color: 'var(--success)' }} />}
          {(toast.type === 'warning' || toast.type === 'info') && <AlertCircle size={18} style={{ color: toast.type === 'warning' ? 'var(--danger)' : 'var(--primary)' }} />}
          <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
