const { listWorkouts, addWorkout, deleteWorkout } = require('./service');

module.exports = function createWorkoutRouter(express) {
  const router = express.Router();

  router.get('/', (req, res, next) => {
    try {
      res.json(listWorkouts());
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

  router.delete('/:id', (req, res, next) => {
    try {
      res.json(deleteWorkout(req.params.id));
    } catch (err) {
      next(err);
    }
  });

  return router;
};
