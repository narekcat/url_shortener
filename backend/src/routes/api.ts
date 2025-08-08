import { Router } from 'express';
import { UrlController } from '../controllers/urlController';

const router = Router();

// Create short URL
router.post('/urls', UrlController.createShortUrl);

// Get all URLs
router.get('/urls', UrlController.getAllUrls);

// Get URL statistics
router.get('/urls/:shortCode/stats', UrlController.getUrlStats);

// Update URL
router.put('/urls/:id', UrlController.updateUrl);

// Delete URL
router.delete('/urls/:id', UrlController.deleteUrl);

export default router;
