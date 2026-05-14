import { Router } from "express";
import { getUsers, getUser, addUser, updateUser, deleteUser } from "@/controllers/user.controller";

const router = Router();

router.get('/', getUsers)

router.get('/:id', getUser)

router.post('/', addUser)

router.patch('/:id', updateUser)

router.delete('/:id', deleteUser)

export default router;