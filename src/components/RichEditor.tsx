import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Highlight from '@tiptap/extension-highlight'
import Link from '@tiptap/extension-link'
import TextAlign from '@tiptap/extension-text-align'
import Placeholder from '@tiptap/extension-placeholder'
import { AlignCenter, AlignLeft, AlignRight, Bold, Code, Heading1, Heading2, Highlighter, Italic, Link2, List, ListOrdered, Quote, Redo2, Strikethrough, Underline as UnderlineIcon, Undo2 } from 'lucide-react'
export default function RichEditor({content,onChange,language}:{content:string;onChange:(html:string)=>void;language:string}){
 const editor=useEditor({extensions:[StarterKit,Underline,Highlight.configure({multicolor:true}),Link.configure({openOnClick:false,autolink:true}),TextAlign.configure({types:['heading','paragraph']}),Placeholder.configure({placeholder:'Start writing. Your ideas have room here…'})],content,immediatelyRender:false,onUpdate:({editor})=>onChange(editor.getHTML()),editorProps:{attributes:{class:'tiptap-content',spellcheck:'true',lang:language}}})
 if(!editor)return <div className="rich-editor-loading">Preparing your editor…</div>
 const action=(fn:()=>void)=>()=>{fn();editor.chain().focus().run()}
 return <div className="rich-editor">
  <div className="rich-toolbar">
   <button title="Paragraph" className={editor.isActive('paragraph')?'active':''} onClick={action(()=>editor.chain().focus().setParagraph().run())}>Text</button>
   <button title="Heading 1" className={editor.isActive('heading',{level:1})?'active':''} onClick={action(()=>editor.chain().focus().toggleHeading({level:1}).run())}><Heading1 size={16}/></button>
   <button title="Heading 2" className={editor.isActive('heading',{level:2})?'active':''} onClick={action(()=>editor.chain().focus().toggleHeading({level:2}).run())}><Heading2 size={16}/></button>
   <i/>
   <button title="Bold" className={editor.isActive('bold')?'active':''} onClick={action(()=>editor.chain().focus().toggleBold().run())}><Bold size={16}/></button>
   <button title="Italic" className={editor.isActive('italic')?'active':''} onClick={action(()=>editor.chain().focus().toggleItalic().run())}><Italic size={16}/></button>
   <button title="Underline" className={editor.isActive('underline')?'active':''} onClick={action(()=>editor.chain().focus().toggleUnderline().run())}><UnderlineIcon size={16}/></button>
   <button title="Strikethrough" className={editor.isActive('strike')?'active':''} onClick={action(()=>editor.chain().focus().toggleStrike().run())}><Strikethrough size={16}/></button>
   <button title="Highlight" className={editor.isActive('highlight')?'active':''} onClick={action(()=>editor.chain().focus().toggleHighlight().run())}><Highlighter size={16}/></button>
   <i/>
   <button title="Bullet list" className={editor.isActive('bulletList')?'active':''} onClick={action(()=>editor.chain().focus().toggleBulletList().run())}><List size={16}/></button>
   <button title="Numbered list" className={editor.isActive('orderedList')?'active':''} onClick={action(()=>editor.chain().focus().toggleOrderedList().run())}><ListOrdered size={16}/></button>
   <button title="Block quote" className={editor.isActive('blockquote')?'active':''} onClick={action(()=>editor.chain().focus().toggleBlockquote().run())}><Quote size={16}/></button>
   <button title="Code block" className={editor.isActive('codeBlock')?'active':''} onClick={action(()=>editor.chain().focus().toggleCodeBlock().run())}><Code size={16}/></button>
   <i/>
   <button title="Align left" onClick={action(()=>editor.chain().focus().setTextAlign('left').run())}><AlignLeft size={16}/></button>
   <button title="Align centre" onClick={action(()=>editor.chain().focus().setTextAlign('center').run())}><AlignCenter size={16}/></button>
   <button title="Align right" onClick={action(()=>editor.chain().focus().setTextAlign('right').run())}><AlignRight size={16}/></button>
   <button title="Add link" onClick={()=>{const url=window.prompt('Paste a link URL');if(url)editor.chain().focus().extendMarkRange('link').setLink({href:url}).run()}}><Link2 size={16}/></button>
   <span className="rich-toolbar-spacer"/>
   <button title="Undo" disabled={!editor.can().undo()} onClick={action(()=>editor.chain().focus().undo().run())}><Undo2 size={16}/></button>
   <button title="Redo" disabled={!editor.can().redo()} onClick={action(()=>editor.chain().focus().redo().run())}><Redo2 size={16}/></button>
  </div>
  <EditorContent editor={editor}/>
 </div>
}
