import { Document } from '@web/pages/document/document.page';
import { Home } from '@web/pages/home/home.page';
import { useMemo } from 'react';
import { match } from 'ts-pattern';

import { useRoute } from './app.router';

export const App: React.FC = () => {
  console.log('App');
  const route = useRoute();
  const render = useMemo(
    () =>
      match(route)
        .with({ name: 'home' }, () => <Home />)

        .with({ name: 'document' }, ({ params }) => (
          <Document documentID={params.documentID} />
        ))

        .otherwise(() => null),
    [route.name, route.params],
  );

  return render;
};
