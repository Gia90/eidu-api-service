// @TODO: fetch data from real DB

type Progress = {
  user_id: number;
  course_id: number;
  score: number;
  completed_at: string;
  ai_recommendations: number[]; // IDs of the sugested courses, based on student specific analytics
};

// Mocked DB table
const progressTable = new Map<string, Progress>([
  [
    "1-12345",
    {
      user_id: 1,
      course_id: 12345,
      score: 85,
      completed_at: "2026-01-13T20:00:00Z",
      ai_recommendations: [67890],
    },
  ],
  [
    "1-67890",
    {
      user_id: 1,
      course_id: 67890,
      score: 15,
      completed_at: "2026-01-12T20:00:00Z",
      ai_recommendations: [12345],
    },
  ],
]);

// Fetch user progress from DB
const fetchUserProgress = (userId: number, courseIds?: number[]) => {
  return [...progressTable.values()].filter((p) =>
    p.user_id === userId && courseIds?.length
      ? courseIds?.includes(p.course_id)
      : true,
  );
};

// Update user progress in DB
const updateUserProgress = (userId: number, progress: Progress[]) => {
  const progressUpdateMap = new Map<string, Progress>(
    progress.map((p) => [`${p.user_id}-${p.course_id}`, p]),
  );
  progressUpdateMap.forEach((value, key) => progressTable.set(key, value));
  return [...progressTable.values()];
};

export { fetchUserProgress, updateUserProgress };
