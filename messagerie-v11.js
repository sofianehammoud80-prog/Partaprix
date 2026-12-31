import {initializeApp,getApps,getApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {getAuth,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,signOut} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {getFirestore,collection,doc,getDoc,onSnapshot,query,orderBy,limit,addDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
const $=id=>document.getElementById(id),status=s=>$('status').textContent=s;
const explain=e=>{console.error(e);return e.code==='permission-denied'?'Accès refusé : groupe non autorisé ou règles V11 non activées.':`Erreur : ${e.code||e.message||'inconnue'}`};
let auth,db,user=null,stopGroups=null,stopMessages=null,groupId='';
function clearMessages(){if(stopMessages){stopMessages();stopMessages=null}$('messages').replaceChildren();$('chat').classList.add('hidden');groupId=''}
function clearGroups(){if(stopGroups){stopGroups();stopGroups=null}clearMessages();$('group').replaceChildren(new Option('Sélectionner un groupe',''))}
try{
 if(!firebaseConfig.apiKey||firebaseConfig.apiKey.startsWith('REMPLACER'))throw Error('Configuration Firebase incomplète.');
 const app=getApps().length?getApp():initializeApp(firebaseConfig);auth=getAuth(app);db=getFirestore(app);auth.languageCode='fr';
 onAuthStateChanged(auth,u=>{clearGroups();user=u;$('account').textContent=u?(u.displayName||u.email||'Utilisateur connecté'):'Visiteur';$('login').classList.toggle('hidden',!!u);$('logout').classList.toggle('hidden',!u);$('workspace').classList.toggle('hidden',!u);if(u)watchGroups();else status('Connectez-vous pour accéder à une discussion.');},e=>status(explain(e)));
}catch(e){status(explain(e));$('login').disabled=true}
$('login').addEventListener('click',async()=>{try{await signInWithPopup(auth,new GoogleAuthProvider())}catch(e){status(explain(e))}});
$('logout').addEventListener('click',async()=>{try{await signOut(auth)}catch(e){status(explain(e))}});
function watchGroups(){stopGroups=onSnapshot(query(collection(db,'v10_groups'),limit(100)),snapshot=>{
 const old=$('group').value;const options=[new Option('Sélectionner un groupe','')];
 snapshot.forEach(s=>{const g=s.data();if(Number.isInteger(g.reservations?.[user.uid])&&g.reservations[user.uid]>0)options.push(new Option(`${g.product||'Produit'} · ${g.city||''} · ${g.status||''}`,s.id))});
 $('group').replaceChildren(...options);if(options.some(o=>o.value===old))$('group').value=old;else if(groupId)clearMessages();
 const wanted=new URLSearchParams(location.hash.slice(1)).get('groupe');
 if(!groupId&&wanted&&options.some(o=>o.value===wanted)){$('group').value=wanted;watchMessages(wanted);}
 status(options.length>1?'Choisissez un groupe pour lire sa discussion.':'Vous ne participez à aucun groupe V10.');
},e=>status(explain(e)))}
$('group').addEventListener('change',()=>{clearMessages();const id=$('group').value;if(id)watchMessages(id)});
function watchMessages(id){groupId=id;$('chat').classList.remove('hidden');$('chatTitle').textContent='Discussion du groupe';$('messages').textContent='Chargement des messages…';
 stopMessages=onSnapshot(query(collection(db,'v10_groups',id,'messages'),orderBy('createdAt','asc'),limit(100)),snapshot=>{
  if(groupId!==id)return;const root=$('messages');root.replaceChildren();if(snapshot.empty){root.textContent='Aucun message pour le moment.';return}
  snapshot.forEach(s=>{const m=s.data(),row=document.createElement('article');row.className='message'+(m.authorId===user?.uid?' mine':'');const meta=document.createElement('small');const time=m.createdAt?.toDate?.();meta.textContent=(m.authorId===user?.uid?'Vous':'Participant')+(time?' · '+time.toLocaleString('fr-FR'):' · en cours');const text=document.createElement('p');text.textContent=m.text||'';row.append(meta,text);root.append(row)});
 },e=>status(explain(e)))}
$('form').addEventListener('submit',async e=>{e.preventDefault();const text=$('text').value.trim(),id=groupId,uid=user?.uid;if(!uid||!id)return status('Choisissez un groupe et connectez-vous.');if(text.length<1||text.length>1000)return status('Le message doit contenir entre 1 et 1 000 caractères.');$('send').disabled=true;
 try{const snap=await getDoc(doc(db,'v10_groups',id));if(!snap.exists()||!Number.isInteger(snap.data().reservations?.[uid])||snap.data().reservations[uid]<1)throw Error('Vous ne participez plus à ce groupe.');await addDoc(collection(db,'v10_groups',id,'messages'),{authorId:uid,text,createdAt:serverTimestamp()});$('text').value='';status('Message envoyé.')}catch(err){status(explain(err))}finally{$('send').disabled=false}});
