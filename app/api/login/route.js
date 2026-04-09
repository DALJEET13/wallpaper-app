import { connectDB } from "@/LIB/mongodb";
import User from "@/models/user";

export async function POST(req) {
  const body = await req.json();
  await connectDB();

  const user = await User.findOne(body);

  if (!user) return Response.json({ success: false });

  return Response.json({ success: true });
}