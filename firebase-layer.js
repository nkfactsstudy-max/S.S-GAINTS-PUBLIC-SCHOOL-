// Firebase से जुड़ने वाली परत। ऐप का बाकी कोड app.js में है।
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, getDoc, setDoc, updateDoc, deleteDoc, onSnapshot, collection, addDoc, query, orderBy, limit, where, getDocs } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBMNK57rlACGe1WSM2sQcNOER5RR3WWG_o",
  authDomain: "school-fee-diary.firebaseapp.com",
  projectId: "school-fee-diary",
  storageBucket: "school-fee-diary.firebasestorage.app",
  messagingSenderId: "389890768850",
  appId: "1:389890768850:web:c1f123716c49acfb1c520b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = "hi";
let fs;
try {
  fs = initializeFirestore(app, {
    ignoreUndefinedProperties: true,
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
  });
} catch (e) {
  fs = initializeFirestore(app, { ignoreUndefinedProperties: true });
}

const isPlain = (v) => v && typeof v === "object" && !Array.isArray(v);
// update() में अंदर के नक्शे (map) जुड़ते हैं, पूरे बदलते नहीं: dotted path में बदलते हैं।
function flat(obj, prefix = "", out = {}) {
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    if (isPlain(v) && Object.keys(v).length) flat(v, prefix + k + ".", out);
    else out[prefix + k] = v;
  }
  return out;
}
const snapDoc = (s) => ({ id: s.id, exists: s.exists(), data: () => (s.exists() ? s.data() : undefined) });
function docRef(path) {
  const r = doc(fs, path);
  return {
    path, id: r.id,
    get: () => getDoc(r).then(snapDoc),
    set: (d) => setDoc(r, d),
    update: (d) => updateDoc(r, flat(d)),
    delete: () => deleteDoc(r),
    onSnapshot: (next, err) => onSnapshot(r, (s) => next(snapDoc(s)), err)
  };
}
function colRef(path, cons = []) {
  const mk = () => query(collection(fs, path), ...cons);
  const wrapSnap = (s) => ({ docs: s.docs.map(snapDoc), empty: s.empty, size: s.size });
  const q = {
    path,
    doc: (id) => docRef(path + "/" + (id || doc(collection(fs, path)).id)),
    add: (d) => addDoc(collection(fs, path), d).then((r) => docRef(path + "/" + r.id)),
    where: (f, op, v) => colRef(path, cons.concat([where(f, op, v)])),
    orderBy: (f, dir) => colRef(path, cons.concat([orderBy(f, dir || "asc")])),
    limit: (n) => colRef(path, cons.concat([limit(n)])),
    get: () => getDocs(mk()).then(wrapSnap),
    onSnapshot: (next, err) => onSnapshot(mk(), (s) => next(wrapSnap(s)), err)
  };
  return q;
}
const db = { doc: docRef, collection: (p) => colRef(p) };

let verifier = null, confirmation = null;
const FB = {
  db,
  onAuth(cb) { onAuthStateChanged(auth, (u) => cb(u && u.phoneNumber ? { phone: u.phoneNumber } : null)); },
  async sendOtp(phone, buttonId) {
    if (verifier) { try { verifier.clear(); } catch (e) {} verifier = null; }
    verifier = new RecaptchaVerifier(auth, buttonId, { size: "invisible" });
    confirmation = await signInWithPhoneNumber(auth, phone, verifier);
  },
  async verifyOtp(code) {
    if (!confirmation) throw { code: "auth/code-expired" };
    await confirmation.confirm(code);
  },
  signOut: () => signOut(auth),
  async isTeacher(phone) {
    try { return (await getDoc(doc(fs, "teachers/" + phone))).exists(); } catch (e) { return false; }
  },
  async teacherName(phone) {
    try { const s = await getDoc(doc(fs, "teachers/" + phone)); return s.exists() ? (s.data().name || phone) : phone; } catch (e) { return phone; }
  }
};
window.__fbResolve(FB);
