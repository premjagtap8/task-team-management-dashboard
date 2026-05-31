





import { tasks } from "./data";

export async function GET() {
  return Response.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();

  const newTask = {
    id: String(tasks.length + 1),
    ...body,
  };

  tasks.push(newTask);

  return Response.json({
    message: "Task added successfully",
    task: newTask,
  });
}




export async function PUT(req: Request) {
  const body = await req.json();

  const { id } = body;

  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return Response.json(
      { message: "Task not found" },
      { status: 404 }
    );
  }

  tasks[index] = {
    ...tasks[index],
    ...body,
  };

  return Response.json({
    message: "Task updated successfully",
    task: tasks[index],
  });
}