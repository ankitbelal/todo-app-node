import express, { application } from "express";
import { isAuth } from "../middleware/auth.js";
import { AppDataSource } from "../data-source.js";
import { Todo } from "../entities/todo.js";
const router = express.Router();

router.use(isAuth);
router.get("/get-all", async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(Todo);
    const todos = await repo.find({
      where: { user: { id: req.userId } },
    });
    res.status(200).json({ message: "data fetched successfully", data: todos });
  } catch (err) {
    res
      .status(500)
      .json({ message: "something went wrong", error: err.message });
  }
});

// for inserting
router.post("/store", async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(Todo);
    const todo = repo.create({ ...req.body, user: { id: req.userId } });
    const saved = await repo.save(todo);
    if (saved)
      return res.status(201).json({ message: "record created successfully" });
    else return res.status(400).json({ message: "failed to save records" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "something went wrong", error: err.message });
  }
});

// for edit
// for inserting
router.put("/update/:id", async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(Todo);
    const todo = await repo.findOne({
      where: { id: parseInt(req.params.id) },
      relations: ["user"],
    });
    if (!todo)
      return res.status(404).json({ message: "record not found to update" });
    if (todo.user.id !== req.userId) {
      return res.status(403).json({ message: "You cannot update this record" });
    }
    repo.merge(todo, req.body);
    const saved = await repo.save(todo);
    if (saved)
      return res
        .status(201)
        .json({ message: "record updated successfully", data: saved });
    else return res.status(400).json({ message: "failed to save records" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "something went wrong", error: err.message });
  }
});

// delete
router.delete("/delete/:id", async (req, res) => {
  try {
    const repo = AppDataSource.getRepository(Todo);
    const deleted = await repo.delete({
      id: parseInt(req.params.id),
      user: { id: req.userId },
    });
    if (deleted)
      return res.status(200).json({ message: "record deleted successfully" });
    else return res.status(400).json({ message: "failed to delete records" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "something went wrong", error: err.message });
  }
});

export default router;
