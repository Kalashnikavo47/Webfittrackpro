import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://vmndsbhywhmujwjlzwwg.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtbmRzYmh5d2htdWp3amx6d3dnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MjkxMDk0MywiZXhwIjoyMDk4NDg2OTQzfQ._mlvGRMEWfaJQ9NRW6JMLXSkgoow0-DljLIkUpL_r9M";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);