/* ═══════════════════════════════════════════════════════════
   DAILY OS — app.js
   ═══════════════════════════════════════════════════════════ */

// ── Habit Library ────────────────────────────────────────────
const HABIT_LIBRARY = {
  "Fitness": [
    {id:"h_run",label:"Running",emoji:"🏃"},{id:"h_walk",label:"Walking",emoji:"🚶"},
    {id:"h_gym",label:"Gym",emoji:"💪"},{id:"h_cycle",label:"Cycling",emoji:"🚴"},
    {id:"h_swim",label:"Swimming",emoji:"🏊"},{id:"h_yoga",label:"Yoga",emoji:"🧘"},
    {id:"h_pilates",label:"Pilates",emoji:"🤸"},{id:"h_hiit",label:"HIIT",emoji:"⚡"},
    {id:"h_stretch",label:"Stretching",emoji:"🙆"},{id:"h_hike",label:"Hiking",emoji:"🥾"},
    {id:"h_box",label:"Boxing",emoji:"🥊"},{id:"h_climb",label:"Climbing",emoji:"🧗"},
    {id:"h_crossfit",label:"CrossFit",emoji:"🏋️"},{id:"h_jump",label:"Jump Rope",emoji:"🪢"},
    {id:"h_pushups",label:"Push-ups",emoji:"💪"},{id:"h_pullups",label:"Pull-ups",emoji:"🏋️"},
    {id:"h_steps",label:"10k Steps",emoji:"👟"},{id:"h_dance",label:"Dancing",emoji:"💃"},
  ],
  "Sports": [
    {id:"h_football",label:"Football",emoji:"⚽"},{id:"h_basketball",label:"Basketball",emoji:"🏀"},
    {id:"h_tennis",label:"Tennis",emoji:"🎾"},{id:"h_cricket",label:"Cricket",emoji:"🏏"},
    {id:"h_baseball",label:"Baseball",emoji:"⚾"},{id:"h_volleyball",label:"Volleyball",emoji:"🏐"},
    {id:"h_badminton",label:"Badminton",emoji:"🏸"},{id:"h_golf",label:"Golf",emoji:"⛳"},
    {id:"h_rugby",label:"Rugby",emoji:"🏉"},{id:"h_hockey",label:"Hockey",emoji:"🏒"},
    {id:"h_tabletennis",label:"Table Tennis",emoji:"🏓"},{id:"h_squash",label:"Squash",emoji:"🎯"},
    {id:"h_ski",label:"Skiing",emoji:"⛷️"},{id:"h_snowboard",label:"Snowboarding",emoji:"🏂"},
    {id:"h_surf",label:"Surfing",emoji:"🏄"},{id:"h_skate",label:"Skateboarding",emoji:"🛹"},
    {id:"h_row",label:"Rowing",emoji:"🚣"},{id:"h_sail",label:"Sailing",emoji:"⛵"},
    {id:"h_bowl",label:"Bowling",emoji:"🎳"},{id:"h_pool",label:"Billiards/Pool",emoji:"🎱"},
    {id:"h_darts",label:"Darts",emoji:"🎯"},{id:"h_archery",label:"Archery",emoji:"🏹"},
    {id:"h_fence",label:"Fencing",emoji:"🤺"},{id:"h_wrestle",label:"Wrestling",emoji:"🤼"},
    {id:"h_judo",label:"Judo",emoji:"🥋"},{id:"h_karate",label:"Karate",emoji:"🥋"},
    {id:"h_mma",label:"MMA",emoji:"🥊"},{id:"h_handball",label:"Handball",emoji:"🤾"},
    {id:"h_lacrosse",label:"Lacrosse",emoji:"🥍"},{id:"h_waterpolo",label:"Water Polo",emoji:"🏊"},
    {id:"h_triathlon",label:"Triathlon",emoji:"🏅"},{id:"h_marathon",label:"Marathon Prep",emoji:"🏃"},
    {id:"h_cycling_race",label:"Road Cycling",emoji:"🚵"},{id:"h_muay_thai",label:"Muay Thai",emoji:"🥊"},
    {id:"h_bjj",label:"BJJ",emoji:"🥋"},{id:"h_padel",label:"Padel",emoji:"🎾"},
    {id:"h_pickleball",label:"Pickleball",emoji:"🏓"},
  ],
  "Mind & Wellness": [
    {id:"h_journal",label:"Journal",emoji:"📓"},{id:"h_meditate",label:"Meditation",emoji:"🧘"},
    {id:"h_read",label:"Reading",emoji:"📚"},{id:"h_gratitude",label:"Gratitude",emoji:"🙏"},
    {id:"h_breathe",label:"Breathwork",emoji:"🌬️"},{id:"h_therapy",label:"Therapy",emoji:"💬"},
    {id:"h_cold",label:"Cold Shower",emoji:"🚿"},{id:"h_affirm",label:"Affirmations",emoji:"✨"},
    {id:"h_mindful",label:"Mindfulness",emoji:"🌿"},{id:"h_nap",label:"Nap / Rest",emoji:"😴"},
    {id:"h_screenoff",label:"Screen-free hr",emoji:"📵"},{id:"h_nature",label:"Time in Nature",emoji:"🌳"},
    {id:"h_sunlight",label:"Sunlight",emoji:"☀️"},{id:"h_posture",label:"Posture check",emoji:"🪑"},
  ],
  "Work & Study": [
    {id:"h_deepwork",label:"Deep Work",emoji:"💼"},{id:"h_code",label:"Coding",emoji:"💻"},
    {id:"h_write",label:"Writing",emoji:"✍️"},{id:"h_plan",label:"Planning",emoji:"📋"},
    {id:"h_study",label:"Study",emoji:"📖"},{id:"h_research",label:"Research",emoji:"🔬"},
    {id:"h_emails",label:"Clear Inbox",emoji:"📧"},{id:"h_sideproject",label:"Side Project",emoji:"🚀"},
    {id:"h_review",label:"Weekly Review",emoji:"🔄"},{id:"h_creative",label:"Creative Work",emoji:"🎨"},
    {id:"h_networking",label:"Networking",emoji:"🤝"},{id:"h_nocode",label:"No-Code Build",emoji:"🛠️"},
  ],
  "Learning": [
    {id:"h_course",label:"Online Course",emoji:"🎓"},{id:"h_language",label:"Language",emoji:"🌍"},
    {id:"h_flashcards",label:"Flashcards",emoji:"🃏"},{id:"h_podcast",label:"Podcast",emoji:"🎙️"},
    {id:"h_documentary",label:"Documentary",emoji:"🎬"},{id:"h_tutorial",label:"Tutorial",emoji:"📺"},
    {id:"h_newsletter",label:"Newsletter",emoji:"📰"},{id:"h_bookchapter",label:"Book Chapter",emoji:"📑"},
  ],
  "Lifestyle": [
    {id:"h_water",label:"Hydration",emoji:"💧"},{id:"h_healthy",label:"Healthy Eating",emoji:"🥗"},
    {id:"h_nosugar",label:"No Sugar",emoji:"🚫"},{id:"h_noalcohol",label:"No Alcohol",emoji:"🍵"},
    {id:"h_sleep",label:"Sleep on time",emoji:"🌙"},{id:"h_morning",label:"Morning Routine",emoji:"☀️"},
    {id:"h_evening",label:"Evening Routine",emoji:"🌆"},{id:"h_vitamins",label:"Vitamins",emoji:"💊"},
    {id:"h_skincare",label:"Skincare",emoji:"✨"},{id:"h_cook",label:"Cook at Home",emoji:"🍳"},
    {id:"h_nofastfood",label:"No Fast Food",emoji:"🥦"},{id:"h_intermittent",label:"Intermittent Fast",emoji:"⏱️"},
  ],
  "Games & Hobbies": [
    {id:"h_poker",label:"Poker",emoji:"♠️"},{id:"h_chess",label:"Chess",emoji:"♟️"},
    {id:"h_gaming",label:"Gaming",emoji:"🎮"},{id:"h_guitar",label:"Guitar",emoji:"🎸"},
    {id:"h_piano",label:"Piano",emoji:"🎹"},{id:"h_draw",label:"Drawing",emoji:"✏️"},
    {id:"h_photo",label:"Photography",emoji:"📸"},{id:"h_garden",label:"Gardening",emoji:"🌱"},
    {id:"h_paint",label:"Painting",emoji:"🎨"},{id:"h_cooking_h",label:"Cooking",emoji:"👨‍🍳"},
    {id:"h_knit",label:"Knitting",emoji:"🧶"},{id:"h_sing",label:"Singing",emoji:"🎤"},
    {id:"h_drums",label:"Drums",emoji:"🥁"},{id:"h_video_edit",label:"Video Editing",emoji:"🎞️"},
    {id:"h_podcast_rec",label:"Record Podcast",emoji:"🎙️"},{id:"h_origami",label:"Origami",emoji:"🦢"},
    {id:"h_sudoku",label:"Sudoku/Puzzle",emoji:"🧩"},{id:"h_magic",label:"Card Magic",emoji:"🃏"},
  ],
  "Social & Family": [
    {id:"h_family",label:"Family Time",emoji:"👨‍👩‍👦"},{id:"h_friends",label:"Meet Friends",emoji:"👥"},
    {id:"h_callparents",label:"Call Parents",emoji:"📞"},{id:"h_datenight",label:"Date Night",emoji:"❤️"},
    {id:"h_volunteer",label:"Volunteer",emoji:"🙌"},{id:"h_mentor",label:"Mentoring",emoji:"🎓"},
    {id:"h_nosmedia",label:"Off Social Media",emoji:"📵"},
  ],
};

// ── Quotes ───────────────────────────────────────────────────
const QUOTES = [
  {text:"The secret of getting ahead is getting started.",author:"Mark Twain"},
  {text:"Small daily improvements are the key to staggering long-term results.",author:"Robin Sharma"},
  {text:"You don't have to be great to start, but you have to start to be great.",author:"Zig Ziglar"},
  {text:"Discipline is the bridge between goals and accomplishment.",author:"Jim Rohn"},
  {text:"Every action you take is a vote for the type of person you wish to become.",author:"James Clear"},
  {text:"Success is the sum of small efforts, repeated day in and day out.",author:"Robert Collier"},
  {text:"We are what we repeatedly do. Excellence, then, is not an act, but a habit.",author:"Aristotle"},
  {text:"The only way to do great work is to love what you do.",author:"Steve Jobs"},
  {text:"Don't count the days, make the days count.",author:"Muhammad Ali"},
  {text:"Your future is created by what you do today, not tomorrow.",author:"Robert Kiyosaki"},
  {text:"One day or day one. You decide.",author:"Unknown"},
  {text:"Progress, not perfection.",author:"Unknown"},
  {text:"The best time to plant a tree was 20 years ago. The second best time is now.",author:"Chinese Proverb"},
  {text:"Push yourself, because no one else is going to do it for you.",author:"Unknown"},
  {text:"Wake up with determination. Go to bed with satisfaction.",author:"Unknown"},
];

