import { NextResponse } from "next/server";

export async function POST() {
  try {
    const response:NextResponse = NextResponse.json(
      { message: "Logout successful" },
      { status: 200 }
    );

    response.cookies.delete("token");

    return response;
  } catch (error) {
    return NextResponse.json(
      { error: (error instanceof Error ? error.message : undefined) },
      { status: 500 }
    );
  }
}