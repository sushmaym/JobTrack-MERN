import express from 'express';
import {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
  getStats,
} from '../controllers/applicationController.js';

const router = express.Router();

// Register /stats before /:id so it is not treated as an ID.
router.get('/stats', getStats);

router.route('/').get(getApplications).post(createApplication);

router
  .route('/:id')
  .get(getApplicationById)
  .put(updateApplication)
  .delete(deleteApplication);

export default router;