// ── Storage ──────────────────────────────────────────────────
const DB = {
  get:(k,fb=null)=>{ try{const v=localStorage.getItem(k);return v?JSON.parse(v):fb}catch{return fb} },
  set:(k,v)=>{ try{localStorage.setItem(k,JSON.stringify(v))}catch{} },
};
const todayKey=()=>new Date().toISOString().slice(0,10);
const getDay=(k)=>{ const d=DB.get('days',{}); return d[k]||{habits:{},todos:[],meetings:[],notes:'',mood:0,water:0,sleep:0,focusSessions:0,gratitude:['','',''],aiSummary:'',journal:{morning:'',midday:'',highlights:'',challenges:'',evening:'',intention:'',free:''},schedule:[]}; };
const saveDay=(k,data)=>{ const d=DB.get('days',{}); d[k]=data; DB.set('days',d); };
const getSettings=()=>DB.get('settings',{name:'',theme:'dawn',habits:[{id:'h_journal',label:'Journal',emoji:'📓'},{id:'h_read',label:'Reading',emoji:'📚'},{id:'h_walk',label:'Walking',emoji:'🚶'}],reminders:[],apiKey:''});
const saveSettings=(s)=>DB.set('settings',s);
const esc=(s)=>{ if(!s)return''; const d=document.createElement('div'); d.textContent=s; return d.innerHTML; };

// ── Streak helper ─────────────────────────────────────────────
function getStreak(habitId) {
  const days=DB.get('days',{}); let streak=0;
  const d=new Date(); d.setDate(d.getDate()-1);
  for(let i=0;i<365;i++){
    const k=d.toISOString().slice(0,10);
    if(days[k]&&days[k].habits&&days[k].habits[habitId]){ streak++; d.setDate(d.getDate()-1); }
    else break;
  }
  return streak;
}
function getBestStreak(habitId) {
  const days=DB.get('days',{}); const keys=Object.keys(days).sort();
  let best=0,cur=0;
  for(const k of keys){ if(days[k].habits&&days[k].habits[habitId]){cur++;best=Math.max(best,cur);}else cur=0; }
  return best;
}

// ── Day offset (Today view date navigation) ───────────────────
let dayOffset=0; // 0=today, -1=yesterday, etc.
function getOffsetKey(offset=0){ const d=new Date(); d.setDate(d.getDate()+offset); return d.toISOString().slice(0,10); }

// ── Navigation ────────────────────────────────────────────────
let currentView='dashboard';
document.querySelectorAll('.nav-item').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    currentView=btn.dataset.view;
    sessionStorage.setItem('lastView', currentView);
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    document.getElementById('view-'+currentView).classList.add('active');
    if(currentView==='dashboard') renderDashboard();
    if(currentView==='today') renderToday();
    if(currentView==='calendar') renderCalendar();
    if(currentView==='stats') renderStats();
    if(currentView==='settings') renderSettings();
    if(currentView==='journal') renderJournal();
    if(currentView==='planner') renderPlanner();
  });
});
function switchView(name){
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
  document.querySelector(`[data-view="${name}"]`).classList.add('active');
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+name).classList.add('active');
  currentView=name;
}

// ── Keyboard shortcut ⌘K ────────────────────────────────────
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key==='k'){ e.preventDefault(); openQuickModal(); }
});

// ── Theme ─────────────────────────────────────────────────────
const THEMES=['dawn','midnight','ocean','sunset','forest','rose'];
const THEME_LABELS={dawn:'Dawn',midnight:'Midnight',ocean:'Ocean',sunset:'Sunset',forest:'Forest',rose:'Rose'};
const THEME_GRADIENTS={dawn:'linear-gradient(135deg,#6366f1,#8b5cf6)',midnight:'linear-gradient(135deg,#7c3aed,#2563eb)',ocean:'linear-gradient(135deg,#0ea5e9,#06b6d4)',sunset:'linear-gradient(135deg,#f43f5e,#f97316)',forest:'linear-gradient(135deg,#10b981,#16a34a)',rose:'linear-gradient(135deg,#e879f9,#a855f7)'};
function applyTheme(t){ document.body.dataset.theme=t; }

// ── Dashboard ─────────────────────────────────────────────────
function renderDashboard(){
  const key=todayKey(), day=getDay(key), settings=getSettings();
  const now=new Date();
  const hr=now.getHours();
  const greet=hr<12?'Good morning':'hr<17'?'Good afternoon':'Good evening';
  const name=settings.name?`, ${settings.name}`:'';
  document.getElementById('dashGreeting').textContent=(hr<12?'Good morning':(hr<17?'Good afternoon':'Good evening'))+name+' ⚡';
  const MONTHS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  document.getElementById('dashDate').textContent=`${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()} ${now.getFullYear()}`;

  // Ring
  const total=settings.habits.length+(day.todos||[]).length;
  const done=settings.habits.filter(h=>day.habits&&day.habits[h.id]).length+(day.todos||[]).filter(t=>t.done).length;
  const pct=total>0?Math.round((done/total)*100):0;
  const circ=364.4;
  document.getElementById('mainRing').style.strokeDashoffset=circ*(1-pct/100);
  document.getElementById('ringPct').textContent=pct+'%';

  // Mini stats
  const hDone=settings.habits.filter(h=>day.habits&&day.habits[h.id]).length;
  const tDone=(day.todos||[]).filter(t=>t.done).length;
  document.getElementById('mHabits').textContent=`${hDone}/${settings.habits.length}`;
  document.getElementById('mTasks').textContent=`${tDone}/${(day.todos||[]).length}`;
  document.getElementById('mFocus').textContent=day.focusSessions||0;
  document.getElementById('mWater').textContent=day.water||0;

  // Sidebar streak
  const maxStreak=settings.habits.length>0?Math.max(...settings.habits.map(h=>getStreak(h.id)),0):0;
  document.getElementById('sidebarStreakNum').textContent=maxStreak;
  document.getElementById('sidebarUser').textContent=settings.name||'My Dashboard';

  // Mood
  renderMoodRow('dashMoodRow', day.mood, (m)=>{ const d=getDay(key); d.mood=m; saveDay(key,d); renderMoodRow('dashMoodRow',m,null); renderMoodRow('todayMoodRow',m,null); });

  // Week chart
  renderWeekChart();

  // Dash habits
  const dl=document.getElementById('dashHabits');
  dl.innerHTML='';
  if(!settings.habits.length){ dl.innerHTML='<p class="hint" style="text-align:center;padding:12px">No habits yet. Add some in Settings.</p>'; return; }
  settings.habits.forEach(h=>{
    const isDone=!!(day.habits&&day.habits[h.id]);
    const streak=getStreak(h.id);
    const row=document.createElement('div');
    row.className='dash-habit-row'+(isDone?' done':'');
    row.innerHTML=`<div class="dash-habit-dot"></div><span style="font-size:16px">${h.emoji||'⭕'}</span><span class="dash-habit-name">${esc(h.label)}</span>${streak>0?`<span class="dash-habit-streak">🔥 ${streak}d</span>`:''}`;
    dl.appendChild(row);
  });

  // Week summary strip
  renderWeekSummary();

  // Quote
  const q=QUOTES[Math.floor(Date.now()/86400000)%QUOTES.length];
  document.getElementById('quoteText').textContent=q.text;
  document.getElementById('quoteAuthor').textContent='— '+q.author;

  // Week range label
  const mon=new Date(now); mon.setDate(now.getDate()-now.getDay()+1);
  const sun=new Date(mon); sun.setDate(mon.getDate()+6);
  document.getElementById('weekRange').textContent=`${MONTHS[mon.getMonth()]} ${mon.getDate()} – ${MONTHS[sun.getMonth()]} ${sun.getDate()}`;
}

function renderWeekChart(){
  const chart=document.getElementById('weekChart');
  chart.innerHTML='';
  const DAYS_SHORT=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const now=new Date(); const todayK=todayKey();
  const allDays=DB.get('days',{}); const settings=getSettings();
  for(let i=6;i>=0;i--){
    const d=new Date(now); d.setDate(now.getDate()-i);
    const k=d.toISOString().slice(0,10);
    const dayData=allDays[k];
    const total=settings.habits.length; let done=0;
    if(dayData&&total>0) done=settings.habits.filter(h=>dayData.habits&&dayData.habits[h.id]).length;
    const pct=total>0?Math.round((done/total)*100):0;
    const isToday=k===todayK;
    const col=document.createElement('div');
    col.className='week-bar-col'+(isToday?' today':'');
    col.innerHTML=`<div class="week-bar-track"><div class="week-bar-fill" style="height:${pct}%"></div></div><div class="week-bar-label">${DAYS_SHORT[d.getDay()]}</div>`;
    chart.appendChild(col);
  }
}

// ── Today View ────────────────────────────────────────────────
function renderToday(){
  const key=getOffsetKey(dayOffset), day=getDay(key), settings=getSettings();
  const now=new Date(key+'T00:00:00');
  const today=new Date(); today.setHours(0,0,0,0);
  const isToday=now.getTime()===today.getTime();
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  document.getElementById('todayHeading').textContent=isToday?`${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`:`${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`;
  document.getElementById('todaySubtext').textContent=isToday?`${now.getFullYear()} · Day ${Math.ceil((now-new Date(now.getFullYear(),0,1))/86400000)} of 365`:`${now.getFullYear()} — ${dayOffset===0?'Today':dayOffset===-1?'Yesterday':`${Math.abs(dayOffset)} days ago`}`;
  // Nav buttons
  const nextBtn=document.getElementById('nextDayBtn');
  if(nextBtn) nextBtn.disabled=(dayOffset>=0);

  renderMoodRow('todayMoodRow', day.mood, (m)=>{ const d=getDay(key); d.mood=m; saveDay(key,d); renderMoodRow('todayMoodRow',m,null); renderMoodRow('dashMoodRow',m,null); });
  renderWater(day);
  renderSleep(day);
  renderHabits(day, settings);
  renderTodos(day);
  renderMeetings(day);

  // Gratitude
  const grats=day.gratitude||['','',''];
  document.querySelectorAll('.grat-input').forEach((inp,i)=>{
    inp.value=grats[i]||'';
    inp.oninput=()=>{ const d=getDay(key); d.gratitude=d.gratitude||['','','']; d.gratitude[i]=inp.value; saveDay(key,d); };
  });

  // Notes
  const n=document.getElementById('dayNotes'); n.value=day.notes||'';
  n.oninput=()=>{ const d=getDay(key); d.notes=n.value; saveDay(key,d); };
}

// Mood
function renderMoodRow(rowId, currentMood, onChange){
  const row=document.getElementById(rowId); if(!row)return;
  row.querySelectorAll('.mood-btn').forEach(btn=>{
    const m=parseInt(btn.dataset.mood);
    btn.classList.toggle('active', m===currentMood);
    btn.onclick=()=>{ if(onChange)onChange(m); };
  });
}

// Water
function renderWater(day){
  const g=document.getElementById('waterGlasses'); if(!g)return;
  g.innerHTML='';
  const count=day.water||0;
  for(let i=0;i<8;i++){
    const btn=document.createElement('button');
    btn.className='water-glass'+(i<count?' filled':'');
    btn.textContent='💧';
    btn.addEventListener('click',()=>{
      const key=getOffsetKey(dayOffset); const d=getDay(key);
      d.water=i<d.water?i:(i+1); saveDay(key,d);
      renderWater(d);
      document.getElementById('mWater').textContent=d.water||0;
    });
    g.appendChild(btn);
  }
  document.getElementById('waterCount').textContent=`${count} / 8 glasses`;
}

