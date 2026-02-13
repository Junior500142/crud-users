import { Router } from 'express';
import { userController } from '../controllers/userController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';

const router = Router();

// Todas as rotas abaixo exigem autenticação e perfil de ADMIN
router.use(authMiddleware);
router.use(roleMiddleware(['ADMIN']));

// @route   GET api/users
// @desc    Get all users
// @access  Private (Admin)
router.get('/', userController.getAll);

// @route   GET api/users/:id
// @desc    Get user by ID
// @access  Private (Admin)
router.get('/:id', userController.getById);

// @route   PATCH api/users/:id/status
// @desc    Update user status (approve, inactivate)
// @access  Private (Admin)
router.patch('/:id/status', userController.updateStatus);

// @route   PATCH api/users/:id/role
// @desc    Update user role
// @access  Private (Admin)
router.patch('/:id/role', userController.updateRole);

export default router;
