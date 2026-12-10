/* AI Fitness Coach — exercise library and plan maths. Sample data for a demo build. */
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
  { id: 14, name: 'Hanging Knee Raise', muscle: 'Core', equipment: 'Bodyweight', level: 'Intermediate', sets: 3, reps: '12', rest: 60, img: 'fit-hero', note: 'Curl the pelvis, do not swing.' },
  { id: 15, name: 'Incline Push-Up', muscle: 'Chest', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '12-15', rest: 60, img: 'fit-hero', note: 'Hands on a bench, body in one line.' },
  { id: 16, name: 'Pike Push-Up', muscle: 'Shoulders', equipment: 'Bodyweight', level: 'Intermediate', sets: 3, reps: '8-12', rest: 75, img: 'fit-hero', note: 'Hips high, crown of the head to the floor.' },
  { id: 17, name: 'Bodyweight Squat', muscle: 'Legs', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '15-20', rest: 60, img: 'fit-kettle', note: 'Sit down between the heels, chest up.' },
  { id: 18, name: 'Glute Bridge', muscle: 'Legs', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '15', rest: 45, img: 'fit-kettle', note: 'Squeeze at the top, ribs down.' },
  { id: 19, name: 'Reverse Lunge', muscle: 'Legs', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '10 each', rest: 60, img: 'fit-dumbbell', note: 'Step back, front shin stays vertical.' },
  { id: 20, name: 'Inverted Row', muscle: 'Back', equipment: 'Bodyweight', level: 'Intermediate', sets: 3, reps: '10-12', rest: 75, img: 'fit-bench', note: 'Straight body, chest to the bar.' },
  { id: 21, name: 'Superman Hold', muscle: 'Back', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '30s', rest: 45, img: 'fit-hero', note: 'Lift from the upper back, not the neck.' },
  { id: 22, name: 'Dead Bug', muscle: 'Core', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '10 each', rest: 45, img: 'fit-kettle', note: 'Lower back stays flat on the floor.' },
  { id: 23, name: 'Side Plank', muscle: 'Core', equipment: 'Bodyweight', level: 'Intermediate', sets: 3, reps: '30s each', rest: 45, img: 'fit-kettle', note: 'Hips stacked and lifted.' },
  { id: 24, name: 'Bench Dip', muscle: 'Arms', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: '12-15', rest: 45, img: 'fit-bench', note: 'Elbows back, shoulders down.' }
];

