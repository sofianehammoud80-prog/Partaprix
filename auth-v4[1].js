import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {getAuth,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,GoogleAuthProvider,signInWithPopup,sendEmailVerification,sendPasswordResetEmail,signOut} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {firebaseConfig} from './firebase-config.js';
const $=id=>document.getElementById(id);
const status=(text)=>{$('status').textContent=text};
const guest=$('guest'),member=$('member');
const errors={
  'auth/email-already-in-use':'Cette adresse e-mail possède déjà un compte.',
  'auth/invalid-email':'Adresse e-mail invalide.',
  'auth/weak-password':'Mot de passe trop faible.',
  'auth/invalid-credential':'Identifiants incorrects.',
  'auth/popup-closed-by-user':'Fenêtre Google fermée avant la connexion.',
  'auth/popup-blocked':'Le navigateur a bloqué la fenêtre Google. Autorisez les fenêtres pour ce site.',
  'auth/unauthorized-domain':'Le domaine du site doit être autorisé dans Firebase Authentication.',
  'auth/too-many-requests':'Trop de tentatives. Réessayez plus tard.',
  'auth/network-request-failed':'Connexion réseau impossible.',
  'auth/operation-not-allowed':'Ce mode de connexion n’est pas activé dans Firebase.'
};
function report(e){console.error(e);status(errors[e.code]||`Une erreur est survenue (${e.code||'inconnue'}).`)}
if(firebaseConfig.apiKey.startsWith('REMPLACER')){
  status('Configuration incomplète : renseignez apiKey dans firebase-config.js avant de tester.');
}else{
  try{
    const auth=getAuth(initializeApp(firebaseConfig));auth.languageCode='fr';
    onAuthStateChanged(auth,user=>{
      guest.classList.toggle('hidden',!!user);member.classList.toggle('hidden',!user);
      if(user){$('identity').textContent=user.displayName||user.email||'Utilisateur connecté';$('verification').textContent=user.emailVerified?'Adresse e-mail vérifiée.':'Adresse e-mail non vérifiée (si connexion par e-mail).';$('verify').hidden=user.emailVerified||!user.email;status('Vous êtes connecté à PartaPrix.');}
      else status('Vous pouvez consulter les promotions sans compte. Connectez-vous pour préparer les futurs groupes.');
    },report);
    $('authForm').addEventListener('submit',async e=>{e.preventDefault();try{await signInWithEmailAndPassword(auth,$('email').value.trim(),$('password').value);$('password').value=''}catch(err){report(err)}});
    $('signup').addEventListener('click',async()=>{const email=$('email').value.trim(),pass=$('password').value;if(!email||pass.length<6){status('Indiquez un e-mail valide et un mot de passe d’au moins 6 caractères.');return}try{const result=await createUserWithEmailAndPassword(auth,email,pass);await sendEmailVerification(result.user);$('password').value='';status('Compte créé. Consultez votre messagerie pour vérifier votre adresse e-mail.')}catch(err){report(err)}});
    $('google').addEventListener('click',async()=>{try{await signInWithPopup(auth,new GoogleAuthProvider())}catch(err){report(err)}});
    $('reset').addEventListener('click',async()=>{const email=$('email').value.trim();if(!email){status('Saisissez d’abord votre adresse e-mail.');return}try{await sendPasswordResetEmail(auth,email);status('Si cette adresse correspond à un compte, consultez votre messagerie pour réinitialiser le mot de passe.')}catch(err){report(err)}});
    $('verify').addEventListener('click',async()=>{try{if(auth.currentUser){await sendEmailVerification(auth.currentUser);status('E-mail de vérification envoyé.')}}catch(err){report(err)}});
    $('logout').addEventListener('click',async()=>{try{await signOut(auth)}catch(err){report(err)}});
  }catch(err){report(err)}
}
