import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Bold, Italic, Strikethrough, List, ListOrdered, Heading1, Heading2, Quote, ArrowLeft, ArrowRight, Minus } from 'lucide-react';

const WysiwygEditor = ({ value, onChange }: { value: string, onChange: (val: string) => void }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl focus:outline-none min-h-[300px] p-4',
      },
    },
  });

  React.useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  if (!editor) {
    return null;
  }

  const toggleBold = () => editor.chain().focus().toggleBold().run();
  const toggleItalic = () => editor.chain().focus().toggleItalic().run();
  const toggleStrike = () => editor.chain().focus().toggleStrike().run();
  const toggleBulletList = () => editor.chain().focus().toggleBulletList().run();
  const toggleOrderedList = () => editor.chain().focus().toggleOrderedList().run();
  const toggleBlockquote = () => editor.chain().focus().toggleBlockquote().run();
  const toggleH1 = () => editor.chain().focus().toggleHeading({ level: 1 }).run();
  const toggleH2 = () => editor.chain().focus().toggleHeading({ level: 2 }).run();
  const setHorizontalRule = () => editor.chain().focus().setHorizontalRule().run();
  const undo = () => editor.chain().focus().undo().run();
  const redo = () => editor.chain().focus().redo().run();

  const btnClass = "p-2 rounded hover:bg-gray-200 transition-colors cursor-pointer text-gray-700";
  const activeBtnClass = "bg-gray-200 text-kw-primary";

  return (
    <div className="border rounded-md shadow-sm overflow-hidden bg-white">
      <div className="flex flex-wrap items-center gap-1 p-2 border-b bg-gray-50">
        <button type="button" onClick={toggleBold} className={`${btnClass} ${editor.isActive('bold') ? activeBtnClass : ''}`} title="Pogrubienie"><Bold size={18} /></button>
        <button type="button" onClick={toggleItalic} className={`${btnClass} ${editor.isActive('italic') ? activeBtnClass : ''}`} title="Kursywa"><Italic size={18} /></button>
        <button type="button" onClick={toggleStrike} className={`${btnClass} ${editor.isActive('strike') ? activeBtnClass : ''}`} title="Przekreślenie"><Strikethrough size={18} /></button>
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <button type="button" onClick={toggleH1} className={`${btnClass} ${editor.isActive('heading', { level: 1 }) ? activeBtnClass : ''}`} title="Nagłówek 1"><Heading1 size={18} /></button>
        <button type="button" onClick={toggleH2} className={`${btnClass} ${editor.isActive('heading', { level: 2 }) ? activeBtnClass : ''}`} title="Nagłówek 2"><Heading2 size={18} /></button>
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <button type="button" onClick={toggleBulletList} className={`${btnClass} ${editor.isActive('bulletList') ? activeBtnClass : ''}`} title="Lista punktowa"><List size={18} /></button>
        <button type="button" onClick={toggleOrderedList} className={`${btnClass} ${editor.isActive('orderedList') ? activeBtnClass : ''}`} title="Lista numerowana"><ListOrdered size={18} /></button>
        <button type="button" onClick={toggleBlockquote} className={`${btnClass} ${editor.isActive('blockquote') ? activeBtnClass : ''}`} title="Cytat"><Quote size={18} /></button>
        <button type="button" onClick={setHorizontalRule} className={btnClass} title="Linia pozioma"><Minus size={18} /></button>
        <div className="w-px h-6 bg-gray-300 mx-1"></div>
        <button type="button" onClick={undo} className={btnClass} title="Cofnij" disabled={!editor.can().undo()}><ArrowLeft size={18} /></button>
        <button type="button" onClick={redo} className={btnClass} title="Ponów" disabled={!editor.can().redo()}><ArrowRight size={18} /></button>
      </div>
      <EditorContent editor={editor} className="cursor-text" />
    </div>
  );
};

export default WysiwygEditor;
