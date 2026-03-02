import { userModel } from "../models/userModel.js";

export async function getAll (req, res){
    const users = await userModel.find({});
    res.json(users);
}

export async function updateUser (req, res) {
        const { email } = req.params;
        const update = req.body;
        const updatedUser = await userModel.updateOne({ email }, update);
        res.json(updatedUser);
    }

export async function deleteUser (req, res) {
        const { email } = req.params;
        const update = req.body;
        const updatedUser = await userModel.updateOne({ email }, update);
        res.json(updatedUser);
    }