import { connectDB } from "@/LIB/mongodb";
import User from "@/models/user";

export async function POST(req) {
  const body = await req.json();
  await connectDB();

  await User.create(body);

  return Response.json({ success: true });
}