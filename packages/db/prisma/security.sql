-- Enable Row Level Security (RLS) for HackFlow Multi-Tenancy
-- This script provides defense-in-depth isolation.

-- 1. Enable RLS on all tenant-scoped tables
ALTER TABLE "tenants" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "hackathons" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "registrations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "teams" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "team_members" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "submissions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "judge_scores" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "rubrics" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "rubric_criteria" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "tracks" ENABLE ROW LEVEL SECURITY;

-- 2. Create the RLS policies
-- We assume the application will run `SET app.current_tenant_id = '...'` 
-- at the start of each request/transaction.

DO $$
DECLARE
    table_name TEXT;
    tables TEXT[] := ARRAY[
        'hackathons', 'registrations', 'teams', 'team_members', 
        'submissions', 'judge_scores', 'rubrics', 'rubric_criteria', 'tracks'
    ];
BEGIN
    FOREACH table_name IN ARRAY tables
    LOOP
        EXECUTE format('
            DROP POLICY IF EXISTS tenant_isolation_policy ON %I;
            CREATE POLICY tenant_isolation_policy ON %I
            USING (tenant_id = current_setting(''app.current_tenant_id'', true));
        ', table_name, table_name);
    END LOOP;
END $$;

-- Policies for the tenant table itself
DROP POLICY IF EXISTS tenant_access_policy ON "tenants";
CREATE POLICY tenant_access_policy ON "tenants"
USING (id = current_setting('app.current_tenant_id', true));

-- 3. Bypass RLS for the migrations/admin user
-- (Typically the role used by Prisma during local development or migrations)
-- ALTER ROLE postgres BYPASSRLS;
