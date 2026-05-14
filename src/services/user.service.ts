import { users } from "@/data/users"
import { User } from "@/types/user.types";

let nextId = users.length + 1;

export const getAllUsers = () => {
    return users;
}

export const getUserById = (id: number) => {
    const user = users.find(user => user.id === +id)
    return user;
}

export const addNewUser = (name: string, email: string, age: number) => {
    const newUser = { id: nextId++, name, email, age };

    users.push(newUser);
    return newUser;
}

export const changeUser = (id: number, data: Partial<User>) => {
    const userIndexToChange = users.findIndex(user => user.id === id)

    if(userIndexToChange === -1) return null;

    users[userIndexToChange] = {...users[userIndexToChange], ...data}

    return users[userIndexToChange];
}

export const deleteUserById = (id: number) => {
    const userIndexToDelete = users.findIndex(user => user.id === id)

    if(userIndexToDelete === -1) return null;

    const deleted = users[userIndexToDelete];

    users.splice(userIndexToDelete, 1);
    
    return deleted;
}