import { createRouter, defineRoute, param } from 'type-route';

export const { RouteProvider, useRoute, routes } = createRouter({
  home: defineRoute('/'),

  document: defineRoute(
    {
      documentID: param.path.string,
    },
    (p) => `/document/${p.documentID}`,
  ),
});
