import { Router, Request, Response } from 'express';
import { catalogService } from '../services/catalog.service';
import { ItemSchema } from '../utils/validators';

const router = Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.get('/api/items', (req, res) => {
  const { tag, isActive } = req.query;
  const filter = {
    tag: tag as string | undefined,
    isActive: isActive === 'true' ? true : isActive === 'false' ? false : undefined,
  };
  res.json(catalogService.findAll(filter));
});

router.get('/api/items/:id', (req, res) => {
  const item = catalogService.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

router.post('/api/items', (req, res) => {
  const result = ItemSchema.safeParse(req.body);
  if (!result.success) return res.status(400).json(result.error);
  res.status(201).json(catalogService.create(result.data));
});

router.patch('/api/items/:id', (req, res) => {
  const item = catalogService.update(req.params.id, req.body);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

router.delete('/api/items/:id', (req, res) => {
  if (!catalogService.delete(req.params.id)) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});

export default router;
