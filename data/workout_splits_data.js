export const workoutSplits = {
  'strength-1': {
    name: 'Single Full Body Session',
    description: 'Minimal effective dose for strength maintenance',
    schedule: ['Rest', 'Rest', 'Full Body', 'Rest', 'Rest', 'Rest', 'Rest'],
    evidence: 'Research shows even 1x/week training can maintain strength for several weeks'
  },
  'strength-2': {
    name: 'Full Body (2x/week)',
    description: 'Research shows full-body workouts 2x per week optimize strength gains for beginners',
    schedule: ['Full Body A', 'Rest', 'Rest', 'Full Body B', 'Rest', 'Rest', 'Rest'],
    evidence: 'Studies indicate 2x/week frequency allows optimal recovery while maintaining strength progression'
  },
  'strength-3': {
    name: 'Full Body (3x/week)',
    description: 'Ideal for intermediate strength training with adequate recovery',
    schedule: ['Full Body A', 'Rest', 'Full Body B', 'Rest', 'Full Body C', 'Rest', 'Rest'],
    evidence: '3x/week full-body training maximizes strength gains while preventing overtraining'
  },
  'strength-4': {
    name: 'Upper/Lower Split',
    description: 'Advanced strength training with higher frequency per muscle group',
    schedule: ['Upper Body', 'Lower Body', 'Rest', 'Upper Body', 'Lower Body', 'Rest', 'Rest'],
    evidence: 'Upper/lower splits allow 2x/week frequency per muscle group, optimal for strength'
  },
  'strength-5': {
    name: 'Upper/Lower + Full Body',
    description: 'High frequency strength training for advanced lifters',
    schedule: ['Upper Body', 'Lower Body', 'Rest', 'Full Body', 'Upper Body', 'Lower Body', 'Rest'],
    evidence: 'Higher frequency training can benefit advanced lifters with proper recovery'
  },
  'strength-6': {
    name: 'Push/Pull/Legs (2x/week)',
    description: 'Maximum frequency strength training split',
    schedule: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', 'Rest'],
    evidence: '2x/week PPL provides high frequency while allowing focused strength work'
  },
  'strength-7': {
    name: 'Daily Undulating Periodization',
    description: 'Advanced daily training with varying intensities',
    schedule: ['Heavy Upper', 'Heavy Lower', 'Light Full', 'Medium Upper', 'Medium Lower', 'Light Full', 'Active Recovery'],
    evidence: 'Daily training with varying intensities can optimize strength adaptations'
  },
  'muscle-1': {
    name: 'Full Body Muscle Maintenance',
    description: 'Minimal weekly training to maintain muscle mass',
    schedule: ['Rest', 'Rest', 'Full Body', 'Rest', 'Rest', 'Rest', 'Rest'],
    evidence: 'Once weekly training can maintain muscle mass for short periods'
  },
  'muscle-2': {
    name: 'Full Body (2x/week)',
    description: 'Beginner-friendly muscle building approach',
    schedule: ['Full Body A', 'Rest', 'Rest', 'Full Body B', 'Rest', 'Rest', 'Rest'],
    evidence: '2x/week full body training provides adequate stimulus for muscle growth in beginners'
  },
  'muscle-3': {
    name: 'Push/Pull/Legs (3x/week)',
    description: 'Balanced muscle building approach hitting each muscle group weekly',
    schedule: ['Push', 'Pull', 'Legs', 'Rest', 'Rest', 'Rest', 'Rest'],
    evidence: 'PPL split allows focused muscle group training with adequate recovery for hypertrophy'
  },
  'muscle-4': {
    name: 'Upper/Lower (4x/week)',
    description: 'Higher volume approach for intermediate muscle building',
    schedule: ['Upper Body', 'Lower Body', 'Rest', 'Upper Body', 'Lower Body', 'Rest', 'Rest'],
    evidence: '2x/week frequency per muscle group optimizes muscle protein synthesis'
  },
  'muscle-5': {
    name: 'Push/Pull/Legs/Upper/Lower',
    description: 'High frequency split for advanced muscle building',
    schedule: ['Push', 'Pull', 'Legs', 'Upper Body', 'Lower Body', 'Rest', 'Rest'],
    evidence: 'Higher frequencies (2x/week+) show superior hypertrophy results in trained individuals'
  },
  'muscle-6': {
    name: 'Push/Pull/Legs (2x/week)',
    description: 'High volume approach for advanced trainees',
    schedule: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', 'Rest'],
    evidence: '2x/week PPL maximizes training volume and frequency for muscle growth'
  },
  'muscle-7': {
    name: 'High Frequency Muscle Split',
    description: 'Daily training with focused muscle groups',
    schedule: ['Chest/Tri', 'Back/Bi', 'Legs', 'Shoulders', 'Arms', 'Full Body', 'Active Recovery'],
    evidence: 'High frequency training allows for maximum weekly volume distribution'
  },
  'recovery-1': {
    name: 'Weekly Maintenance',
    description: 'Minimal training for injury recovery or deload',
    schedule: ['Rest', 'Rest', 'Light Full Body', 'Rest', 'Rest', 'Rest', 'Rest'],
    evidence: 'Minimal training helps maintain movement patterns during recovery phases'
  },
  'recovery-2': {
    name: 'Active Recovery Split',
    description: 'Low intensity full-body work focusing on movement and recovery',
    schedule: ['Light Full Body', 'Rest', 'Rest', 'Light Full Body', 'Rest', 'Rest', 'Rest'],
    evidence: 'Light activity promotes blood flow and recovery while maintaining movement patterns'
  },
  'recovery-3': {
    name: 'Mobility & Strength Maintenance',
    description: 'Balanced approach maintaining fitness while prioritizing recovery',
    schedule: ['Upper Mobility', 'Rest', 'Lower Mobility', 'Rest', 'Full Body Light', 'Rest', 'Rest'],
    evidence: 'Reduced volume with mobility focus aids recovery while preventing detraining'
  },
  'recovery-4': {
    name: 'Progressive Recovery Split',
    description: 'Gradual return to training with mobility focus',
    schedule: ['Mobility', 'Light Upper', 'Rest', 'Light Lower', 'Mobility', 'Rest', 'Rest'],
    evidence: 'Progressive loading helps rebuild capacity while maintaining recovery focus'
  },
  'recovery-5': {
    name: 'Active Recovery Program',
    description: 'Higher frequency low-intensity training',
    schedule: ['Light Full', 'Mobility', 'Light Upper', 'Mobility', 'Light Lower', 'Rest', 'Rest'],
    evidence: 'Frequent low-intensity activity optimizes recovery and blood flow'
  },
  'recovery-6': {
    name: 'Rehabilitation Focus',
    description: 'Daily movement with recovery emphasis',
    schedule: ['Mobility', 'Light Full', 'Mobility', 'Light Full', 'Mobility', 'Light Full', 'Rest'],
    evidence: 'Daily movement patterns help maintain function during recovery periods'
  },
  'recovery-7': {
    name: 'Daily Movement Protocol',
    description: 'Gentle daily activity for optimal recovery',
    schedule: ['Light Yoga', 'Walk/Bike', 'Mobility', 'Swimming', 'Stretching', 'Light Weights', 'Meditation'],
    evidence: 'Daily varied low-intensity activity maximizes recovery and well-being'
  },
  'strength-flexible': {
    name: 'Optimal Strength Split (Flexible)',
    description: 'Most time-efficient approach for strength gains - train when you can',
    schedule: ['Upper Body', 'Lower Body', 'Rest', 'Upper Body', 'Lower Body', 'Rest', 'Rest'],
    evidence: 'Upper/lower split with 4 days provides maximum strength gains per time invested'
  },
  'muscle-flexible': {
    name: 'Optimal Muscle Split (Flexible)',
    description: 'Most efficient muscle building - 2x/week frequency for all muscles',
    schedule: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs', 'Rest'],
    evidence: '6-day PPL provides optimal volume and frequency for muscle growth'
  },
  'recovery-flexible': {
    name: 'Optimal Recovery Protocol (Flexible)',
    description: 'Most effective recovery-focused routine you can adapt daily',
    schedule: ['Upper Mobility', 'Rest', 'Lower Mobility', 'Rest', 'Full Body Light', 'Rest', 'Rest'],
    evidence: 'Balanced mobility and light training optimizes recovery while maintaining fitness'
  }
};