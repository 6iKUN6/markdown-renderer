import React, { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { materialDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Plugin } from './Plugin';
import { PluginManager } from './PluginManager';
import mermaid from 'mermaid';

interface MarkdownRendererProps {
  markdown: string;
  plugins?: Plugin[];
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ markdown, plugins = [] }) => {
  const pluginManager = new PluginManager(plugins);
  const processedMarkdown = pluginManager.applyPlugins(markdown);

  useEffect(() => {
    mermaid.initialize({ startOnLoad: false });
    try {
      mermaid.run();
    } catch (e) {
      console.error(e);
    }
  }, [processedMarkdown]);

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ node, className, children, ...props }: any) {
          const match = /language-(\w+)/.exec(className || '');
          const language = match ? match[1] : '';

          if (language === 'mermaid') {
            return <div className="mermaid">{String(children)}</div>;
          }

          return match ? (
            <div style={{ position: 'relative' }}>
              <SyntaxHighlighter
                style={materialDark as any}
                language={language}
                PreTag="div"
                {...props}
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
              <button
                style={{ position: 'absolute', top: 5, right: 5 }}
                onClick={() => navigator.clipboard.writeText(String(children))}
              >
                Copy
              </button>
            </div>
          ) : (
            <code className={className} {...props}>
              {children}
            </code>
          );
        },
      }}
    >
      {processedMarkdown}
    </ReactMarkdown>
  );
};

export default MarkdownRenderer;
