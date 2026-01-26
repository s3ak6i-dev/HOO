import { create } from 'zustand';
import { supabase } from '../supabase';
import { Profile, HouseholdInvitation } from '../types/database.types';
import { useAuthStore } from './auth';
import {
  createInvitation,
  acceptInvitation as acceptInvitationService,
  getPendingInvitations,
  cancelInvitation as cancelInvitationService,
  createInviteLink,
} from '../services/invitation';

interface PartnerState {
  partner: Profile | null;
  pendingInvitations: HouseholdInvitation[];
  isLoading: boolean;

  // Actions
  fetchPartner: () => Promise<void>;
  fetchPendingInvitations: () => Promise<void>;
  invitePartner: (email?: string, phone?: string) => Promise<{ inviteCode: string | null; error: string | null }>;
  acceptInvitation: (inviteCode: string) => Promise<{ error: string | null }>;
  cancelInvitation: (invitationId: string) => Promise<{ error: string | null }>;
  getInviteLink: (inviteCode: string) => string;
  unlinkPartner: () => Promise<{ error: string | null }>;
}

export const usePartnerStore = create<PartnerState>((set, get) => ({
  partner: null,
  pendingInvitations: [],
  isLoading: false,

  fetchPartner: async () => {
    const profile = useAuthStore.getState().profile;
    if (!profile?.partner_id) {
      set({ partner: null });
      return;
    }

    set({ isLoading: true });

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', profile.partner_id)
        .single();

      if (error) {
        console.error('Error fetching partner:', error);
        set({ partner: null, isLoading: false });
        return;
      }

      set({ partner: data, isLoading: false });
    } catch (err) {
      console.error('Error fetching partner:', err);
      set({ partner: null, isLoading: false });
    }
  },

  fetchPendingInvitations: async () => {
    const profile = useAuthStore.getState().profile;
    if (!profile?.household_id) {
      set({ pendingInvitations: [] });
      return;
    }

    const { invitations, error } = await getPendingInvitations(profile.household_id);

    if (error) {
      console.error('Error fetching invitations:', error);
      return;
    }

    set({ pendingInvitations: invitations });
  },

  invitePartner: async (email?: string, phone?: string) => {
    const profile = useAuthStore.getState().profile;
    const user = useAuthStore.getState().user;

    if (!profile?.household_id || !user) {
      return { inviteCode: null, error: 'Not in a household' };
    }

    // Check if already has a partner
    if (profile.partner_id) {
      return { inviteCode: null, error: 'You already have a partner linked' };
    }

    set({ isLoading: true });

    const result = await createInvitation(profile.household_id, user.id, email, phone);

    set({ isLoading: false });

    if (result.error) {
      return { inviteCode: null, error: result.error };
    }

    // Refresh pending invitations
    await get().fetchPendingInvitations();

    return { inviteCode: result.invitation?.invite_code || null, error: null };
  },

  acceptInvitation: async (inviteCode: string) => {
    set({ isLoading: true });

    const result = await acceptInvitationService(inviteCode);

    if (result.error) {
      set({ isLoading: false });
      return { error: result.error };
    }

    // Refresh auth profile (now has household_id and partner_id)
    await useAuthStore.getState().fetchProfile();

    // Fetch the new partner
    await get().fetchPartner();

    set({ isLoading: false });

    return { error: null };
  },

  cancelInvitation: async (invitationId: string) => {
    const { error } = await cancelInvitationService(invitationId);

    if (!error) {
      await get().fetchPendingInvitations();
    }

    return { error };
  },

  getInviteLink: (inviteCode: string) => {
    return createInviteLink(inviteCode);
  },

  unlinkPartner: async () => {
    const user = useAuthStore.getState().user;
    const partner = get().partner;

    if (!user || !partner) {
      return { error: 'No partner to unlink' };
    }

    set({ isLoading: true });

    try {
      // Remove partner_id from both profiles
      const { error: error1 } = await supabase
        .from('profiles')
        .update({ partner_id: null })
        .eq('id', user.id);

      if (error1) {
        set({ isLoading: false });
        return { error: error1.message };
      }

      const { error: error2 } = await supabase
        .from('profiles')
        .update({ partner_id: null })
        .eq('id', partner.id);

      if (error2) {
        set({ isLoading: false });
        return { error: error2.message };
      }

      // Refresh state
      await useAuthStore.getState().fetchProfile();
      set({ partner: null, isLoading: false });

      return { error: null };
    } catch (err) {
      set({ isLoading: false });
      return { error: err instanceof Error ? err.message : 'Failed to unlink partner' };
    }
  },
}));