const MUSCLES = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];
const EQUIPMENT = ['All', 'Dumbbell', 'Barbell', 'Kettlebell', 'Cable', 'Bodyweight'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

/* Mifflin-St Jeor + activity factor, then goal adjustment. Real maths, no invented numbers. */
function bmr(sex, kg, cm, age) {
  return 10 * kg + 6.25 * cm - 5 * age + (sex === 'male' ? 5 : -161);
}
const ACTIVITY = { sedentary: 1.2, light: 1.375, moderate: 1.55, high: 1.725 };
/* pace scales the deficit or the surplus, and sets the weekly bodyweight change */
const PACE = {
  gentle: { adj: 0.12, rate: 0.25 },
  steady: { adj: 0.18, rate: 0.5 },
  aggressive: { adj: 0.26, rate: 0.75 }
};
const CARDIO = { none: 0, some: 0.03, many: 0.06 };
const DIET = {
  balanced: { protein: 1.9, cutProtein: 2.2, fatPct: 0.27 },
  high: { protein: 2.4, cutProtein: 2.4, fatPct: 0.25 },
  low: { protein: 2.2, cutProtein: 2.2, fatPct: 0.34 }
};

const SPLITS = {
  full: ['Full body A', 'Full body B', 'Full body C', 'Full body A', 'Full body B', 'Full body C'],
  upper: ['Upper', 'Lower', 'Upper', 'Lower', 'Upper', 'Lower'],
  ppl: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs']
};

function splitFor(days, pref) {
  const d = Math.max(2, Math.min(6, days || 3));
  if (pref === 'full') return SPLITS.full.slice(0, d);
  if (pref === 'upper') return SPLITS.upper.slice(0, d);
  if (pref === 'ppl') return SPLITS.ppl.slice(0, d);
  if (d <= 2) return SPLITS.full.slice(0, d);
  if (d === 3) return SPLITS.ppl.slice(0, 3);
  if (d === 4) return SPLITS.upper.slice(0, 4);
  return SPLITS.ppl.slice(0, 3).concat(SPLITS.upper.slice(0, d - 3));
}

function buildPlan(input) {
  const goal = input.goal || 'maintain';
  const pace = PACE[input.pace] || PACE.steady;
  const diet = DIET[input.diet] || DIET.balanced;
  const cardio = CARDIO[input.cardio] || 0;
  const base = bmr(input.sex, input.kg, input.cm, input.age) * (ACTIVITY[input.activity] || 1.55);
  const tdee = Math.round(base * (1 + cardio) / 10) * 10;
  const sign = goal === 'cut' ? -1 : goal === 'build' ? 1 : 0;
  const kcal = Math.round((tdee * (1 + sign * pace.adj)) / 10) * 10;
  const perKg = goal === 'cut' ? diet.cutProtein : diet.protein;
  const protein = Math.round(input.kg * perKg);
  const fat = Math.round((kcal * diet.fatPct) / 9);
  const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  const days = Math.max(2, Math.min(6, input.days || 3));
  const split = splitFor(days, input.splitPref);
  const rate = +(input.kg * (pace.rate / 100) * sign).toFixed(2);
  return {
    kcal: kcal, protein: protein, fat: fat, carbs: carbs,
    split: split, days: days, bmr: Math.round(base), tdee: tdee, rate: rate,
    goal: goal, pace: input.pace || 'steady', diet: input.diet || 'balanced',
    cardio: input.cardio || 'none', level: input.level || 'Beginner',
    equipment: input.equipment || 'full', length: input.length || 60,
    splitPref: input.splitPref || 'auto'
  };
}

/* deterministic session per split name, filtered by what the person actually has */
const EQUIP_POOL = {
  full: null,
  dumbbell: ['Dumbbell', 'Kettlebell', 'Bodyweight'],
  minimal: ['Kettlebell', 'Bodyweight'],
  body: ['Bodyweight']
};
const SESSION_SIZE = { 30: 3, 45: 4, 60: 5, 75: 6 };
const POOLS = {
  'Push': ['Chest', 'Shoulders', 'Arms'],
  'Pull': ['Back', 'Arms', 'Core'],
  'Legs': ['Legs', 'Core'],
  'Upper': ['Chest', 'Back', 'Shoulders'],
  'Lower': ['Legs', 'Core'],
  'Full body A': ['Legs', 'Chest', 'Back'],
  'Full body B': ['Legs', 'Shoulders', 'Core'],
  'Full body C': ['Legs', 'Back', 'Core']
};
function levelOk(e, level) {
  if (level === 'Advanced') return true;
  if (level === 'Intermediate') return e.level !== 'Advanced';
  return e.level === 'Beginner';
}
function sessionFor(splitName, opts) {
  if (typeof opts === 'string') opts = { level: opts };
  opts = opts || {};
  const level = opts.level || 'Beginner';
  const allowed = EQUIP_POOL[opts.equipment] || null;
  const n = SESSION_SIZE[opts.length] || 5;
  const groups = POOLS[splitName] || POOLS['Full body A'];
  const cands = EXERCISES.filter(e => (!allowed || allowed.indexOf(e.equipment) > -1) && levelOk(e, level));
  const picks = [];
  groups.forEach((m, i) => {
    const list = cands.filter(e => e.muscle === m);
    if (list.length) picks.push(list[(splitName.length + m.length + i) % list.length]);
  });
  let guard = 0;
  while (picks.length < n && guard < 40) {
    const m = groups[guard % groups.length];
    const list = cands.filter(e => e.muscle === m && picks.indexOf(e) === -1);
    if (list.length) picks.push(list[(splitName.length + picks.length) % list.length]);
    guard++;
  }
  return picks.slice(0, n);
}

function fmt(n) { return n.toLocaleString('en-US'); }
