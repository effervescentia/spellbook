import type { Document as DocumentType } from '@spellbook/api';
import { routes } from '@web/app/app.router';
import { client } from '@web/client';
import { Editor } from '@web/components/editor/editor.component';
import useSWR from 'swr';

let counter = 0;

export interface DocumentProps {
  documentID: string;
}

export const Document: React.FC<DocumentProps> = ({ documentID }) => {
  const { data, isLoading } = useSWR(`/document/${documentID}`, () =>
    client
      .document({ documentID })
      .get()
      .then(({ data }) => {
        console.log(data);
        // if (data) {
        //   setDocument(data);
        // } else {
        //   routes.home().replace();
        // }
        return {};
      }),
  );

  console.log(data, counter++);

  if (isLoading) return null;

  return <Editor value={'<p>Hello World!</p>'} />;
};

Document.displayName = 'Document';
