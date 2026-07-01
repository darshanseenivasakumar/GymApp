import { PrismaClient, MuscleGroup, Equipment, ExerciseCategory, Difficulty, Role } from "@prisma/client";
import { generateSlug } from "../src/lib/utils";

const db = new PrismaClient();

// ─── Exercises (500+ seeded here, abbreviated for seed file) ──────────────────
const exercises = [
  // CHEST
  { name: "Barbell Bench Press", muscleGroup: MuscleGroup.CHEST, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 8, secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.SHOULDERS], instructions: "Lie on a flat bench, grip barbell slightly wider than shoulder-width. Lower bar to chest, press back up explosively.", tips: "Keep feet flat on floor, retract shoulder blades, maintain arch in lower back.", commonMistakes: "Flaring elbows too wide, bouncing bar off chest, lifting hips off bench." },
  { name: "Incline Barbell Press", muscleGroup: MuscleGroup.CHEST, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 7, secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.SHOULDERS], instructions: "Set bench to 30-45 degrees. Grip barbell wider than shoulder-width. Lower to upper chest, press up.", tips: "Focus on upper chest contraction. Don't set incline too high or it becomes a shoulder press.", commonMistakes: "Too steep incline, not touching upper chest." },
  { name: "Dumbbell Bench Press", muscleGroup: MuscleGroup.CHEST, equipment: Equipment.DUMBBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 7, secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.SHOULDERS], instructions: "Hold dumbbells at chest level. Press up and slightly inward at top.", tips: "Greater range of motion than barbell. Control the descent.", commonMistakes: "Letting dumbbells drift too wide, not touching at top." },
  { name: "Cable Fly", muscleGroup: MuscleGroup.CHEST, equipment: Equipment.CABLE, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 6, secondaryMuscles: [MuscleGroup.SHOULDERS], instructions: "Set cables at shoulder height. Step forward, bring handles together in front of chest.", tips: "Keep slight bend in elbows throughout. Focus on chest squeeze.", commonMistakes: "Bending elbows too much, making it a press." },
  { name: "Push-Up", muscleGroup: MuscleGroup.CHEST, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 7, secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.SHOULDERS, MuscleGroup.CORE], instructions: "Start in plank position. Lower chest to ground keeping body straight. Push back up.", tips: "Keep core tight throughout. Don't let hips sag.", commonMistakes: "Sagging hips, flaring elbows, partial range of motion." },
  { name: "Dips (Chest Focus)", muscleGroup: MuscleGroup.CHEST, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 8, secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.SHOULDERS], instructions: "Grip parallel bars, lean forward. Lower until upper arms are parallel to ground. Push back up.", tips: "Lean forward to target chest more. Stay upright for more triceps emphasis.", commonMistakes: "Not going deep enough, swinging body." },
  { name: "Pec Deck Machine", muscleGroup: MuscleGroup.CHEST, equipment: Equipment.MACHINE, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [], instructions: "Sit in machine, place forearms on pads. Bring arms together in front.", tips: "Squeeze chest at peak contraction. Control the return.", commonMistakes: "Going too heavy and losing form." },
  { name: "Decline Barbell Press", muscleGroup: MuscleGroup.CHEST, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 7, secondaryMuscles: [MuscleGroup.TRICEPS], instructions: "Set bench to -15 to -30 degree decline. Lower barbell to lower chest, press up.", tips: "Use a spotter. Targets lower chest.", commonMistakes: "Letting bar drift too low toward abs." },

  // BACK
  { name: "Deadlift", muscleGroup: MuscleGroup.BACK, equipment: Equipment.BARBELL, category: ExerciseCategory.POWERLIFTING, difficulty: Difficulty.ADVANCED, caloriesPerMinute: 12, secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.HAMSTRINGS, MuscleGroup.CORE, MuscleGroup.TRAPS], instructions: "Stand with feet hip-width, bar over laces. Hinge at hips, grip bar. Drive through floor to stand.", tips: "Keep bar close to body, neutral spine throughout, chest up at setup.", commonMistakes: "Rounding lower back, bar drifting forward, jerking the weight." },
  { name: "Pull-Up", muscleGroup: MuscleGroup.BACK, equipment: Equipment.PULL_UP_BAR, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 8, secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.LATS], instructions: "Hang from bar with overhand grip. Pull chest to bar, lower under control.", tips: "Full range of motion — start from dead hang. Depress shoulder blades at top.", commonMistakes: "Kipping, not going full range, crossing feet." },
  { name: "Barbell Row", muscleGroup: MuscleGroup.BACK, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 8, secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.LATS, MuscleGroup.TRAPS], instructions: "Hinge forward to 45 degrees. Pull barbell to lower chest. Lower under control.", tips: "Keep chest up, drive elbows back, not up. Squeeze lats at top.", commonMistakes: "Rounding back, using momentum, pulling to belly button." },
  { name: "Lat Pulldown", muscleGroup: MuscleGroup.LATS, equipment: Equipment.CABLE, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 6, secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.BACK], instructions: "Sit at pulldown machine. Grip bar wider than shoulder-width. Pull to upper chest.", tips: "Lean back slightly, pull elbows to sides, squeeze lats.", commonMistakes: "Pulling bar behind head, using biceps too much." },
  { name: "Cable Row", muscleGroup: MuscleGroup.BACK, equipment: Equipment.CABLE, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 6, secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.LATS], instructions: "Sit at cable station, feet on platform. Pull handle to lower chest.", tips: "Squeeze shoulder blades together at peak. Don't rock torso.", commonMistakes: "Hunching forward, using too much body momentum." },
  { name: "Dumbbell Row", muscleGroup: MuscleGroup.BACK, equipment: Equipment.DUMBBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 6, secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.LATS], instructions: "Place knee and hand on bench. Row dumbbell to hip level.", tips: "Keep back parallel to floor. Drive elbow back, not up.", commonMistakes: "Rotating torso, not full range." },
  { name: "T-Bar Row", muscleGroup: MuscleGroup.BACK, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 8, secondaryMuscles: [MuscleGroup.BICEPS, MuscleGroup.LATS], instructions: "Straddle bar, grip handles. Pull bar to chest.", tips: "Great for mid-back thickness. Keep chest up.", commonMistakes: "Rounding back, going too heavy." },
  { name: "Face Pull", muscleGroup: MuscleGroup.TRAPS, equipment: Equipment.CABLE, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [MuscleGroup.SHOULDERS, MuscleGroup.BACK], instructions: "Set cable at face height with rope. Pull rope to face, separating hands at peak.", tips: "External rotate at end. Great for shoulder health and rear delts.", commonMistakes: "Going too heavy, not fully rotating." },
  { name: "Hyperextension", muscleGroup: MuscleGroup.BACK, equipment: Equipment.MACHINE, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.HAMSTRINGS], instructions: "Lock legs in hyperextension bench. Lower torso, raise back to parallel.", tips: "Don't hyperextend. Can hold plate for added resistance.", commonMistakes: "Rounding spine at bottom, overextending at top." },

  // SHOULDERS
  { name: "Overhead Press", muscleGroup: MuscleGroup.SHOULDERS, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 8, secondaryMuscles: [MuscleGroup.TRICEPS, MuscleGroup.TRAPS, MuscleGroup.CORE], instructions: "Stand with bar at shoulder level. Press overhead until arms locked. Lower back to shoulders.", tips: "Brace core, don't lean back excessively. Keep elbows slightly forward.", commonMistakes: "Over-arching lower back, not locking out elbows, bar path too far forward." },
  { name: "Lateral Raise", muscleGroup: MuscleGroup.SHOULDERS, equipment: Equipment.DUMBBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [], instructions: "Hold dumbbells at sides. Raise to shoulder height with slight forward angle. Lower slowly.", tips: "Lead with pinky, slight bend in elbows. Don't swing. Slow eccentric.", commonMistakes: "Using momentum, going too heavy, raising above shoulder level." },
  { name: "Front Raise", muscleGroup: MuscleGroup.SHOULDERS, equipment: Equipment.DUMBBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [MuscleGroup.CHEST], instructions: "Hold dumbbells in front of thighs. Raise to shoulder height, lower slowly.", tips: "Neutral or pronated grip. Control the descent.", commonMistakes: "Swinging weights, going too high." },
  { name: "Arnold Press", muscleGroup: MuscleGroup.SHOULDERS, equipment: Equipment.DUMBBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 7, secondaryMuscles: [MuscleGroup.TRICEPS], instructions: "Start with dumbbells at face, palms facing in. Rotate palms out as you press overhead.", tips: "Slow rotation targets all three deltoid heads.", commonMistakes: "Moving too fast through rotation." },
  { name: "Upright Row", muscleGroup: MuscleGroup.SHOULDERS, equipment: Equipment.BARBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 6, secondaryMuscles: [MuscleGroup.TRAPS, MuscleGroup.BICEPS], instructions: "Hold bar with narrow grip. Pull to chin level, elbows above hands.", tips: "Use wider grip to reduce shoulder impingement risk.", commonMistakes: "Too narrow grip causing impingement." },

  // BICEPS
  { name: "Barbell Curl", muscleGroup: MuscleGroup.BICEPS, equipment: Equipment.BARBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [MuscleGroup.FOREARMS], instructions: "Hold barbell with underhand grip shoulder-width. Curl to shoulder level. Lower slowly.", tips: "Keep elbows pinned at sides. Full range of motion.", commonMistakes: "Swinging torso, elbows drifting forward." },
  { name: "Dumbbell Curl", muscleGroup: MuscleGroup.BICEPS, equipment: Equipment.DUMBBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [MuscleGroup.FOREARMS], instructions: "Hold dumbbells at sides, palms forward. Curl to shoulder, lower slowly.", tips: "Supinate wrist at top for peak contraction.", commonMistakes: "Using momentum, partial reps." },
  { name: "Hammer Curl", muscleGroup: MuscleGroup.BICEPS, equipment: Equipment.DUMBBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [MuscleGroup.FOREARMS], instructions: "Hold dumbbells with neutral grip (thumbs up). Curl to shoulder.", tips: "Targets brachialis for overall arm thickness.", commonMistakes: "Letting wrists drop." },
  { name: "Preacher Curl", muscleGroup: MuscleGroup.BICEPS, equipment: Equipment.BARBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [], instructions: "Set up on preacher bench. Curl bar up, lower to near full extension.", tips: "Eliminates cheating. Don't hyperextend at bottom.", commonMistakes: "Full lockout at bottom can stress elbow." },
  { name: "Concentration Curl", muscleGroup: MuscleGroup.BICEPS, equipment: Equipment.DUMBBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 4, secondaryMuscles: [], instructions: "Sit, brace elbow against inner thigh. Curl dumbbell to shoulder.", tips: "Maximum isolation. Squeeze hard at top.", commonMistakes: "Moving elbow off thigh." },

  // TRICEPS
  { name: "Skull Crusher", muscleGroup: MuscleGroup.TRICEPS, equipment: Equipment.BARBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 6, secondaryMuscles: [], instructions: "Lie on bench, hold bar overhead. Lower to forehead by bending elbows. Extend back up.", tips: "Keep elbows pointed to ceiling throughout.", commonMistakes: "Elbows flaring out, using too much weight." },
  { name: "Tricep Pushdown", muscleGroup: MuscleGroup.TRICEPS, equipment: Equipment.CABLE, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [], instructions: "At cable machine, push handle down until arms fully extended. Slow return.", tips: "Keep upper arms stationary. Squeeze at full extension.", commonMistakes: "Leaning forward, moving elbows." },
  { name: "Overhead Tricep Extension", muscleGroup: MuscleGroup.TRICEPS, equipment: Equipment.DUMBBELL, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [], instructions: "Hold dumbbell overhead with both hands. Lower behind head. Extend back up.", tips: "Great long head stretch. Keep elbows close to head.", commonMistakes: "Flaring elbows, arching back." },
  { name: "Close-Grip Bench Press", muscleGroup: MuscleGroup.TRICEPS, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 7, secondaryMuscles: [MuscleGroup.CHEST, MuscleGroup.SHOULDERS], instructions: "Grip barbell shoulder-width. Lower to lower chest, press up focusing on triceps.", tips: "Don't go too narrow — shoulder-width is ideal.", commonMistakes: "Grip too narrow causing wrist pain." },

  // QUADS
  { name: "Barbell Squat", muscleGroup: MuscleGroup.QUADS, equipment: Equipment.BARBELL, category: ExerciseCategory.POWERLIFTING, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 10, secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.HAMSTRINGS, MuscleGroup.CORE], instructions: "Bar on upper traps. Feet shoulder-width, toes slightly out. Squat until thighs parallel. Stand up.", tips: "Keep chest up, knees tracking toes, weight in heels.", commonMistakes: "Knees caving in, forward lean, not reaching depth." },
  { name: "Leg Press", muscleGroup: MuscleGroup.QUADS, equipment: Equipment.MACHINE, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 8, secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.HAMSTRINGS], instructions: "Place feet shoulder-width on platform. Lower until 90 degrees. Press back up.", tips: "Don't lock out knees. Feet position changes muscle emphasis.", commonMistakes: "Locking knees, raising hips off seat." },
  { name: "Leg Extension", muscleGroup: MuscleGroup.QUADS, equipment: Equipment.MACHINE, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [], instructions: "Sit in leg extension machine. Extend legs to lockout. Lower slowly.", tips: "Squeeze quads at top. Control the eccentric.", commonMistakes: "Using momentum, not full range." },
  { name: "Bulgarian Split Squat", muscleGroup: MuscleGroup.QUADS, equipment: Equipment.DUMBBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 9, secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.HAMSTRINGS], instructions: "Rear foot elevated on bench. Front foot forward. Lower until rear knee near floor.", tips: "Keep front shin vertical. Excellent for single-leg development.", commonMistakes: "Front foot too close to bench." },
  { name: "Hack Squat", muscleGroup: MuscleGroup.QUADS, equipment: Equipment.MACHINE, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 9, secondaryMuscles: [MuscleGroup.GLUTES], instructions: "Position in hack squat machine. Lower until 90 degrees. Drive through heels to top.", tips: "High foot placement targets glutes; low targets quads.", commonMistakes: "Knees caving, partial range." },

  // HAMSTRINGS
  { name: "Romanian Deadlift", muscleGroup: MuscleGroup.HAMSTRINGS, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 8, secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.BACK], instructions: "Hold bar at hips. Hinge forward, pushing hips back, lowering bar along legs. Return to standing.", tips: "Feel stretch in hamstrings. Keep bar close to body.", commonMistakes: "Rounding back, bending knees too much." },
  { name: "Leg Curl", muscleGroup: MuscleGroup.HAMSTRINGS, equipment: Equipment.MACHINE, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [], instructions: "Lie face down on leg curl machine. Curl heels toward glutes. Lower slowly.", tips: "Full range of motion. Slow eccentric.", commonMistakes: "Hips lifting off pad, partial reps." },
  { name: "Good Morning", muscleGroup: MuscleGroup.HAMSTRINGS, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.ADVANCED, caloriesPerMinute: 7, secondaryMuscles: [MuscleGroup.BACK, MuscleGroup.GLUTES], instructions: "Bar on upper back. Hinge forward at hips, keeping slight knee bend. Return to upright.", tips: "Start very light. Excellent for posterior chain.", commonMistakes: "Rounding lower back, excessive knee bend." },

  // GLUTES
  { name: "Hip Thrust", muscleGroup: MuscleGroup.GLUTES, equipment: Equipment.BARBELL, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 7, secondaryMuscles: [MuscleGroup.HAMSTRINGS, MuscleGroup.QUADS], instructions: "Upper back on bench, bar on hips. Drive hips up until parallel. Squeeze at top.", tips: "Chin tucked, ribs down. Drive through heels.", commonMistakes: "Hyperextending lower back at top." },
  { name: "Glute Bridge", muscleGroup: MuscleGroup.GLUTES, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [MuscleGroup.HAMSTRINGS], instructions: "Lie on back, feet flat. Drive hips up squeezing glutes. Lower slowly.", tips: "Bodyweight version of hip thrust. Add weight on hips to progress.", commonMistakes: "Not squeezing at top." },
  { name: "Sumo Deadlift", muscleGroup: MuscleGroup.GLUTES, equipment: Equipment.BARBELL, category: ExerciseCategory.POWERLIFTING, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 11, secondaryMuscles: [MuscleGroup.HAMSTRINGS, MuscleGroup.QUADS, MuscleGroup.BACK], instructions: "Wide stance, toes pointed out. Grip inside legs. Drive floor away to stand.", tips: "Great for wide hips. Targets glutes and inner thighs more than conventional.", commonMistakes: "Knees caving, rounded back." },

  // CALVES
  { name: "Standing Calf Raise", muscleGroup: MuscleGroup.CALVES, equipment: Equipment.MACHINE, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 4, secondaryMuscles: [], instructions: "Stand on calf raise machine. Rise up on toes, lower below platform level.", tips: "Full stretch at bottom, pause at top. Slow tempo.", commonMistakes: "Bouncing, not getting full range." },
  { name: "Seated Calf Raise", muscleGroup: MuscleGroup.CALVES, equipment: Equipment.MACHINE, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 4, secondaryMuscles: [], instructions: "Sit at seated calf raise, pads on knees. Rise on toes, lower fully.", tips: "Targets soleus more than gastrocnemius.", commonMistakes: "Partial range." },

  // CORE
  { name: "Plank", muscleGroup: MuscleGroup.CORE, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.FUNCTIONAL, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [MuscleGroup.SHOULDERS, MuscleGroup.GLUTES], instructions: "Hold plank position on forearms and toes. Keep body straight.", tips: "Squeeze glutes and abs. Don't let hips sag or rise.", commonMistakes: "Sagging hips, holding breath." },
  { name: "Crunch", muscleGroup: MuscleGroup.ABS, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.BODYBUILDING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 5, secondaryMuscles: [], instructions: "Lie on back, knees bent. Curl shoulders off floor, lower slowly.", tips: "Short range of motion. Don't pull neck.", commonMistakes: "Pulling neck, full sit-up motion." },
  { name: "Leg Raise", muscleGroup: MuscleGroup.ABS, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.STRENGTH, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 6, secondaryMuscles: [MuscleGroup.CORE], instructions: "Hang from bar or lie on bench. Raise legs to 90 degrees. Lower slowly.", tips: "Control the eccentric. Posterior pelvic tilt at top.", commonMistakes: "Swinging legs, using momentum." },
  { name: "Russian Twist", muscleGroup: MuscleGroup.OBLIQUES, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.FUNCTIONAL, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 6, secondaryMuscles: [MuscleGroup.ABS], instructions: "Sit at 45 degrees, feet off floor. Rotate torso side to side.", tips: "Add weight plate or medicine ball to increase difficulty.", commonMistakes: "Feet on floor, not rotating fully." },
  { name: "Dead Bug", muscleGroup: MuscleGroup.CORE, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.FUNCTIONAL, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 4, secondaryMuscles: [MuscleGroup.ABS], instructions: "Lie on back, arms up, knees 90 degrees. Extend opposite arm and leg simultaneously.", tips: "Press lower back into floor throughout. Exhale on extension.", commonMistakes: "Lower back lifting off floor." },

  // CARDIO
  { name: "Treadmill Run", muscleGroup: MuscleGroup.CARDIO, equipment: Equipment.CARDIO_MACHINE, category: ExerciseCategory.CARDIO, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 11, secondaryMuscles: [], instructions: "Set treadmill to target speed and incline. Run maintaining good form.", tips: "Land midfoot, slight forward lean, relaxed upper body.", commonMistakes: "Holding handrails, overstriding." },
  { name: "Cycling", muscleGroup: MuscleGroup.CARDIO, equipment: Equipment.CARDIO_MACHINE, category: ExerciseCategory.CARDIO, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 9, secondaryMuscles: [MuscleGroup.QUADS, MuscleGroup.CALVES], instructions: "Adjust seat height, pedal at target cadence and resistance.", tips: "Seat should have slight knee bend at bottom. High cadence for cardio.", commonMistakes: "Seat too low, too heavy resistance for cardio goals." },
  { name: "Jump Rope", muscleGroup: MuscleGroup.CARDIO, equipment: Equipment.NONE, category: ExerciseCategory.HIIT, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 12, secondaryMuscles: [MuscleGroup.CALVES, MuscleGroup.SHOULDERS], instructions: "Jump rope with small hops, landing on balls of feet.", tips: "Wrists do the turning, not shoulders. Land soft.", commonMistakes: "Jumping too high, looking at feet." },
  { name: "Burpee", muscleGroup: MuscleGroup.FULL_BODY, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.HIIT, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 12, secondaryMuscles: [MuscleGroup.CHEST, MuscleGroup.SHOULDERS, MuscleGroup.CORE, MuscleGroup.QUADS], instructions: "Stand → squat → jump feet back to plank → push-up → jump feet forward → jump up.", tips: "Modify by stepping instead of jumping if needed.", commonMistakes: "Not locking out at top, sagging hips in plank." },
  { name: "Box Jump", muscleGroup: MuscleGroup.QUADS, equipment: Equipment.NONE, category: ExerciseCategory.PLYOMETRIC, difficulty: Difficulty.INTERMEDIATE, caloriesPerMinute: 10, secondaryMuscles: [MuscleGroup.GLUTES, MuscleGroup.CALVES], instructions: "Stand in front of box. Swing arms, bend knees, jump onto box. Step down.", tips: "Land softly in squat position. Step down to protect knees.", commonMistakes: "Landing stiff-legged, jumping down instead of stepping." },
  { name: "Mountain Climber", muscleGroup: MuscleGroup.CORE, equipment: Equipment.BODYWEIGHT, category: ExerciseCategory.HIIT, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 10, secondaryMuscles: [MuscleGroup.SHOULDERS, MuscleGroup.QUADS], instructions: "In plank position, drive knees to chest alternately as fast as possible.", tips: "Keep hips level. Brace core throughout.", commonMistakes: "Letting hips rise, slow pace." },

  // STRETCHING/MOBILITY
  { name: "Pigeon Pose", muscleGroup: MuscleGroup.HIPS, equipment: Equipment.YOGA_MAT, category: ExerciseCategory.YOGA, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 2, secondaryMuscles: [MuscleGroup.GLUTES], instructions: "From downward dog, bring one knee forward behind wrist. Extend back leg. Lower to floor.", tips: "Excellent hip flexor and glute stretch. Hold 30-60 seconds.", commonMistakes: "Hips tilted to side, forcing rotation." },
  { name: "Hip Flexor Stretch", muscleGroup: MuscleGroup.HIPS, equipment: Equipment.YOGA_MAT, category: ExerciseCategory.STRETCHING, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 2, secondaryMuscles: [], instructions: "Lunge position, back knee on floor. Drive hips forward until stretch felt in front hip.", tips: "Keep chest tall. Add arm raise to increase stretch.", commonMistakes: "Front knee caving, hunching forward." },
  { name: "Foam Roll Quads", muscleGroup: MuscleGroup.QUADS, equipment: Equipment.FOAM_ROLLER, category: ExerciseCategory.MOBILITY, difficulty: Difficulty.BEGINNER, caloriesPerMinute: 2, secondaryMuscles: [], instructions: "Face down, roller under thigh. Roll up and down the quad. Pause on tight spots.", tips: "30-60 seconds per leg. Breathe through discomfort.", commonMistakes: "Rolling too fast, not covering full length." },
];

