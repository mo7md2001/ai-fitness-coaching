/* FitAI — exercise library and plan maths. Sample data for a demo build. */
const EXERCISES = [
  { id: 1, name: 'Dumbbell Bench Press', muscle: 'Chest', equipment: 'Dumbbell', level: 'Beginner', sets: 4, reps: '8-12', rest: 90, img: 'fit-bench', note: 'Elbows at 45°, control the lowering.' },
  { id: 2, name: 'Goblet Squat', muscle: 'Legs', equipment: 'Kettlebell', level: 'Beginner', sets: 4, reps: '10-12', rest: 90, img: 'fit-kettle', note: 'Chest tall, knees track over toes.' },
  { id: 3, name: 'Romanian Deadlift', muscle: 'Legs', equipment: 'Barbell', level: 'Intermediate', sets: 4, reps: '6-8', rest: 120, img: 'fit-dumbbell', note: 'Hips back, bar close to the legs.' },
  { id: 4, name: 'Cable Row', muscle: 'Back', equipment: 'Cable', level: 'Beginner', sets: 3, reps: '10-12', rest: 75, img: 'fit-bench', note: 'Pull to the lower ribs, no shrugging.' },
  { id: 5, name: 'Lat Pulldown', muscle: 'Back', equipment: 'Cable', level: 'Beginner', sets: 3, reps: '10-12', rest: 75, img: 'fit-hero', note: 'Let the shoulder blades rise, then pull.' },
  { id: 6, name: 'Dumbbell Shoulder Press', muscle: 'Shoulders', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: '8-10', rest: 90, img: 'fit-dumbbell', note: 'Ribs down, do not arch the lower back.' },
  { id: 7, name: 'Kettlebell Swing', muscle: 'Legs', equipment: 'Kettlebell', level: 'Intermediate', sets: 4, reps: '15', rest: 60, img: 'fit-kettle', note: 'Hinge, snap the hips, arms are ropes.' },
  { id: 8, name: 'Push-Up', muscle: 'Chest', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '12-15', rest: 60, img: 'fit-hero', note: 'Body in one line, full lockout.' },
  { id: 9, name: 'Split Squat', muscle: 'Legs', equipment: 'Dumbbell', level: 'Intermediate', sets: 3, reps: '10 each', rest: 75, img: 'fit-dumbbell', note: 'Back knee drops straight down.' },
  { id: 10, name: 'Face Pull', muscle: 'Shoulders', equipment: 'Cable', level: 'Beginner', sets: 3, reps: '15', rest: 45, img: 'fit-bench', note: 'Pull to the forehead, thumbs back.' },
  { id: 11, name: 'Plank', muscle: 'Core', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '40s', rest: 45, img: 'fit-kettle', note: 'Squeeze glutes, breathe.' },
  { id: 12, name: 'Cable Triceps Pushdown', muscle: 'Arms', equipment: 'Cable', level: 'Beginner', sets: 3, reps: '12-15', rest: 45, img: 'fit-bench', note: 'Elbows pinned to the sides.' },
  { id: 13, name: 'Dumbbell Curl', muscle: 'Arms', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: '10-12', rest: 45, img: 'fit-dumbbell', note: 'No swinging from the lower back.' },
  { id: 14, name: 'Hanging Knee Raise', muscle: 'Core', equipment: 'Bodyweight', level: 'Intermediate', sets: 3, reps: '12', rest: 60, img: 'fit-hero', note: 'Curl the pelvis, do not swing.' }
];

const MUSCLES = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];
const EQUIPMENT = ['All', 'Dumbbell', 'Barbell', 'Kettlebell', 'Cable', 'Bodyweight'];
const LEVELS = ['Beginner', 'Intermediate'];

/* Mifflin-St Jeor + activity factor, then goal adjustment. Real maths, no invented numbers. */
function bmr(sex, kg, cm, age) {
  return 10 * kg + 6.25 * cm - 5 * age + (sex === 'male' ? 5 : -161);
}
const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, high: 1.725 };
const GOAL_ADJ = { cut: -0.18, maintain: 0, build: 0.12 };

function buildPlan(input) {
  const base = bmr(input.sex, input.kg, input.cm, input.age) * ACTIVITY[input.activity];
  const kcal = Math.round((base * (1 + GOAL_ADJ[input.goal])) / 10) * 10;
  const protein = Math.round(input.kg * (input.goal === 'cut' ? 2.2 : 1.9));
  const fat = Math.round((kcal * 0.27) / 9);
  const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  const days = input.days;
  const split = days <= 2 ? ['Full body A', 'Full body B']
    : days === 3 ? ['Push', 'Pull', 'Legs']
    : ['Push', 'Pull', 'Legs', 'Upper', 'Lower'];
  return { kcal, protein, fat, carbs, split: split.slice(0, days), days, bmr: Math.round(base) };
}

/* deterministic "plan" per split name, so the demo behaves the same every visit */
function sessionFor(splitName, level) {
  const pools = {
    'Push': ['Chest', 'Shoulders', 'Arms'],
    'Pull': ['Back', 'Arms', 'Core'],
    'Legs': ['Legs', 'Core'],
    'Upper': ['Chest', 'Back', 'Shoulders'],
    'Lower': ['Legs', 'Core'],
    'Full body A': ['Legs', 'Chest', 'Back'],
    'Full body B': ['Legs', 'Shoulders', 'Core']
  };
  const want = pools[splitName] || ['Legs', 'Chest', 'Back'];
  const picks = [];
  want.forEach(m => {
    const list = EXERCISES.filter(e => e.muscle === m && (level === 'Intermediate' || e.level === 'Beginner'));
    if (list.length) picks.push(list[(splitName.length + m.length) % list.length]);
  });
  return picks;
}

function fmt(n) { return n.toLocaleString('en-US'); }
