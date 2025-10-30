
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://piptcvruswyxymwhruii.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpcHRjdnJ1c3d5eHltd2hydWlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE3NjcyNzIsImV4cCI6MjA3NzM0MzI3Mn0.rYwnRlxTkIjUxG_haBiM_p4PERuSWL0YzUdTpCRjGP4'
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase;
