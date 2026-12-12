import validateJWT from "../middleware/validationJWT";
import { validate } from "../middleware/validate";
import { GenerateSchema } from "../schemas/projectSchema";
import { ask_ai } from "../services/pythonClient";
import { extendRequest } from "../types/extendRequest";
import express from "express";

const router = express.Router();

router.post("/", validateJWT, validate(GenerateSchema), async (req: extendRequest, res) => {
  try {
    const response = await ask_ai({ userId: req.user, userPrompt: req.body.userPrompt });
    res.status(response.statusCode).json(response.data);
  } catch (err) {
    console.error("Error sending prompt to LLM:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
