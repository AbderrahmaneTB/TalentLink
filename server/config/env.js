import { config } from 'dotenv';

const env = process.env.NODE_ENV || 'development';
config({ path: `.env.${env}.local` });

export const {PORT ,NODE_ENV,ARCJET_KEY,ARCJET_ENV,BASE_URL} = process.env;