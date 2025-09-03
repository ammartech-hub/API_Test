// config/supabase.js
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ccjrynzkmzqvfbizklkh.supabase.co";   // replace with your Supabase URL
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNjanJ5bnprbXpxdmZiaXprbGtoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyMDg0NzEsImV4cCI6MjA3MTc4NDQ3MX0.9l9vCGwHdu6-ZKYNCpgxQgS1xg8MS7lRbHM2DA9LDgo";                    // replace with your Supabase anon key

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export default supabase;
