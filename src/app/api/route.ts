import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ 
    message: "AI Builder API",
    version: "1.0.0",
    endpoints: {
      auth: "Clerk Authentication (see /sign-in)",
      projects: "/api/projects",
      generate: "/api/generate",
      deploy: "/api/deploy",
      user: "/api/user",
      plans: "/api/plans"
    }
  });
}
