export async function POST() {
  return Response.json(
    {
      error: "Administrator invitations are temporarily unavailable.",
    },
    { status: 503 }
  );
}