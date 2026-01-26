import { supabase } from '../supabase';
import { HouseholdInvitation, HouseholdInvitationInsert } from '../types/database.types';
import * as Linking from 'expo-linking';
import * as SMS from 'expo-sms';
import * as Sharing from 'expo-sharing';
import Constants from 'expo-constants';

const APP_SCHEME = Constants.expoConfig?.scheme || 'hoo';

export interface CreateInvitationResult {
  invitation: HouseholdInvitation | null;
  inviteLink: string | null;
  error: string | null;
}

export interface AcceptInvitationResult {
  success: boolean;
  householdId: string | null;
  error: string | null;
}

// Generate a random 8-character invite code
function generateInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Create invite deep link URL
export function createInviteLink(inviteCode: string): string {
  return Linking.createURL(`invite/${inviteCode}`, {
    scheme: APP_SCHEME,
  });
}

// Create a new invitation
export async function createInvitation(
  householdId: string,
  userId: string,
  email?: string,
  phone?: string
): Promise<CreateInvitationResult> {
  try {
    const inviteCode = generateInviteCode();

    const insertData: HouseholdInvitationInsert = {
      household_id: householdId,
      invited_by: userId,
      invite_code: inviteCode,
      invited_email: email || null,
      invited_phone: phone || null,
    };

    const { data, error } = await supabase
      .from('household_invitations')
      .insert(insertData)
      .select()
      .single();

    if (error) {
      console.error('Error creating invitation:', error);
      return { invitation: null, inviteLink: null, error: error.message };
    }

    const inviteLink = createInviteLink(inviteCode);

    return { invitation: data, inviteLink, error: null };
  } catch (err) {
    console.error('Error creating invitation:', err);
    return {
      invitation: null,
      inviteLink: null,
      error: err instanceof Error ? err.message : 'Failed to create invitation',
    };
  }
}

// Get invitation by code
export async function getInvitationByCode(
  inviteCode: string
): Promise<{ invitation: HouseholdInvitation | null; error: string | null }> {
  try {
    const { data, error } = await supabase
      .from('household_invitations')
      .select('*')
      .eq('invite_code', inviteCode)
      .eq('status', 'pending')
      .gt('expires_at', new Date().toISOString())
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return { invitation: null, error: 'Invitation not found or expired' };
      }
      return { invitation: null, error: error.message };
    }

    return { invitation: data, error: null };
  } catch (err) {
    return {
      invitation: null,
      error: err instanceof Error ? err.message : 'Failed to get invitation',
    };
  }
}

// Accept an invitation using the database function
export async function acceptInvitation(inviteCode: string): Promise<AcceptInvitationResult> {
  try {
    const { data, error } = await supabase.rpc('accept_invitation', {
      p_invite_code: inviteCode,
    });

    if (error) {
      console.error('Error accepting invitation:', error);
      return { success: false, householdId: null, error: error.message };
    }

    const result = data as { success: boolean; error?: string; household_id?: string };

    if (!result.success) {
      return { success: false, householdId: null, error: result.error || 'Failed to accept invitation' };
    }

    return { success: true, householdId: result.household_id || null, error: null };
  } catch (err) {
    console.error('Error accepting invitation:', err);
    return {
      success: false,
      householdId: null,
      error: err instanceof Error ? err.message : 'Failed to accept invitation',
    };
  }
}

// Cancel an invitation
export async function cancelInvitation(invitationId: string): Promise<{ error: string | null }> {
  try {
    const { error } = await supabase
      .from('household_invitations')
      .update({ status: 'cancelled' })
      .eq('id', invitationId);

    if (error) {
      return { error: error.message };
    }

    return { error: null };
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'Failed to cancel invitation' };
  }
}

// Get pending invitations for a household
export async function getPendingInvitations(
  householdId: string
): Promise<{ invitations: HouseholdInvitation[]; error: string | null }> {
  try {
    const { data, error } = await supabase
      .from('household_invitations')
      .select('*')
      .eq('household_id', householdId)
      .eq('status', 'pending')
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false });

    if (error) {
      return { invitations: [], error: error.message };
    }

    return { invitations: data || [], error: null };
  } catch (err) {
    return {
      invitations: [],
      error: err instanceof Error ? err.message : 'Failed to get invitations',
    };
  }
}

// Share invite link via system share sheet
export async function shareInviteLink(inviteCode: string, householdName: string): Promise<boolean> {
  const inviteLink = createInviteLink(inviteCode);
  const message = `Join my household "${householdName}" on HOO! Click here to accept: ${inviteLink}`;

  try {
    if (await Sharing.isAvailableAsync()) {
      // For now, we'll use the native share
      // In production, create a shareable URL with a web fallback
      await Sharing.shareAsync(inviteLink, {
        dialogTitle: 'Invite Partner to HOO',
      });
      return true;
    }
    return false;
  } catch (err) {
    console.error('Error sharing invite:', err);
    return false;
  }
}

// Send invite via SMS
export async function sendInviteSMS(
  phone: string,
  inviteCode: string,
  householdName: string
): Promise<boolean> {
  const inviteLink = createInviteLink(inviteCode);
  const message = `Join my household "${householdName}" on HOO! Click here to accept: ${inviteLink}`;

  try {
    const isAvailable = await SMS.isAvailableAsync();
    if (!isAvailable) {
      console.warn('SMS is not available on this device');
      return false;
    }

    const { result } = await SMS.sendSMSAsync([phone], message);
    return result === 'sent';
  } catch (err) {
    console.error('Error sending SMS:', err);
    return false;
  }
}

// Send invite via email (opens email client)
export async function sendInviteEmail(
  email: string,
  inviteCode: string,
  householdName: string
): Promise<boolean> {
  const inviteLink = createInviteLink(inviteCode);
  const subject = `Join my household on HOO`;
  const body = `I'd like you to join my household "${householdName}" on HOO so we can manage our home together!\n\nClick here to accept the invitation:\n${inviteLink}\n\nThe invitation expires in 7 days.`;

  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  try {
    const canOpen = await Linking.canOpenURL(mailtoUrl);
    if (!canOpen) {
      console.warn('Cannot open email client');
      return false;
    }

    await Linking.openURL(mailtoUrl);
    return true;
  } catch (err) {
    console.error('Error opening email:', err);
    return false;
  }
}
