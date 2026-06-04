// DaniLedger - Northern Aurora Theme
// Inspired by Thunder Bay's night skies and Lake Superior

export const colors = {
  // Backgrounds
  background: '#0D1117',       // Deep midnight
  surface: '#161B22',          // Card surface
  surfaceElevated: '#1C2333',  // Slightly lifted cards

  // Aurora accents
  aurora1: '#00D4AA',          // Teal green (aurora)
  aurora2: '#7B61FF',          // Purple (aurora)
  aurora3: '#FF6B6B',          // Warm red
  aurora4: '#FFB347',          // Amber
  aurora5: '#4FC3F7',          // Ice blue
  aurora6: '#F06292',          // Pink/rose

  // Text
  textPrimary: '#E6EDF3',
  textSecondary: '#8B949E',
  textMuted: '#484F58',

  // UI
  border: '#21262D',
  unread: '#00D4AA',
  headerBg: '#0D1117',
};

// Category config — each gets its own aurora color + emoji icon
export const categories = [
  {
    id: 'danilo',
    label: 'Danilo',
    emoji: '🧭',
    color: colors.aurora1,
    bgColor: '#0A2E27',
    description: 'Personal notes & reminders',
  },
  {
    id: 'hometown',
    label: 'Hometown\n(Ecuador)',
    emoji: '🌎',
    color: colors.aurora4,
    bgColor: '#2E1F0A',
    description: 'Home is where the heart is',
  },
  {
    id: 'family',
    label: 'Family',
    emoji: '❤️',
    color: colors.aurora3,
    bgColor: '#2E0A0A',
    description: 'Mom, Dad, Brother, Cousins',
  },
  {
    id: 'friends',
    label: 'Friends',
    emoji: '🤝',
    color: colors.aurora2,
    bgColor: '#160A2E',
    description: 'The ones who know me best',
  },
  {
    id: 'lakehead',
    label: 'Lakehead',
    emoji: '🎓',
    color: colors.aurora5,
    bgColor: '#0A1E2E',
    description: 'Campus life & studies',
  },
  {
    id: 'love',
    label: 'Love',
    emoji: '💜',
    color: colors.aurora6,
    bgColor: '#2E0A1E',
    description: 'Hopeful connections',
  },
];
