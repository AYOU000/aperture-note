import express from "express";
import { extendRequest } from "../types/extendRequest";
import { findProjectforUser, findUserProject } from "../services/projectServices";
import validateJWT from "../middleware/validationJWT";

const router = express.Router();

router.get("/", validateJWT, async (req: extendRequest, res) => {
  try {
    const userId = req.user;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const projects = await findUserProject({userId})
    return res.status(200).json(projects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", validateJWT, async (req: extendRequest, res) => {
  try {
    const userId = req.user;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const { id } = req.params;
    const project = await findProjectforUser({userId,id: id as string})
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    return res.status(200).json(project);
  } catch (error) {
    console.error("Error fetching project:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router; 
