import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export const runtime = 'edge';
// Function to turn a Title into a URL-friendly Slug
// Example: "How to Make Money" -> "how-to-make-money"
function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Replace spaces with -
    .replace(/[^\w-]+/g, '')   // Remove all non-word chars
    .replace(/--+/g, '-');    // Replace multiple - with single -
}

export async function POST(request: Request) {
  try {
    const client = await clientPromise;
    const db = client.db("randomous"); // This is your database name
    const body = await request.json();

    const { title, content, status, publishedAt } = body;

    // 1. Basic Validation
    if (!title || !content) {
      return NextResponse.json({ error: "Title and Content are required" }, { status: 400 });
    }

    // 2. Prepare the Article Object
    const newArticle = {
      title,
      slug: slugify(title),
      content,
      status, // 'draft', 'published', or 'scheduled'
      publishedAt: new Date(publishedAt),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // 3. Save to MongoDB
    const result = await db.collection("articles").insertOne(newArticle);

    return NextResponse.json({ success: true, id: result.insertedId });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Failed to save article" }, { status: 500 });
  }
}