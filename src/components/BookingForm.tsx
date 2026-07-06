import { useState, useEffect } from 'react';
import type { Studio, Equipment, Booking } from '../types';
import { Calendar, Clock, Camera, Check, ArrowLeft, AlertCircle } from 'lucide-react';

interface BookingFormProps {
  studios: Studio[];
  equipmentList: Equipment[];
  remainingHours: number;
  googleEmail: string;
  onCreateBooking: (booking: Omit<Booking, 'id' | 'googleSynced'>) => void;
  onNavigateToDashboard: () => void;
}

const TIME_SLOTS = [
  { label: '09:00 - 11:00', hours: 2 },
  { label: '11:00 - 13:00', hours: 2 },
  { label: '13:00 - 15:00', hours: 2 },
  { label: '15:00 - 17:00', hours: 2 },
  { label: '17:00 - 20:00', hours: 3 },
  { label: '20:00 - 23:00', hours: 3 }
];

export default function BookingForm({
  studios,
  equipmentList,
  remainingHours,
  googleEmail,
  onCreateBooking,
  onNavigateToDashboard
}: BookingFormProps) {
  
  // State
  const [filterType, setFilterType] = useState<'all' | 'natural' | 'cyberpunk' | 'gothic' | 'white'>('all');
  const [selectedStudio, setSelectedStudio] = useState<Studio | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState<{ label: string; hours: number } | null>(null);
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<Omit<Booking, 'id' | 'googleSynced'> | null>(null);

  // Auto-scroll to form when studio is selected
  useEffect(() => {
    if (selectedStudio) {
      document.getElementById('booking-details-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedStudio]);

  // Filter studios
  const filteredStudios = filterType === 'all' 
    ? studios 
    : studios.filter(s => s.type === filterType);

  // Mock disabled slots deterministically based on date and studio ID
  const isSlotDisabled = (slotLabel: string) => {
    if (!selectedStudio) return true;
    // Combine characters from studio ID and date to get a deterministic mock disabled slot
    const str = selectedStudio.id + selectedDate + slotLabel;
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    // Return true 33% of the time
    return Math.abs(hash % 3) === 0;
  };

  // Equipment calculation
  const getEquipmentHourCost = (eqName: string) => {
    if (eqName.includes('ストロボ') || eqName.includes('LEDビデオライト')) {
      return 1;
    }
    return 0;
  };

  const calculateTotalCost = () => {
    if (!selectedStudio || !selectedSlot) return 0;
    let cost = selectedSlot.hours;
    
    selectedEquipment.forEach(eqName => {
      cost += getEquipmentHourCost(eqName);
    });
    
    return cost;
  };

  const totalCostHours = calculateTotalCost();
  const isHoursInsufficient = totalCostHours > remainingHours;

  const handleEquipmentToggle = (eqName: string) => {
    setSelectedEquipment(prev => 
      prev.includes(eqName)
        ? prev.filter(e => e !== eqName)
        : [...prev, eqName]
    );
  };

  const handleConfirmBooking = () => {
    if (!selectedStudio || !selectedSlot || isHoursInsufficient) return;

    const newBooking: Omit<Booking, 'id' | 'googleSynced'> = {
      studioId: selectedStudio.id,
      studioName: selectedStudio.name,
      studioImage: selectedStudio.imageUrl,
      date: selectedDate,
      timeSlot: selectedSlot.label,
      hours: totalCostHours,
      equipment: selectedEquipment
    };

    setCreatedBooking(newBooking);
    onCreateBooking(newBooking);
    setShowSuccess(true);
  };

  const resetForm = () => {
    setSelectedStudio(null);
    setSelectedSlot(null);
    setSelectedEquipment([]);
    setShowSuccess(false);
    setCreatedBooking(null);
    onNavigateToDashboard();
  };

  return (
    <div>
      {/* Studio Selection Section */}
      <div style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>スタジオ選択</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              サブスクプランの提携スタジオからお選びください。スタジオごとに消費クレジット（時間）が異なります。
            </p>
          </div>
        </div>

        {/* Filter buttons */}
        <div className="filter-bar">
          <button 
            className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
            onClick={() => setFilterType('all')}
          >
            すべて
          </button>
          <button 
            className={`filter-btn ${filterType === 'natural' ? 'active' : ''}`}
            onClick={() => setFilterType('natural')}
          >
            自然光
          </button>
          <button 
            className={`filter-btn ${filterType === 'cyberpunk' ? 'active' : ''}`}
            onClick={() => setFilterType('cyberpunk')}
          >
            サイバー・ネオン
          </button>
          <button 
            className={`filter-btn ${filterType === 'gothic' ? 'active' : ''}`}
            onClick={() => setFilterType('gothic')}
          >
            ゴシック・ダーク
          </button>
          <button 
            className={`filter-btn ${filterType === 'white' ? 'active' : ''}`}
            onClick={() => setFilterType('white')}
          >
            白ホリゾント
          </button>
        </div>

        {/* Studios Grid */}
        <div className="studios-grid">
          {filteredStudios.map(studio => {
            const isSelected = selectedStudio?.id === studio.id;
            return (
              <div 
                key={studio.id} 
                className="studio-card glass-panel"
                style={{ 
                  borderColor: isSelected ? 'var(--primary)' : 'var(--border-color)',
                  boxShadow: isSelected ? '0 0 20px rgba(0, 242, 254, 0.15)' : 'var(--shadow-lg)'
                }}
              >
                <div 
                  className="studio-image-wrapper"
                  style={{ backgroundImage: `url(${studio.imageUrl})` }}
                >
                  <span className="studio-type-badge">{studio.typeName}</span>
                </div>
                
                <div className="studio-details-card">
                  <div className="studio-name-row">
                    <span className="studio-title">{studio.name}</span>
                    <span className="studio-rate">
                      {studio.hourlyCost}時間/h 消費
                    </span>
                  </div>
                  
                  <p className="studio-desc">{studio.description}</p>
                  
                  <div className="studio-equipment-features">
                    {studio.features.map((feat, idx) => (
                      <span key={idx} className="feature-pill">
                        {feat}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem' }}>
                    <button 
                      className={`btn btn-block ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setSelectedStudio(studio)}
                    >
                      {isSelected ? '✓ 選択中' : 'このスタジオを選択'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Booking Form Details Section */}
      {selectedStudio && (
        <div id="booking-details-section" className="grid-container grid-container-two-cols" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '3rem' }}>
          
          {/* Form parameters */}
          <div className="booking-form-panel glass-panel">
            <div className="booking-form-header">
              <Camera size={20} className="text-gradient-primary" />
              <span>予約条件の設定</span>
            </div>

            {/* Date Select */}
            <div className="form-group">
              <label className="form-label">
                <Calendar size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                1. 日付を選択
              </label>
              <input 
                type="date" 
                className="form-input-text" 
                value={selectedDate}
                min={new Date(Date.now() + 86400000).toISOString().split('T')[0]} // Min tomorrow
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedSlot(null); // Reset slot since availability changes
                }}
              />
            </div>

            {/* Time Slot Select */}
            <div className="form-group">
              <label className="form-label">
                <Clock size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                2. 時間枠を選択 (サブスク時間を消費します)
              </label>
              
              <div className="slots-grid">
                {TIME_SLOTS.map((slot) => {
                  const isDisabled = isSlotDisabled(slot.label);
                  const isActive = selectedSlot?.label === slot.label;
                  return (
                    <button
                      key={slot.label}
                      type="button"
                      className={`slot-btn ${isActive ? 'active' : ''}`}
                      disabled={isDisabled}
                      onClick={() => setSelectedSlot(slot)}
                      title={isDisabled ? '予約済み' : `${slot.hours}時間消費`}
                    >
                      <div>{slot.label}</div>
                      <div style={{ fontSize: '0.7rem', opacity: isActive ? 1 : 0.6, marginTop: '2px' }}>
                        {isDisabled ? '満室' : `${slot.hours}時間枠`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Equipment Select */}
            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label className="form-label">
                3. レンタル機材オプション (任意)
              </label>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                スタジオ予約と一緒に無料またはサブスク時間換算で機材をレンタルできます。
              </p>
              
              <div className="equipment-options">
                {equipmentList.map(eq => {
                  const isActive = selectedEquipment.includes(eq.name);
                  return (
                    <div 
                      key={eq.id}
                      className={`eq-checkbox-wrapper ${isActive ? 'active' : ''}`}
                      onClick={() => handleEquipmentToggle(eq.name)}
                    >
                      <input 
                        type="checkbox"
                        className="eq-input"
                        checked={isActive}
                        readOnly
                      />
                      <div className="eq-details">
                        <span className="eq-name">{eq.name}</span>
                        <span className="eq-cost" style={{ color: isActive ? 'var(--accent)' : 'var(--primary)' }}>
                          {eq.cost}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Booking Summary Box */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="sub-stats-card glass-panel" style={{ position: 'sticky', top: '90px' }}>
              <div className="stat-header" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                <span className="stat-title">予約内容の確認</span>
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedStudio(null)}
                  style={{ padding: '0.35rem 0.6rem' }}
                >
                  <ArrowLeft size={12} /> 戻る
                </button>
              </div>

              {/* Live Preview of Reservation details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '0.5rem 0' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div 
                    style={{ width: '48px', height: '48px', borderRadius: '8px', backgroundImage: `url(${selectedStudio.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid var(--border-color)' }}
                  />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>選択中のスタジオ</div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{selectedStudio.name}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', padding: '0.75rem', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>ご予約日</span>
                    <span style={{ fontWeight: 500 }}>{selectedDate}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>ご利用時間枠</span>
                    <span style={{ fontWeight: 500, color: selectedSlot ? 'var(--text-primary)' : 'var(--danger)' }}>
                      {selectedSlot ? selectedSlot.label : '未選択'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', marginTop: '0.2rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>追加機材:</span>
                    {selectedEquipment.length === 0 ? (
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>選択なし</span>
                    ) : (
                      selectedEquipment.map((eq, i) => (
                        <span key={i} style={{ fontSize: '0.75rem', color: 'var(--accent)', paddingLeft: '8px' }}>
                          • {eq}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Cost Summary */}
              {selectedSlot && (
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>基本スタジオ時間</span>
                    <span>{selectedSlot.hours} 時間</span>
                  </div>
                  {selectedEquipment.map((eq, i) => {
                    const cost = getEquipmentHourCost(eq);
                    if (cost > 0) {
                      return (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>{eq} (機材消費分)</span>
                          <span>+{cost} 時間</span>
                        </div>
                      );
                    }
                    return null;
                  })}
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px dashed var(--border-color)', paddingTop: '0.5rem', marginTop: '0.25rem' }}>
                    <span style={{ fontWeight: 600 }}>合計消費時間</span>
                    <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.15rem' }}>
                      {totalCostHours} 時間分
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <span>サブスク残り時間</span>
                    <span style={{ color: isHoursInsufficient ? 'var(--danger)' : 'var(--success)', fontWeight: 600 }}>
                      {remainingHours} 時間
                    </span>
                  </div>

                  {isHoursInsufficient && (
                    <div style={{ marginTop: '0.5rem', padding: '0.6rem', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid var(--danger-glow)', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--danger)', display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                      <AlertCircle size={14} style={{ flexShrink: 0 }} />
                      <span>残りクレジット時間が不足しています。予約できません。</span>
                    </div>
                  )}

                  {googleEmail && (
                    <div style={{ fontSize: '0.7rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                      <Check size={12} />
                      <span>予約確定後、 {googleEmail} に自動同期されます。</span>
                    </div>
                  )}

                  <button
                    className="btn btn-primary btn-block"
                    disabled={isHoursInsufficient || !selectedSlot}
                    onClick={handleConfirmBooking}
                    style={{ marginTop: '0.75rem' }}
                  >
                    予約を確定する
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* Success Confirmation Modal */}
      {showSuccess && createdBooking && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel" style={{ maxWidth: '420px', textAlign: 'center' }}>
            <div className="confirmation-animation-container">
              <div className="success-checkmark-wrapper">
                ✓
              </div>
              
              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginTop: '0.5rem' }}>ご予約が完了しました！</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                ご予約内容の登録が完了しました。
              </p>

              <div 
                style={{ 
                  width: '100%', 
                  textAlign: 'left', 
                  fontSize: '0.8rem', 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: '10px', 
                  padding: '1rem',
                  marginTop: '0.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem'
                }}
              >
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>スタジオ: </span>
                  <span style={{ fontWeight: 600 }}>{createdBooking.studioName}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>ご予約日: </span>
                  <span style={{ fontWeight: 600 }}>{createdBooking.date}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>時間帯: </span>
                  <span style={{ fontWeight: 600 }}>{createdBooking.timeSlot}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>消費時間: </span>
                  <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{createdBooking.hours} 時間</span>
                </div>
                {createdBooking.equipment.length > 0 && (
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>機材レンタル: </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent)' }}>
                      {createdBooking.equipment.join(', ')}
                    </span>
                  </div>
                )}
              </div>

              {googleEmail ? (
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '0.35rem', 
                    fontSize: '0.75rem', 
                    color: 'var(--success)',
                    background: 'rgba(16, 185, 129, 0.08)',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '20px',
                    border: '1px solid rgba(16, 185, 129, 0.15)',
                    width: '100%'
                  }}
                >
                  <span className="google-colors-dot">
                    <span className="g-dot g-blue" style={{ width: '3px', height: '3px' }}></span>
                    <span className="g-dot g-red" style={{ width: '3px', height: '3px' }}></span>
                    <span className="g-dot g-yellow" style={{ width: '3px', height: '3px' }}></span>
                    <span className="g-dot g-green" style={{ width: '3px', height: '3px' }}></span>
                  </span>
                  <span>Google Calendar に自動同期されました</span>
                </div>
              ) : (
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  ダッシュボードからGoogleカレンダーを連携すると、自動同期が可能です。
                </p>
              )}

              <button 
                className="btn btn-primary btn-block"
                onClick={resetForm}
                style={{ marginTop: '0.5rem' }}
              >
                ダッシュボードに戻る
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
