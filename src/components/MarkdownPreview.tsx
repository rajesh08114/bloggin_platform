"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownPreviewProps {
  content: string;
}

export default function MarkdownPreview({ content }: MarkdownPreviewProps) {
  return (
    <div className="prose dark:prose-invert max-w-none bg-gray-50 dark:bg-gray-900 p-4 rounded border">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content || "_Start typing markdown to preview here..._"}
      </ReactMarkdown>
    </div>
  );
}
