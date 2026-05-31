

import { tasks } from "../data";

type Params = Promise<{ id: string }>;

// GET task by id
export async function GET(
  req: Request,
  { params }: { params: Params }
) {
  const { id } = await params;

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return Response.json(
      { message: "Task not found" },
      { status: 404 }
    );
  }

  return Response.json(task);
}

// DELETE task by id
export async function DELETE(
  req: Request,
  { params }: { params: Params }
) {
  const { id } = await params;

  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return Response.json(
      { message: "Task not found" },
      { status: 404 }
    );
  }

  tasks.splice(index, 1);

  return Response.json({
    message: `Task with id ${id} deleted successfully`,
    tasks,
  });
}