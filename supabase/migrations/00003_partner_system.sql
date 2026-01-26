-- HOO Partner System Schema
-- Phase 4: Partner invitation, linking, and real-time sync

-- ============================================
-- HOUSEHOLD INVITATIONS TABLE
-- ============================================
CREATE TABLE public.household_invitations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  household_id UUID REFERENCES public.households(id) ON DELETE CASCADE NOT NULL,
  invited_by UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

  -- Invitation details
  invite_code TEXT UNIQUE NOT NULL,
  invited_email TEXT,
  invited_phone TEXT,

  -- Status tracking
  status TEXT CHECK (status IN ('pending', 'accepted', 'expired', 'cancelled')) DEFAULT 'pending',
  accepted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  accepted_at TIMESTAMPTZ,

  -- Expiration (7 days default)
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '7 days'),

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS on household_invitations
ALTER TABLE public.household_invitations ENABLE ROW LEVEL SECURITY;

-- Apply updated_at trigger
CREATE TRIGGER set_household_invitations_updated_at
  BEFORE UPDATE ON public.household_invitations
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ============================================
-- ADD PARTNER_ID TO PROFILES
-- ============================================
-- This links two users as partners in a household
ALTER TABLE public.profiles
ADD COLUMN partner_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL;

-- Index for partner lookups
CREATE INDEX idx_profiles_partner_id ON public.profiles(partner_id);

-- ============================================
-- ROW LEVEL SECURITY POLICIES FOR INVITATIONS
-- ============================================

-- Users can view invitations they created
CREATE POLICY "Users can view own invitations"
  ON public.household_invitations FOR SELECT
  TO authenticated
  USING (invited_by = (SELECT auth.uid()));

-- Users can view invitations for households they belong to
CREATE POLICY "Users can view household invitations"
  ON public.household_invitations FOR SELECT
  TO authenticated
  USING (
    household_id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
  );

-- Anyone can view pending invitation by code (for accepting)
CREATE POLICY "Anyone can view pending invitation by code"
  ON public.household_invitations FOR SELECT
  TO authenticated
  USING (status = 'pending' AND expires_at > NOW());

-- Users can create invitations for their household
CREATE POLICY "Users can create household invitations"
  ON public.household_invitations FOR INSERT
  TO authenticated
  WITH CHECK (
    household_id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
    AND invited_by = (SELECT auth.uid())
  );

-- Users can update their own invitations (cancel)
CREATE POLICY "Users can update own invitations"
  ON public.household_invitations FOR UPDATE
  TO authenticated
  USING (invited_by = (SELECT auth.uid()));

-- Any authenticated user can update invitation to accept
CREATE POLICY "Users can accept invitations"
  ON public.household_invitations FOR UPDATE
  TO authenticated
  USING (status = 'pending' AND expires_at > NOW());

-- Users can delete their own invitations
CREATE POLICY "Users can delete own invitations"
  ON public.household_invitations FOR DELETE
  TO authenticated
  USING (invited_by = (SELECT auth.uid()));

-- ============================================
-- UPDATE PROFILES POLICIES FOR PARTNER VIEWING
-- ============================================

-- Users can view partner's profile in same household
CREATE POLICY "Users can view household members"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (
    household_id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
  );

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_invitations_household_id ON public.household_invitations(household_id);
CREATE INDEX idx_invitations_invite_code ON public.household_invitations(invite_code);
CREATE INDEX idx_invitations_status ON public.household_invitations(status);
CREATE INDEX idx_invitations_expires_at ON public.household_invitations(expires_at);

-- ============================================
-- FUNCTION TO GENERATE INVITE CODE
-- ============================================
CREATE OR REPLACE FUNCTION public.generate_invite_code()
RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  result TEXT := '';
  i INTEGER;
BEGIN
  -- Generate 8 character code (no ambiguous chars like 0/O, 1/I/L)
  FOR i IN 1..8 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::int, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- FUNCTION TO LINK PARTNERS
-- ============================================
CREATE OR REPLACE FUNCTION public.link_partners(user1_id UUID, user2_id UUID)
RETURNS VOID AS $$
BEGIN
  -- Update both profiles to reference each other
  UPDATE public.profiles SET partner_id = user2_id WHERE id = user1_id;
  UPDATE public.profiles SET partner_id = user1_id WHERE id = user2_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- FUNCTION TO ACCEPT INVITATION
-- ============================================
CREATE OR REPLACE FUNCTION public.accept_invitation(p_invite_code TEXT)
RETURNS JSON AS $$
DECLARE
  v_invitation RECORD;
  v_user_id UUID;
  v_result JSON;
BEGIN
  v_user_id := auth.uid();

  -- Get the invitation
  SELECT * INTO v_invitation
  FROM public.household_invitations
  WHERE invite_code = p_invite_code
    AND status = 'pending'
    AND expires_at > NOW();

  IF NOT FOUND THEN
    RETURN json_build_object('success', false, 'error', 'Invalid or expired invitation');
  END IF;

  -- Check user is not already in a household
  IF EXISTS (SELECT 1 FROM public.profiles WHERE id = v_user_id AND household_id IS NOT NULL) THEN
    RETURN json_build_object('success', false, 'error', 'You are already in a household');
  END IF;

  -- Update invitation status
  UPDATE public.household_invitations
  SET status = 'accepted',
      accepted_by = v_user_id,
      accepted_at = NOW()
  WHERE id = v_invitation.id;

  -- Join the household
  UPDATE public.profiles
  SET household_id = v_invitation.household_id
  WHERE id = v_user_id;

  -- Link partners
  PERFORM public.link_partners(v_invitation.invited_by, v_user_id);

  RETURN json_build_object(
    'success', true,
    'household_id', v_invitation.household_id
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- ENABLE REALTIME FOR TASKS
-- ============================================
-- This allows partners to see task updates in real-time
ALTER PUBLICATION supabase_realtime ADD TABLE public.tasks;
