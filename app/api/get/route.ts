import { NextResponse }
from "next/server";

import connectDB
from "@/lib/db";

import mongoose
from "mongoose";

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

export async function GET() {

await connectDB();

const data =
await Fitclub.findOne();

return NextResponse.json(
data || {}
);
}