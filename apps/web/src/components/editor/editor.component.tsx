import { TextStyleKit } from '@tiptap/extension-text-style';
import { EditorProvider } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { memo } from 'react';

const EXTENSIONS = [TextStyleKit, StarterKit];

export interface EditorProps {
  value: string;
}

export const Editor: React.FC<EditorProps> = memo(({ value }) => {
  return (
    <EditorProvider
      extensions={EXTENSIONS}
      content={value}
      onUpdate={(x) => console.log(JSON.stringify(x.editor.getJSON()))}
    ></EditorProvider>
  );
});
