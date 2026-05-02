import { useEffect, useRef } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';

interface QuillEditorProps {
    value: string;
    onChange: (content: string) => void;
    placeholder?: string;
    dir?: 'rtl' | 'ltr';
}

export default function QuillEditor({ value, onChange, placeholder, dir = 'rtl' }: QuillEditorProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const quillRef = useRef<Quill | null>(null);
    const isUpdatingRef = useRef(false);
    const onChangeRef = useRef(onChange);
    const dirRef = useRef(dir);

    useEffect(() => {
        onChangeRef.current = onChange;
        dirRef.current = dir;
    }, [onChange, dir]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const quill = new Quill(container, {
            theme: 'snow',
            placeholder: placeholder || 'اكتب هنا...',
            modules: {
                toolbar: [
                    [{ header: [1, 2, 3, false] }],
                    ['bold', 'italic', 'underline', 'strike'],
                    [{ list: 'ordered' }, { list: 'bullet' }],
                    [{ direction: 'rtl' }],
                    ['link', 'clean'],
                ],
            },
        });

        quillRef.current = quill;

        // Set initial content
        if (quillRef.current && value) {
            quill.root.innerHTML = value;
        }

        // Set direction
        quill.root.setAttribute('dir', dirRef.current);

        // Handle text changes
        quill.on('text-change', () => {
            if (!isUpdatingRef.current) {
                const content = quill.root.innerHTML;
                // If it's just an empty paragraph, return empty string
                if (content === '<p><br></p>') {
                    onChangeRef.current('');
                } else {
                    onChangeRef.current(content);
                }
            }
        });

        return () => {
            quillRef.current = null;
            if (container) {
                container.innerHTML = '';
            }
        };
    }, [placeholder]); // eslint-disable-line react-hooks/exhaustive-deps

    // Sync external value changes to Quill
    useEffect(() => {
        if (quillRef.current && value !== quillRef.current.root.innerHTML) {
            isUpdatingRef.current = true;
            const selection = quillRef.current.getSelection();
            quillRef.current.root.innerHTML = value || '';
            if (selection) {
                quillRef.current.setSelection(selection);
            }
            isUpdatingRef.current = false;
        }
    }, [value]);

    return (
        <div className="quill-editor-wrapper" style={{ direction: 'ltr' }}>
            <div ref={containerRef} style={{ minHeight: '150px', background: '#fff', color: '#333' }} />
        </div>
    );
}
