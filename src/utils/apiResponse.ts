import { Response } from "express";

export const sendSuccess = (res: Response, data: unknown, status = 200) => {
    return res.status(status).json({ success: true, data })
}

export const sendError = (res: Response, message: unknown, status = 500) => {
    return res.status(status).json({ success: false, message })
}