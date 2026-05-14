import { Request, Response } from "express"
import { getAllUsers, getUserById, addNewUser, changeUser, deleteUserById } from "@/services/user.service"
import { sendSuccess, sendError } from "@/utils/apiResponse";

export const getUsers = (req: Request, res: Response) => {
    try {
        const users = getAllUsers();

        sendSuccess(res, users)
    } catch (error) {
        const err = error as Error
        sendError(res, err.message)
    }
}

export const getUser = (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const user = getUserById(+id)

        sendSuccess(res, user)
    } catch (error) {
        const err = error as Error
        sendError(res, err.message)
    }
}

export const addUser = (req: Request, res: Response) => {
    try {
        const { name, email, age } = req.body;

        const newUser = addNewUser(name, email, age);
        sendSuccess(res, newUser)
    } catch (error) {
        const err = error as Error;
        sendError(res, err.message)
    }
}

export const updateUser = (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const changedUser = changeUser(+id, req.body);
        sendSuccess(res, changedUser)
    } catch (error) {
        const err = error as Error;
        sendError(res, err.message)
    }
}

export const deleteUser = (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const removedUser = deleteUserById(+id);

        res.status(200).json({ deleted: true, message: removedUser })
    } catch (error) {
        const err = error as Error;
        res.status(500).json({ deleted: false, message: err.message })
    }
}