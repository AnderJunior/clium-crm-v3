import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session, createClient, SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Create untyped client for profile operations (types will auto-generate later)
const supabaseAuth: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});

interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  role: string | null;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  roles: string[];
  isAdmin: boolean;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error: Error | null; needsEmailConfirmation?: boolean; user?: User | null }>;
  resendConfirmationEmail: (email: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
  updatePassword: (password: string) => Promise<{ error: Error | null }>;
  checkEmailExists: (email: string) => Promise<{ exists: boolean; error: Error | null }>;
  updateProfile: (updates: Partial<Profile>) => Promise<{ error: Error | null }>;
  uploadAvatar: (file: File) => Promise<{ url: string | null; error: Error | null }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProfileAndRoles = async (userId: string) => {
    const [{ data: profileData }, { data: roleRows, error: roleError }] = await Promise.all([
      supabaseAuth
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single(),
      supabaseAuth
        .from('user_roles')
        .select('role')
        .eq('user_id', userId),
    ]);

    const parsedRoles = !roleError && roleRows
      ? roleRows
          .map((row) => row.role)
          .filter((role): role is string => typeof role === 'string')
      : [];

    const profileRole =
      profileData && typeof (profileData as { role?: unknown }).role === 'string'
        ? (profileData as { role: string }).role
        : null;

    const mergedRoles = Array.from(new Set([
      ...parsedRoles,
      ...(profileRole ? [profileRole] : []),
    ]));

    const primaryRole = mergedRoles.includes('admin') ? 'admin' : (mergedRoles[0] ?? null);
    setRoles(mergedRoles);
    setProfile(profileData ? { ...(profileData as Profile), role: primaryRole } : null);
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfileAndRoles(user.id);
    }
  };

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabaseAuth.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);

        // Defer profile fetch with setTimeout
        if (session?.user) {
          setLoading(true);
          setTimeout(() => {
            fetchProfileAndRoles(session.user.id).finally(() => setLoading(false));
          }, 0);
        } else {
          setProfile(null);
          setRoles([]);
          setLoading(false);
        }
      }
    );

    // THEN check for existing session
    supabaseAuth.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        await fetchProfileAndRoles(session.user.id);
      } else {
        setRoles([]);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabaseAuth.auth.signInWithPassword({ email, password });
    return { error: error as Error | null };
  };

  const signUp = async (email: string, password: string, fullName?: string) => {
    const redirectUrl = `${window.location.origin}/`;

    const { data, error } = await supabaseAuth.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          full_name: fullName,
        },
      },
    });
    
    // Verificar se o usuário precisa confirmar o e-mail
    const needsEmailConfirmation = !error && data.user && !data.session;
    
    return { 
      error: error as Error | null,
      needsEmailConfirmation,
      user: data?.user || null
    };
  };

  const resendConfirmationEmail = async (email: string) => {
    const redirectUrl = `${window.location.origin}/`;
    const { error } = await supabaseAuth.auth.resend({
      type: 'signup',
      email: email,
      options: {
        emailRedirectTo: redirectUrl,
      },
    });
    return { error: error as Error | null };
  };

  const signOut = async () => {
    await supabaseAuth.auth.signOut();
    setProfile(null);
    setRoles([]);
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabaseAuth.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth?mode=reset`,
    });
    return { error: error as Error | null };
  };

  const checkEmailExists = async (email: string) => {
    try {
      const { data, error } = await supabaseAuth.rpc('check_email_exists', {
        email_to_check: email,
      });
      
      if (error) {
        return { exists: false, error: error as Error };
      }
      
      return { exists: data === true, error: null };
    } catch (err) {
      return { exists: false, error: err as Error };
    }
  };

  const updatePassword = async (password: string) => {
    const { error } = await supabaseAuth.auth.updateUser({
      password: password,
    });
    return { error: error as Error | null };
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: new Error('Não autenticado') };

    const { error } = await supabaseAuth
      .from('profiles')
      .update(updates)
      .eq('user_id', user.id);

    if (!error) {
      await fetchProfileAndRoles(user.id);
    }

    return { error: error as Error | null };
  };

  const uploadAvatar = async (file: File) => {
    if (!user) return { url: null, error: new Error('Não autenticado') };

    const fileExt = file.name.split('.').pop();
    const filePath = `${user.id}/avatar.${fileExt}`;

    const { error: uploadError } = await supabaseAuth.storage
      .from('avatars')
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      return { url: null, error: uploadError as Error };
    }

    const { data: { publicUrl } } = supabaseAuth.storage
      .from('avatars')
      .getPublicUrl(filePath);

    // Update profile with new avatar URL
    await supabaseAuth
      .from('profiles')
      .update({ avatar_url: publicUrl })
      .eq('user_id', user.id);

    await fetchProfileAndRoles(user.id);

    return { url: publicUrl, error: null };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        roles,
        isAdmin: roles.includes('admin'),
        loading,
        signIn,
        signUp,
        resendConfirmationEmail,
        signOut,
        resetPassword,
        updatePassword,
        checkEmailExists,
        updateProfile,
        uploadAvatar,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
