import { createClient } from
'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://oarvrnsztwsbbuouvecc.supabase.co/rest/v1/';
const SUPABASE_KEY = 'sb_publishable_g1REaKIGYTtq0xUStReFqw_lx4xmgzg';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);