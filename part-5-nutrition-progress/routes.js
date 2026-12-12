const {
  listNutrition,
  addNutrition,
  deleteNutrition,
  getProgressSummary,
} = require('./service');

module.exports = function createNutritionProgressRoutes(express) {
  const nutritionRouter = express.Router();
  const progressRouter = express.Router();

  nutritionRouter.get('/', (req, res, next) => {
    try {
      res.json(listNutrition());
    } catch (err) {
      next(err);
    }
  });

  nutritionRouter.post('/', (req, res, next) => {
    try {
      const created = addNutrition(req.body || {});
      res.status(201).json(created);
    } catch (err) {
      next(err);
    }
  });

  nutritionRouter.delete('/:id', (req, res, next) => {
    try {
      res.json(deleteNutrition(req.params.id));
    } catch (err) {
      next(err);
    }
  });

  progressRouter.get('/', (req, res, next) => {
    try {
      res.json(getProgressSummary());
    } catch (err) {
      next(err);
    }
  });

  return { nutritionRouter, progressRouter };
};
