const {
  listWorkouts,
  addWorkout,
  updateWorkout,
  deleteWorkout,
  getWorkoutStats,
} = require('./service');

module.exports = function createWorkoutRouter(express) {
  const router = express.Router();

  // Filterable listing: /api/workouts?type=Running&from=2026-04-01&to=2026-04-30
  router.get('/', (req, res, next) => {
    try {
      res.json(listWorkouts(req.query || {}));
    } catch (err) {
      next(err);
    }
  });

  router.get('/stats', (req, res, next) => {
    try {
      res.json(getWorkoutStats());
    } catch (err) {
      next(err);
    }
  });

  router.post('/', (req, res, next) => {
    try {
      const created = addWorkout(req.body || {});
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  });

  router.put('/:id', (req, res, next) => {
    try {
      res.json(updateWorkout(req.params.id, req.body || {}));
    } catch (err) {
      next(err);
    }
  });

  router.delete('/:id', (req, res, next) => {
    try {
      res.json(deleteWorkout(req.params.id));
    } catch (err) {
      next(err);
    }
  });

  return router;
};
