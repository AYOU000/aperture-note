import { z } from "zod";

const status = z.enum(["TODO", "IN_PROGRESS", "DONE"]);
const priority = z.enum(["LOW", "MEDIUM", "HIGH"]);
const title = z.string().trim().min(1, { message: "Title is required" }).max(200);
const description = z.string().trim().max(2000);

export const GenerateSchema = z.object({
  userPrompt: z.string().trim().min(1, { message: "Please enter your goal" }).max(2000),
});
export const CreateProjectSchema = z.object({
  title,
  description: description.optional(),
});
export const CreateTaskSchema = z.object({
  title,
  description: description.optional(),
  status: status.optional(),
  priority: priority.optional(),
});
export const UpdateTaskSchema = CreateTaskSchema.partial();
export const BoardSchema = z.object({
  tasks: z
    .array(z.object({ id: z.string(), status, order: z.number().int().min(0) }))
    .max(500),
});
export const NoteSchema = z.object({
  content: z.string().trim().min(1, { message: "Note is empty" }).max(5000),
});
