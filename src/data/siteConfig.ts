export const SITE_URL = 'https://pop717game.cv';
export const SITE_DOMAIN = 'pop717game.cv';
export const SITE_NAME = 'POP717 Hub';
export const LAST_UPDATED = 'December 28, 2026';

export const ASSETS = {
  logo: '/assets/aistudio/20261228_122803_47bed763.jpg',
  games: {
    diamond: '/assets/aistudio/pop-game-c-88-diamond_103ff584.webp',
    wildKoi: '/assets/aistudio/pop-game-wild-koi_cc71bd42.webp',
    king777: '/assets/aistudio/pop-game-king-777_e5639655.webp',
    goldPanda: '/assets/aistudio/pop-game-gold-panda_c4169c1b.webp',
  },
  screens: {
    home: '/assets/aistudio/pop-home_9b35b437.webp',
    menu: '/assets/aistudio/pop-menu_b6a82e56.webp',
    vip: '/assets/aistudio/pop-vip_b6aac72b.webp',
    events: '/assets/aistudio/pop-events_e8df49c4.webp',
  },
  agent: {
    overview: '/assets/aistudio/20261228_115324_25c3b7aa.jpg',
    dailySalary: '/assets/aistudio/20261228_115336_2c2245d6.jpg',
    extraBonus: '/assets/aistudio/20261228_115337_acb44a71.jpg',
    weeklyReward: '/assets/aistudio/20261228_115339_72871bf1.jpg',
    monthlyReward: '/assets/aistudio/20261228_115341_c4034d31.jpg',
    vipRewards: '/assets/aistudio/20261228_115342_2d7f3843.jpg',
  },
} as const;

export const PRIMARY_NAV = [
  { label: 'App Download', to: '/app-download' },
  { label: 'Login', to: '/login' },
  { label: 'Register', to: '/register' },
  { label: 'Gift Code', to: '/gift-code' },
  { label: 'Withdrawal', to: '/deposit-withdrawal' },
  { label: 'Live Casino', to: '/live-casino' },
  { label: 'All Apps', to: '/all-apps' },
] as const;

export const MOBILE_EXTRA_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Agent Program', to: '/agent' },
  { label: 'Customer Care', to: '/customer-care' },
  { label: 'Vivi Win Download', to: '/vivi-win-game-download' },
  { label: 'Vivi Win Login', to: '/vivi-win-login-register' },
  { label: 'Blog & Guides', to: '/blog' },
] as const;

export const EXPLORE_CARDS = [
  {
    title: 'POP717 App Download',
    subtitle: 'Android APK, iPhone Safari install & fixes',
    to: '/app-download',
  },
  {
    title: 'POP717 Login',
    subtitle: 'Username sign-in, password reset & safety',
    to: '/login',
  },
  {
    title: 'POP717 Register',
    subtitle: 'Account setup & your first 10 minutes',
    to: '/register',
  },
  {
    title: 'POP717 Gift Code',
    subtitle: 'Signup bonus up to ₹999, Events & redeem',
    to: '/gift-code',
  },
  {
    title: 'POP717 Deposit & Withdrawal',
    subtitle: 'Mine wallet, play-through & My Orders',
    to: '/deposit-withdrawal',
  },
  {
    title: 'POP717 Live Casino',
    subtitle: '138 live tables, crash games, cards & fishing',
    to: '/live-casino',
  },
  {
    title: 'POP717 Customer Care',
    subtitle: 'Support, Security Center & scam safety',
    to: '/customer-care',
  },
  {
    title: 'POP717 Agent',
    subtitle: 'Invite Center, daily salary, VIP & commission',
    to: '/agent',
  },
  {
    title: 'All Apps',
    subtitle: 'POP717, DM Play, 51 Game, Vivi Win & more',
    to: '/all-apps',
  },
] as const;

