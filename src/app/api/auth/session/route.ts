import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_MARKER, getCurrentUser, setAuthMarker } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  // Pose le repère pour les sessions ouvertes avant son existence ; le retire quand la session n'est plus valable.
  const marked = !!cookies().get(AUTH_MARKER);
  if (user && !marked) setAuthMarker(user.role);
  if (!user && marked) cookies().delete(AUTH_MARKER);
  return NextResponse.json({
    authenticated: !!user,
    userId: user?.id ?? null,
    role: user?.role ?? null
  });
}

