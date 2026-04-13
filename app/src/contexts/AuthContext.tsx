'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react'
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signInAnonymously,
  signOut as firebaseSignOut,
} from 'firebase/auth'
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { auth, db } from '@/lib/firebase/client'
import type { UserDoc } from '@/types/firestore'

interface AuthContextValue {
  user: User | null
  userDoc: UserDoc | null
  loading: boolean
  isAnonymous: boolean
  isAdmin: boolean
  signInWithGoogle: () => Promise<void>
  signInAnon: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]       = useState<User | null>(null)
  const [userDoc, setUserDoc] = useState<UserDoc | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser)

      if (firebaseUser && !firebaseUser.isAnonymous) {
        // Busca ou cria o documento do usuário
        const ref  = doc(db, 'users', firebaseUser.uid)
        const snap = await getDoc(ref)

        if (snap.exists()) {
          setUserDoc(snap.data() as UserDoc)
        } else {
          // Primeiro login — cria o doc
          const newUser: Partial<UserDoc> = {
            email:                  firebaseUser.email ?? '',
            fullName:               firebaseUser.displayName ?? '',
            avatarUrl:              firebaseUser.photoURL ?? '',
            role:                   'user',
            planCode:               'free',
            freeCreditsRemaining:   3,
            paidCreditsRemaining:   0,
            deletionRequestedAt:    null,
            createdAt:              serverTimestamp() as any,
          }
          await setDoc(ref, newUser)
          setUserDoc(newUser as UserDoc)
        }
      } else {
        setUserDoc(null)
      }

      setLoading(false)
    })

    return unsub
  }, [])

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider()
    await signInWithPopup(auth, provider)
  }

  const signInAnon = async () => {
    await signInAnonymously(auth)
  }

  const signOut = async () => {
    await firebaseSignOut(auth)
    setUserDoc(null)
  }

  const isAnonymous = user?.isAnonymous ?? false
  const isAdmin     = userDoc?.role === 'admin'

  return (
    <AuthContext.Provider
      value={{
        user,
        userDoc,
        loading,
        isAnonymous,
        isAdmin,
        signInWithGoogle,
        signInAnon,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
