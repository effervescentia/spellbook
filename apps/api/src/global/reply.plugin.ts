import Elysia from 'elysia';
import { ElysiaCustomStatusResponse } from 'elysia/error';

export const ReplyPlugin = new Elysia({ name: 'plugin.reply' }).decorate({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  reply: <T>(code: number | T, response?: T): any => {
    if (typeof code !== 'number') {
      return response;
    }

    switch (code) {
      case 200:
        return response;
      case 204:
      case 205:
        return new Response(null, { status: code });
      default:
        return new ElysiaCustomStatusResponse(code, response);
    }
  },
});
