import { prisma } from "../lib/prisma";
import { api } from "../utils/apiCall";
import { createProject, SaveEmbedNote } from "./projectServices";

export const checkAgentStatus = async () => {
  try {
    const response = await api.get("/health", { timeout: 3000 });
    console.log("🤖 AI Agent Status:", response.data.status);
    return true;
  } catch (error) {
    console.error("⚠️ AI Agent is DOWN or unreachable.");
    return false;
  }
};
interface ask_ai_parms {
  userId: string;
  userPrompt: string;
}
export const ask_ai = async ({ userId, userPrompt }: ask_ai_parms) => {
  if (!userId || !userPrompt.trim()) {
    return { data: { message: "Please enter your goal" }, statusCode: 400 };
  }
  const isFirstProject = await hasNoProjects({ userId });
  try {
    const response = await api.post("/ai/generate", {
      userid: userId,
      prompt: userPrompt,
      skip_similarity: isFirstProject,
    });
    const projectData = response.data;
    const project = await createProject({
      userId,
      title: projectData.project.main_goal,
      description: projectData.project.summary,
      tasks: projectData.project.tasks,
    });
    // The roadmap is already saved; a failed memory note should not fail the request.
    try {
      await SaveEmbedNote({ projectId: project.id, note: projectData.note });
    } catch {
      console.warn(`Project ${project.id} saved without a memory note.`);
    }
    return { data: project, statusCode: 201 };
  } catch (error: any) {
    console.error("Generation failed:", error.response?.data ?? error.message);
    return {
      data: { message: "Could not generate a roadmap. Check that the AI service is running, then try again." },
      statusCode: 502,
    };
  }
};
const hasNoProjects = async ({ userId }: { userId: string }): Promise<boolean> => {
  const count = await prisma.project.count({ where: { userId } });
  return count === 0;
};
