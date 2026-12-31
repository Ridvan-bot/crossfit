/** Seed payload mirroring loggade + planerade WOD:er (#001–#016 historik, #021–#024 block 6, #025–#029 block 7). */

export type SeedMovement = {
  name: string;
  detail?: string;
  suggested_weight_kg?: number | null;
};

export type SeedSection = {
  kind: "warmup" | "technique" | "strength" | "metcon" | "other";
  label: string;
  format_label?: string;
  estimated_minutes_min?: number;
  estimated_minutes_max?: number;
  coaching_tip?: string;
  timer_preset_sec?: number | null;
  movements: SeedMovement[];
};

export type SeedWorkout = {
  title: string;
  pass_number: number;
  scheduled_date: string | null;
  status: "planned" | "done" | "skipped";
  equipment_notes?: string;
  notes?: string;
  sections: SeedSection[];
  session?: {
    score_text: string;
    feeling_1_5: number;
    rpe_1_10: number;
    notes?: string;
    lifts: { movement_name: string; weight_kg: number }[];
  };
};

export const SEED_TEMPLATES = [
  {
    name: "Olympic Foundation - Clean Day",
    workout_type: "AMRAP",
    notes: "Teknik clean + Front Squat + kort AMRAP",
  },
  {
    name: "Olympic Foundation - Snatch Day",
    workout_type: "For Time",
    notes: "Teknik snatch + Deadlift/Push Press + For Time",
  },
];

export const SEED_GOALS = [
  {
    title: "Stabil teknik i Power Clean och Hang Power Clean",
    deadline: "2026-09-30",
    status: "ongoing" as const,
    current_level: "Nybörjarnivå",
    notes: "Fokus på timing, rackposition och fotarbete",
  },
  {
    title: "Stabil teknik i Power Snatch och Hang Power Snatch",
    deadline: "2026-12-31",
    status: "ongoing" as const,
    current_level: "Nybörjarnivå",
    notes: "Fokus på overhead-position och dragbana",
  },
  {
    title: "1RM Deadlift med bra teknik (100 kg)",
    deadline: "2026-12-31",
    status: "planned" as const,
    current_level: "Okänd",
    notes: "Startvärde sätts i kommande WOD",
  },
];

