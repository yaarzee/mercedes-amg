import {
    doc,
    setDoc,
    getDoc,
    updateDoc,
    collection,
    addDoc,
    serverTimestamp,
    arrayUnion
} from 'firebase/firestore';
import { db } from '../firebase';
import { zapierTestDriveBooking, zapierContactMessage } from './zapierService';

// ==================== USER PROFILES ====================

export const createUserProfile = async (uid, userData) => {
    try {
        const userRef = doc(db, 'users', uid);
        await setDoc(userRef, {
            uid,
            email: userData.email || '',
            displayName: userData.displayName || '',
            provider: userData.provider || 'email',
            photoURL: userData.photoURL || '',
            createdAt: serverTimestamp(),
            preferences: {},
            testDriveBookings: [],
            notifications: [
                {
                    type: 'welcome',
                    message: `Welcome to the Mercedes-AMG family, ${userData.displayName || 'Driver'}! Explore our lineup and book a test drive.`,
                    read: false,
                    createdAt: new Date().toISOString(),
                }
            ],
        });
        return true;
    } catch (error) {
        console.error('Error creating user profile:', error);
        return false;
    }
};

export const getUserProfile = async (uid) => {
    try {
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
            return userSnap.data();
        }
        return null;
    } catch (error) {
        console.error('Error getting user profile:', error);
        return null;
    }
};

export const updateUserProfile = async (uid, updates) => {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, updates);
        return true;
    } catch (error) {
        console.error('Error updating user profile:', error);
        return false;
    }
};

// ==================== TEST DRIVE BOOKINGS ====================

export const addTestDriveBooking = async (uid, bookingData) => {
    try {
        // Add to bookings collection
        const bookingRef = await addDoc(collection(db, 'bookings'), {
            userId: uid,
            model: bookingData.model,
            preferredDate: bookingData.preferredDate,
            name: bookingData.name,
            email: bookingData.email,
            phone: bookingData.phone || '',
            status: 'pending',
            createdAt: serverTimestamp(),
        });

        // Add notification to user profile if logged in
        if (uid) {
            const userRef = doc(db, 'users', uid);
            await updateDoc(userRef, {
                testDriveBookings: arrayUnion(bookingRef.id),
                notifications: arrayUnion({
                    type: 'booking_confirmation',
                    message: `Your test drive for ${bookingData.model} has been confirmed! Our team will contact you shortly.`,
                    read: false,
                    createdAt: new Date().toISOString(),
                }),
            });
        }

        // 🔗 Trigger Zapier automation
        zapierTestDriveBooking(bookingData);

        return bookingRef.id;
    } catch (error) {
        console.error('Error adding test drive booking:', error);
        return null;
    }
};

// ==================== CONTACT MESSAGES ====================

export const addContactMessage = async (messageData) => {
    try {
        const msgRef = await addDoc(collection(db, 'messages'), {
            name: messageData.name,
            email: messageData.email,
            subject: messageData.subject || '',
            message: messageData.message,
            userId: messageData.userId || null,
            status: 'unread',
            createdAt: serverTimestamp(),
        });

        // If user is logged in, add notification
        if (messageData.userId) {
            const userRef = doc(db, 'users', messageData.userId);
            await updateDoc(userRef, {
                notifications: arrayUnion({
                    type: 'message_sent',
                    message: 'Your message has been received. Our specialist team will respond within 24 hours.',
                    read: false,
                    createdAt: new Date().toISOString(),
                }),
            });
        }

        // 🔗 Trigger Zapier automation
        zapierContactMessage(messageData);

        return msgRef.id;
    } catch (error) {
        console.error('Error sending message:', error);
        return null;
    }
};
