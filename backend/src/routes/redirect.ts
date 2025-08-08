import { Router } from 'express';
import { UrlController } from '../controllers/urlController';

const router = Router();

// Redirect route - this handles /:shortCode
router.get('/:shortCode', UrlController.redirectToOriginal);

export default router;
