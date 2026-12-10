import {defaultPlugins, defineConfig} from '@hey-api/openapi-ts';

export default defineConfig({
  input: 'https://address.api.myparcel.nl/openapi.json', // this is a public URL at this point
  output: 'src/api-client',
  plugins: [...defaultPlugins, '@hey-api/client-fetch', 'zod'],
});