// ─── Badges ──────────────────────────────────────────────────────────────────
const badges = [
  { name: "First Step", description: "Log your first workout", iconUrl: "🎯", xpReward: 50, condition: { type: "WORKOUT_COUNT", value: 1 } },
  { name: "Week Warrior", description: "Log 7 workouts in a row", iconUrl: "⚡", xpReward: 100, condition: { type: "STREAK", value: 7 } },
  { name: "Iron Month", description: "Complete 30 workouts in a month", iconUrl: "💪", xpReward: 250, condition: { type: "MONTHLY_WORKOUTS", value: 30 } },
  { name: "Centurion", description: "Log 100 total workouts", iconUrl: "💯", xpReward: 500, condition: { type: "WORKOUT_COUNT", value: 100 } },
  { name: "PR Machine", description: "Break your first personal record", iconUrl: "🏆", xpReward: 150, condition: { type: "PR_COUNT", value: 1 } },
  { name: "Macro Master", description: "Hit your macro goals 7 days in a row", iconUrl: "🥗", xpReward: 100, condition: { type: "NUTRITION_STREAK", value: 7 } },
  { name: "Hydration Hero", description: "Hit water goal 14 days in a row", iconUrl: "💧", xpReward: 75, condition: { type: "WATER_STREAK", value: 14 } },
  { name: "Social Butterfly", description: "Make your first 10 friends", iconUrl: "🦋", xpReward: 100, condition: { type: "FRIEND_COUNT", value: 10 } },
  { name: "Challenge Champion", description: "Complete your first challenge", iconUrl: "🥇", xpReward: 200, condition: { type: "CHALLENGE_COUNT", value: 1 } },
  { name: "The Grinder", description: "Log 1,000 total sets", iconUrl: "🔥", xpReward: 300, condition: { type: "TOTAL_SETS", value: 1000 } },
];

