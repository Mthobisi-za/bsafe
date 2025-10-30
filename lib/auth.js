import { supabase } from './supabase';

// 🔑 LOGIN FUNCTION
export async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        console.error('Login Error:', error.message);
        return null;
    }

    return data.user;
}

// 🆕 SIGNUP FUNCTION
export async function signUp(email, password) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
    });

    if (error) {
        console.error('SignUp Error:', error.message);
        return null;
    }

    return data.user;
}

// 🚪 LOGOUT FUNCTION
export async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) console.error('Logout Error:', error.message);
}