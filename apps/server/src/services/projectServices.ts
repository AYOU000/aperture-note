import { api } from "../utils/apiCall";
import { prisma } from "../lib/prisma";
import { TaskStatus, Priority } from "@prisma/client"; 
import pgvector from 'pgvector';

interface createProjectParams {
  userId: string;
  title: string;
  description?: string;
  tasks?: any[];
}
// Project and tasks are written in one statement, so a failure leaves nothing half-saved.
export const createProject = async ({ userId, title, description, tasks = [] }: createProjectParams) => {
  return prisma.project.create({
    data: {
      title,
      description,
      userId,
      tasks: {
        create: tasks.map((task) => ({
          title: task.title,
          description: task.description,
          order: task.order,
          status: (task.status as TaskStatus) ?? TaskStatus.TODO,
          priority: (task.priority as Priority) ?? Priority.MEDIUM,
        })),
      },
    },
  });
};
interface embednotePrams
{
  projectId: string;
  note: {
    content: string;
  };
}

export const SaveEmbedNote = async ({projectId,note}:embednotePrams) =>
{
  const content = note.content;
  if(!projectId || !note)
  {
    return { data: { message: "Project ID or note content is not provided"}, statusCode: 400 };
  }
  try
  {
    const response = await api.post("/embed/notes", {
      content: content
    });
    const embeddingVector = response.data.embedding;
    const newNote = await prisma.$queryRaw`
    INSERT INTO "Note" ("id", "content", "projectId", "embedding", "createdAt", "updatedAt")
    VALUES (
    gen_random_uuid(), 
    ${content}, 
    ${projectId}, 
    ${pgvector.toSql(embeddingVector)}::vector,
    CURRENT_TIMESTAMP,                          
    CURRENT_TIMESTAMP   
    )
     RETURNING "id", "content", "projectId", "createdAt", "updatedAt";
     `;
    return newNote;
    }
  catch (error) {
    console.error("❌ EmbedNote error:", JSON.stringify(error, null, 2)); 
    throw error;
  }

}
interface findUserProjectprams
{
  userId: string
}
export const findUserProject = async ({userId}:findUserProjectprams) =>
{ 
  return prisma.project.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { tasks: { select: { status: true } } },
  });
} 
interface findProjectforUserPrams
{
    userId: string
    id: string
}
export const findProjectforUser = async ({userId,id}:findProjectforUserPrams) =>
{
  return prisma.project.findFirst({
      where: { id, userId },
      include: {
        tasks: {
          orderBy: { order: "asc" },
        },
        notes: {
          orderBy: { createdAt: "desc" },
        },
      },
    });
}

export const userOwnsProject = async ({ userId, id }: findProjectforUserPrams) => {
  return (await prisma.project.count({ where: { id, userId } })) > 0;
};

export const deleteProject = async (projectId: string) => {
  await prisma.$transaction([
    prisma.task.deleteMany({ where: { projectId } }),
    prisma.note.deleteMany({ where: { projectId } }),
    prisma.project.delete({ where: { id: projectId } }),
  ]);
};

interface TaskInput {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
}

export const createTask = async (projectId: string, data: TaskInput & { title: string }) => {
  const last = await prisma.task.aggregate({ where: { projectId }, _max: { order: true } });
  return prisma.task.create({
    data: { ...data, projectId, order: (last._max.order ?? -1) + 1 },
  });
};

export const updateTask = async (userId: string, id: string, data: TaskInput) => {
  const owned = await prisma.task.count({ where: { id, project: { userId } } });
  if (!owned) return null;
  return prisma.task.update({ where: { id }, data });
};

export const deleteTask = async (userId: string, id: string) => {
  const { count } = await prisma.task.deleteMany({ where: { id, project: { userId } } });
  return count > 0;
};

export const updateBoard = async (
  projectId: string,
  tasks: { id: string; status: TaskStatus; order: number }[],
) => {
  // updateMany + projectId ignores ids that belong to another project.
  await prisma.$transaction(
    tasks.map(({ id, status, order }) =>
      prisma.task.updateMany({ where: { id, projectId }, data: { status, order } }),
    ),
  );
};
