import { NextResponse } from "next/server";

type Doc = {
  id: number;
  title: string;
  language: string;
  excerpt: string;
};

const docs: Doc[] = [
  {
    id: 1,
    title: "Title",
    language: "en",
    excerpt: "Excerpt",
  },
  {
    id: 2,
    title: "Title 2",
    language: "en",
    excerpt: "Excerpt 2",
  },
  {
    id: 3,
    title: "Title 3",
    language: "en",
    excerpt: "Excerpt 3",
  },
];

export async function GET() {
  return NextResponse.json({ docs });
}