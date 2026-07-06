import type { Studio, Equipment, Subscription } from './types';

export const INITIAL_STUDIOS: Studio[] = [
  {
    id: 'studio-1',
    name: 'Aether Light Studio (自然光)',
    type: 'natural',
    typeName: '自然光スタジオ',
    description: '南向きの全面高窓から差し込む美しい自然光が特徴。木目調フローリングと洗練された北欧家具で、ポートレートやアパレル撮影に最適です。',
    imageUrl: '/natural_light.png',
    features: ['全面南向き窓', '北欧家具完備', '観葉植物多数', '白壁・木目床'],
    hourlyCost: 2
  },
  {
    id: 'studio-2',
    name: 'Neo-Vibe Cyber Studio (サイバーパンク)',
    type: 'cyberpunk',
    typeName: 'サイバー・ネオン',
    description: 'ネオンパープルとサイアンブルーが美しく反射する、サイエンスフィクション調のフューチャリスティックスタジオ。LEDチューブライトや反射床でクリエイティブな撮影が可能です。',
    imageUrl: '/cyberpunk.png',
    features: ['調光可能RGBネオン', '反射鏡面床', 'レーザー演出', '金属パネル背景'],
    hourlyCost: 3
  },
  {
    id: 'studio-3',
    name: 'Cathedral Noir Gothic Studio (ゴシック)',
    type: 'gothic',
    typeName: 'ゴシック・ダーク',
    description: '石造りの壁面と深紅のベルベット、ヴィンテージな真鍮製燭台で飾られた荘厳なゴシックスタジオ。退廃的でダークなファンタジー世界観を完璧に演出できます。',
    imageUrl: '/gothic.png',
    features: ['アンティーク家具', '大理石調コラム', 'キャンドルスタンド', '深紅ベルベット幕'],
    hourlyCost: 3
  },
  {
    id: 'studio-4',
    name: 'Apex White Infinity Studio (白ホリ)',
    type: 'white',
    typeName: '白ホリゾント',
    description: '継ぎ目のない大型3面R白ホリゾント（インフィニティウォール）。プロ仕様の大型ディフューザーと撮影用照明が標準装備され、人物・商品撮影に最適です。',
    imageUrl: '/white_space.png',
    features: ['3面R白ホリ', '天井高4.5m', '大型ソフトボックス完備', 'メイクルーム直結'],
    hourlyCost: 2
  }
];

export const INITIAL_EQUIPMENT: Equipment[] = [
  {
    id: 'eq-1',
    name: 'Sony α7R V + 24-70mm F2.8 GM II',
    cost: 'サブスク無料特典中 (¥0/回)',
    description: '超高画素6100万画素のミラーレス一眼と大口径標準ズームレンズのフラッグシップセット。'
  },
  {
    id: 'eq-2',
    name: 'Profoto D2 500 AirTTL ストロボキット (2灯)',
    cost: '1枠につき +1時間分消費',
    description: '世界最速のモノブロックストロボ。ハイスピードシンクロ対応で一瞬の動きを捉えます。'
  },
  {
    id: 'eq-3',
    name: 'Aputure LS 600d Pro LEDビデオライト',
    cost: '1枠につき +1時間分消費',
    description: '超高出力のデイライトLEDライト。動画撮影はもちろん、スチールでも大活躍します。'
  },
  {
    id: 'eq-4',
    name: 'Ronin-S 3軸カメラジンバル',
    cost: '¥1,500/回 (現地決済)',
    description: '一眼レフ・ミラーレス用ハンドヘルドジンバル。滑らかなシネマティック映像を。'
  }
];

export const DEFAULT_SUBSCRIPTION: Subscription = {
  planName: 'プロ・クリエイタープラン',
  maxHours: 24,
  usedHours: 8,
  billingDate: '2026-07-31',
  price: '¥29,800/月'
};

export const INITIAL_BOOKINGS = [
  {
    id: 'booking-mock-1',
    studioId: 'studio-1',
    studioName: 'Aether Light Studio (自然光)',
    studioImage: '/natural_light.png',
    date: '2026-07-10',
    timeSlot: '10:00 - 12:00',
    hours: 2,
    equipment: ['Sony α7R V + 24-70mm F2.8 GM II'],
    googleSynced: true
  },
  {
    id: 'booking-mock-2',
    studioId: 'studio-4',
    studioName: 'Apex White Infinity Studio (白ホリ)',
    studioImage: '/white_space.png',
    date: '2026-07-15',
    timeSlot: '14:00 - 18:00',
    hours: 4,
    equipment: ['Sony α7R V + 24-70mm F2.8 GM II', 'Profoto D2 500 AirTTL ストロボキット (2灯)'],
    googleSynced: false
  }
];
