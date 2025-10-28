import { form } from '$app/server';
import * as z from 'zod';

export const myForm = form(
  z.object({
    someString: z.string(),
  }),
  async (input) => {
    console.log('input', input);
  }
);