export const FOOTER_COLUMNS = {
  guides: [
    { label: 'POP717 Home', to: '/' },
    { label: 'App Download', to: '/app-download' },
    { label: 'Login', to: '/login' },
    { label: 'Register', to: '/register' },
    { label: 'Gift Code', to: '/gift-code' },
    { label: 'Deposit & Withdrawal', to: '/deposit-withdrawal' },
  ],
  explore: [
    { label: 'Live Casino & Games', to: '/live-casino' },
    { label: 'POP717 Agent', to: '/agent' },
    { label: 'POP717 Customer Care', to: '/customer-care' },
    { label: 'All Apps', to: '/all-apps' },
    { label: 'Vivi Win Download', to: '/vivi-win-game-download' },
    { label: 'Vivi Win Login', to: '/vivi-win-login-register' },
    { label: 'Blog & Guides', to: '/blog' },
  ],
  legal: [
    { label: 'About Us', to: '/about' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'Responsible Gaming', to: '/responsible-gaming' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  ],
} as const;

export const STUDIO_BREAKDOWN = [
  { studio: 'Pragmatic Play (PP)', category: 'Slots & Live Casino', count: 683, featured: true },
  { studio: 'PG Soft', category: 'Mobile Slots', count: 303, featured: true },
  { studio: 'JILI', category: 'Slots, Fishing & Cards', count: 302, featured: true },
  { studio: 'AG (Asia Gaming)', category: 'Live Dealer Tables', count: 194, featured: true },
  { studio: '2J', category: 'Slots & Arcade', count: 146, featured: true },
  { studio: 'JDB', category: 'Slots & Fishing', count: 144, featured: true },
  { studio: 'CQ9', category: 'Slots & Fishing', count: 129, featured: true },
  { studio: 'TADA Gaming', category: 'Slots & Instant Games', count: 126, featured: true },
  { studio: 'Hacksaw Gaming', category: 'Slots & Scratch', count: 123, featured: true },
  { studio: 'Red Tiger', category: 'Slots', count: 103, featured: false },
  { studio: 'FC (Fa Chai)', category: 'Slots & Fishing', count: 78, featured: false },
  { studio: 'RSG (Royal Slot Gaming)', category: 'Slots & Fishing', count: 68, featured: false },
  { studio: '3 Oaks Gaming', category: 'Hold & Win Slots', count: 62, featured: false },
  { studio: 'CP Gaming', category: 'Arcade & Slots', count: 50, featured: false },
  { studio: 'BTG (Big Time Gaming)', category: 'Megaways Slots', count: 44, featured: false },
  { studio: 'Slotmill', category: 'High-Speed Slots', count: 38, featured: false },
  { studio: '759 Gaming', category: 'Slots & Cards', count: 36, featured: false },
  { studio: 'MegaWin', category: 'Slots', count: 34, featured: false },
  { studio: 'AskMeSlot', category: 'Slots & Table Games', count: 32, featured: false },
  { studio: 'YB (Yes Bingo)', category: 'Bingo & Fishing', count: 28, featured: false },
  { studio: 'WG', category: 'Slots & Instant', count: 26, featured: false },
  { studio: 'Spribe', category: 'Crash & Mini Games', count: 14, featured: false },
  { studio: 'InOut Games', category: 'Crash & Arcade', count: 12, featured: false },
  { studio: 'OP Gaming', category: 'Arcade & Specialty', count: 10, featured: false },
] as const;

export const FEATURED_GAMES = [
  {
    name: 'C-88 Diamond',
    category: 'Classic Slot',
    studio: 'POP717 Popular',
    image: ASSETS.games.diamond,
    alt: 'C-88 Diamond slot game on POP717',
  },
  {
    name: 'Wild Koi',
    category: 'Fishing & Slot',
    studio: 'Arcade Fishing',
    image: ASSETS.games.wildKoi,
    alt: 'Wild Koi fishing game on POP717',
  },
  {
    name: 'King-777',
    category: '777 Reel Slot',
    studio: 'Royal Series',
    image: ASSETS.games.king777,
    alt: 'King-777 classic royal slot on POP717',
  },
  {
    name: 'Gold Panda',
    category: 'Fortune Slot',
    studio: 'Featured Pick',
    image: ASSETS.games.goldPanda,
    alt: 'Gold Panda slot game on POP717',
  },
] as const;

export const DAILY_SALARY_TIERS = [
  { members: 5, deposit: 2000, salary: 350 },
  { members: 10, deposit: 5000, salary: 850 },
  { members: 25, deposit: 10000, salary: 1750 },
  { members: 50, deposit: 30000, salary: 3500 },
  { members: 80, deposit: 60000, salary: 7000 },
  { members: 100, deposit: 80000, salary: 10000 },
  { members: 150, deposit: 150000, salary: 15000 },
  { members: 200, deposit: 200000, salary: 20000 },
  { members: 350, deposit: 350000, salary: 35000 },
  { members: 500, deposit: 500000, salary: 60000 },
] as const;

export const WEEKLY_3DEPOSIT_TIERS = [
  { count: 5, reward: '₹250' },
  { count: 10, reward: '₹500' },
  { count: 30, reward: '₹1,500' },
  { count: 50, reward: '₹2,500' },
  { count: 100, reward: '₹5,000' },
  { count: 300, reward: '₹15,000' },
  { count: 500, reward: '₹25,000' },
  { count: 2000, reward: '₹100,000' },
  { count: 5000, reward: '₹250,000' },
  { count: 10000, reward: '₹500,000' },
  { count: 20000, reward: '₹1,000,000' },
] as const;

export const MONTHLY_3DEPOSIT_TIERS = [
  { count: 10, reward: '₹500' },
  { count: 30, reward: '₹1,500' },
  { count: 50, reward: '₹2,500' },
  { count: 100, reward: '₹5,000' },
  { count: 300, reward: '₹15,000' },
  { count: 500, reward: '₹25,000' },
  { count: 2000, reward: '₹100,000' },
  { count: 5000, reward: '₹250,000' },
  { count: 10000, reward: '₹500,000' },
  { count: 20000, reward: '₹1,000,000' },
] as const;

export const AGENT_VIP_TIERS = [
  { level: 1, exp: '17,000', reward: '₹50' },
  { level: 2, exp: '47,000', reward: '₹200' },
  { level: 3, exp: '87,000', reward: '₹600' },
  { level: 4, exp: '370,000', reward: '₹2,000' },
  { level: 5, exp: '1,270,000', reward: '₹7,000' },
  { level: 6, exp: '3,700,000', reward: '₹20,000' },
  { level: 7, exp: '6,700,000', reward: '₹35,000' },
  { level: 8, exp: '67,000,000', reward: '₹100,000' },
  { level: 9, exp: '170,000,000', reward: '₹200,000' },
  { level: 10, exp: '370,000,000', reward: '₹410,000' },
  { level: 11, exp: '1,700,000,000', reward: '₹1,500,000' },
] as const;

export const INVITATION_REWARD_TIERS = [
  { invitees: '1 Person', deposit: '₹100', reward: '₹100' },
  { invitees: '2 People', deposit: '₹100', reward: '₹100' },
  { invitees: '3 People', deposit: '₹100', reward: '₹100' },
  { invitees: '5 People', deposit: '₹100', reward: '₹100' },
  { invitees: '10 People', deposit: '₹100', reward: '₹100' },
  { invitees: '20 People', deposit: '₹100', reward: '₹1,000' },
  { invitees: '50 People', deposit: '₹100', reward: '₹2,000' },
  { invitees: '100 People', deposit: '₹100', reward: '₹5,000' },
  { invitees: '500 People', deposit: '₹100', reward: '₹20,000' },
] as const;

export const PARTNER_REWARD_TIERS = [
  { stage: '1st Deposit', deposit: '₹100', turnover: '₹300', bonus: '₹10' },
  { stage: '1st Deposit', deposit: '₹500', turnover: '₹1,500', bonus: '₹28' },
  { stage: '1st Deposit', deposit: '₹1,000', turnover: '₹3,000', bonus: '₹58' },
  { stage: '1st Deposit', deposit: '₹5,000', turnover: '₹15,000', bonus: '₹158' },
  { stage: '2nd Deposit', deposit: '₹1,000', turnover: '₹6,000', bonus: '₹48' },
  { stage: '2nd Deposit', deposit: '₹5,000', turnover: '₹30,000', bonus: '₹128' },
  { stage: '2nd Deposit', deposit: '₹10,000', turnover: '₹60,000', bonus: '₹288' },
  { stage: '3rd Deposit', deposit: '₹1,000', turnover: '₹9,000', bonus: '₹58' },
  { stage: '3rd Deposit', deposit: '₹5,000', turnover: '₹45,000', bonus: '₹108' },
  { stage: '3rd Deposit', deposit: '₹50,000', turnover: '₹450,000', bonus: '₹588' },
] as const;

export const MONTHLY_PREMIUM_PRIZES = [
  { rank: 'Grand Prize', target: '20,000 valid', prize: 'Mercedes-Benz E-Class' },
  { rank: '1st Prize', target: '10,000 valid', prize: 'BMW S1000RR' },
  { rank: '2nd Prize', target: '5,000 valid', prize: 'Kawasaki Z900' },
  { rank: '3rd Prize', target: '3,000 valid', prize: 'Gold Bar 50g (999.9)' },
  { rank: '4th Prize', target: '2,000 valid', prize: 'Gold Bar 30g (999.9)' },
  { rank: '5th Prize', target: '1,000 valid', prize: 'iPhone 18 Pro Max 512GB' },
] as const;

export const AGENT_POSTERS = [
  {
    id: 'overview',
    title: 'POP717 Agent Rewards Program (Master Chart)',
    caption: 'Complete overview: Daily Salary, Weekly & Monthly 3-Deposit, VIP Rewards, Invitation, Partner, Extra 10%, POP Lucky Lottery ₹250,000 jackpot & Monthly Premium Prizes.',
    src: ASSETS.agent.overview,
    alt: 'POP717 Agent Rewards Program master chart showing Daily Salary, Weekly, Monthly, VIP, Invitation, and Partner bonuses in INR',
  },
  {
    id: 'extra-bonus',
    title: 'Extra Bonus 10% Agent Banner',
    caption: '10% extra bonus calculated on total 3x direct-downline recharge (1st + 2nd + 3rd deposit), 1x turnover required.',
    src: ASSETS.agent.extraBonus,
    alt: 'POP717 Extra Bonus 10% Agent promotion banner',
  },
  {
    id: 'daily-salary',
    title: 'Daily Salary System Chart',
    caption: 'From 5 team members / ₹2,000 deposit (₹350 salary) up to 500 team members / ₹500,000 deposit (₹60,000 salary).',
    src: ASSETS.agent.dailySalary,
    alt: 'POP717 Daily Salary System reward table up to ₹60,000',
  },
  {
    id: 'weekly-reward',
    title: 'Agent Weekly 3-Deposit Reward Chart',
    caption: 'Mon–Sun rewards from 5 valid 3x recharges (₹250) up to 20,000 valid recharges (₹1,000,000).',
    src: ASSETS.agent.weeklyReward,
    alt: 'POP717 Agent Weekly 3-Deposit Reward chart up to ₹1,000,000',
  },
  {
    id: 'monthly-reward',
    title: 'Agent Monthly 3-Deposit Reward Chart',
    caption: 'Monthly rewards for Head Agents from 10 valid 3x recharges (₹500) up to 20,000 valid recharges (₹1,000,000).',
    src: ASSETS.agent.monthlyReward,
    alt: 'POP717 Agent Monthly 3-Deposit Reward chart up to ₹1,000,000',
  },
  {
    id: 'vip-rewards',
    title: 'Agent VIP Rewards Chart (Levels 1–11)',
    caption: 'VIP upgrade rewards from Level 1 (₹50) up to Level 11 (table shows ₹1,500,000; rule text line 3 notes ₹1,400,000).',
    src: ASSETS.agent.vipRewards,
    alt: 'POP717 Agent VIP Rewards chart Levels 1 to 11',
  },
] as const;

export const GLOSSARY_ITEMS = [
  {
    term: 'Provider tabs',
    meaning: 'Studio shortcuts along the top of the home screen (TADA, WG, CP, REDTIGER...) with game counts.',
  },
  {
    term: 'Events',
    meaning: 'Your reward record: VIP, History and Pending tabs, date filter, and today’s bonus total.',
  },
  {
    term: 'Mine',
    meaning: 'Account page showing balance, Deposit, Withdraw, VIP card, Support, and account menu.',
  },
  {
    term: 'Redeem Code',
    meaning: 'Gift code entry box inside Mine (also reachable in the side menu as Gift Code).',
  },
  {
    term: 'Invite',
    meaning: 'Treasure-chest button in the bottom bar that opens the Invite Center.',
  },
  {
    term: 'Reports',
    meaning: 'Your deposits, bets and withdrawals listed together in one history.',
  },
  {
    term: 'My Orders',
    meaning: 'Status tracker for every deposit and withdrawal request.',
  },
  {
    term: 'Security Center',
    meaning: 'Account security page where you update your login password.',
  },
  {
    term: 'Play-Through',
    meaning: 'How many times a reward must be wagered (e.g., 1x or 3x) before it can be withdrawn.',
  },
] as const;

export const APP_COMPARISON = [
  {
    app: 'POP717',
    focus: 'Slots, Live Casino, Crash & Fishing',
    catalog: '~2,785 games (24 studios)',
    login: 'Username + Password',
    currency: 'INR (₹)',
    languages: 'English & Hindi',
    platform: 'Web, Android APK, iOS Home Screen',
  },
  {
    app: 'DM Play',
    focus: 'Colour Prediction & Quick Mini Games',
    catalog: 'Lottery + selected slots',
    login: 'Phone number + Password',
    currency: 'INR (₹)',
    languages: 'English',
    platform: 'Web & Android APK',
  },
  {
    app: '51 Game',
    focus: 'WinGo Lottery, Slots & Live Rooms',
    catalog: 'Mixed third-party titles',
    login: 'Phone number + Password',
    currency: 'INR (₹)',
    languages: 'English & Hindi',
    platform: 'Web & Android APK',
  },
  {
    app: 'S1 Game',
    focus: 'Multi-lobby Slots & Crash',
    catalog: '1,200+ mixed titles',
    login: 'Phone or Username',
    currency: 'INR (₹)',
    languages: 'English & Hindi',
    platform: 'Web & Android APK',
  },
  {
    app: 'Roxi / Raxi Win',
    focus: 'Colour Trading & Card Rooms',
    catalog: 'WinGo, K3, 5D & cards',
    login: 'Phone number + Password',
    currency: 'INR (₹)',
    languages: 'English',
    platform: 'Web & Android APK',
  },
  {
    app: 'Vivi Win',
    focus: 'WinGo, K3, 5D, Slots & Sports',
    catalog: 'Lottery + third-party slots',
    login: 'Phone number + Password',
    currency: 'INR (₹)',
    languages: 'English & Hindi',
    platform: 'Web & Android APK',
  },
] as const;
