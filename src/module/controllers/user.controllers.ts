import type { Request, Response } from "express";
import { userServices } from "../services/user.services";

const createUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;
        const result = await userServices.createUser(name, email, password);
        res.send(result)
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const getUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.query;
        const result = await userServices.getUser(id ? Number(id) : undefined);
        res.send(result)
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const deleteUser = async (req: Request, res: Response) => {

    try {
        const { id } = req.params;
        const result = await userServices.deleteUser(Number(id));
        res.send(result)
    } catch (error) {
        console.log(error);
        res.send(error)
    }
}

const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const result = await userServices.login(email, password);
        res.send(result);
    } catch (error) {
        console.log(error);
        res.send(error);
    }
}

export const userController = { createUser, getUser, deleteUser, loginUser }