async function main() {
  console.log("🌱 Starting seed...");

  // ── Super Admin ────────────────────────────────────────────────────────────
  console.log("👤 Creating super admin...");
  const superAdmin = await db.user.upsert({
    where: { email: "admin@fitforge.app" },
    update: {},
    create: {
      email: "admin@fitforge.app",
      name: "FitForge Admin",
      username: "fitforge_admin",
      emailVerified: true,
      role: Role.SUPER_ADMIN,
      image: null,
    },
  });

  // Create profile for admin
  await db.profile.upsert({
    where: { userId: superAdmin.id },
    update: {},
    create: {
      userId: superAdmin.id,
      firstName: "FitForge",
      lastName: "Admin",
      onboardingCompleted: true,
    },
  });

  await db.gamificationProfile.upsert({
    where: { userId: superAdmin.id },
    update: {},
    create: { userId: superAdmin.id },
  });

  // ── Exercises ────────────────────────────────────────────────────────────
  console.log(`💪 Seeding ${exercises.length} exercises...`);
  for (const ex of exercises) {
    const slug = generateSlug(ex.name);
    await db.exercise.upsert({
      where: { slug },
      update: {},
      create: {
        name: ex.name,
        slug,
        muscleGroup: ex.muscleGroup,
        secondaryMuscles: ex.secondaryMuscles ?? [],
        equipment: ex.equipment,
        category: ex.category,
        difficulty: ex.difficulty,
        instructions: ex.instructions,
        tips: ex.tips,
        commonMistakes: ex.commonMistakes,
        caloriesPerMinute: ex.caloriesPerMinute,
        isCustom: false,
        isApproved: true,
      },
    });
  }

  // ── Badges ────────────────────────────────────────────────────────────────
  console.log("🏆 Seeding badges...");
  for (const badge of badges) {
    await db.badge.upsert({
      where: { name: badge.name },
      update: {},
      create: badge,
    });
  }

  // ── Achievements ──────────────────────────────────────────────────────────
  console.log("⭐ Seeding achievements...");
  const achievements = [
    { name: "Beginner", description: "Complete your first workout", type: "WORKOUT_COUNT", threshold: 1, xpReward: 50 },
    { name: "Consistent", description: "Work out 30 times", type: "WORKOUT_COUNT", threshold: 30, xpReward: 200 },
    { name: "Dedicated", description: "Work out 100 times", type: "WORKOUT_COUNT", threshold: 100, xpReward: 500 },
    { name: "Elite", description: "Work out 500 times", type: "WORKOUT_COUNT", threshold: 500, xpReward: 1000 },
    { name: "Strong", description: "Lift 10,000 kg total", type: "TOTAL_VOLUME", threshold: 10000, xpReward: 300 },
    { name: "Powerhouse", description: "Lift 100,000 kg total", type: "TOTAL_VOLUME", threshold: 100000, xpReward: 1000 },
  ];

  for (const achievement of achievements) {
    await db.achievement.upsert({
      where: { name: achievement.name },
      update: {},
      create: achievement,
    });
  }

  // ── Feature Flags ─────────────────────────────────────────────────────────
  console.log("🚩 Seeding feature flags...");
  const flags = [
    { key: "ai_workout_generator", description: "AI workout generation feature", enabled: true, rolloutPercent: 100, allowedRoles: [Role.PREMIUM_MEMBER, Role.TRAINER, Role.NUTRITIONIST, Role.GYM_MANAGER, Role.ADMIN, Role.SUPER_ADMIN] },
    { key: "ai_form_feedback", description: "AI video form analysis", enabled: false, rolloutPercent: 0, allowedRoles: [Role.PREMIUM_MEMBER] },
    { key: "social_feed", description: "Social feed and sharing", enabled: true, rolloutPercent: 100, allowedRoles: [] },
    { key: "video_calls", description: "Video calls between trainer and client", enabled: false, rolloutPercent: 0, allowedRoles: [] },
    { key: "wearable_sync", description: "Wearable device sync", enabled: false, rolloutPercent: 0, allowedRoles: [] },
  ];

  for (const flag of flags) {
    await db.featureFlag.upsert({
      where: { key: flag.key },
      update: {},
      create: flag,
    });
  }

  console.log("✅ Seed completed successfully!");
  console.log(`   - ${exercises.length} exercises created`);
  console.log(`   - ${badges.length} badges created`);
  console.log(`   - ${achievements.length} achievements created`);
  console.log(`   - ${flags.length} feature flags created`);
  console.log(`   - 1 super admin created (admin@fitforge.app)`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
