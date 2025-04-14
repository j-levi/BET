import { createClient } from '@supabase/supabase-js'
const URL = 'https://geomtxhkskcynsrzdvbk.supabase.co'; // Ensure this is exactly your project URL
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdlb210eGhrc2tjeW5zcnpkdmJrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDQ1NzgwNTQsImV4cCI6MjA2MDE1NDA1NH0.4vdxBr4nragm_l_CWAp0rWOAZE_JSrZTqwt8HJ5Gdus';
export const supabase = createClient(URL, API_KEY);
console.log('Supabase client initialized with URL:', URL);
