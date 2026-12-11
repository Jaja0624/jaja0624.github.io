import { useState } from 'react'
import { LexicalComposer } from '@lexical/react/LexicalComposer'
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin'
import { ContentEditable } from '@lexical/react/LexicalContentEditable'
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin'
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary'
import { $createParagraphNode, $createTextNode, $getRoot, FORMAT_TEXT_COMMAND, type TextFormatType } from 'lexical'

function initialText() {
  const marked = $createTextNode('products end to end')
  marked.toggleFormat('highlight')
  $getRoot().append(
    $createParagraphNode().append(
      $createTextNode('Welcome to my page 😊 I’m a full stack developer in Vancouver. I build '),
      marked,
      $createTextNode(', from React and TypeScript interfaces to Go backends, databases and the pipelines that ship them, with AI helping me move faster.'),
    ),
    $createParagraphNode().append(
      $createTextNode('In my free time I like to play games like Deadlock and Rocket League, listen to audiobooks and cook.'),
    ),
  )
}

function Toolbar({ onReset }: { onReset: () => void }) {
  const [editor] = useLexicalComposerContext()
  const format = (type: TextFormatType) => editor.dispatchCommand(FORMAT_TEXT_COMMAND, type)
  return (
    <div className="toolbar" role="toolbar" aria-label="Format the introduction">
      {(['bold', 'italic', 'highlight'] as const).map((type) => (
        // Keep the text selection when a button is pressed.
        <button key={type} className={type} onMouseDown={(e) => e.preventDefault()} onClick={() => format(type)}>
          {type[0].toUpperCase() + type.slice(1)}
        </button>
      ))}
      <button className="reset" onClick={onReset}>Reset</button>
    </div>
  )
}

export function IntroEditor() {
  const [version, setVersion] = useState(0)
  return (
    <LexicalComposer
      key={version}
      initialConfig={{
        namespace: 'intro',
        editorState: initialText,
        theme: { text: { bold: 'b', italic: 'i', highlight: 'hl' } },
        onError: (error: Error) => console.error(error),
      }}
    >
      <div className="editor">
        <RichTextPlugin
          contentEditable={<ContentEditable className="editable" aria-label="Introduction, editable" spellCheck={false} />}
          ErrorBoundary={LexicalErrorBoundary}
        />
        <HistoryPlugin />
        <Toolbar onReset={() => setVersion((v) => v + 1)} />
      </div>
      <p className="hint">This is a live editor built on Lexical. Select some text and try it.</p>
    </LexicalComposer>
  )
}
