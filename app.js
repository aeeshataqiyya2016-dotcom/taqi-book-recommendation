import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { firebaseConfig, isFirebaseConfigured } from './firebase-config.js';

const books=[
{id:'wimpy',title:'Diary of a Wimpy Kid',author:'Jeff Kinney',genre:'Funny',category:'funny',rating:4.8,emoji:'😎',wash:'#f8d9be',cover:'linear-gradient(145deg,#f7cf64,#ed9a76)',coverImage:'./public/wimpy-kid-cover.jfif',review:'A hilarious peek into Greg’s very ordinary, very chaotic middle school life. The doodles make every page feel like his actual diary. Taqi says: “I laughed out loud more than once!”',series:['Rodrick Rules','The Last Straw','Dog Days']},
{id:'percy',title:'Dork Diaries',author:'Rachel Renée Russell',genre:'Funny',category:'funny',rating:4.8,emoji:'📔',wash:'#f8d9ec',cover:'linear-gradient(145deg,#ec72b4,#f5a9d2)',coverImage:'./public/dork-diaries-cover.jfif',review:'Nikki Maxwell navigates school, friendships, and the everyday drama of being a middle-schooler in her illustrated diary. Taqi says: “A funny, doodle-filled read about friendship and fitting in.”',series:['Tales from a Not-So-Popular Party Girl','Tales from a Not-So-Talented Pop Star','Once Upon a Dork']},
{id:'wings',title:'Wings of Fire',author:'Tui T. Sutherland',genre:'Fantasy',category:'fantasy',rating:4.9,emoji:'🐉',wash:'#e9d7f4',cover:'linear-gradient(145deg,#bd77d3,#f1ae76)',coverImage:'./public/wings-of-fire-cover.jfif',review:'Five young dragons, one enormous prophecy, and a whole world to discover. Every dragon has a distinct voice and big feelings. Taqi says: “Pick your favorite dragon, then change your mind five times.”',series:['The Lost Heir','The Hidden Kingdom','The Dark Secret']},
{id:'wonder',title:'Wonder',author:'R. J. Palacio',genre:'Feel-good',category:'adventure',rating:4.8,emoji:'🌟',wash:'#d7f1e8',cover:'linear-gradient(145deg,#73c9bc,#b2dfd3)',coverImage:'./public/wonder-cover.jfif',review:'August Pullman is funny, thoughtful, and impossible not to root for. Told from different points of view, this story is a lovely reminder to choose kind. Taqi says: “Have tissues nearby, just in case.”',series:['Auggie & Me','White Bird']},
{id:'enola',title:'Harry Potter and the Philosopher’s Stone',author:'J. K. Rowling',genre:'Fantasy',category:'fantasy',rating:4.9,emoji:'⚡',wash:'#e1daf1',cover:'linear-gradient(145deg,#312653,#a187bb)',coverImage:'./public/harry-potter-cover.jfif',review:'Harry discovers he is a wizard and begins a new life at Hogwarts, where friendship and a mystery await. Taqi says: “A magical start to a big adventure.”',series:['Harry Potter and the Chamber of Secrets','Harry Potter and the Prisoner of Azkaban','Harry Potter and the Goblet of Fire']},
{id:'matilda',title:'Matilda',author:'Roald Dahl',genre:'Funny',category:'funny',rating:4.8,emoji:'📚',wash:'#f8dbe9',cover:'linear-gradient(145deg,#eb8aa6,#df7398)',coverImage:'./public/matilda-cover.jfif',review:'A book-loving kid discovers she is much more powerful than the grown-ups expect. Mischievous, magical, and made for readers who have ever loved a library. Taqi says: “Matilda gets her own kind of magic.”',series:['Matilda: The Musical']},
{id:'hobbit',title:'The Wonderful Wizard of Oz',author:'L. Frank Baum',genre:'Adventure',category:'adventure',rating:4.8,emoji:'🌪️',wash:'#e2efdc',cover:'linear-gradient(145deg,#8fb783,#b6c777)',coverImage:'./public/wizard-of-oz-cover.jfif',review:'Dorothy travels to the Land of Oz with her new friends, hoping the Wizard can help her get home. Taqi says: “A colorful journey full of courage and friendship.”',series:['The Marvelous Land of Oz','Ozma of Oz','Dorothy and the Wizard in Oz']},
{id:'nevermoor',title:'Nevermoor',author:'Jessica Townsend',genre:'Fantasy',category:'fantasy',rating:4.8,emoji:'☂️',wash:'#e3dcfb',cover:'linear-gradient(145deg,#786bc7,#cf86b5)',coverImage:'./public/nevermoor-cover.jfif',review:'Morrigan Crow is whisked away to a wonderfully strange city full of secret trials and unexpected magic. Cozy, imaginative, and wonderfully surprising. Taqi says: “A rainy-day read that makes everything feel a bit magical.”',series:['Wundersmith','Hollowpox','Silverborn']}
];
const community=[['Dork Diaries','Rachel Renée Russell','📔','#ec72b4','4.8'],['Wings of Fire','Tui T. Sutherland','🐉','#bf83d0','4.9'],['Wonder','R. J. Palacio','🌟','#7bc8b7','4.8'],['Diary of a Wimpy Kid','Jeff Kinney','😎','#efbd61','4.8'],['The Wonderful Wizard of Oz','L. Frank Baum','🌪️','#95b587','4.8']];
const grid=document.querySelector('#bookGrid'),pickList=document.querySelector('#pickList'),searchInput=document.querySelector('#searchInput'),emptyState=document.querySelector('#emptyState');
let activeFilter='all',favorites=new Set(JSON.parse(localStorage.getItem('taqi-favorites')||'[]')),ratings=JSON.parse(localStorage.getItem('taqi-ratings')||'{}'),favoritesOnly=false,toastTimer;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){const q=searchInput.value.trim().toLowerCase(),visible=books.filter(b=>(activeFilter==='all'||b.category===activeFilter)&&(!favoritesOnly||favorites.has(b.id))&&(!q||`${b.title} ${b.author} ${b.genre}`.toLowerCase().includes(q)));grid.innerHTML=visible.map((b,i)=>`<article class="book-card" data-id="${b.id}" style="animation-delay:${i*45}ms"><div class="book-art" style="background:${b.wash}"><div class="book-cover" style="background:${b.cover}">${b.coverImage?`<img src="${b.coverImage}" alt="${esc(b.title)} cover">`:`<span class="cover-emoji">${b.emoji}</span><span class="cover-title">${esc(b.title)}</span><span class="cover-author">${esc(b.author)}</span>`}</div><button class="book-fav ${favorites.has(b.id)?'is-fav':''}" data-fav="${b.id}" aria-label="Toggle ${esc(b.title)} favorite">${favorites.has(b.id)?'♥':'♡'}</button></div><div class="book-meta"><div class="book-title-row"><h3>${esc(b.title)}</h3><span class="rating">★ <b>${(ratings[b.id]||b.rating).toFixed(1)}</b></span></div><div class="book-author">${esc(b.author)}</div><div class="card-bottom"><span class="genre-tag">${esc(b.genre)}</span><span class="series-hint">${b.series.length+1} books <span>↗</span></span></div></div></article>`).join('');emptyState.hidden=visible.length>0;document.querySelector('#favCount').textContent=favorites.size;document.querySelector('#favoritesToggle').classList.toggle('active-favorites',favoritesOnly);document.querySelector('#favoritesToggle').setAttribute('aria-pressed',favoritesOnly)}
function renderPicks(){pickList.innerHTML=community.map((p,i)=>`<div class="pick-row"><span class="pick-number">0${i+1}</span><span class="mini-cover" style="background:${p[3]}">${p[2]}</span><span class="pick-info"><b>${esc(p[0])}</b><small>${esc(p[1])}</small></span><span class="pick-score">★ <b>${p[4]}</b></span></div>`).join('')}
function notify(m){const t=document.querySelector('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),1900)}
function toggleFavorite(id){const b=books.find(x=>x.id===id);if(favorites.has(id)){favorites.delete(id);notify(`Removed ${b.title} from favorites`)}else{favorites.add(id);notify(`Added ${b.title} to favorites ♥`)}localStorage.setItem('taqi-favorites',JSON.stringify([...favorites]));render()}
function openBook(id){const b=books.find(x=>x.id===id);if(!b)return;const rating=ratings[id]||0;document.querySelector('#modalContent').innerHTML=`<div class="modal-top"><div class="modal-cover" style="background:${b.cover}">${b.coverImage?`<img src="${b.coverImage}" alt="${esc(b.title)} cover">`:b.emoji}</div><div><h2 id="modalTitle">${esc(b.title)}</h2><p>by ${esc(b.author)}</p><span class="modal-tag">${esc(b.genre)}</span></div></div><div class="modal-review"><h3>✦ Taqi’s little review</h3><p>${esc(b.review)}</p></div><div class="modal-rating"><span>Your rating:</span><span class="saved-note">${rating?'Thanks for rating!':'Tap a star after you’ve read it'}</span><div class="stars-input" data-rating-id="${b.id}">${[1,2,3,4,5].map(n=>`<button class="${n<=rating?'active':''}" data-star="${n}" aria-label="Rate ${n} out of 5 stars">★</button>`).join('')}</div></div><div class="series-panel"><h3>📚 The series shelf</h3><div class="series-list"><span class="series-book current">${esc(b.title)}</span></div><div class="series-reveal">${b.series.map((s,i)=>`<span class="series-row"><span>${['📘','📗','📙'][i%3]}</span>${esc(s)}</span>`).join('')}</div></div>`;document.querySelector('#modalBackdrop').hidden=false;document.body.style.overflow='hidden'}
grid.addEventListener('click',e=>{const fav=e.target.closest('[data-fav]');if(fav){e.stopPropagation();toggleFavorite(fav.dataset.fav);return}const card=e.target.closest('.book-card');if(card)openBook(card.dataset.id)});
document.querySelector('#filterChips').addEventListener('click',e=>{const chip=e.target.closest('.chip');if(!chip)return;activeFilter=chip.dataset.filter;document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('selected',c===chip));render()});searchInput.addEventListener('input',render);
document.querySelector('#favoritesToggle').addEventListener('click',()=>{favoritesOnly=!favoritesOnly;render();if(favoritesOnly)document.querySelector('#shelf').scrollIntoView({behavior:'smooth'})});
document.querySelector('#modalClose').addEventListener('click',()=>{document.querySelector('#modalBackdrop').hidden=true;document.body.style.overflow=''});document.querySelector('#modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop'){e.currentTarget.hidden=true;document.body.style.overflow=''}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('#modalBackdrop').hidden=true;document.body.style.overflow=''}});
document.querySelector('#modalContent').addEventListener('click',e=>{const star=e.target.closest('[data-star]');if(!star)return;const parent=star.parentElement,id=parent.dataset.ratingId,n=Number(star.dataset.star);ratings[id]=n;localStorage.setItem('taqi-ratings',JSON.stringify(ratings));parent.querySelectorAll('[data-star]').forEach(s=>s.classList.toggle('active',Number(s.dataset.star)<=n));parent.parentElement.querySelector('.saved-note').textContent='Thanks for rating!';render();notify(`Your ${n}-star rating is saved ✨`)});
document.querySelector('#filterButton').addEventListener('click',()=>document.querySelector('#filterChips').scrollIntoView({behavior:'smooth',block:'center'}));render();renderPicks();

