import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city");
  const speciality = searchParams.get("speciality");

  const db = await connectDB();
  
  let query = "SELECT * FROM All_doctor WHERE 1=1";
  const values = [];

  if (city) {
    query += " AND location = ?";
    values.push(city);
  }

  if (speciality) {
    query += " AND specialty = ?";
    values.push(speciality);
  }

  const [rows] = await db.execute(query, values);

  return NextResponse.json(rows);
}
