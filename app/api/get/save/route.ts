import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import mongoose from "mongoose";

const FitclubSchema =
  new mongoose.Schema({
    products: Array,
    hero: Object,
    categories: Object,
  });

const Fitclub =
  mongoose.models.Fitclub ||
  mongoose.model(
    "Fitclub",
    FitclubSchema
  );

export async function POST(
  req: Request
) {
  try {
    await connectDB();

    const body =
      await req.json();

    const existing =
      await Fitclub.findOne();

    if (existing) {
      existing.products =
        body.products;

      existing.hero =
        body.hero;

      existing.categories =
        body.categories;

      await existing.save();
    } else {
      await Fitclub.create(
        body
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      error:
        "Database save failed",
    });
  }
}
