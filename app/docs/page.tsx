"use client";
import { useEffect, useState } from "react";
import Form from "../components/Form";

export default function Page() {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    async function getDocs() {
      const response = await fetch("/api/docs");

      if (!response.ok) {
        console.error("Failed to fetch docs", response.status);
        setDocs([]);
        return;
      }

      let data;
      try {
        data = await response.json();
      } catch (err) {
        console.error("Failed to parse /api/docs JSON", err);
        setDocs([]);
        return;
      }

      setDocs(data?.docs ?? []);
    }
    getDocs();
  }, []);

  return (
    <div className="px-5 py-4">
      <h2 className="mb-3">Doc List:</h2>
      <ul className="flex flex-col gap-3">
        {docs.map(({ id, title, language, excerpt }) => (
          <li key={id} className="border-2 border-white rounded-2xl px-3 py-2">
            <h3>{title}</h3>
            <span>{language}</span>
            <p>{excerpt}</p>
          </li>
        ))}
      </ul>
      <Form />
    </div>
  );
}
