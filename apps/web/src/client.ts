import { treaty } from '@elysiajs/eden';
import type { App } from '@spellbook/api';

export const client = treaty<App>('localhost:3000');
