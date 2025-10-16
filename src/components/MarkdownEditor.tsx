"use client";

import dynamic from "next/dynamic";
import "easymde/dist/easymde.min.css"; // styles for the editor


const SimpleMDE = dynamic(() => import("react-simplemde-editor"), { ssr: false });

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  return <SimpleMDE  value={value} onChange={onChange} />;
}
