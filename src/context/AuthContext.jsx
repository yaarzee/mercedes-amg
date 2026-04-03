import React, { createContext, useContext, useState, useEffect } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    signInWithPopup,
    updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { createUserProfile, getUserProfile } from '../services/firestoreService';
import { zapierNewUserSignup } from '../services/zapierService';
import toast from 'react-hot-toast';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                setUser(firebaseUser);
            } else {
                setUser(null);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const signup = async (email, password, displayName) => {
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password);
            if (displayName) {
                await updateProfile(result.user, { displayName });
            }
            // Create user profile in Firestore
            const signupData = {
                email,
                displayName: displayName || '',
                provider: 'email',
            };
            await createUserProfile(result.user.uid, signupData);
            // 🔗 Trigger Zapier automation
            zapierNewUserSignup(signupData);
            toast.success(`Welcome to Mercedes-AMG, ${displayName || 'Driver'}!`, {
                icon: '⭐',
                duration: 5000,
            });
            return result;
        } catch (error) {
            const msg = getAuthErrorMessage(error.code);
            toast.error(msg);
            throw error;
        }
    };

    const login = async (email, password) => {
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            const profile = await getUserProfile(result.user.uid);
            const name = profile?.displayName || result.user.displayName || 'Driver';
            toast.success(`Welcome back, ${name}.`, {
                icon: '🏁',
                duration: 4000,
            });
            return result;
        } catch (error) {
            const msg = getAuthErrorMessage(error.code);
            toast.error(msg);
            throw error;
        }
    };

    const loginWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            // Check if user profile exists, create if new
            const existing = await getUserProfile(result.user.uid);
            if (!existing) {
                const googleSignupData = {
                    email: result.user.email,
                    displayName: result.user.displayName || '',
                    provider: 'google',
                    photoURL: result.user.photoURL || '',
                };
                await createUserProfile(result.user.uid, googleSignupData);
                // 🔗 Trigger Zapier automation
                zapierNewUserSignup(googleSignupData);
                toast.success(`Welcome to Mercedes-AMG, ${result.user.displayName || 'Driver'}!`, {
                    icon: '⭐',
                    duration: 5000,
                });
            } else {
                toast.success(`Welcome back, ${result.user.displayName || 'Driver'}.`, {
                    icon: '🏁',
                    duration: 4000,
                });
            }
            return result;
        } catch (error) {
            if (error.code !== 'auth/popup-closed-by-user') {
                const msg = getAuthErrorMessage(error.code);
                toast.error(msg);
            }
            throw error;
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            toast.success('Signed out successfully.', { icon: '👋', duration: 3000 });
        } catch (error) {
            toast.error('Failed to sign out.');
            throw error;
        }
    };

    const value = {
        user,
        loading,
        signup,
        login,
        loginWithGoogle,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

function getAuthErrorMessage(code) {
    switch (code) {
        case 'auth/user-not-found':
            return 'No account found with this email.';
        case 'auth/wrong-password':
            return 'Incorrect password.';
        case 'auth/invalid-credential':
            return 'Invalid email or password.';
        case 'auth/email-already-in-use':
            return 'An account with this email already exists.';
        case 'auth/weak-password':
            return 'Password must be at least 6 characters.';
        case 'auth/invalid-email':
            return 'Please enter a valid email address.';
        case 'auth/too-many-requests':
            return 'Too many attempts. Please try again later.';
        case 'auth/network-request-failed':
            return 'Network error. Please check your connection.';
        default:
            return 'Authentication failed. Please try again.';
    }
}

export default AuthContext;
