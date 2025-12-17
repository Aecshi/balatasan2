import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase URL or API key. Check your .env.local file');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Authentication functions
export const authService = {
  /**
   * Sign up a new user
   */
  async signup(email: string, password: string, firstName: string, lastName: string, phone: string) {
    try {
      // Import bcryptjs for password hashing
      const bcrypt = await import('bcryptjs');
      
      // Hash the password
      const saltRounds = 10;
      const passwordHash = await bcrypt.default.hash(password, saltRounds);

      // Insert user into users table
      const { data: userData, error: userError } = await supabase
        .from('users')
        .insert({
          email,
          password_hash: passwordHash,
          first_name: firstName,
          last_name: lastName,
          phone_number: phone,
          email_verified: false,
          is_active: true,
        })
        .select()
        .single();

      if (userError) {
        throw new Error(userError.message || 'Failed to create user');
      }

      // Create user profile
      if (userData?.id) {
        const { error: profileError } = await supabase
          .from('user_profiles')
          .insert({
            user_id: userData.id,
          });

        if (profileError) {
          console.error('Profile creation error:', profileError);
          // Profile creation error is not critical, user was still created
        }
      }

      return { success: true, user: userData };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Signup failed' 
      };
    }
  },

  /**
   * Login user with email and password
   */
  async login(email: string, password: string) {
    try {
      // Import bcryptjs for password comparison
      const bcrypt = await import('bcryptjs');

      // Get user from database
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

      if (userError || !userData) {
        throw new Error('Invalid email or password');
      }

      // Compare password with hash
      const isPasswordValid = await bcrypt.default.compare(password, userData.password_hash);
      
      if (!isPasswordValid) {
        throw new Error('Invalid email or password');
      }

      // Create a simple JWT-like token
      const token = btoa(JSON.stringify({ userId: userData.id, email: userData.email, iat: Date.now() }));
      
      // Store token and user info in localStorage
      localStorage.setItem('sb_access_token', token);
      localStorage.setItem('sb_user', JSON.stringify(userData));

      // Record login in history
      await supabase
        .from('login_history')
        .insert({
          user_id: userData.id,
          ip_address: await this.getClientIp(),
          user_agent: navigator.userAgent,
          login_successful: true,
        });

      return { success: true, user: userData };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Login failed' 
      };
    }
  },

  /**
   * Logout user
   */
  async logout() {
    try {
      localStorage.removeItem('sb_access_token');
      localStorage.removeItem('sb_user');
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Logout failed' 
      };
    }
  },

  /**
   * Get current logged in user
   */
  async getCurrentUser() {
    try {
      const userStr = localStorage.getItem('sb_user');
      if (!userStr) return null;

      return JSON.parse(userStr);
    } catch (error) {
      return null;
    }
  },

  /**
   * Request password reset
   */
  async resetPasswordRequest(email: string) {
    try {
      const response = await fetch(`${supabaseUrl}/auth/v1/recovery`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseAnonKey,
        },
        body: JSON.stringify({ email })
      });

      if (!response.ok) {
        throw new Error('Password reset request failed');
      }

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to request password reset' 
      };
    }
  },

  /**
   * Get client IP address
   */
  async getClientIp() {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch {
      return 'unknown';
    }
  },

  /**
   * Get user profile
   */
  async getUserProfile(userId: string) {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      return null;
    }
  },

  /**
   * Update user profile
   */
  async updateUserProfile(userId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .update(updates)
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to update profile' 
      };
    }
  }
};

export default supabase;
