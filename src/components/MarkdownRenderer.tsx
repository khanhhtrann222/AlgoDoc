import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { catppuccinMocha } from '../lib/catppuccin';
import { useAppStore } from '../store';

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const isDarkMode = useAppStore(s => s.isDarkMode);

  return (
    <div className="prose w-full max-w-full">
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
              <SyntaxHighlighter
                {...props}
                style={isDarkMode ? catppuccinMocha : prism}
                language={match[1]}
                PreTag="div"
                customStyle={isDarkMode ? { margin: 0, borderRadius: 0 } : { margin: 0, borderRadius: 0, backgroundColor: '#f9f9f9', border: '1px solid #e5e7eb' }}
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code {...props} className={className}>
                {children}
              </code>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
