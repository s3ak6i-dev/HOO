import { create } from 'zustand';
import { supabase } from '../supabase';
import { Household, HouseholdInsert } from '../types/database.types';
import { useAuthStore } from './auth';

interface HouseholdState {
  household: Household | null;
  isLoading: boolean;

  // Actions
  fetchHousehold: () => Promise<void>;
  createHousehold: (name: string) => Promise<{ error: Error | null }>;
  updateHousehold: (updates: Partial<Household>) => Promise<{ error: Error | null }>;
  joinHousehold: (householdId: string) => Promise<{ error: Error | null }>;
  leaveHousehold: () => Promise<{ error: Error | null }>;
}

export const useHouseholdStore = create<HouseholdState>((set, get) => ({
  household: null,
  isLoading: false,

  fetchHousehold: async () => {
    const profile = useAuthStore.getState().profile;
    if (!profile?.household_id) {
      set({ household: null });
      return;
    }

    set({ isLoading: true });

    const { data, error } = await supabase
      .from('households')
      .select('*')
      .eq('id', profile.household_id)
      .single();

    if (error) {
      console.error('Error fetching household:', error);
      set({ household: null, isLoading: false });
      return;
    }

    set({ household: data, isLoading: false });
  },

  createHousehold: async (name) => {
    const user = useAuthStore.getState().user;
    if (!user) return { error: new Error('Not authenticated') };

    set({ isLoading: true });

    // Create household
    const { data: household, error: createError } = await supabase
      .from('households')
      .insert({ name, owner_id: user.id } as HouseholdInsert)
      .select()
      .single();

    if (createError) {
      set({ isLoading: false });
      return { error: createError as Error };
    }

    // Update profile with household_id
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ household_id: household.id })
      .eq('id', user.id);

    if (updateError) {
      set({ isLoading: false });
      return { error: updateError as Error };
    }

    // Refresh profile and household
    await useAuthStore.getState().fetchProfile();
    set({ household, isLoading: false });

    return { error: null };
  },

  updateHousehold: async (updates) => {
    const household = get().household;
    if (!household) return { error: new Error('No household') };

    const { error } = await supabase
      .from('households')
      .update(updates)
      .eq('id', household.id);

    if (!error) {
      await get().fetchHousehold();
    }

    return { error: error as Error | null };
  },

  joinHousehold: async (householdId) => {
    const user = useAuthStore.getState().user;
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('profiles')
      .update({ household_id: householdId })
      .eq('id', user.id);

    if (!error) {
      await useAuthStore.getState().fetchProfile();
      await get().fetchHousehold();
    }

    return { error: error as Error | null };
  },

  leaveHousehold: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return { error: new Error('Not authenticated') };

    const { error } = await supabase
      .from('profiles')
      .update({ household_id: null })
      .eq('id', user.id);

    if (!error) {
      await useAuthStore.getState().fetchProfile();
      set({ household: null });
    }

    return { error: error as Error | null };
  },
}));
