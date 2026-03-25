import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL      = 'https://siozdvxhcbzjcduoksbu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNpb3pkdnhoY2J6amNkdW9rc2J1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0NTI3MzMsImV4cCI6MjA4OTAyODczM30.sqhCDRg8s0jfqWDLSIvLXu99AhPsrhsmJg00kzFpdkg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