export const SEED_WORKOUTS: SeedWorkout[] = [
  {
    title: "WOD #001",
    pass_number: 1,
    scheduled_date: "2026-04-01",
    status: "done",
    equipment_notes: "Stång · DB 15 kg · AbMat · Hopprep",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        movements: [
          { name: "Hopprep", detail: "3–5 min lugnt" },
          { name: "Dynamisk mobilitet", detail: "Höfter/anklar/skuldror" },
          { name: "Uppvärmningsset", detail: "2 set HPC + Front Squat" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        movements: [
          { name: "Hang Power Clean", detail: "2 × 6", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        movements: [
          { name: "Front Squat", detail: "5 × 3", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "AMRAP 10 MIN · SÅ MÅNGA VARV DU HINNER:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        timer_preset_sec: 600,
        coaching_tip: "10 min AMRAP",
        movements: [
          { name: "Power Clean", detail: "6", suggested_weight_kg: 30 },
          { name: "Dumbbell Snatch", detail: "10 växelvis", suggested_weight_kg: 15 },
          { name: "AbMat Sit-up", detail: "12" },
          { name: "Double-unders", detail: "20" },
        ],
      },
    ],
    session: {
      score_text: "4 hela varv + 6 Power Clean (30 kg)",
      feeling_1_5: 2,
      rpe_1_10: 9,
      notes: "Väldigt trött efter 2 varv, särskilt double-unders.",
      lifts: [
        { movement_name: "Hang Power Clean", weight_kg: 30 },
        { movement_name: "Front Squat", weight_kg: 30 },
        { movement_name: "Power Clean", weight_kg: 30 },
      ],
    },
  },
  {
    title: "WOD #002",
    pass_number: 2,
    scheduled_date: "2026-04-08",
    status: "done",
    equipment_notes: "Stång · Hopprep",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        movements: [
          { name: "Hopprep", detail: "3–5 min" },
          { name: "Mobilitet", detail: "Höfter/axlar/anklar" },
          { name: "Uppvärmningsset", detail: "2 set HPS + Push Press" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        movements: [
          { name: "Hang Power Snatch", detail: "2 × 6", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 18 MIN",
        estimated_minutes_min: 18,
        estimated_minutes_max: 18,
        movements: [
          { name: "Deadlift", detail: "5 × 3", suggested_weight_kg: 50 },
          { name: "Push Press", detail: "5 × 4", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        timer_preset_sec: 480,
        movements: [
          { name: "Power Snatch", detail: "6", suggested_weight_kg: 30 },
          { name: "Clean & Push Press", detail: "10", suggested_weight_kg: 30 },
          { name: "Double-unders", detail: "20" },
        ],
      },
    ],
    session: {
      score_text: "2 hela varv + alla Power Snatch + 8 Clean & Push Press",
      feeling_1_5: 4,
      rpe_1_10: 10,
      lifts: [
        { movement_name: "Hang Power Snatch", weight_kg: 30 },
        { movement_name: "Deadlift", weight_kg: 50 },
        { movement_name: "Push Press", weight_kg: 30 },
      ],
    },
  },
  {
    title: "WOD #003",
    pass_number: 3,
    scheduled_date: "2026-04-15",
    status: "done",
    equipment_notes: "Stång · DB 15 · AbMat · Hopprep",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        movements: [
          { name: "Hopprep", detail: "3–5 min" },
          { name: "Mobilitet + front-rack prep", detail: "Dynamiskt" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15–20 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 20,
        movements: [
          { name: "Hang Power Clean", detail: "2 × 8", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 18 MIN",
        estimated_minutes_min: 18,
        estimated_minutes_max: 18,
        movements: [
          { name: "Front Squat", detail: "5 × 3", suggested_weight_kg: 40 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "AMRAP 10 MIN · SÅ MÅNGA VARV DU HINNER:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        timer_preset_sec: 600,
        movements: [
          { name: "Power Clean", detail: "6", suggested_weight_kg: 30 },
          { name: "Dumbbell Snatch", detail: "10", suggested_weight_kg: 15 },
          { name: "AbMat Sit-up", detail: "12" },
          { name: "Double-unders", detail: "20" },
        ],
      },
    ],
    session: {
      score_text: "4 hela varv (klar ca 5 sek före cap)",
      feeling_1_5: 4,
      rpe_1_10: 8,
      lifts: [
        { movement_name: "Hang Power Clean", weight_kg: 30 },
        { movement_name: "Front Squat", weight_kg: 40 },
        { movement_name: "Power Clean", weight_kg: 30 },
      ],
    },
  },
  {
    title: "WOD #004",
    pass_number: 4,
    scheduled_date: "2026-04-22",
    status: "done",
    equipment_notes: "Stång · DB 15 · Hopprep",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        movements: [
          { name: "Hopprep", detail: "3–5 min" },
          { name: "Mobilitet", detail: "Overhead + höfter" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15–20 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 20,
        movements: [
          { name: "Hang Power Snatch", detail: "2 × 8", suggested_weight_kg: 15 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 18 MIN",
        estimated_minutes_min: 18,
        estimated_minutes_max: 18,
        movements: [
          { name: "Deadlift", detail: "3 × 4", suggested_weight_kg: 50 },
          { name: "Push Press", detail: "5 × 3", suggested_weight_kg: 40 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        timer_preset_sec: 480,
        movements: [
          { name: "Dumbbell Snatch", detail: "6 växelvis", suggested_weight_kg: 15 },
          { name: "Dumbbell Clean & Push Press", detail: "10 växelvis", suggested_weight_kg: 15 },
          { name: "Double-unders", detail: "20" },
        ],
      },
    ],
    session: {
      score_text: "3 hela varv For Time: 4:46",
      feeling_1_5: 5,
      rpe_1_10: 8,
      lifts: [
        { movement_name: "Hang Power Snatch", weight_kg: 15 },
        { movement_name: "Deadlift", weight_kg: 50 },
        { movement_name: "Push Press", weight_kg: 40 },
      ],
    },
  },
  {
    title: "WOD #005",
    pass_number: 5,
    scheduled_date: "2026-05-29",
    status: "done",
    equipment_notes: "Stång · DB 15 · AbMat · Hopprep",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        movements: [
          { name: "Hopprep", detail: "3–5 min" },
          { name: "Mobilitet + front-rack", detail: "Dynamiskt" },
          { name: "Uppvärmningsset", detail: "2 set HPC + FS" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        movements: [
          { name: "Hang Power Clean", detail: "2 × 6", suggested_weight_kg: 35 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 18 MIN",
        estimated_minutes_min: 18,
        estimated_minutes_max: 18,
        movements: [
          { name: "Front Squat", detail: "5 × 3", suggested_weight_kg: 45 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "AMRAP 10 MIN · SÅ MÅNGA VARV DU HINNER:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        timer_preset_sec: 600,
        coaching_tip: "AMRAP — kör tills klockan tar slut",
        movements: [
          { name: "Power Clean", detail: "6", suggested_weight_kg: 35 },
          { name: "Dumbbell Snatch", detail: "10 växelvis", suggested_weight_kg: 15 },
          { name: "AbMat Sit-up", detail: "12" },
          { name: "Double-unders", detail: "20" },
        ],
      },
    ],
    session: {
      score_text: "4 hela varv · 59 sek kvar · PC 40 kg",
      feeling_1_5: 4,
      rpe_1_10: 9,
      lifts: [
        { movement_name: "Hang Power Clean", weight_kg: 30 },
        { movement_name: "Front Squat", weight_kg: 40 },
        { movement_name: "Power Clean", weight_kg: 40 },
      ],
    },
  },
  {
    title: "WOD #006",
    pass_number: 6,
    scheduled_date: "2026-08-18",
    status: "done",
    equipment_notes: "Stång · KB 20 · ingen hopprep",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet", detail: "Höfter/axlar/anklar" },
          { name: "Uppvärmningsset", detail: "2 set HPS + Push Press" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        movements: [
          { name: "Hang Power Snatch", detail: "2 × 6", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 18 MIN",
        estimated_minutes_min: 18,
        estimated_minutes_max: 18,
        movements: [
          { name: "Deadlift", detail: "5 × 3", suggested_weight_kg: 55 },
          { name: "Push Press", detail: "5 × 4", suggested_weight_kg: 40 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        timer_preset_sec: 480,
        movements: [
          { name: "Power Snatch", detail: "6", suggested_weight_kg: 30 },
          { name: "Clean & Push Press", detail: "10", suggested_weight_kg: 30 },
          { name: "Kettlebell Swing", detail: "20 rysk", suggested_weight_kg: 20 },
        ],
      },
    ],
    session: {
      score_text: "1 varv + 6 PS + 10 C&PP + 13 KB Swing",
      feeling_1_5: 4,
      rpe_1_10: 8,
      lifts: [
        { movement_name: "Hang Power Snatch", weight_kg: 30 },
        { movement_name: "Deadlift", weight_kg: 55 },
        { movement_name: "Push Press", weight_kg: 40 },
      ],
    },
  },
  {
    title: "WOD #007",
    pass_number: 7,
    scheduled_date: "2026-08-25",
    status: "done",
    equipment_notes: "Stång · KB 20 · DB 15 · AbMat · ingen hopprep",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet + front-rack", detail: "Dynamiskt" },
          { name: "Uppvärmningsset", detail: "2 set HPC + lätta KB Swing" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 12–15 MIN",
        estimated_minutes_min: 12,
        estimated_minutes_max: 15,
        coaching_tip: "Backa till 30 kg om tekniken brister",
        movements: [
          { name: "Hang Power Clean", detail: "2 × 8", suggested_weight_kg: 35 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 10–12 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 12,
        movements: [
          { name: "Front Squat", detail: "5 × 3", suggested_weight_kg: 45 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "AMRAP 10 MIN · SÅ MÅNGA VARV DU HINNER:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        timer_preset_sec: 600,
        coaching_tip: "AMRAP — kör tills klockan tar slut",
        movements: [
          { name: "Power Clean", detail: "5", suggested_weight_kg: 35 },
          { name: "Kettlebell Swing", detail: "10 rysk", suggested_weight_kg: 20 },
          { name: "Dumbbell Snatch", detail: "10 växelvis", suggested_weight_kg: 15 },
          { name: "AbMat Sit-up", detail: "15" },
        ],
      },
    ],
    session: {
      score_text: "4 hela varv",
      feeling_1_5: 4,
      rpe_1_10: 7,
      notes: "Bra genom hela WOD:en. FS 50 kg.",
      lifts: [
        { movement_name: "Hang Power Clean", weight_kg: 30 },
        { movement_name: "Front Squat", weight_kg: 50 },
        { movement_name: "Power Clean", weight_kg: 40 },
        { movement_name: "Kettlebell Swing", weight_kg: 20 },
        { movement_name: "Dumbbell Snatch", weight_kg: 15 },
      ],
    },
  },
  {
    title: "WOD #012",
    pass_number: 12,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · DB 15 · Hopprep",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        movements: [
          { name: "Hopprep", detail: "3–5 min lugnt" },
          { name: "Mobilitet", detail: "Overhead + höfter" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 12–15 MIN",
        estimated_minutes_min: 12,
        estimated_minutes_max: 15,
        movements: [
          { name: "Hang Power Snatch", detail: "2 × 8", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 15–18 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 18,
        coaching_tip: "Lättare DL-vecka",
        movements: [
          { name: "Deadlift", detail: "3 × 4", suggested_weight_kg: 50 },
          { name: "Push Press", detail: "5 × 3", suggested_weight_kg: 42 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        timer_preset_sec: 480,
        coaching_tip: "Benchmark #004 · mål ≤ 4:46",
        movements: [
          { name: "Dumbbell Snatch", detail: "6 växelvis", suggested_weight_kg: 15 },
          { name: "Dumbbell Clean & Push Press", detail: "10 växelvis", suggested_weight_kg: 15 },
          { name: "Double-unders", detail: "20" },
        ],
      },
    ],
  },
  {
    title: "WOD #008",
    pass_number: 8,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · KB 20 · AbMat · ingen hopprep",
    notes:
      "Block 3 vecka 1 – Clean. Power Clean från golv + FS-volym + For Time (tydligt skilt från #007).",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep. Förbered Power Clean från golv.",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet", detail: "Höfter / handleder / front-rack" },
          { name: "Uppvärmningsset", detail: "2 set Power Clean + Front Squat" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        coaching_tip:
          "2 reps × 6 gånger från golv (inte hang). Vila ca 90–120 sek mellan gångerna. Fokus: första drag, höfter genom, snabb rack.",
        movements: [
          { name: "Power Clean", detail: "2 × 6", suggested_weight_kg: 35 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 15–18 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 18,
        coaching_tip:
          "5 reps × 4 gånger. Paus 1 sek i botten om det känns ostadigt.",
        movements: [
          { name: "Front Squat", detail: "5 × 4", suggested_weight_kg: 50 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 9 MIN:",
        estimated_minutes_min: 9,
        estimated_minutes_max: 9,
        timer_preset_sec: 540,
        coaching_tip:
          "For Time (inte AMRAP). Logga total tid. Skala PC-vikt om tekniken brister.",
        movements: [
          { name: "Power Clean", detail: "8", suggested_weight_kg: 35 },
          { name: "Kettlebell Swing", detail: "12 rysk", suggested_weight_kg: 20 },
          { name: "Push-up", detail: "10" },
          { name: "AbMat Sit-up", detail: "12" },
        ],
      },
    ],
  },
  {
    title: "WOD #009",
    pass_number: 9,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · KB 20 · ingen hopprep",
    notes: "Block 3 vecka 2 – Snatch. HPS + DL/PP + For Time utan hopprep.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet", detail: "Overhead + höfter" },
          { name: "Uppvärmningsset", detail: "2 set HPS + Push Press" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        coaching_tip: "Dragbana + stabil overhead",
        movements: [
          { name: "Hang Power Snatch", detail: "2 × 6", suggested_weight_kg: 35 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 18 MIN",
        estimated_minutes_min: 18,
        estimated_minutes_max: 18,
        coaching_tip: "DL 55 → 60 om rygg/teknik OK",
        movements: [
          { name: "Deadlift", detail: "3 × 4", suggested_weight_kg: 60 },
          { name: "Push Press", detail: "5 × 3", suggested_weight_kg: 45 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        timer_preset_sec: 480,
        coaching_tip: "3 rounds. Benchmark-känsla som #006 (utan DU).",
        movements: [
          { name: "Power Snatch", detail: "6", suggested_weight_kg: 30 },
          { name: "Clean and Push Jerk", detail: "10", suggested_weight_kg: 30 },
          { name: "Kettlebell Snatch", detail: "20 växelvis", suggested_weight_kg: 20 },
        ],
      },
    ],
  },
  {
    title: "WOD #010",
    pass_number: 10,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · DB 15 · KB 20 · AbMat · ingen hopprep",
    notes: "Block 3 vecka 3 – Clean volym. HPC 8×2 + FS + blandad AMRAP.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet", detail: "Front-rack + höfter" },
          { name: "Uppvärmningsset", detail: "2 set HPC + Front Squat" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15–18 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 18,
        coaching_tip: "Mer volym — behåll teknik",
        movements: [
          { name: "Hang Power Clean", detail: "2 × 8", suggested_weight_kg: 35 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 15–18 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 18,
        coaching_tip: "Samma vikt som #009 om 55 kändes tungt",
        movements: [
          { name: "Front Squat", detail: "5 × 4", suggested_weight_kg: 55 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "AMRAP 10 MIN · SÅ MÅNGA VARV DU HINNER:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        timer_preset_sec: 600,
        coaching_tip: "Blandat barbell/DB/KB. Första varvet lugnt.",
        movements: [
          { name: "Power Clean", detail: "5", suggested_weight_kg: 40 },
          { name: "Dumbbell Snatch", detail: "10 växelvis", suggested_weight_kg: 15 },
          { name: "Kettlebell Swing", detail: "10 rysk", suggested_weight_kg: 20 },
          { name: "AbMat Sit-up", detail: "15" },
        ],
      },
    ],
  },
  {
    title: "WOD #011",
    pass_number: 11,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · DB 15 · AbMat · ingen hopprep",
    notes: "Block 3 vecka 4 – Snatch kontroll. Lättare DL-vecka + For Time utan hopprep.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet", detail: "Overhead + höfter" },
          { name: "Uppvärmningsset", detail: "2 set HPS + Push Press" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 12–15 MIN",
        estimated_minutes_min: 12,
        estimated_minutes_max: 15,
        coaching_tip: "Volym HPS — prioritera overhead",
        movements: [
          { name: "Hang Power Snatch", detail: "2 × 8", suggested_weight_kg: 35 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 15–18 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 18,
        coaching_tip: "Lättare DL-vecka",
        movements: [
          { name: "Deadlift", detail: "3 × 4", suggested_weight_kg: 55 },
          { name: "Push Press", detail: "5 × 3", suggested_weight_kg: 45 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        timer_preset_sec: 480,
        coaching_tip: "3 rounds. AbMat ersätter hopprep. Jämför känsla med #008.",
        movements: [
          { name: "Dumbbell Snatch", detail: "6 växelvis", suggested_weight_kg: 15 },
          { name: "Dumbbell Clean & Push Press", detail: "10 växelvis", suggested_weight_kg: 15 },
          { name: "AbMat Sit-up", detail: "20" },
        ],
      },
    ],
  },
  {
    title: "WOD #013",
    pass_number: 13,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · KB 20 · ingen hopprep",
    notes:
      "Block 4 vecka 1 – Clean. HPC 40 + FS 55 + For Time utan sit-ups.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet", detail: "Höfter / front-rack" },
          { name: "Uppvärmningsset", detail: "2 set HPC + Front Squat" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        coaching_tip: "2 reps × 6 gånger @ 40 kg. Prioritera snabb rack.",
        movements: [
          { name: "Hang Power Clean", detail: "2 × 6", suggested_weight_kg: 40 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 15–18 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 18,
        coaching_tip: "FS 50 → 55 om 50 kändes lätt.",
        movements: [
          { name: "Front Squat", detail: "3 × 5", suggested_weight_kg: 55 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 9 MIN:",
        estimated_minutes_min: 9,
        estimated_minutes_max: 9,
        timer_preset_sec: 540,
        coaching_tip: "Ingen AbMat Sit-up. Logga tid.",
        movements: [
          { name: "Power Clean", detail: "8", suggested_weight_kg: 40 },
          { name: "Goblet Squat", detail: "12", suggested_weight_kg: 20 },
          { name: "Push-up", detail: "10" },
        ],
      },
    ],
  },
  {
    title: "WOD #014",
    pass_number: 14,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · KB 20 · DB 15 · ingen hopprep",
    notes: "Block 4 vecka 2 – Snatch. DL 55. Ny: Shoulder Press + DB Thruster.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet", detail: "Overhead + höfter" },
          { name: "Uppvärmningsset", detail: "2 set HPS + Shoulder Press" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        coaching_tip: "Försök 35 kg om overhead är stabil.",
        movements: [
          { name: "Hang Power Snatch", detail: "2 × 6", suggested_weight_kg: 35 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 18 MIN",
        estimated_minutes_min: 18,
        estimated_minutes_max: 18,
        coaching_tip: "DL 55. Strict Shoulder Press = ny stimulans.",
        movements: [
          { name: "Deadlift", detail: "3 × 4", suggested_weight_kg: 55 },
          { name: "Shoulder Press", detail: "5 × 3", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        timer_preset_sec: 480,
        coaching_tip: "1 DB — C&PP växelvis (inte thruster med två hantlar). Hellre lätt än fula PS-reps.",
        movements: [
          { name: "Power Snatch", detail: "6", suggested_weight_kg: 30 },
          { name: "Dumbbell Clean & Push Press", detail: "10 växelvis (1 DB)", suggested_weight_kg: 15 },
          { name: "Kettlebell Swing", detail: "15 rysk", suggested_weight_kg: 20 },
        ],
      },
    ],
  },
  {
    title: "WOD #015",
    pass_number: 15,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · KB 20 · ingen hopprep",
    notes: "Block 4 vecka 3 – Power Clean + Thruster + SDHP AMRAP.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet", detail: "Front-rack + axlar" },
          { name: "Uppvärmningsset", detail: "2 set Power Clean + lätta Thruster" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        coaching_tip: "Power Clean från golv.",
        movements: [
          { name: "Power Clean", detail: "2 × 5", suggested_weight_kg: 40 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 15 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        coaching_tip: "Thruster: lätt vikt, jämn rytm.",
        movements: [
          { name: "Thruster", detail: "5 × 3", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "AMRAP 10 MIN · SÅ MÅNGA VARV DU HINNER:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        timer_preset_sec: 600,
        coaching_tip: "Ny: Sumo Deadlift High Pull med KB.",
        movements: [
          { name: "Thruster", detail: "6", suggested_weight_kg: 30 },
          { name: "Sumo Deadlift High Pull", detail: "10", suggested_weight_kg: 20 },
          { name: "Push-up", detail: "8" },
        ],
      },
    ],
  },
  {
    title: "WOD #016",
    pass_number: 16,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · DB 15 · ingen hopprep",
    notes: "Block 4 vecka 4 – Snatch-volym. Tätare metcon än #012, Hollow Rock istället för sit-up/DU.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip: "Ingen hopprep",
        movements: [
          { name: "Rask marsch", detail: "2 min" },
          { name: "Air Squat", detail: "10 × 2" },
          { name: "Mobilitet", detail: "Overhead + höfter" },
          { name: "Uppvärmningsset", detail: "2 set HPS + Push Press" },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 12–15 MIN",
        estimated_minutes_min: 12,
        estimated_minutes_max: 15,
        coaching_tip: "Mer volym HPS. 35 kg om möjligt.",
        movements: [
          { name: "Hang Power Snatch", detail: "2 × 8", suggested_weight_kg: 35 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · TAR CA 15–18 MIN",
        estimated_minutes_min: 15,
        estimated_minutes_max: 18,
        coaching_tip: "DL få reps @ 60. PP 42.",
        movements: [
          { name: "Deadlift", detail: "5 × 2", suggested_weight_kg: 60 },
          { name: "Push Press", detail: "5 × 3", suggested_weight_kg: 42 },
        ],
      },
      {
        kind: "metcon",
        label: "Metcon",
        format_label: "FOR TIME · 3 ROUNDS · MAX 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        timer_preset_sec: 480,
        coaching_tip: "Hollow Rock istället för sit-ups. Sikta under 5:00.",
        movements: [
          { name: "Dumbbell Snatch", detail: "8 växelvis", suggested_weight_kg: 15 },
          { name: "Dumbbell Clean & Push Press", detail: "10 växelvis", suggested_weight_kg: 15 },
          { name: "Hollow Rock", detail: "15" },
        ],
      },
    ],
  },
  {
    title: "WOD #021",
    pass_number: 21,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · ingen hopprep",
    notes:
      "Block 6 vecka 2 – Clean. Kort HPC + AMRAP med samma tema (skalat från CrossFit.com 261104: pull-ups + squat cleans → Push-up + Hang Power Clean).",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 8 MIN · FRONT-RACK",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        coaching_tip:
          "Clean-dag. Ingen hopprep. Öppna handleder och höfter innan stången blir tung.",
        movements: [
          { name: "Air Squat", detail: "10 × 2" },
          {
            name: "Walking Lunge",
            detail: "8 / ben, armar i front-rack (tomt)",
          },
          {
            name: "Tom stång",
            detail: "5 Deadlift + 5 Hang Power Clean + 5 Front Squat",
          },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 10 MIN · VILA UT:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip:
          "2 reps × 6 @ 40 (loggad bäst). Vila 90–120 sek. Snabb rack, armbågar höga.",
        movements: [
          { name: "Hang Power Clean", detail: "2 × 6", suggested_weight_kg: 40 },
        ],
      },
      {
        kind: "metcon",
        label: "WOD",
        format_label: "AMRAP 10 MIN · 8 PUSH-UP + 3 HANG POWER CLEAN:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        timer_preset_sec: 600,
        coaching_tip:
          "Push-up tröttar armarna innan clean — håll armarna långa i draget. Sikta 5+ varv. 35 kg i WOD (lättare än teknik).",
        movements: [
          { name: "Push-up", detail: "8" },
          { name: "Hang Power Clean", detail: "3", suggested_weight_kg: 35 },
        ],
      },
    ],
  },
  {
    title: "WOD #022",
    pass_number: 22,
    scheduled_date: null,
    status: "skipped",
    equipment_notes: "KB 20 · ingen hopprep",
    notes:
      "Block 6 vecka 3 – WOD-dag. Helen-struktur (CrossFit.com 261109) skalad hemma: lunge istället för löpning, Push-up istället för pull-up. Tätare än #019 (RPE 2). Hoppad över 2026-11-30 — nästa pass är #023.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · 2 VARV · ENGINE",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        coaching_tip:
          "WOD-dag. Ingen hopprep. Höj pulsen utan att trötta ut — sen 1–2 lätta set av dagens rörelser.",
        movements: [
          { name: "Rask marsch", detail: "90 sek / varv" },
          { name: "Bear Crawl", detail: "8 steg fram + 8 bak / varv" },
          { name: "Air Squat", detail: "10 / varv" },
          { name: "Inchworm + Push-up", detail: "4 / varv" },
        ],
      },
      {
        kind: "metcon",
        label: "WOD",
        format_label: "FOR TIME · 3 ROUNDS · MAX 12 MIN:",
        estimated_minutes_min: 12,
        estimated_minutes_max: 12,
        timer_preset_sec: 720,
        coaching_tip:
          "Helen-känsla: håll dig i rörelse. Lunges obrutna, KB Swing i 1–2 set, Push-up i 2 set. Logga tid. Mål under 10 min.",
        movements: [
          { name: "Walking Lunge", detail: "40 steg" },
          { name: "Kettlebell Swing", detail: "21 rysk", suggested_weight_kg: 20 },
          { name: "Push-up", detail: "12" },
        ],
      },
    ],
  },
  {
    title: "WOD #023",
    pass_number: 23,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · ingen hopprep",
    notes:
      "Block 6 vecka 4 – Snatch-skill. Overhead Squat (CrossFit.com 261107) + Hang Power Snatch. Ingen metcon — kvalitet.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 8 MIN · OVERHEAD",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        coaching_tip:
          "Snatch-dag. Ingen hopprep. Lås ut armbågarna och håll stången över mitten av foten.",
        movements: [
          { name: "Inchworm", detail: "5" },
          { name: "Good Morning", detail: "8 tom stång, snatch-grepp" },
          {
            name: "Tom stång",
            detail: "5 Hang Power Snatch + 5 Overhead Squat + 5 Sots Press",
          },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 18–20 MIN · VILA UT:",
        estimated_minutes_min: 18,
        estimated_minutes_max: 20,
        coaching_tip:
          "OHS först: 5 reps × 5 @ 20 kg, paus 1 sek i botten. Sen HPS 2 reps × 6 @ 35. Droppa vikten om overhead viker.",
        movements: [
          { name: "Overhead Squat", detail: "5 × 5", suggested_weight_kg: 20 },
          { name: "Hang Power Snatch", detail: "2 × 6", suggested_weight_kg: 35 },
        ],
      },
    ],
  },
  {
    title: "WOD #024",
    pass_number: 24,
    scheduled_date: null,
    status: "planned",
    equipment_notes: "Stång · ingen hopprep",
    notes:
      "Block 6 vecka 5 – Front Squat + fallande stege (format från CrossFit.com 261110). Samma squat/press-tema i WOD:en.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · 3 VARV · CLASSIC CF",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip:
          "Skalad CrossFit Journal-warmup. Ingen hopprep, inga sit-ups. Lugn — inte ett WOD.",
        movements: [
          { name: "Samson Stretch", detail: "15 sek / ben, varje varv" },
          { name: "Overhead Squat", detail: "10 tom stång / varv" },
          { name: "Hollow Rock", detail: "10 / varv" },
          { name: "Good Morning", detail: "10 tom stång / varv" },
          { name: "Push-up", detail: "8 / varv" },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · VILA UT:",
        estimated_minutes_min: 12,
        estimated_minutes_max: 15,
        coaching_tip:
          "Front Squat 3 reps × 4 @ 50. Prova 55 om 50 känns lätt (samma 5 kg-hopp). Vila ut.",
        movements: [
          { name: "Front Squat", detail: "3 × 4", suggested_weight_kg: 50 },
        ],
      },
      {
        kind: "metcon",
        label: "WOD",
        format_label: "FOR TIME · 5-4-3-2-1 THRUSTER · 8 PUSH-UP / ROND · MAX 10 MIN:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        timer_preset_sec: 600,
        coaching_tip:
          "Fem mini-varv: 5 Thruster + 8 Push-up, sen 4+8, 3+8, 2+8, 1+8. Samma stång @ 30. Logga tid.",
        movements: [
          { name: "Thruster", detail: "5-4-3-2-1", suggested_weight_kg: 30 },
          { name: "Push-up", detail: "8 efter varje rond" },
        ],
      },
    ],
  },
  {
    title: "WOD #025",
    pass_number: 25,
    scheduled_date: "2026-12-11",
    status: "planned",
    equipment_notes: "Stång · ingen hopprep",
    notes:
      "Block 7 vecka 1 – Clean-styrka, ingen metcon. #021 ägde 2×6 @ 40 och AMRAP:en var RPE 8, så lyftet är hela passet. 45 kg är nästa skivhopp (inga 2,5). Push Press @ 40 under loggade 42. Loggad 2026-12-07: klar på cirka 20 min, RPE 2, HPC 40 och 50.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 8 MIN · FRONT-RACK",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        coaching_tip:
          "Clean-dag. Ingen hopprep. Öppna handleder och höfter innan stången blir tung.",
        movements: [
          { name: "Air Squat", detail: "10 × 2" },
          {
            name: "Walking Lunge",
            detail: "8 / ben, armar i front-rack (tomt)",
          },
          {
            name: "Tom stång",
            detail: "5 Deadlift + 5 Hang Power Clean + 5 Front Squat",
          },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · VILA UT · INGEN KLOCKA:",
        estimated_minutes_min: 20,
        estimated_minutes_max: 25,
        coaching_tip:
          "Vila ut. Först 2 reps × 3 @ 40. Sen 2 reps × 3 @ 45 bara om 40 var snabb och armbågarna höga — annars stanna på 40. Push Press: 3 reps × 4 @ 40, lås ut.",
        movements: [
          { name: "Hang Power Clean", detail: "2 × 3", suggested_weight_kg: 40 },
          { name: "Hang Power Clean", detail: "2 × 3", suggested_weight_kg: 45 },
          { name: "Push Press", detail: "3 × 4", suggested_weight_kg: 40 },
        ],
      },
    ],
  },
  {
    title: "WOD #026",
    pass_number: 26,
    scheduled_date: "2026-12-18",
    status: "planned",
    equipment_notes: "Stång · DB 15 · ingen hopprep",
    notes:
      "Block 7 vecka 2 – WOD-dag. 12-9-6 med stigande vikt, Dumbbell Snatch växelvis med en hantel 15 kg. Loggad 2026-12-08: 5:26, RPE 3, HPC 50. För kort.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · 2 VARV · ENGINE",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        coaching_tip:
          "WOD-dag. Ingen hopprep. Höj pulsen utan att trötta ut — sen 1–2 lätta set Hang Power Clean @ 30 och några Dumbbell Snatch.",
        movements: [
          { name: "Rask marsch", detail: "90 sek / varv" },
          { name: "Bear Crawl", detail: "8 steg fram + 8 bak / varv" },
          { name: "Air Squat", detail: "10 / varv" },
          { name: "Inchworm + Push-up", detail: "4 / varv" },
        ],
      },
      {
        kind: "metcon",
        label: "WOD",
        format_label: "FOR TIME · 12-9-6 HPC · 30/35/40 KG · DB SNATCH · MAX 12 MIN:",
        estimated_minutes_min: 12,
        estimated_minutes_max: 12,
        timer_preset_sec: 720,
        coaching_tip:
          "12 Hang Power Clean @ 30 + 12 Dumbbell Snatch växelvis + 6 Push-up, sen 9 @ 35 + 9 snatch + 6 Push-up, sen 6 @ 40 + 6 snatch + 6 Push-up. En hantel, byt arm. Bryt 40 i dubblar, inte singles. Push-up i ett set. Sikta under 10 min. Logga tid.",
        movements: [
          {
            name: "Hang Power Clean",
            detail: "12 @ 30, sen 9 @ 35, sen 6 @ 40",
            suggested_weight_kg: 40,
          },
          {
            name: "Dumbbell Snatch",
            detail: "12, sen 9, sen 6 växelvis",
            suggested_weight_kg: 15,
          },
          { name: "Push-up", detail: "6 varje rond" },
        ],
      },
    ],
  },
  {
    title: "WOD #027",
    pass_number: 27,
    scheduled_date: "2026-12-25",
    status: "planned",
    equipment_notes: "Stång · ingen hopprep",
    notes:
      "Block 7 vecka 3 – Snatch. Ledprep, sedan strikt stångprep innan teknikseten. Mer set än #023 så dagen fyller runt 45 min. HPS stannar på 30. Ingen metcon.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN · OVERHEAD + LEDER",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip:
          "Snatch-dag. Ingen hopprep. Ta tid i höfter, axlar, handleder och anklar. Stångpreppen kommer sen.",
        movements: [
          {
            name: "Mobilitet",
            detail: "Höfter, axlar, handleder, anklar",
          },
          { name: "Inchworm", detail: "5" },
          { name: "Good Morning", detail: "8 tom stång, snatch-grepp" },
        ],
      },
      {
        kind: "technique",
        label: "Stångprep",
        format_label: "STÅNGPREP · STRIKT · TAR CA 10 MIN:",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip:
          "Strikt overhead innan dagens set. Lås ut armbågarna. Tom stång ska kännas långsam, inte som ett WOD.",
        movements: [
          { name: "Muscle Snatch", detail: "5, tom stång" },
          { name: "Overhead Squat", detail: "5, paus 2 sek i botten" },
          { name: "Sots Press", detail: "5, tom stång" },
          {
            name: "Hang Power Snatch",
            detail: "2 × 3",
            suggested_weight_kg: 20,
          },
        ],
      },
      {
        kind: "technique",
        label: "Teknik",
        format_label: "TEKNIK · TAR CA 18 MIN · VILA UT:",
        estimated_minutes_min: 16,
        estimated_minutes_max: 18,
        coaching_tip:
          "OHS: 3 reps × 6 @ 25, paus 1 sek i botten. Driver stången fram — tillbaka till 20. HPS: 2 reps × 6 @ 30. Vila ut mellan seten. Inte 35 idag.",
        movements: [
          { name: "Overhead Squat", detail: "3 × 6", suggested_weight_kg: 25 },
          { name: "Hang Power Snatch", detail: "2 × 6", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · VILA UT · INGEN KLOCKA:",
        estimated_minutes_min: 12,
        estimated_minutes_max: 12,
        coaching_tip:
          "Shoulder Press: 5 reps × 4 @ 30. Sista setet 35 kg bara om set 3 låser rakt. Vila ut.",
        movements: [
          { name: "Shoulder Press", detail: "5 × 4", suggested_weight_kg: 30 },
        ],
      },
    ],
  },
  {
    title: "WOD #028",
    pass_number: 28,
    scheduled_date: "2027-01-01",
    status: "planned",
    equipment_notes: "Stång · ingen hopprep",
    notes:
      "Block 7 vecka 4 – Deadlift. Strikt drag före vågorna, sedan backoff 5×3 @ 60. Ingen metcon, ingen 75. Runt 40 min.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN · HINGE",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip:
          "Deadlift-dag. Ingen hopprep. Neutral rygg. Stångpreppen kommer sen.",
        movements: [
          { name: "Good Morning", detail: "8 × 2 tom stång" },
          { name: "Air Squat", detail: "10" },
          {
            name: "Mobilitet",
            detail: "Höfter och baksida lår",
          },
        ],
      },
      {
        kind: "technique",
        label: "Stångprep",
        format_label: "STÅNGPREP · STRIKT · TAR CA 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        coaching_tip:
          "Långsamma drag innan vågen. Pausa under knät. Ryggen stannar neutral.",
        movements: [
          { name: "Deadlift", detail: "5 strikta, tom stång" },
          {
            name: "Deadlift",
            detail: "5, paus under knät",
            suggested_weight_kg: 40,
          },
          { name: "Sumo Deadlift", detail: "5, långsam", suggested_weight_kg: 40 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · 2 VÅGOR · 5-3-1 · SEN BACKOFF · VILA UT:",
        estimated_minutes_min: 22,
        estimated_minutes_max: 25,
        coaching_tip:
          "Två vågor: 5 @ 60, 3 @ 65, 1 @ 70. Vila ut. 70 ska vara ett rent singel. Sen backoff: 5 reps × 3 @ 60, kortare vila. Rundar ryggen — avbryt. Ingen 75.",
        movements: [
          {
            name: "Deadlift",
            detail: "2 vågor: 5 @ 60 · 3 @ 65 · 1 @ 70",
            suggested_weight_kg: 70,
          },
          { name: "Deadlift", detail: "5 × 3, backoff", suggested_weight_kg: 60 },
        ],
      },
    ],
  },
  {
    title: "WOD #029",
    pass_number: 29,
    scheduled_date: "2027-01-08",
    status: "planned",
    equipment_notes: "Stång · KB 20 · ingen hopprep",
    notes:
      "Block 7 vecka 5 – Front Squat efter strikt stångprep: 3×5 @ 50, sedan 3×3 @ 55. AMRAP 15 med Thruster @ 35, så klockan fyller en kvart. #026 var över på 5:26.",
    sections: [
      {
        kind: "warmup",
        label: "Warmup",
        format_label: "WARMUP · TAR CA 10 MIN · TOM STÅNG",
        estimated_minutes_min: 10,
        estimated_minutes_max: 10,
        coaching_tip:
          "Lugn. Ingen hopprep. Öppna höfter och axlar. Stångpreppen kommer sen.",
        movements: [
          { name: "Air Squat", detail: "10 × 2" },
          {
            name: "Mobilitet",
            detail: "Höfter / axlar / handleder / anklar",
          },
        ],
      },
      {
        kind: "technique",
        label: "Stångprep",
        format_label: "STÅNGPREP · STRIKT · TAR CA 8 MIN:",
        estimated_minutes_min: 8,
        estimated_minutes_max: 8,
        coaching_tip:
          "Strikt squat och press innan tripplarna. Sista raden är lätta thrusters så 35 kg inte är kallt.",
        movements: [
          {
            name: "Front Squat",
            detail: "5, paus 2 sek i botten",
            suggested_weight_kg: 30,
          },
          { name: "Shoulder Press", detail: "5 strikta", suggested_weight_kg: 30 },
          { name: "Thruster", detail: "3 × 2", suggested_weight_kg: 30 },
        ],
      },
      {
        kind: "strength",
        label: "Styrka",
        format_label: "STYRKA · VILA UT:",
        estimated_minutes_min: 16,
        estimated_minutes_max: 18,
        coaching_tip:
          "Först 3 reps × 5 @ 50, vila minst 90 sek. Sen 3 reps × 3 @ 55, vila minst 2 min. Tappar du armbågar eller djup, stanna på 50.",
        movements: [
          { name: "Front Squat", detail: "3 × 5", suggested_weight_kg: 50 },
          { name: "Front Squat", detail: "3 × 3", suggested_weight_kg: 55 },
        ],
      },
      {
        kind: "metcon",
        label: "WOD",
        format_label: "AMRAP 15 MIN · THRUSTER @ 35 · SÅ MÅNGA VARV DU HINNER:",
        estimated_minutes_min: 15,
        estimated_minutes_max: 15,
        timer_preset_sec: 900,
        coaching_tip:
          "Klockan är 15 min. Varje varv: 5 Thruster @ 35, 10 Hollow Rock, 12 KB Swing. Jämn fart. Går thrustern sönder, gå ner till 30. Logga varv.",
        movements: [
          { name: "Thruster", detail: "5", suggested_weight_kg: 35 },
          { name: "Hollow Rock", detail: "10" },
          { name: "Kettlebell Swing", detail: "12 rysk", suggested_weight_kg: 20 },
        ],
      },
    ],
  },
];