let audioContext;function playMagicChime(){try{audioContext=audioContext||new(window.AudioContext||window.webkitAudioContext)();const now=audioContext.currentTime;[660,880,1108].forEach((freq,i)=>{const osc=audioContext.createOscillator(),gain=audioContext.createGain();osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,now+i*.09);gain.gain.exponentialRampToValueAtTime(.055,now+i*.09+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+i*.09+.42);osc.connect(gain);gain.connect(audioContext.destination);osc.start(now+i*.09);osc.stop(now+i*.09+.45)})}catch{}}const openBookWithChime=openBook;openBook=function(id){playMagicChime();openBookWithChime(id)};

const signInButton=document.querySelector('#googleSignIn');
const userMenu=document.querySelector('#userMenu');
const authButtonLabel=document.querySelector('#authButtonLabel');
if(isFirebaseConfigured){
  const firebaseApp=initializeApp(firebaseConfig);
  const auth=getAuth(firebaseApp);
  const provider=new GoogleAuthProvider();
  provider.setCustomParameters({prompt:'select_account'});
  onAuthStateChanged(auth,user=>{
    signInButton.hidden=!!user;
    userMenu.hidden=!user;
    if(user){
      document.querySelector('#userName').textContent=user.displayName||user.email||'Reader';
      const photo=document.querySelector('#userPhoto');
      if(user.photoURL){photo.src=user.photoURL;photo.hidden=false}else photo.hidden=true;
    }
  });
  signInButton.addEventListener('click',async()=>{
    signInButton.disabled=true;
    authButtonLabel.textContent='Opening Google…';
    try{await signInWithPopup(auth,provider)}
    catch(error){
      console.error('Firebase Google sign-in failed:',error.code,error.message);
      const messages={
        'auth/popup-closed-by-user':'Google sign-in was closed before it finished.',
        'auth/popup-blocked':'Your browser blocked the sign-in popup. Allow popups for this site and try again.',
        'auth/unauthorized-domain':'Add this website domain to Firebase Authentication’s authorized domains.',
        'auth/operation-not-allowed':'Enable Google as a sign-in provider in Firebase Authentication.',
        'auth/network-request-failed':'Firebase could not reach Google sign-in. Check your connection and try again.',
        'auth/cancelled-popup-request':'A Google sign-in popup is already open. Finish it or close it, then try again.'
      };
      notify(messages[error.code]||'Google sign-in could not finish. Please try again.');
    }finally{signInButton.disabled=false;authButtonLabel.textContent='Sign in with Google'}
  });
  document.querySelector('#signOut').addEventListener('click',async()=>{
    try{await signOut(auth);notify('You’re signed out.')}
    catch{notify('Could not sign out. Please try again.')}
  });
}else{
  signInButton.addEventListener('click',()=>notify('Add your Firebase web app config to firebase-config.js to enable Google sign-in.'));
}
