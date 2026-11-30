// Configuración del proyecto de Firebase (dealit-7f735). Es pública: la seguridad la
// dan las reglas de Firestore y Storage, no ocultar estos valores.
// authDomain va en un subdominio y no en dealit.com.ar: en Android, con la PWA instalada,
// Android manda a la PWA todo link de dealit.com.ar, también la ventana del login con Google
// (/__/auth/handler), que pierde su estado («missing initial state»). El subdominio queda
// fuera de la PWA y es el mismo sitio. vercel.json lo pasa a dealit-7f735.firebaseapp.com.
export const firebaseConfig = {
  apiKey:            'AIzaSyA4fAtms8k5hOEvtFiTnf6B2ijg2jiWDtg',
  authDomain:        'auth.dealit.com.ar',
  projectId:         'dealit-7f735',
  storageBucket:     'dealit-7f735.firebasestorage.app',
  messagingSenderId: '837213426465',
  appId:             '1:837213426465:web:91f1c863f453efe950e460'
};

// URLs de descarga de los logos e imágenes subidos al Storage de Dealit.
export const PREFIJO_URL_LOGO = `https://firebasestorage.googleapis.com/v0/b/${firebaseConfig.storageBucket}/o/`;
