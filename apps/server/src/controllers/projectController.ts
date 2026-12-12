import express from "express";
import { extendRequest } from "../types/extendRequest";
import {
  createProject,
  createTask,
  deleteProject,
  findProjectforUser,
  findUserProject,
  SaveEmbedNote,
  updateBoard,
  userOwnsProject,
} from "../services/projectServices";
import validateJWT from "../middleware/validationJWT";
import { validate } from "../middleware/validate";
import {
  BoardSchema,
  CreateProjectSchema,
  CreateTaskSchema,
  NoteSchema,
} from "../schemas/projectSchema";

const router = express.Router();

router.use(validateJWT);

// Every /:id route is limited to projects owned by the signed-in user.
const ownProject: express.RequestHandler = async (req: extendRequest, res, next) => {
  const owns = await userOwnsProject({ userId: req.user, id: req.params.id as string });
  if (!owns) return res.status(404).json({ error: "Project not found" });
  next();
};
router.use("/:id", ownProject);

// Express 5 forwards rejected promises to the error handler in index.ts.
router.get("/", async (req: extendRequest, res) => {
  res.json(await findUserProject({ userId: req.user }));
});

router.post("/", validate(CreateProjectSchema), async (req: extendRequest, res) => {
  res.status(201).json(await createProject({ userId: req.user, ...req.body }));
});

router.get("/:id", async (req: extendRequest, res) => {
  const id = req.params.id as string;
  res.json(await findProjectforUser({ userId: req.user, id }));
});

router.delete("/:id", async (req, res) => {
  await deleteProject(req.params.id as string);
  res.status(204).end();
});

router.post("/:id/tasks", validate(CreateTaskSchema), async (req, res) => {
  res.status(201).json(await createTask(req.params.id as string, req.body));
});

router.put("/:id/board", validate(BoardSchema), async (req, res) => {
  await updateBoard(req.params.id as string, req.body.tasks);
  res.status(204).end();
});

router.post("/:id/notes", validate(NoteSchema), async (req, res) => {
  try {
    const note = await SaveEmbedNote({
      projectId: req.params.id as string,
      note: req.body,
    });
    res.status(201).json(note);
  } catch {
    res.status(502).json({ error: "Could not save the note. Check that the AI service is running." });
  }
});

export default router;
