import express from "express";
import validateJWT from "../middleware/validationJWT";
import { validate } from "../middleware/validate";
import { UpdateTaskSchema } from "../schemas/projectSchema";
import { deleteTask, updateTask } from "../services/projectServices";
import { extendRequest } from "../types/extendRequest";

const router = express.Router();

router.use(validateJWT);

router.patch("/:id", validate(UpdateTaskSchema), async (req: extendRequest, res) => {
  const task = await updateTask(req.user, req.params.id as string, req.body);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

router.delete("/:id", async (req: extendRequest, res) => {
  const deleted = await deleteTask(req.user, req.params.id as string);
  if (!deleted) return res.status(404).json({ error: "Task not found" });
  res.status(204).end();
});

export default router;
