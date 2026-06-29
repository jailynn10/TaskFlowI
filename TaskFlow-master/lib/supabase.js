import { createClient } from '@supabase/supabase-js';



const supabaseUrl = "https://mcxcxbshybxmsodxdubp.supabase.co";


const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1jeGN4YnNoeWJ4bXNvZHhkdWJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxMTEzMjUsImV4cCI6MjA5NzY4NzMyNX0.7K2slD5_db3zwlnsXLJ5QaXlS4l0MLG6AYua_xlAhRE";



export const supabase = createClient(

supabaseUrl,

supabaseKey

);