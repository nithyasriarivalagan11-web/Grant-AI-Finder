import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface MarkdownPreviewProps extends HTMLAttributes<HTMLDivElement> {
  content: string;
}

export function MarkdownPreview({ content, className, ...props }: MarkdownPreviewProps) {
  // A simple markdown renderer to avoid extra dependencies,
  // mapping bold, italics, headers, lists, and paragraphs.
  // In a real production app we'd use react-markdown.

  const createMarkup = (text: string) => {
    let html = text
      // Headers
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      // Bold
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/gim, '<em>$1</em>')
      // Bullet lists
      .replace(/^\s*\- (.*$)/gim, '<ul><li>$1</li></ul>')
      // Numbered lists
      .replace(/^\s*[0-9]+\. (.*$)/gim, '<ol><li>$1</li></ol>')
      // Merge consecutive lists
      .replace(/<\/ul>\n<ul>/gim, '')
      .replace(/<\/ol>\n<ol>/gim, '')
      // Paragraphs
      .replace(/^(?!<[a-z]+>)(.*$)/gim, '<p>$1</p>')
      // Empty lines
      .replace(/<p><\/p>/gim, '');

    return { __html: html };
  };

  return (
    <div 
      className={cn(
        "prose prose-slate max-w-none prose-headings:font-serif prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-p:leading-relaxed",
        "prose-a:text-primary hover:prose-a:text-primary/80",
        "prose-strong:text-foreground prose-strong:font-semibold",
        "prose-li:marker:text-muted-foreground",
        className
      )}
      dangerouslySetInnerHTML={createMarkup(content)}
      {...props}
    />
  );
}
