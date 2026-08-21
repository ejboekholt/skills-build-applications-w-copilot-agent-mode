import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { Activity, Leaderboard, Team, User, Workout } from '../models.js';

async function seedDatabase(): Promise<void> {
  try {
    await connectDatabase();

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.create([
      {
        username: 'alex_runner',
        email: 'alex.runner@mergington.edu',
        profile: 'Distance runner focused on improving endurance.',
      },
      {
        username: 'jordan_lifts',
        email: 'jordan.lifts@mergington.edu',
        profile: 'Strength training enthusiast and team motivator.',
      },
      {
        username: 'sam_active',
        email: 'sam.active@mergington.edu',
        profile: 'Enjoys a balanced mix of cardio and mobility workouts.',
      },
    ]);

    await Team.create([
      {
        name: 'Octo Runners',
        description: 'A team for students who enjoy running and walking.',
        members: [users[0]._id, users[2]._id],
      },
      {
        name: 'Strength Squad',
        description: 'Building strength together, one workout at a time.',
        members: [users[1]._id],
      },
    ]);

    await Activity.create([
      {
        user: users[0]._id,
        type: 'running',
        durationMinutes: 35,
        points: 70,
        completedAt: new Date('2026-08-18T16:00:00Z'),
      },
      {
        user: users[1]._id,
        type: 'strength training',
        durationMinutes: 45,
        points: 90,
        completedAt: new Date('2026-08-19T16:30:00Z'),
      },
      {
        user: users[2]._id,
        type: 'walking',
        durationMinutes: 30,
        points: 45,
        completedAt: new Date('2026-08-20T17:00:00Z'),
      },
    ]);

    await Leaderboard.create([
      { user: users[0]._id, points: 70, rank: 2 },
      { user: users[1]._id, points: 90, rank: 1 },
      { user: users[2]._id, points: 45, rank: 3 },
    ]);

    await Workout.create([
      {
        title: 'Beginner Cardio Builder',
        description: 'A low-impact workout to build a consistent cardio habit.',
        level: 'beginner',
        exercises: ['5-minute warm-up walk', '20-minute brisk walk', '5-minute cool-down'],
      },
      {
        title: 'Full-Body Strength Circuit',
        description: 'A balanced circuit using bodyweight movements.',
        level: 'intermediate',
        exercises: ['Squats', 'Push-ups', 'Reverse lunges', 'Plank'],
      },
      {
        title: 'Runner Mobility Reset',
        description: 'Mobility work to support recovery after running.',
        level: 'all levels',
        exercises: ['Worlds greatest stretch', 'Hip flexor stretch', 'Calf stretch'],
      },
    ]);

    console.log('Database seeding complete: 3 users, 2 teams, 3 activities, 3 leaderboard entries, and 3 workouts');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}

await seedDatabase();