// Sleep
function renderSleep(day){
  const slider=document.getElementById('sleepSlider'); if(!slider)return;
  const val=day.sleep||0; slider.value=val;
  document.getElementById('sleepVal').textContent=val>0?val+'h':'0h';
  const labels=['Not tracked','😴 Rough night','😴 Very short','😕 Short','😐 Below average','😐 Average','🙂 Decent','😊 Good','😊 Good','🤩 Great','🤩 Great','🌟 Excellent','🌟 Perfect'];
  document.getElementById('sleepLabel').textContent=labels[Math.min(Math.floor(val),12)]||'Not tracked';
  slider.oninput=()=>{
    const h=parseFloat(slider.value); const key=getOffsetKey(dayOffset); const d=getDay(key);
    d.sleep=h; saveDay(key,d);
    document.getElementById('sleepVal').textContent=h+'h';
    document.getElementById('sleepLabel').textContent=labels[Math.min(Math.floor(h),12)]||'';
  };
}

// Habits
function renderHabits(day, settings){
  const container=document.getElementById('todayHabitsList');
  const empty=document.getElementById('habitsEmpty');
  if(!settings.habits.length){ container.innerHTML=''; empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');
  const wrap=document.createElement('div'); wrap.className='habits-list';
  settings.habits.forEach(h=>{
    const done=!!(day.habits&&day.habits[h.id]);
    const streak=getStreak(h.id);
    const row=document.createElement('div'); row.className='habit-row'+(done?' done':'');
    row.innerHTML=`<div class="habit-check">${done?'✓':''}</div><span class="habit-emoji">${h.emoji||'⭕'}</span><span class="habit-name">${esc(h.label)}</span><span class="habit-streak-badge${streak>0?'':' cold'}">${streak>0?`🔥 ${streak}d`:'No streak'}</span>`;
    row.addEventListener('click',()=>{
      const key=getOffsetKey(dayOffset); const d=getDay(key);
      d.habits=d.habits||{}; const wasAll=settings.habits.every(x=>d.habits[x.id]);
      d.habits[h.id]=!d.habits[h.id]; saveDay(key,d);
      const nowAll=settings.habits.every(x=>d.habits[x.id]);
      if(nowAll&&!wasAll) launchConfetti();
      renderHabits(d,settings); renderDashboard();
    });
    wrap.appendChild(row);
  });
  container.innerHTML=''; container.appendChild(wrap);
}

// Todos
function renderTodos(day){
  const container=document.getElementById('todayTodoList');
  const empty=document.getElementById('todosEmpty');
  const todos=day.todos||[];
  if(!todos.length){ container.innerHTML=''; empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');
  const pClass={critical:'p-critical',high:'p-high',medium:'p-medium',low:'p-low'};
  const wrap=document.createElement('div'); wrap.className='todo-list';
  todos.forEach(t=>{
    const row=document.createElement('div'); row.className='todo-row'+(t.done?' done':'');
    row.innerHTML=`<div class="priority-dot ${pClass[t.priority||'medium']}"></div><div class="todo-cb">${t.done?'✓':''}</div><span class="todo-text">${esc(t.text)}</span><button class="todo-del">✕</button>`;
    row.querySelector('.todo-cb').addEventListener('click',()=>toggleTodo(t.id));
    row.querySelector('.todo-text').addEventListener('click',()=>toggleTodo(t.id));
    row.querySelector('.todo-del').addEventListener('click',()=>deleteTodo(t.id));
    wrap.appendChild(row);
  });
  container.innerHTML=''; container.appendChild(wrap);
}
function toggleTodo(id){ const key=getOffsetKey(dayOffset); const d=getDay(key); d.todos=d.todos.map(t=>t.id===id?{...t,done:!t.done}:t); saveDay(key,d); renderTodos(d); renderDashboard(); }
function deleteTodo(id){ const key=getOffsetKey(dayOffset); const d=getDay(key); d.todos=d.todos.filter(t=>t.id!==id); saveDay(key,d); renderTodos(d); renderDashboard(); }

const addTodoBtn=document.getElementById('addTodoBtn');
const todoAdd=document.getElementById('todoAdd');
addTodoBtn.addEventListener('click',()=>{ todoAdd.classList.toggle('hidden'); if(!todoAdd.classList.contains('hidden'))document.getElementById('todoInput').focus(); });
document.getElementById('todoCancel').addEventListener('click',()=>{ todoAdd.classList.add('hidden'); document.getElementById('todoInput').value=''; });
function submitTodo(){
  const text=document.getElementById('todoInput').value.trim(); if(!text)return;
  const priority=document.getElementById('todoPriority').value;
  const key=getOffsetKey(dayOffset); const d=getDay(key); d.todos=d.todos||[];
  d.todos.push({id:Date.now(),text,done:false,priority}); saveDay(key,d);
  document.getElementById('todoInput').value=''; todoAdd.classList.add('hidden');
  renderTodos(d); renderDashboard(); showToast('Task added');
}
document.getElementById('todoSubmit').addEventListener('click',submitTodo);
document.getElementById('todoInput').addEventListener('keydown',e=>{ if(e.key==='Enter')submitTodo(); if(e.key==='Escape')todoAdd.classList.add('hidden'); });

// Meetings
function renderMeetings(day){
  const container=document.getElementById('todayMeetingsList');
  const empty=document.getElementById('meetingsEmpty');
  const meetings=day.meetings||[];
  if(!meetings.length){ container.innerHTML=''; empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');
  const BADGE={great:'b-great',good:'b-good',okay:'b-okay',bad:'b-bad'};
  const LABEL={great:'🚀 Great',good:'👍 Good',okay:'😐 Okay',bad:'😔 Rough'};
  const wrap=document.createElement('div'); wrap.className='meetings-list';
  meetings.forEach(m=>{
    const card=document.createElement('div'); card.className='meeting-card';
    card.innerHTML=`
      <div class="meeting-body">
        <div class="meeting-top">
          <span class="meeting-title">${esc(m.title)}</span>
          ${m.rating?`<span class="meeting-badge ${BADGE[m.rating]||''}">${LABEL[m.rating]||m.rating}</span>`:''}
          ${m.duration?`<span class="meeting-dur">⏱ ${m.duration}min</span>`:''}
        </div>
        ${m.notes?`<p class="meeting-notes">${esc(m.notes)}</p>`:''}
        ${m.learned?`<p class="meeting-learned">💡 ${esc(m.learned)}</p>`:''}
        ${m.actions?`<p class="meeting-notes">📌 ${esc(m.actions)}</p>`:''}
      </div>
      <div class="meeting-actions-row">
        <button class="edit-m" title="Edit">✏️</button>
        <button class="del-m" title="Delete">✕</button>
      </div>`;
    card.querySelector('.edit-m').addEventListener('click',()=>openMeetingModal(m));
    card.querySelector('.del-m').addEventListener('click',()=>{
      const key=getOffsetKey(dayOffset); const d=getDay(key); d.meetings=d.meetings.filter(x=>x.id!==m.id);
      saveDay(key,d); renderMeetings(d); renderDashboard();
    });
    wrap.appendChild(card);
  });
  container.innerHTML=''; container.appendChild(wrap);
}

// ── Meeting Modal ─────────────────────────────────────────────
let editMeetingId=null, selectedRating='';
const meetingModal=document.getElementById('meetingModal');
document.getElementById('addMeetingBtn').addEventListener('click',()=>openMeetingModal(null));
document.getElementById('closeMeetingModal').addEventListener('click',closeMeetingModal);
document.getElementById('cancelMeeting').addEventListener('click',closeMeetingModal);
meetingModal.addEventListener('click',e=>{ if(e.target===meetingModal)closeMeetingModal(); });
function openMeetingModal(m){
  editMeetingId=m?m.id:null;
  document.getElementById('meetingModalTitle').textContent=m?'Edit Session':'Log Meeting / Session';
  document.getElementById('meetingTitle').value=m?m.title:'';
  document.getElementById('meetingNotes').value=m?m.notes||'':'';
  document.getElementById('meetingLearned').value=m?m.learned||'':'';
  document.getElementById('meetingActions').value=m?m.actions||'':'';
  document.getElementById('meetingDuration').value=m?m.duration||'':'';
  selectedRating=m?m.rating||'':'';
  document.querySelectorAll('.rating-opt').forEach(b=>b.classList.toggle('sel',b.dataset.r===selectedRating));
  showModal(meetingModal); setTimeout(()=>document.getElementById('meetingTitle').focus(),60);
}
function closeMeetingModal(){ hideModal(meetingModal); editMeetingId=null; selectedRating=''; }
document.querySelectorAll('.rating-opt').forEach(btn=>{
  btn.addEventListener('click',()=>{ selectedRating=btn.dataset.r; document.querySelectorAll('.rating-opt').forEach(b=>b.classList.remove('sel')); btn.classList.add('sel'); });
});
document.getElementById('saveMeeting').addEventListener('click',()=>{
  const title=document.getElementById('meetingTitle').value.trim(); if(!title){document.getElementById('meetingTitle').focus();return;}
  const key=getOffsetKey(dayOffset); const d=getDay(key); d.meetings=d.meetings||[];
  const entry={id:editMeetingId||Date.now(),title,rating:selectedRating,duration:document.getElementById('meetingDuration').value,notes:document.getElementById('meetingNotes').value.trim(),learned:document.getElementById('meetingLearned').value.trim(),actions:document.getElementById('meetingActions').value.trim()};
  if(editMeetingId) d.meetings=d.meetings.map(m=>m.id===editMeetingId?entry:m);
  else d.meetings.push(entry);
  saveDay(key,d); renderMeetings(d); renderDashboard(); closeMeetingModal();
  showToast(editMeetingId?'Session updated':'Session logged');
});

// ── Pomodoro ─────────────────────────────────────────────────
let pomoInterval=null, pomoSeconds=25*60, pomoRunning=false;
function updatePomoDisplay(){ const m=Math.floor(pomoSeconds/60); const s=pomoSeconds%60; document.getElementById('pomoDisplay').textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`; }
document.getElementById('pomoStart').addEventListener('click',()=>{
  if(pomoRunning){
    clearInterval(pomoInterval); pomoRunning=false;
    document.getElementById('pomoStart').textContent='▶ Resume';
    document.getElementById('pomoStart').classList.remove('running');
  } else {
    pomoRunning=true;
    document.getElementById('pomoStart').textContent='⏸ Pause';
    document.getElementById('pomoStart').classList.add('running');
    pomoInterval=setInterval(()=>{
      pomoSeconds--;
      updatePomoDisplay();
      if(pomoSeconds<=0){
        clearInterval(pomoInterval); pomoRunning=false;
        document.getElementById('pomoStart').textContent='▶ Start';
        document.getElementById('pomoStart').classList.remove('running');
        pomoSeconds=25*60; updatePomoDisplay();
        const key=todayKey(); const d=getDay(key);
        d.focusSessions=(d.focusSessions||0)+1; saveDay(key,d);
        document.getElementById('pomoCount').textContent=d.focusSessions;
        document.getElementById('mFocus').textContent=d.focusSessions;
        showToast('🍅 Focus session complete!');
        if(Notification.permission==='granted') new Notification('Daily OS',{body:'Pomodoro complete! Time for a break.'});
      }
    },1000);
  }
});
document.getElementById('pomoReset').addEventListener('click',()=>{
  clearInterval(pomoInterval); pomoRunning=false; pomoSeconds=25*60; updatePomoDisplay();
  document.getElementById('pomoStart').textContent='▶ Start';
  document.getElementById('pomoStart').classList.remove('running');
});
// Init pomodoro count
function initPomodoro(){ const d=getDay(todayKey()); document.getElementById('pomoCount').textContent=d.focusSessions||0; }

// ── Calendar ─────────────────────────────────────────────────
let calMode='heatmap', calYear=new Date().getFullYear(), calMonth=new Date().getMonth(), calFilterHabit=null;
document.querySelectorAll('.toggle-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    calMode=btn.dataset.calview;
    document.querySelectorAll('.toggle-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
    document.getElementById('heatmapView').classList.toggle('hidden',calMode!=='heatmap');
    document.getElementById('monthlyView').classList.toggle('hidden',calMode!=='monthly');
    if(calMode==='heatmap') renderHeatmap();
    else renderMonthly();
  });
});
document.getElementById('calPrev').addEventListener('click',()=>{ calMonth--; if(calMonth<0){calMonth=11;calYear--;} renderMonthly(); });
document.getElementById('calNext').addEventListener('click',()=>{ calMonth++; if(calMonth>11){calMonth=0;calYear++;} renderMonthly(); });
function renderCalendar(){ if(calMode==='heatmap') renderHeatmap(); else renderMonthly(); }

function renderHabitFilter(containerId, onChange){
  const settings=getSettings();
  const container=document.getElementById(containerId); if(!container)return;
  container.innerHTML='';
  const all=document.createElement('button'); all.className='filter-chip'+(calFilterHabit===null?' active':''); all.textContent='All'; all.addEventListener('click',()=>{ calFilterHabit=null; onChange(); }); container.appendChild(all);
  settings.habits.forEach(h=>{ const btn=document.createElement('button'); btn.className='filter-chip'+(calFilterHabit===h.id?' active':''); btn.textContent=`${h.emoji} ${h.label}`; btn.addEventListener('click',()=>{ calFilterHabit=h.id; onChange(); }); container.appendChild(btn); });
}

function renderHeatmap(){
  renderHabitFilter('heatmapFilter', renderHeatmap);
  const allDays=DB.get('days',{}); const settings=getSettings();
  const today=todayKey(); const habitsToShow=calFilterHabit?settings.habits.filter(h=>h.id===calFilterHabit):settings.habits;
  const grid=document.getElementById('heatmapGrid'); if(!grid)return;
  grid.innerHTML='';
  const monthsEl=document.getElementById('heatmapMonths'); monthsEl.innerHTML='';

  // Legend
  const ls=document.getElementById('legendSquares'); ls.innerHTML='';
  [0,1,2,3,4].forEach(i=>{ const sq=document.createElement('div'); sq.className=`legend-sq hm-${i}`; ls.appendChild(sq); });

  // Day-of-week labels
  const dayLabels=document.createElement('div'); dayLabels.className='heatmap-day-labels';
  ['','M','','W','','F',''].forEach(l=>{ const d=document.createElement('div'); d.className='heatmap-day-lbl'; d.textContent=l; dayLabels.appendChild(d); });
  grid.appendChild(dayLabels);

  // Build 52 weeks
  const end=new Date(); const start=new Date(end); start.setFullYear(end.getFullYear()-1); start.setDate(start.getDate()-start.getDay());
  const weeks=[]; let week=[]; let d=new Date(start);
  const monthPositions={};
  while(d<=end||week.length>0){
    if(d>end&&week.length>0){ while(week.length<7)week.push(null); weeks.push(week); break; }
    if(d.getDay()===0&&week.length>0){ weeks.push(week); week=[]; }
    const key=d.toISOString().slice(0,10);
    if(d.getDay()===0||week.length===0){ const mi=d.getMonth(); if(!monthPositions[mi])monthPositions[mi]={week:weeks.length,month:mi}; }
    week.push({key,date:new Date(d)});
    d.setDate(d.getDate()+1);
  }
  if(week.length>0) weeks.push(week);

  // Month labels
  const MONTHS_S=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  let lastMi=-1;
  weeks.forEach((wk,wi)=>{
    if(wk[0]){ const mi=wk[0].date.getMonth(); if(mi!==lastMi){ const lbl=document.createElement('div'); lbl.className='heatmap-month-lbl'; lbl.style.width='17px'; lbl.textContent=MONTHS_S[mi]; monthsEl.appendChild(lbl); lastMi=mi; } else { const sp=document.createElement('div'); sp.style.width='17px'; monthsEl.appendChild(sp); } }
  });

  weeks.forEach(wk=>{
    const col=document.createElement('div'); col.className='heatmap-week';
    for(let di=0;di<7;di++){
      const cell=document.createElement('div');
      const dayData=wk[di];
      if(!dayData||!dayData.key){ cell.className='heatmap-cell hm-0'; cell.style.opacity='0'; }
      else {
        const isFuture=dayData.key>today;
        const dData=allDays[dayData.key];
        let level=0;
        if(!isFuture&&dData&&habitsToShow.length>0){
          const done=habitsToShow.filter(h=>dData.habits&&dData.habits[h.id]).length;
          const pct=done/habitsToShow.length;
          if(pct>0.75)level=4; else if(pct>0.5)level=3; else if(pct>0.25)level=2; else if(pct>0)level=1;
        }
        cell.className=`heatmap-cell hm-${level}`;
        if(isFuture) cell.style.opacity='0.2';
        cell.title=`${dayData.key}`;
        if(!isFuture) cell.addEventListener('click',()=>showDayDetail(dayData.key,dData,getSettings()));
      }
      col.appendChild(cell);
    }
    grid.appendChild(col);
  });
  document.getElementById('dayDetail').classList.add('hidden');
}

function renderMonthly(){
  renderHabitFilter('monthlyFilter', renderMonthly);
  const settings=getSettings(); const allDays=DB.get('days',{}); const today=todayKey();
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('calMonthTitle').textContent=`${MONTHS[calMonth]} ${calYear}`;
  const grid=document.getElementById('monthlyGrid'); if(!grid)return; grid.innerHTML='';
  const habitsToShow=calFilterHabit?settings.habits.filter(h=>h.id===calFilterHabit):settings.habits;
  const hdr=document.createElement('div'); hdr.className='cal-header';
  ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(d=>{ const c=document.createElement('div'); c.className='cal-hdr-cell'; c.textContent=d; hdr.appendChild(c); });
  grid.appendChild(hdr);
  const body=document.createElement('div'); body.className='cal-body-grid';
  const firstDay=new Date(calYear,calMonth,1).getDay();
  const daysInMonth=new Date(calYear,calMonth+1,0).getDate();
  for(let i=0;i<firstDay;i++){ const c=document.createElement('div'); c.className='cal-day-cell cal-empty'; body.appendChild(c); }
  for(let d=1;d<=daysInMonth;d++){
    const k=`${calYear}-${String(calMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const isFuture=k>today; const isToday=k===today; const dData=allDays[k];
    const cell=document.createElement('div');
    cell.className='cal-day-cell'+(isToday?' cal-today':'')+(isFuture?' cal-future':'');
    let html=`<div class="cal-day-num">${d}</div>`;
    if(!isFuture&&dData&&habitsToShow.length>0){
      html+='<div class="cal-dots-row">';
      let done=0;
      habitsToShow.forEach(h=>{ const isDone=dData.habits&&dData.habits[h.id]; if(isDone)done++; html+=`<div class="cal-dot ${isDone?'cal-dot-done':'cal-dot-miss'}" title="${h.label}"></div>`; });
      html+='</div>';
      if(habitsToShow.length>0) html+=`<div class="cal-day-score">${done}/${habitsToShow.length}</div>`;
    }
    cell.innerHTML=html;
    if(!isFuture) cell.addEventListener('click',()=>showDayDetail(k,dData,settings));
    body.appendChild(cell);
  }
  grid.appendChild(body);
  document.getElementById('dayDetail').classList.add('hidden');
}

function showDayDetail(key, dayData, settings){
  const detail=document.getElementById('dayDetail');
  const d=new Date(key+'T00:00:00');
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('detailDate').textContent=`${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  let html='';
  if(!dayData){ html='<p class="hint" style="padding:8px 0">No data for this day.</p>'; }
  else {
    if(settings.habits.length){
      html+='<div class="detail-chips">';
      settings.habits.forEach(h=>{ const done=dayData.habits&&dayData.habits[h.id]; html+=`<span class="detail-chip ${done?'dc-done':'dc-miss'}">${h.emoji} ${esc(h.label)} ${done?'✓':'✗'}</span>`; });
      html+='</div>';
    }
    const MOODS=['','😞','😕','😐','😊','🤩'];
    const moodEmoji=dayData.mood?MOODS[dayData.mood]:'';
    const sleepStr=dayData.sleep?`😴 ${dayData.sleep}h sleep`:'';
    const waterStr=dayData.water?`💧 ${dayData.water}/8 water`:'';
    const metaRow=[moodEmoji,sleepStr,waterStr].filter(Boolean).join('  ·  ');
    if(metaRow) html+=`<p class="hint" style="margin-bottom:10px;font-size:13px">${metaRow}</p>`;
    if(dayData.todos&&dayData.todos.length){ html+=`<p class="detail-section-hd">Tasks</p>`; dayData.todos.forEach(t=>{ html+=`<div class="detail-item ${t.done?'done':''}">${t.done?'✓':'○'} ${esc(t.text)}</div>`; }); }
    if(dayData.meetings&&dayData.meetings.length){ html+=`<p class="detail-section-hd">Meetings</p>`; dayData.meetings.forEach(m=>{ html+=`<div class="detail-item">📋 <strong>${esc(m.title)}</strong>${m.learned?` — 💡 ${esc(m.learned)}`:''}</div>`; }); }
    if(dayData.journal){ const jText=Object.values(dayData.journal).filter(Boolean).join(' ').trim().slice(0,180); if(jText) html+=`<p class="detail-section-hd">Journal</p><div class="detail-item" style="font-style:italic;color:var(--t2)">📓 ${esc(jText)}${Object.values(dayData.journal).join('').length>180?'…':''}</div>`; }
    if(dayData.aiSummary){ html+=`<div style="margin-top:12px;padding:12px;background:rgba(99,102,241,0.1);border-radius:10px;font-size:13px;color:#a5b4fc;line-height:1.6">✨ ${esc(dayData.aiSummary.slice(0,300))}${dayData.aiSummary.length>300?'…':''}</div>`; }
  }
  document.getElementById('detailBody').innerHTML=html;
  detail.classList.remove('hidden');
}
document.getElementById('closeDetail').addEventListener('click',()=>document.getElementById('dayDetail').classList.add('hidden'));

// ── Stats ─────────────────────────────────────────────────────
function renderStats(){
  const allDays=DB.get('days',{}); const settings=getSettings();
  let totalHabits=0,totalTasks=0,totalMeetings=0,totalPomo=0,totalDays=0,totalWater=0;
  Object.values(allDays).forEach(d=>{
    totalDays++;
    if(d.habits) totalHabits+=Object.values(d.habits).filter(Boolean).length;
    if(d.todos) totalTasks+=d.todos.filter(t=>t.done).length;
    if(d.meetings) totalMeetings+=d.meetings.length;
    if(d.focusSessions) totalPomo+=d.focusSessions;
    if(d.water) totalWater+=d.water;
  });
  animateCounter('cntHabits',totalHabits);
  animateCounter('cntTasks',totalTasks);
  animateCounter('cntMeetings',totalMeetings);
  animateCounter('cntPomodoros',totalPomo);
  animateCounter('cntDays',totalDays);
  animateCounter('cntWater',totalWater);

  // 30-day bar chart
  const chart=document.getElementById('barChart'); chart.innerHTML='';
  const today=todayKey();
  for(let i=29;i>=0;i--){
    const d=new Date(); d.setDate(d.getDate()-i);
    const k=d.toISOString().slice(0,10);
    const dData=allDays[k]; const total=settings.habits.length;
    const done=dData&&total>0?settings.habits.filter(h=>dData.habits&&dData.habits[h.id]).length:0;
    const pct=total>0?Math.round((done/total)*100):0;
    const col=document.createElement('div'); col.className='bc-col';
    col.innerHTML=`<div class="bc-bar${k===today?' today-bar':''}" style="height:${pct}%" title="${k}: ${pct}%"></div><div class="bc-day">${d.getDate()}</div>`;
    chart.appendChild(col);
  }

  // Streak boards
  const sb=document.getElementById('streakBoard'); sb.innerHTML='';
  const bsb=document.getElementById('bestStreakBoard'); bsb.innerHTML='';
  const sorted=[...settings.habits].sort((a,b)=>getStreak(b.id)-getStreak(a.id));
  sorted.forEach(h=>{
    const s=getStreak(h.id); const bs=getBestStreak(h.id);
    const row=document.createElement('div'); row.className='streak-row';
    row.innerHTML=`<div class="streak-left"><span class="streak-emoji">${h.emoji}</span><span class="streak-name">${esc(h.label)}</span></div><span class="streak-val">${s>0?s+'🔥':0}</span>`;
    sb.appendChild(row);
    const brow=document.createElement('div'); brow.className='streak-row';
    brow.innerHTML=`<div class="streak-left"><span class="streak-emoji">${h.emoji}</span><span class="streak-name">${esc(h.label)}</span></div><span class="streak-val">${bs>0?bs+'🏆':0}</span>`;
    bsb.appendChild(brow);
  });
  if(!settings.habits.length){
    sb.innerHTML='<p class="hint" style="padding:8px">No habits tracked yet.</p>';
    bsb.innerHTML='<p class="hint" style="padding:8px">No habits tracked yet.</p>';
  }

  // Mood chart
  const mc=document.getElementById('moodChart'); mc.innerHTML='';
  const DAYS_S=['Su','Mo','Tu','We','Th','Fr','Sa'];
  for(let i=13;i>=0;i--){
    const d=new Date(); d.setDate(d.getDate()-i);
    const k=d.toISOString().slice(0,10); const dData=allDays[k];
    const mood=dData?dData.mood||0:0;
    const col=document.createElement('div'); col.className='mood-bar-col';
    col.innerHTML=`<div class="mood-bar mood-${mood}" style="height:${mood*18}px" title="${k}: mood ${mood}/5"></div><div class="mood-day-lbl">${DAYS_S[d.getDay()]}</div>`;
    mc.appendChild(col);
  }
}

function animateCounter(id, target){
  const el=document.getElementById(id); if(!el)return;
  let val=0; const step=Math.max(1,Math.floor(target/40));
  const interval=setInterval(()=>{ val=Math.min(val+step,target); el.textContent=val.toLocaleString(); if(val>=target)clearInterval(interval); },30);
}

// ── Settings ─────────────────────────────────────────────────
function renderSettings(){
  const settings=getSettings();
  document.getElementById('nameInput').value=settings.name||'';
  document.getElementById('apiKeyInput').value=settings.apiKey||'';
  document.getElementById('apiKeyStatus').textContent=settings.apiKey?'✓ API key saved':'';

  // Theme swatches
  const tg=document.getElementById('themeGrid'); tg.innerHTML='';
  THEMES.forEach(t=>{
    const sw=document.createElement('div'); sw.className='theme-swatch'+(settings.theme===t?' active':'');
    sw.innerHTML=`<div class="swatch-preview" style="background:${THEME_GRADIENTS[t]}"></div><div class="swatch-name">${THEME_LABELS[t]}</div>`;
    sw.addEventListener('click',()=>{ const s=getSettings(); s.theme=t; saveSettings(s); applyTheme(t); renderSettings(); showToast(`Theme: ${THEME_LABELS[t]}`); });
    tg.appendChild(sw);
  });

  // Habits
  const hl=document.getElementById('habitsSettingsList');
  const he=document.getElementById('habitsSettingsEmpty');
  hl.innerHTML='';
  if(!settings.habits.length){ he.classList.remove('hidden'); }
  else {
    he.classList.add('hidden');
    settings.habits.forEach(h=>{
      const row=document.createElement('div'); row.className='habit-settings-row';
      row.innerHTML=`<span class="habit-settings-label"><span style="font-size:18px">${h.emoji||'⭕'}</span> ${esc(h.label)}</span><button title="Remove">✕</button>`;
      row.querySelector('button').addEventListener('click',()=>{ const s=getSettings(); s.habits=s.habits.filter(x=>x.id!==h.id); saveSettings(s); renderSettings(); renderToday(); renderDashboard(); showToast('Habit removed'); });
      hl.appendChild(row);
    });
  }

  // Reminders
  const rl=document.getElementById('remindersList'); rl.innerHTML='';
  settings.reminders.forEach(r=>{
    const row=document.createElement('div'); row.className='reminder-row';
    row.innerHTML=`<span class="reminder-info">${esc(r.label)}<span class="reminder-time-tag">${r.time}</span></span><button title="Remove">✕</button>`;
    row.querySelector('button').addEventListener('click',()=>{ const s=getSettings(); s.reminders=s.reminders.filter(x=>x.id!==r.id); saveSettings(s); renderSettings(); });
    rl.appendChild(row);
  });
}

document.getElementById('saveName').addEventListener('click',()=>{
  const v=document.getElementById('nameInput').value.trim();
  const s=getSettings(); s.name=v; saveSettings(s); renderDashboard(); showToast('Name saved');
});
document.getElementById('nameInput').addEventListener('keydown',e=>{ if(e.key==='Enter')document.getElementById('saveName').click(); });

const addReminderBtn=document.getElementById('addReminderBtn');
const reminderAdd=document.getElementById('reminderAdd');
addReminderBtn.addEventListener('click',()=>{ reminderAdd.classList.toggle('hidden'); if(!reminderAdd.classList.contains('hidden'))document.getElementById('reminderLabel').focus(); });
document.getElementById('reminderCancel').addEventListener('click',()=>{ reminderAdd.classList.add('hidden'); });
document.getElementById('reminderSubmit').addEventListener('click',()=>{
  const label=document.getElementById('reminderLabel').value.trim(); const time=document.getElementById('reminderTime').value;
  if(!label)return; const s=getSettings(); s.reminders.push({id:'r'+Date.now(),label,time}); saveSettings(s);
  document.getElementById('reminderLabel').value=''; reminderAdd.classList.add('hidden');
  renderSettings(); scheduleReminders(); showToast('Reminder set for '+time);
});

document.getElementById('saveApiKey').addEventListener('click',()=>{
  const v=document.getElementById('apiKeyInput').value.trim(); const s=getSettings(); s.apiKey=v; saveSettings(s);
  document.getElementById('apiKeyStatus').textContent=v?'✓ API key saved':''; showToast(v?'API key saved':'Key cleared');
});
document.getElementById('exportBtn').addEventListener('click',()=>{
  const data={days:DB.get('days',{}),settings:getSettings(),exportedAt:new Date().toISOString()};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=`daily-os-${todayKey()}.json`; a.click(); URL.revokeObjectURL(a.href);
  showToast('Data exported');
});
document.getElementById('clearDataBtn').addEventListener('click',()=>{
  if(confirm('Delete ALL data permanently? This cannot be undone.')){ localStorage.removeItem('days'); localStorage.removeItem('settings'); renderDashboard(); renderSettings(); showToast('All data cleared'); }
});

// ── Habit Picker ──────────────────────────────────────────────
let pickerCat='All', pickerSearch='';
const pickerModal=document.getElementById('pickerModal');
[document.getElementById('openPickerToday'),document.getElementById('openPickerToday2'),document.getElementById('openPickerSettings'),document.getElementById('settingsOpenPickerBtn')].forEach(btn=>btn&&btn.addEventListener('click',openPicker));
document.getElementById('closePicker').addEventListener('click',closePicker);
document.getElementById('donePicker').addEventListener('click',closePicker);
pickerModal.addEventListener('click',e=>{ if(e.target===pickerModal)closePicker(); });
document.getElementById('pickerSearch').addEventListener('input',e=>{ pickerSearch=e.target.value.toLowerCase(); renderPickerGrid(); });
function openPicker(){ pickerCat='All'; pickerSearch=''; document.getElementById('pickerSearch').value=''; renderPickerCats(); renderPickerGrid(); showModal(pickerModal); }
function closePicker(){ hideModal(pickerModal); renderToday(); renderSettings(); renderDashboard(); }
function renderPickerCats(){
  const cats=['All',...Object.keys(HABIT_LIBRARY)];
  const c=document.getElementById('pickerCats'); c.innerHTML='';
  cats.forEach(cat=>{ const btn=document.createElement('button'); btn.className='pcat-btn'+(pickerCat===cat?' active':''); btn.textContent=cat; btn.addEventListener('click',()=>{ pickerCat=cat; renderPickerCats(); renderPickerGrid(); }); c.appendChild(btn); });
}
function renderPickerGrid(){
  const settings=getSettings(); const addedIds=new Set(settings.habits.map(h=>h.id));
  let habits=[]; if(pickerCat==='All') Object.values(HABIT_LIBRARY).forEach(l=>habits.push(...l)); else habits=HABIT_LIBRARY[pickerCat]||[];
  if(pickerSearch) habits=habits.filter(h=>h.label.toLowerCase().includes(pickerSearch));
  const grid=document.getElementById('pickerGrid'); grid.innerHTML='';
  if(!habits.length){ grid.innerHTML='<p class="hint" style="grid-column:1/-1;text-align:center;padding:20px">No habits found</p>'; document.getElementById('pickerNote').textContent=''; return; }
  habits.forEach(h=>{
    const isAdded=addedIds.has(h.id);
    const item=document.createElement('button'); item.className='picker-item'+(isAdded?' added':'');
    item.innerHTML=`<span class="picker-emoji">${h.emoji}</span>${esc(h.label)}${isAdded?' ✓':''}`;
    item.addEventListener('click',()=>{
      const s=getSettings();
      if(isAdded){ s.habits=s.habits.filter(x=>x.id!==h.id); showToast(`Removed: ${h.label}`); }
      else { if(!s.habits.find(x=>x.id===h.id)){ s.habits.push({id:h.id,label:h.label,emoji:h.emoji}); showToast(`Added: ${h.label}`); } }
      saveSettings(s); renderPickerGrid(); renderPickerNote();
    });
    grid.appendChild(item);
  });
  renderPickerNote();
}
function renderPickerNote(){ const s=getSettings(); document.getElementById('pickerNote').textContent=`${s.habits.length} habit${s.habits.length!==1?'s':''} active`; }

// ── Quick Add ⌘K ──────────────────────────────────────────────
let quickType='todo';
const quickModal=document.getElementById('quickModal');
document.getElementById('closeQuick').addEventListener('click',closeQuickModal);
document.getElementById('cancelQuick').addEventListener('click',closeQuickModal);
quickModal.addEventListener('click',e=>{ if(e.target===quickModal)closeQuickModal(); });
function openQuickModal(){
  quickType='todo'; document.querySelectorAll('.quick-type').forEach(b=>b.classList.remove('active')); document.querySelector('[data-qt="todo"]').classList.add('active');
  document.getElementById('quickInput').value=''; renderQuickHabits();
  showModal(quickModal); setTimeout(()=>document.getElementById('quickInput').focus(),60);
}
function closeQuickModal(){ hideModal(quickModal); }
document.querySelectorAll('.quick-type').forEach(btn=>{
  btn.addEventListener('click',()=>{ quickType=btn.dataset.qt; document.querySelectorAll('.quick-type').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); renderQuickHabits(); });
});
function renderQuickHabits(){
  const c=document.getElementById('quickHabitPick');
  if(quickType!=='habit'){ c.classList.add('hidden'); return; }
  c.classList.remove('hidden');
  const settings=getSettings(); c.innerHTML='<div class="quick-habits-grid"></div>';
  const grid=c.querySelector('.quick-habits-grid');
  settings.habits.forEach(h=>{
    const btn=document.createElement('button'); btn.className='quick-habit-btn'; btn.textContent=`${h.emoji} ${h.label}`;
    btn.addEventListener('click',()=>{
      const key=todayKey(); const d=getDay(key); d.habits=d.habits||{}; d.habits[h.id]=true; saveDay(key,d);
      closeQuickModal(); renderToday(); renderDashboard(); showToast(`✓ ${h.label} marked done`);
    });
    grid.appendChild(btn);
  });
}
document.getElementById('submitQuick').addEventListener('click',()=>{
  const text=document.getElementById('quickInput').value.trim();
  if(quickType==='todo'&&text){ const key=todayKey(); const d=getDay(key); d.todos=d.todos||[]; d.todos.push({id:Date.now(),text,done:false,priority:'medium'}); saveDay(key,d); closeQuickModal(); renderToday(); renderDashboard(); showToast('Task added'); }
  else if(quickType==='note'&&text){ const key=todayKey(); const d=getDay(key); d.notes=(d.notes?d.notes+'\n':'')+text; saveDay(key,d); closeQuickModal(); if(currentView==='today')renderToday(); showToast('Note added'); }
  else if(quickType==='habit'){ closeQuickModal(); }
});
document.getElementById('quickInput').addEventListener('keydown',e=>{ if(e.key==='Enter')document.getElementById('submitQuick').click(); if(e.key==='Escape')closeQuickModal(); });

// ── AI Review ─────────────────────────────────────────────────
const apiModal=document.getElementById('apiModal');
document.getElementById('closeApiModal').addEventListener('click',()=>hideModal(apiModal));
document.getElementById('cancelApiModal').addEventListener('click',()=>hideModal(apiModal));
apiModal.addEventListener('click',e=>{ if(e.target===apiModal)hideModal(apiModal); });
document.getElementById('saveApiModal').addEventListener('click',()=>{
  const v=document.getElementById('apiModalInput').value.trim(); if(!v){document.getElementById('apiModalInput').focus();return;}
  const s=getSettings(); s.apiKey=v; saveSettings(s);
  document.getElementById('apiKeyInput').value=v; document.getElementById('apiKeyStatus').textContent='✓ API key saved';
  hideModal(apiModal); showToast('API key saved — generating review…'); generateAI();
});
document.getElementById('apiModalInput').addEventListener('keydown',e=>{ if(e.key==='Enter')document.getElementById('saveApiModal').click(); });

async function generateAI(){
  const settings=getSettings();
  if(!settings.apiKey){ document.getElementById('apiModalInput').value=''; showModal(apiModal); setTimeout(()=>document.getElementById('apiModalInput').focus(),80); return; }
  const key=todayKey(); const day=getDay(key);
  const habitsCtx=settings.habits.map(h=>`- ${h.label}: ${day.habits&&day.habits[h.id]?'✅ Done':'❌ Missed'}`).join('\n')||'No habits';
  const todosCtx=(day.todos||[]).map(t=>`- [${t.done?'Done':'Pending'}] ${t.text}`).join('\n')||'No tasks';
  const meetingsCtx=(day.meetings||[]).map(m=>`- ${m.title} (${m.rating||'unrated'}): ${m.notes||'—'}. Learned: ${m.learned||'—'}`).join('\n')||'No meetings';
  const MOODS=['','Terrible','Bad','Okay','Good','Amazing'];
  const prompt=`You are a personal coach giving a warm, specific end-of-day review. Be direct and actionable.

DATE: ${key}
MOOD: ${day.mood?MOODS[day.mood]:'Not tracked'}
SLEEP: ${day.sleep||0}h
WATER: ${day.water||0} glasses
FOCUS SESSIONS: ${day.focusSessions||0} pomodoros
HABITS:\n${habitsCtx}
TASKS:\n${todosCtx}
MEETINGS:\n${meetingsCtx}
GRATITUDE: ${(day.gratitude||[]).filter(Boolean).join(', ')||'Not filled'}
NOTES: ${day.notes||'None'}

Write a 3-paragraph coaching review:
1. Honest overall assessment of this day
2. What went well + what the missed items cost
3. Two concrete actions for tomorrow

Tone: like a coach who knows you. Prose only, no bullet points. Under 200 words.`;

  ['dashAiPanel','todayAiPanel'].forEach(id=>{ document.getElementById(id)&&document.getElementById(id).classList.remove('hidden'); });
  ['dashAiContent','todayAiContent'].forEach(id=>{ const el=document.getElementById(id); if(el)el.textContent='Analysing your day…'; });

  try {
    const res=await fetch('https://api.anthropic.com/v1/messages',{
      method:'POST',
      headers:{'Content-Type':'application/json','x-api-key':settings.apiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-calls':'true'},
      body:JSON.stringify({model:'claude-haiku-4-5-20251001',max_tokens:400,messages:[{role:'user',content:prompt}]}),
    });
    if(!res.ok){ const err=await res.json().catch(()=>({})); throw new Error(err.error?.message||`API error ${res.status}`); }
    const data=await res.json(); const text=data.content?.[0]?.text||'No response.';
    ['dashAiContent','todayAiContent'].forEach(id=>{ const el=document.getElementById(id); if(el)el.textContent=text; });
    const d=getDay(key); d.aiSummary=text; saveDay(key,d);
  } catch(err) {
    ['dashAiContent','todayAiContent'].forEach(id=>{ const el=document.getElementById(id); if(el)el.textContent=`Error: ${err.message}`; });
  }
}

[document.getElementById('dashAiBtn'),document.getElementById('todayAiBtn')].forEach(btn=>btn&&btn.addEventListener('click',generateAI));
document.getElementById('closeDashAi').addEventListener('click',()=>document.getElementById('dashAiPanel').classList.add('hidden'));
document.getElementById('closeTodayAi').addEventListener('click',()=>document.getElementById('todayAiPanel').classList.add('hidden'));

// ── Planner ───────────────────────────────────────────────────
let plannerOffset = 0; // 0=today, -1=yesterday
let selectedEventType = 'task';
let editEventId = null;
let plannerTimeInterval = null;

const ETYPE_ICON  = {task:'✅',focus:'🍅',meeting:'👥',exercise:'💪',break:'☕',personal:'🌿'};
const ETYPE_LABEL = {task:'Task',focus:'Focus',meeting:'Meeting',exercise:'Exercise',break:'Break',personal:'Personal'};

function getPlannerKey(){ return getOffsetKey(plannerOffset); }

function renderPlanner(){
  const key = getPlannerKey();
  const day = getDay(key);
  const settings = getSettings();
  const d = new Date(key+'T00:00:00');
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const isToday = key === todayKey();

  document.getElementById('plannerDateLabel').textContent =
    isToday ? `Today · ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
            : `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;

  const nextBtn = document.getElementById('plannerNextDay');
  if(nextBtn) nextBtn.disabled = plannerOffset >= 0;

  renderPlannerWeekStrip(settings);
  renderPlannerInbox(day, settings);
  renderTimeline(day, key);
  updateCurrentTimeLine();

  // Update current time line every minute
  if(plannerTimeInterval) clearInterval(plannerTimeInterval);
  if(isToday) plannerTimeInterval = setInterval(updateCurrentTimeLine, 60000);
}

function renderPlannerWeekStrip(settings){
  const strip = document.getElementById('plannerWeekStrip'); if(!strip) return;
  strip.innerHTML = '';
  const allDays = DB.get('days',{});
  const today = todayKey();
  const selectedKey = getPlannerKey();
  const DAYS_S = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const now = new Date();
  // Start from Monday of current week
  const mon = new Date(now); mon.setDate(now.getDate() - ((now.getDay()+6)%7));
  for(let i=0;i<7;i++){
    const d = new Date(mon); d.setDate(mon.getDate()+i);
    const k = d.toISOString().slice(0,10);
    const dData = allDays[k];
    const isT = k===today; const isSel = k===selectedKey;
    const el = document.createElement('div');
    el.className='pw-day'+(isT?' pw-today':'')+(isSel&&!isT?' pw-selected':'');
    // Habit dots
    let dotsHtml='';
    if(settings.habits.length){
      const show=settings.habits.slice(0,5);
      dotsHtml=show.map(h=>{ const done=dData&&dData.habits&&dData.habits[h.id]; return `<div class="pw-dot ${done?'pw-dot-done':'pw-dot-miss'}"></div>`; }).join('');
    }
    el.innerHTML=`<div class="pw-day-name">${DAYS_S[d.getDay()]}</div><div class="pw-day-num">${d.getDate()}</div><div class="pw-dots">${dotsHtml}</div>`;
    el.addEventListener('click',()=>{
      // Calculate offset from today
      const todayD=new Date(today+'T00:00:00');
      plannerOffset=Math.round((d-todayD)/86400000);
      renderPlanner();
    });
    strip.appendChild(el);
  }
}

function renderPlannerInbox(day, settings){
  const box = document.getElementById('plannerInbox'); if(!box) return;
  box.innerHTML='';
  // Unscheduled todos
  const todos=(day.todos||[]);
  if(!todos.length && !settings.habits.length){
    box.innerHTML='<p class="hint" style="text-align:center;padding:12px">No items. Add tasks in Today.</p>';
    return;
  }
  todos.forEach(t=>{
    const item=document.createElement('div');
    item.className='inbox-item'+(t.done?' done':'');
    item.innerHTML=`<span class="inbox-item-icon">✅</span><span class="inbox-item-text">${esc(t.text)}</span>`;
    item.title='Click to add to timeline';
    item.addEventListener('click',()=>{
      document.getElementById('eventTitle').value=t.text;
      document.getElementById('eventStart').value=getNextSlot();
      openEventModal();
    });
    box.appendChild(item);
  });
  // Habits as quick-add items
  settings.habits.slice(0,6).forEach(h=>{
    const done=!!(day.habits&&day.habits[h.id]);
    const item=document.createElement('div');
    item.className='inbox-item'+(done?' done':'');
    item.innerHTML=`<span class="inbox-item-icon">${h.emoji||'⭕'}</span><span class="inbox-item-text">${esc(h.label)}</span>`;
    item.title='Click to schedule this habit';
    item.addEventListener('click',()=>{
      document.getElementById('eventTitle').value=h.label;
      document.getElementById('eventStart').value=getNextSlot();
      setEventType('exercise');
      openEventModal();
    });
    box.appendChild(item);
  });
  // Add task shortcut
  const addBtn=document.createElement('button');
  addBtn.className='inbox-add-btn';
  addBtn.textContent='+ Quick add block';
  addBtn.addEventListener('click',openEventModal);
  box.appendChild(addBtn);
}

function renderTimeline(day, key){
  const inner = document.getElementById('timelineInner'); if(!inner) return;
  // Preserve current time line element
  const ctl = document.getElementById('currentTimeLine');
  inner.innerHTML='';
  inner.appendChild(ctl);

  const START_H = 6; const END_H = 23; // 6 AM to 11 PM
  const PX_PER_MIN = 1; // 60px per hour
  const schedule = (day.schedule||[]).slice().sort((a,b)=>a.startTime.localeCompare(b.startTime));

  // Build hour grid
  for(let h=START_H;h<=END_H;h++){
    const row=document.createElement('div'); row.className='tl-hour';
    const lbl=document.createElement('div'); lbl.className='tl-hour-label';
    lbl.textContent=h===12?'12 PM':h<12?h+' AM':(h-12)+' PM';
    row.appendChild(lbl);
    const half=document.createElement('div'); half.className='tl-half';
    row.appendChild(half);
    inner.appendChild(row);
  }

  // Place event blocks
  schedule.forEach(ev=>{
    const [hh,mm]=ev.startTime.split(':').map(Number);
    if(hh<START_H||hh>=END_H) return;
    const startMin=(hh*60+mm)-(START_H*60);
    const top=startMin*PX_PER_MIN;
    const height=Math.max(28, ev.duration*PX_PER_MIN);
    const block=document.createElement('div');
    block.className=`tl-event te-${ev.type||'task'}${ev.done?' done':''}`;
    block.style.top=top+'px'; block.style.height=height+'px';
    const endMin=hh*60+mm+ev.duration;
    const endH=Math.floor(endMin/60); const endM=endMin%60;
    const startFmt=`${hh===12?12:hh%12||12}:${String(mm).padStart(2,'0')} ${hh<12?'AM':'PM'}`;
    const endFmt=`${endH===12?12:endH%12||12}:${String(endM).padStart(2,'0')} ${endH<12?'AM':'PM'}`;
    const dur=ev.duration>=60?`${Math.floor(ev.duration/60)}h${ev.duration%60?` ${ev.duration%60}m`:''}`:`${ev.duration}m`;
    block.innerHTML=`
      <span class="te-icon">${ETYPE_ICON[ev.type]||'📌'}</span>
      <div class="te-body">
        <div class="te-title">${esc(ev.title)}</div>
        ${height>=40?`<div class="te-time">${startFmt} – ${endFmt} · ${dur}</div>`:''}
      </div>
      <button class="te-done-btn" title="Mark done">${ev.done?'✓':''}</button>
      <button class="te-del-btn" title="Delete">✕</button>`;
    block.querySelector('.te-done-btn').addEventListener('click',e=>{
      e.stopPropagation();
      const d=getDay(key); d.schedule=d.schedule||[];
      const ev2=d.schedule.find(x=>x.id===ev.id); if(ev2)ev2.done=!ev2.done; saveDay(key,d); renderPlanner();
    });
    block.querySelector('.te-del-btn').addEventListener('click',e=>{
      e.stopPropagation();
      const d=getDay(key); d.schedule=(d.schedule||[]).filter(x=>x.id!==ev.id); saveDay(key,d); renderPlanner();
    });
    block.addEventListener('click',()=>openEventModal(ev));
    inner.appendChild(block);
  });

  // Scroll to current time or 8 AM
  const wrap=document.querySelector('.timeline-scroll');
  if(wrap){
    const now=new Date(); const scrollTo=key===todayKey()?((now.getHours()*60+now.getMinutes()-START_H*60)*PX_PER_MIN-100):((8-START_H)*60*PX_PER_MIN);
    setTimeout(()=>{ wrap.scrollTop=Math.max(0,scrollTo); },50);
  }
}

function updateCurrentTimeLine(){
  const ctl=document.getElementById('currentTimeLine'); if(!ctl) return;
  if(getPlannerKey()!==todayKey()){ ctl.classList.add('hidden'); return; }
  const now=new Date(); const h=now.getHours(); const m=now.getMinutes();
  if(h<6||h>=23){ ctl.classList.add('hidden'); return; }
  ctl.classList.remove('hidden');
  const startMin=6*60; const currentMin=h*60+m;
  ctl.style.top=((currentMin-startMin)*1)+'px'; // PX_PER_MIN=1
}

function getNextSlot(){
  const key=getPlannerKey(); const day=getDay(key);
  const schedule=(day.schedule||[]).slice().sort((a,b)=>a.startTime.localeCompare(b.startTime));
  if(!schedule.length) return '09:00';
  const last=schedule[schedule.length-1];
  const [hh,mm]=last.startTime.split(':').map(Number);
  const nextMin=hh*60+mm+(last.duration||30);
  const nh=Math.min(22,Math.floor(nextMin/60)); const nm=nextMin%60;
  return `${String(nh).padStart(2,'0')}:${String(nm).padStart(2,'0')}`;
}

// Event modal
const eventModal=document.getElementById('eventModal');
document.getElementById('closeEventModal').addEventListener('click',closeEventModal);
document.getElementById('cancelEvent').addEventListener('click',closeEventModal);
eventModal.addEventListener('click',e=>{ if(e.target===eventModal)closeEventModal(); });
document.querySelectorAll('.etype-btn').forEach(btn=>{
  btn.addEventListener('click',()=>setEventType(btn.dataset.etype));
});
function setEventType(type){
  selectedEventType=type;
  document.querySelectorAll('.etype-btn').forEach(b=>b.classList.toggle('active',b.dataset.etype===type));
}
function openEventModal(ev=null){
  editEventId=ev?ev.id:null;
  document.getElementById('eventModalTitle').textContent=ev?'Edit Block':'Add Time Block';
  document.getElementById('eventTitle').value=ev?ev.title:'';
  document.getElementById('eventStart').value=ev?ev.startTime:getNextSlot();
  document.getElementById('eventDuration').value=ev?String(ev.duration):'30';
  setEventType(ev?ev.type:'task');
  document.getElementById('saveEvent').textContent=ev?'Save Changes':'Add Block';
  showModal(eventModal);
  setTimeout(()=>document.getElementById('eventTitle').focus(),60);
}
function closeEventModal(){ hideModal(eventModal); editEventId=null; }
document.getElementById('saveEvent').addEventListener('click',()=>{
  const title=document.getElementById('eventTitle').value.trim();
  if(!title){ document.getElementById('eventTitle').focus(); return; }
  const startTime=document.getElementById('eventStart').value||'09:00';
  const duration=parseInt(document.getElementById('eventDuration').value)||30;
  const key=getPlannerKey(); const d=getDay(key); d.schedule=d.schedule||[];
  if(editEventId){
    const ev=d.schedule.find(x=>x.id===editEventId);
    if(ev){ ev.title=title; ev.startTime=startTime; ev.duration=duration; ev.type=selectedEventType; }
  } else {
    d.schedule.push({id:Date.now(),title,startTime,duration,type:selectedEventType,done:false});
  }
  saveDay(key,d); closeEventModal(); renderPlanner();
  showToast(editEventId?'Block updated':'Block added ✅');
});
document.getElementById('eventTitle').addEventListener('keydown',e=>{ if(e.key==='Enter')document.getElementById('saveEvent').click(); if(e.key==='Escape')closeEventModal(); });

// Planner prev/next
document.getElementById('plannerPrevDay').addEventListener('click',()=>{ plannerOffset--; renderPlanner(); });
document.getElementById('plannerNextDay').addEventListener('click',()=>{ if(plannerOffset<0){ plannerOffset++; renderPlanner(); } });
document.getElementById('addEventBtn').addEventListener('click',()=>openEventModal());

// ── Date Nav (Today prev/next) ────────────────────────────────
document.getElementById('prevDayBtn').addEventListener('click',()=>{
  dayOffset--; renderToday();
});
document.getElementById('nextDayBtn').addEventListener('click',()=>{
  if(dayOffset<0){ dayOffset++; renderToday(); }
});

// ── Journal "Use this prompt" ─────────────────────────────────
const usePromptBtn=document.getElementById('usePromptBtn');
if(usePromptBtn){
  usePromptBtn.addEventListener('click',()=>{
    const promptText=document.getElementById('dailyPrompt').textContent;
    const freeTA=document.getElementById('j_free');
    if(!promptText||!freeTA) return;
    const prefix=freeTA.value?freeTA.value+'\n\n':'';
    freeTA.value=prefix+'💡 Prompt: '+promptText+'\n\n';
    freeTA.focus();
    freeTA.setSelectionRange(freeTA.value.length,freeTA.value.length);
    const key=todayKey(); const d=getDay(key);
    d.journal=d.journal||{}; d.journal.free=freeTA.value; saveDay(key,d);
    document.getElementById('wc_free').textContent=wordCount(freeTA.value)+' words';
    updateJournalTotalWc();
    showToast('Prompt added to Free Write ✍️');
  });
}

// ── Week Summary (Dashboard) ──────────────────────────────────
function renderWeekSummary(){
  const settings=getSettings(); const allDays=DB.get('days',{});
  const now=new Date();
  let habitsDone=0, tasksDone=0, bestPct=0;
  for(let i=0;i<7;i++){
    const d=new Date(now); d.setDate(now.getDate()-i);
    const k=d.toISOString().slice(0,10);
    const dd=allDays[k]; if(!dd) continue;
    if(dd.habits&&settings.habits.length){
      const done=settings.habits.filter(h=>dd.habits[h.id]).length;
      habitsDone+=done;
      const pct=Math.round((done/settings.habits.length)*100);
      bestPct=Math.max(bestPct,pct);
    }
    if(dd.todos) tasksDone+=dd.todos.filter(t=>t.done).length;
  }
  const topStreak=settings.habits.length>0?Math.max(...settings.habits.map(h=>getStreak(h.id)),0):0;
  const el=id=>document.getElementById(id);
  if(el('wssHabits')) el('wssHabits').textContent=habitsDone;
  if(el('wssTasks'))  el('wssTasks').textContent=tasksDone;
  if(el('wssBestDay'))el('wssBestDay').textContent=bestPct+'%';
  if(el('wssStreak')) el('wssStreak').textContent=topStreak>0?topStreak+'d':'0';
}

// ── Reminders ─────────────────────────────────────────────────
function scheduleReminders(){
  if(!('Notification'in window))return;
  if(Notification.permission==='default'){Notification.requestPermission();return;}
  if(Notification.permission!=='granted')return;
  const s=getSettings();
  s.reminders.forEach(r=>{ const[h,m]=r.time.split(':').map(Number); const now=new Date(); const fire=new Date(now.getFullYear(),now.getMonth(),now.getDate(),h,m); const ms=fire-now; if(ms>0&&ms<86400000)setTimeout(()=>new Notification('Daily OS',{body:r.label}),ms); });
}

// ── Confetti ──────────────────────────────────────────────────
function launchConfetti(){
  const canvas=document.getElementById('confettiCanvas');
  canvas.width=window.innerWidth; canvas.height=window.innerHeight;
  const ctx=canvas.getContext('2d');
  const colors=['#7c3aed','#2563eb','#10b981','#f59e0b','#ef4444','#ec4899','#06b6d4','#84cc16'];
  const particles=Array.from({length:150},()=>({
    x:Math.random()*canvas.width, y:-20,
    vx:(Math.random()-0.5)*6, vy:Math.random()*4+2,
    w:Math.random()*10+4, h:Math.random()*6+3,
    color:colors[Math.floor(Math.random()*colors.length)],
    rot:Math.random()*360, rv:(Math.random()-0.5)*8, life:1,
  }));
  let frame;
  function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    let alive=0;
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy; p.vy+=0.12; p.rot+=p.rv;
      if(p.y>canvas.height) p.life=0;
      if(p.life>0){
        alive++;
        ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
        ctx.fillStyle=p.color; ctx.globalAlpha=Math.min(1,p.life);
        ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
        ctx.restore();
      }
    });
    if(alive>0) frame=requestAnimationFrame(animate);
    else ctx.clearRect(0,0,canvas.width,canvas.height);
  }
  showToast('🎊 All habits done! Amazing!');
  animate();
  setTimeout(()=>cancelAnimationFrame(frame),4000);
}

// ── Journal ───────────────────────────────────────────────────
const JOURNAL_PROMPTS = [
  "What's one thing that challenged you today and what did you learn from it?",
  "Describe a moment today where you felt fully present. What made it special?",
  "What would make tomorrow 10% better than today?",
  "Who made a positive impact on your day, and why?",
  "What's one thing you're proud of accomplishing this week?",
  "Describe your current energy levels. What's draining you? What's fuelling you?",
  "What's a belief you hold that you haven't questioned in a while?",
  "If today were a chapter in your life story, what would it be titled?",
  "What's something you keep putting off? What's the real reason?",
  "Write about a small win that went unnoticed today.",
  "What does your ideal next 30 days look like?",
  "What's a conversation you need to have but keep avoiding?",
  "Describe how you're feeling in exactly 5 words.",
  "What are you most grateful for right now, and why?",
  "What would you tell yourself one year from now?",
  "What's one habit that's been serving you well lately?",
  "Where did you spend your energy today — was it worth it?",
  "What's something you learned today that surprised you?",
  "Describe a moment of joy you experienced this week.",
  "What's the bravest thing you've done recently?",
  "What part of your routine needs a refresh?",
  "Write freely for 5 minutes — no filters, no judgment.",
  "What's the most important thing you could focus on this month?",
  "How are your relationships — which one needs more attention?",
  "What does success look like to you right now, today?",
  "What's draining your mental bandwidth the most?",
  "Describe your mood using a weather metaphor.",
  "What's one decision you made today that you're happy with?",
  "What fear is holding you back from something you want?",
  "What would you do today if you weren't afraid?",
];

function getTodayPrompt(){
  const dayNum = Math.floor(Date.now() / 86400000);
  return JOURNAL_PROMPTS[dayNum % JOURNAL_PROMPTS.length];
}

function getJournalStreak(){
  const days = DB.get('days',{});
  let streak = 0;
  const d = new Date();
  // Check today first
  const todayK = todayKey();
  const td = days[todayK];
  const todayHasJournal = td && td.journal && Object.values(td.journal).some(v=>v&&v.trim().length>0);
  // Start from yesterday if today has no entry yet, otherwise from today
  if(!todayHasJournal) d.setDate(d.getDate()-1);
  for(let i=0;i<365;i++){
    const k = d.toISOString().slice(0,10);
    const dayData = days[k];
    const hasEntry = dayData && dayData.journal && Object.values(dayData.journal).some(v=>v&&v.trim().length>0);
    if(hasEntry){ streak++; d.setDate(d.getDate()-1); }
    else break;
  }
  if(todayHasJournal) streak = Math.max(streak,1);
  return streak;
}

function wordCount(str){ return str.trim().length===0?0:str.trim().split(/\s+/).length; }

function renderJournal(){
  const key = todayKey();
  const day = getDay(key);
  const journal = day.journal || {morning:'',midday:'',highlights:'',challenges:'',evening:'',intention:'',free:''};

  // Daily prompt
  document.getElementById('dailyPrompt').textContent = getTodayPrompt();

  // Streak & total word count
  const streak = getJournalStreak();
  document.getElementById('journalStreakPill').textContent = streak > 0 ? `🔥 ${streak} day streak` : 'Start your streak today';

  // Populate all textarea sections
  const sections = ['morning','midday','highlights','challenges','evening','intention','free'];
  sections.forEach(s=>{
    const ta = document.getElementById('j_'+s);
    const wc = document.getElementById('wc_'+s);
    if(!ta) return;
    ta.value = journal[s]||'';
    const count = wordCount(ta.value);
    if(wc) wc.textContent = count+' words';
    ta.oninput = ()=>{
      const d = getDay(key);
      d.journal = d.journal||{};
      d.journal[s] = ta.value;
      saveDay(key,d);
      const c = wordCount(ta.value);
      if(wc) wc.textContent = c+' words';
      updateJournalTotalWc();
    };
  });

  updateJournalTotalWc();
  renderPastEntries();
}

function updateJournalTotalWc(){
  const sections = ['morning','midday','highlights','challenges','evening','intention','free'];
  let total = 0;
  sections.forEach(s=>{ const ta=document.getElementById('j_'+s); if(ta) total+=wordCount(ta.value); });
  const el = document.getElementById('journalTotalWc');
  if(el) el.textContent = total+' words today';
}

function renderPastEntries(searchTerm=''){
  const list = document.getElementById('pastEntriesList');
  if(!list) return;
  const days = DB.get('days',{});
  const today = todayKey();
  // Get all days with journal entries, sorted desc
  let entries = Object.entries(days)
    .filter(([k,v])=> k!==today && v.journal && Object.values(v.journal).some(s=>s&&s.trim().length>0))
    .sort((a,b)=>b[0].localeCompare(a[0]))
    .slice(0,30);

  if(searchTerm){
    const q = searchTerm.toLowerCase();
    entries = entries.filter(([k,v])=>{
      const all = Object.values(v.journal).join(' ').toLowerCase();
      return all.includes(q);
    });
  }

  if(!entries.length){
    list.innerHTML = `<p class="hint" style="padding:16px 0;text-align:center">${searchTerm?'No entries match your search.':'No past journal entries yet.'}</p>`;
    return;
  }

  list.innerHTML = '';
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  entries.forEach(([k,v])=>{
    const d = new Date(k+'T00:00:00');
    const dateStr = `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
    const allText = Object.values(v.journal).join(' ');
    const wc = wordCount(allText);
    const preview = allText.trim().slice(0,120).replace(/\s+/g,' ')+(allText.trim().length>120?'…':'');
    const card = document.createElement('div');
    card.className = 'past-entry';
    card.innerHTML = `<div class="past-entry-hd"><span class="past-entry-date">${dateStr}</span><span class="past-entry-wc">${wc} words</span></div><p class="past-entry-preview">${esc(preview)}</p>`;
    card.addEventListener('click',()=>openJournalViewer(k,v));
    list.appendChild(card);
  });
}

function openJournalViewer(key, dayData){
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const d = new Date(key+'T00:00:00');
  document.getElementById('journalViewDate').textContent = `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  const j = dayData.journal || {};
  const SECTION_LABELS = {morning:'☀️ Morning',midday:'🕛 Midday',highlights:'✨ Highlights',challenges:'💪 Challenges',evening:'🌙 Evening',intention:'🎯 Intentions',free:'📝 Free Write'};
  let html = '';
  Object.entries(SECTION_LABELS).forEach(([s,label])=>{
    if(j[s]&&j[s].trim()){ html+=`<div class="journal-section-view"><h4>${label}</h4><p>${esc(j[s]).replace(/\n/g,'<br>')}</p></div>`; }
  });
  if(!html) html = '<p class="hint" style="padding:12px">No content saved for this entry.</p>';
  document.getElementById('journalViewBody').innerHTML = html;
  const modal = document.getElementById('journalViewModal');
  showModal(modal);
}

// Journal search
const journalSearchEl = document.getElementById('journalSearch');
if(journalSearchEl){
  journalSearchEl.addEventListener('input', e=>renderPastEntries(e.target.value.trim()));
}

// Journal viewer close buttons
const journalViewModal = document.getElementById('journalViewModal');
if(journalViewModal){
  document.getElementById('closeJournalView').addEventListener('click',()=>hideModal(journalViewModal));
  document.getElementById('closeJournalView2').addEventListener('click',()=>hideModal(journalViewModal));
  journalViewModal.addEventListener('click',e=>{ if(e.target===journalViewModal)hideModal(journalViewModal); });
}

// ── Modal helpers ─────────────────────────────────────────────
function showModal(el){ el.style.display=''; el.classList.remove('hidden'); }
function hideModal(el){ el.classList.add('hidden'); el.style.display='none'; }

// ── Toast ─────────────────────────────────────────────────────
let toastTimer;
function showToast(msg){ const t=document.getElementById('toast'); t.textContent=msg; t.classList.remove('hidden'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.add('hidden'),2500); }

// ── Init ──────────────────────────────────────────────────────
(function init(){
  // Close every modal + hide AI panels on fresh load
  document.querySelectorAll('.modal-bg').forEach(m => m.classList.add('hidden'));
  document.querySelectorAll('.ai-panel').forEach(p => p.classList.add('hidden'));
  dayOffset = 0; // always start on today

  const settings = getSettings();
  applyTheme(settings.theme || 'dawn');

  // Restore last visited view (like WhatsApp going back to chats)
  const lastView = sessionStorage.getItem('lastView') || 'dashboard';
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + lastView).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  const activeNav = document.querySelector(`[data-view="${lastView}"]`);
  if (activeNav) activeNav.classList.add('active');
  currentView = lastView;

  if (lastView === 'dashboard') renderDashboard();
  else if (lastView === 'today') renderToday();
  else if (lastView === 'calendar') renderCalendar();
  else if (lastView === 'stats') renderStats();
  else if (lastView === 'settings') renderSettings();
  else if (lastView === 'journal') renderJournal();

  initPomodoro();
  scheduleReminders();
  setTimeout(renderToday, 100);
})();
