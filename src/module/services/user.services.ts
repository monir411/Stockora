import { prisma } from "../../lib/prisma";

const createUser = async (name: string, email: string, password: string) => {

    try {
        const user = {
            name,
            email,
            password
        }
        const result = await prisma.user.create({ data: user })
        return result;
    } catch (error) {
        return error;
    }
}

const getUser = async (id?: number) => {
    try {
        if (id) {
            const result = await prisma.user.findUnique({
                where: { id }
            })
            return result;
        }
        const result = await prisma.user.findMany()
        return result;
    } catch (error) {
        return error;
    }
}

const deleteUser = async (id: number) => {
    try {
        const result = await prisma.user.delete({
            where: { id }
        })
        return result;
    } catch (error) {
        return error;
    }
}

const login = async (email: string, password: string) => {
    try {
        const user = await prisma.user.findUnique({
            where: { email }
        })

        if (!user) {
            throw new Error("User not found");
        }

        if (user.password !== password) {
            throw new Error("Invalid password");
        }

        return user;
    } catch (error) {
        return error;
    }
}

export const userServices = { createUser, getUser, deleteUser, login }