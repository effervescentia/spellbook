import { routes } from '@web/app/app.router';
import { client } from '@web/client';
import { memo } from 'react';

export const Home: React.FC = memo(() => {
  const createDocument = async () => {
    console.log('posting');
    const res = await client.document.post({ content: { blocks: [] } });
    res.data;

    if (!res.error) {
      return routes.document({ documentID: res.data.id }).push();
    }
  };

  return <button onClick={createDocument}>create document</button>;
});
