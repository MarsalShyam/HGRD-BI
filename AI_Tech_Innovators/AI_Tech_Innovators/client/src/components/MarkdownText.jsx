import React from 'react';

/**
 * A lightweight, robust Markdown parser component for React 19.
 * Parses headers, bold text, lists, code blocks, and line breaks safely.
 */
const MarkdownText = ({ content }) => {
    if (!content) return null;

    // Split text into paragraphs/blocks
    const blocks = content.split(/\n\n+/);

    return (
        <div className="prose-custom space-y-3 text-slate-200">
            {blocks.map((block, bIdx) => {
                const trimmedBlock = block.trim();
                if (!trimmedBlock) return null;

                // 1. Headers
                if (trimmedBlock.startsWith('### ')) {
                    return <h4 key={bIdx} className="text-lg font-bold text-white mt-4 mb-2">{renderInline(trimmedBlock.slice(4))}</h4>;
                }
                if (trimmedBlock.startsWith('## ')) {
                    return <h3 key={bIdx} className="text-xl font-bold text-white mt-5 mb-2">{renderInline(trimmedBlock.slice(3))}</h3>;
                }
                if (trimmedBlock.startsWith('# ')) {
                    return <h2 key={bIdx} className="text-2xl font-bold text-white mt-6 mb-3">{renderInline(trimmedBlock.slice(2))}</h2>;
                }

                // 2. Unordered List Items
                if (trimmedBlock.startsWith('- ') || trimmedBlock.startsWith('* ')) {
                    const items = trimmedBlock.split(/\n[-*]\s+/);
                    return (
                        <ul key={bIdx} className="list-disc pl-5 space-y-1 mb-3">
                            {items.map((item, iIdx) => {
                                // Clean up the prefix on the first item if needed
                                const cleanItem = iIdx === 0 ? item.replace(/^[-*]\s+/, '') : item;
                                return <li key={iIdx} className="text-slate-300">{renderInline(cleanItem)}</li>;
                            })}
                        </ul>
                    );
                }

                // 3. Numbered List Items
                if (/^\d+\.\s+/.test(trimmedBlock)) {
                    const items = trimmedBlock.split(/\n\d+\.\s+/);
                    return (
                        <ol key={bIdx} className="list-decimal pl-5 space-y-1 mb-3">
                            {items.map((item, iIdx) => {
                                const cleanItem = iIdx === 0 ? item.replace(/^\d+\.\s+/, '') : item;
                                return <li key={iIdx} className="text-slate-300">{renderInline(cleanItem)}</li>;
                            })}
                        </ol>
                    );
                }

                // 4. Code Block
                if (trimmedBlock.startsWith('```')) {
                    const lines = trimmedBlock.split('\n');
                    const codeContent = lines.slice(1, lines.length - 1).join('\n');
                    return (
                        <pre key={bIdx} className="bg-slate-950 p-4 rounded-xl border border-white/5 overflow-x-auto my-3 text-sm font-mono text-indigo-300">
                            <code>{codeContent}</code>
                        </pre>
                    );
                }

                // 5. Standard Paragraph
                return (
                    <p key={bIdx} className="leading-relaxed whitespace-pre-line">
                        {renderInline(trimmedBlock)}
                    </p>
                );
            })}
        </div>
    );
};

// Helper function to render inline styles like bold and inline code
function renderInline(text) {
    if (!text) return '';

    // Regex to split by bold text or inline code
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

    return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={index} className="font-extrabold text-white">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('`') && part.endsWith('`')) {
            return <code key={index} className="bg-slate-800/80 px-1.5 py-0.5 rounded text-indigo-300 text-sm font-mono border border-white/5">{part.slice(1, -1)}</code>;
        }
        return part;
    });
}

export default MarkdownText;
