import { useEffect, useState } from 'react'
import { FaAlignCenter, FaAlignJustify, FaAlignLeft, FaAlignRight, FaRotateLeft, FaRotateRight } from 'react-icons/fa6'
import { $getSelectionStyleValueForProperty, $patchStyleText } from '@lexical/selection'
import { LexicalComposer } from '@lexical/react/LexicalComposer'
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin'
import { ContentEditable } from '@lexical/react/LexicalContentEditable'
import { createEmptyHistoryState, HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin'
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary'
import {
  $createParagraphNode, $createTextNode, $getRoot, $getSelection, $isElementNode, $isRangeSelection,
  CAN_REDO_COMMAND, CAN_UNDO_COMMAND, COMMAND_PRIORITY_LOW, FORMAT_ELEMENT_COMMAND, FORMAT_TEXT_COMMAND,
  REDO_COMMAND, UNDO_COMMAND, type TextFormatType,
} from 'lexical'
import { FlyingCar } from './FlyingCar'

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

const fonts = [
  { label: 'Sans', value: '' },
  { label: 'Display', value: "'Bricolage Grotesque Variable', sans-serif" },
  { label: 'Serif', value: 'Georgia, serif' },
  { label: 'Mono', value: 'ui-monospace, Menlo, Consolas, monospace' },
]

const alignments = [
  { value: 'left', Icon: FaAlignLeft },
  { value: 'center', Icon: FaAlignCenter },
  { value: 'right', Icon: FaAlignRight },
  { value: 'justify', Icon: FaAlignJustify },
] as const

// Keep the text selection when a button is pressed.
const keepSelection = (e: { preventDefault: () => void }) => e.preventDefault()

function Toolbar({ onReset }: { onReset: () => void }) {
  const [editor] = useLexicalComposerContext()
  const [canUndo, setCanUndo] = useState(false)
  const [canRedo, setCanRedo] = useState(false)
  const [font, setFont] = useState('')
  const format = (type: TextFormatType) => editor.dispatchCommand(FORMAT_TEXT_COMMAND, type)

  useEffect(() => {
    const offUndo = editor.registerCommand(CAN_UNDO_COMMAND, (can) => (setCanUndo(can), false), COMMAND_PRIORITY_LOW)
    const offRedo = editor.registerCommand(CAN_REDO_COMMAND, (can) => (setCanRedo(can), false), COMMAND_PRIORITY_LOW)
    // Show the font of whatever is selected
    const offUpdate = editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const selection = $getSelection()
        if ($isRangeSelection(selection)) setFont($getSelectionStyleValueForProperty(selection, 'font-family', ''))
      })
    })
    return () => {
      offUndo()
      offRedo()
      offUpdate()
    }
  }, [editor])

  // With text selected, change that text. Otherwise change the whole introduction.
  const changeFont = (value: string) => {
    setFont(value)
    editor.update(() => {
      const selection = $getSelection()
      if ($isRangeSelection(selection) && !selection.isCollapsed()) $patchStyleText(selection, { 'font-family': value || null })
      else $getRoot().getAllTextNodes().forEach((node) => node.setStyle(value ? `font-family: ${value}` : ''))
    })
  }

  // With a cursor in the text, align that paragraph. Otherwise align them all.
  const align = (value: (typeof alignments)[number]['value']) => {
    if (editor.getEditorState().read(() => $isRangeSelection($getSelection()))) {
      editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, value)
    } else {
      editor.update(() => $getRoot().getChildren().forEach((node) => $isElementNode(node) && node.setFormat(value)))
    }
  }

  return (
    <div className="toolbar" role="toolbar" aria-label="Format the introduction">
      <div>
        <button aria-label="Undo" title="Undo" disabled={!canUndo} onMouseDown={keepSelection} onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}>
          <FaRotateLeft aria-hidden="true" />
        </button>
        <button aria-label="Redo" title="Redo" disabled={!canRedo} onMouseDown={keepSelection} onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}>
          <FaRotateRight aria-hidden="true" />
        </button>
      </div>
      <select aria-label="Font" value={font} onChange={(e) => changeFont(e.target.value)}>
        {fonts.map((f) => <option key={f.label} value={f.value}>{f.label}</option>)}
      </select>
      <div>
        {(['bold', 'italic', 'highlight'] as const).map((type) => (
          <button key={type} className={type} onMouseDown={keepSelection} onClick={() => format(type)}>
            {type[0].toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
      <div>
        {alignments.map(({ value, Icon }) => (
          <button key={value} aria-label={`Align ${value}`} title={`Align ${value}`} onMouseDown={keepSelection} onClick={() => align(value)}>
            <Icon aria-hidden="true" />
          </button>
        ))}
      </div>
      <button className="reset" onClick={onReset}>Reset</button>
    </div>
  )
}

// Start the history from the introduction as written, so even the first change can be undone
function History() {
  const [editor] = useLexicalComposerContext()
  const [history] = useState(createEmptyHistoryState)
  useEffect(() => {
    // onUpdate runs once the introduction is in the editor
    editor.update(() => {}, { onUpdate: () => { history.current ??= { editor, editorState: editor.getEditorState() } } })
  }, [editor, history])
  return <HistoryPlugin externalHistoryState={history} />
}

export function IntroEditor() {
  const [version, setVersion] = useState(0)
  return (
    <div className="intro">
      <FlyingCar />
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
          <History />
          <Toolbar onReset={() => setVersion((v) => v + 1)} />
        </div>
        <p className="hint">This is a live editor built on Lexical. Select some text and try it.</p>
      </LexicalComposer>
    </div>
  )
}
