

import { teamMembers } from "./data";

// GET all members
export async function GET() {
  return Response.json(teamMembers);
}

// POST new member
export async function POST(req: Request) {
  const body = await req.json();

  const newMember = {
    id: String(teamMembers.length + 1),
    ...body,
  };

  teamMembers.push(newMember);

  return Response.json({
    message: "Member added successfully",
    member: newMember,
  });
}