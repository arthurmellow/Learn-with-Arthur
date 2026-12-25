import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBlIsSQC-Cq0Jsqvo5XrqWT3_jfKa4mm6A",
  authDomain: "learn-with-arthur.firebaseapp.com",
  projectId: "learn-with-arthur",
  storageBucket: "learn-with-arthur.firebasestorage.app",
  messagingSenderId: "425797214760",
  appId: "1:425797214760:web:1652964b9d041dead24b1d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const TOTAL_LESSONS = 9;

// Save one passed lesson to the cloud (only if logged in)
async function saveLessonToCloud(lessonNumber) {
  const user = auth.currentUser;
  if (!user) return;
  const field = 'lesson' + lessonNumber + 'Passed';
  const data = {};
  data[field] = 'yes';
  await setDoc(doc(db, 'progress', user.uid), data, { merge: true });
}

// Make this available to quiz.js and other pages
window.saveLessonToCloud = saveLessonToCloud;

// When someone logs in: merge cloud progress and local progress, both ways
onAuthStateChanged(auth, async function (user) {
  window.currentUserEmail = user ? user.email : null;
  if (!user) {
    window.dispatchEvent(new Event('progress-ready'));
    return;
  }
  try {
    const ref = doc(db, 'progress', user.uid);
    const snap = await getDoc(ref);
    const cloud = snap.exists() ? snap.data() : {};
    const toUpload = {};
    let changedLocal = false;

    for (let n = 1; n <= TOTAL_LESSONS; n++) {
      const key = 'lesson' + n + 'Passed';
      const inCloud = cloud[key] === 'yes';
      const inLocal = localStorage.getItem(key) === 'yes';
      if (inCloud && !inLocal) {
        localStorage.setItem(key, 'yes');
        changedLocal = true;
      }
      if (inLocal && !inCloud) {
        toUpload[key] = 'yes';
      }
    }

    if (Object.keys(toUpload).length > 0) {
      await setDoc(ref, toUpload, { merge: true });
    }

    // If we pulled new progress from the cloud, reload once so the page shows it
    if (changedLocal && !sessionStorage.getItem('syncReloaded')) {
      sessionStorage.setItem('syncReloaded', 'yes');
      location.reload();
      return;
    }
  } catch (err) {
    console.log('Sync problem:', err);
  }
  window.dispatchEvent(new Event('progress-ready'));
});