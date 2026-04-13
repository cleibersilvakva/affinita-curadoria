import { initializeApp, getApps, cert, App } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import { getStorage } from 'firebase-admin/storage'
import { getAuth } from 'firebase-admin/auth'

function initAdminApp(): App {
  if (getApps().length > 0) return getApps()[0]

  const useEmulators = process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS === 'true'

  if (useEmulators) {
    // Em modo emulador, não precisa de credenciais reais
    // As variáveis FIRESTORE_EMULATOR_HOST, etc. são setadas pelo emulador
    return initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID || 'affinita-curadoria',
      storageBucket: `${process.env.FIREBASE_PROJECT_ID || 'affinita-curadoria'}.appspot.com`,
    })
  }

  // Produção: usa service account JSON ou Application Default Credentials
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON)
    return initializeApp({
      credential: cert(serviceAccount),
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    })
  }

  // Fallback: Application Default Credentials (Firebase App Hosting / Cloud Run)
  return initializeApp({
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  })
}

const adminApp = initAdminApp()

export const adminDb      = getFirestore(adminApp)
export const adminStorage = getStorage(adminApp)
export const adminAuth    = getAuth(adminApp)

export default adminApp
