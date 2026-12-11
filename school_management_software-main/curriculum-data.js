(function(){
const D = window.CURDATA = {};
D.TODAY = '2026-11-25';
D.YEAR = '2026–27';
D.STATUS = {
  not_started:{l:'Not started',bg:'var(--muted)',fg:'var(--muted-foreground)',dot:'#C4C9D1'},
  in_progress:{l:'In progress',bg:'var(--info-soft)',fg:'var(--info-ink)',dot:'#3B82F6'},
  awaiting_review:{l:'Awaiting review',bg:'oklch(0.96 0.05 85)',fg:'oklch(0.45 0.10 60)',dot:'#E0A526'},
  verified:{l:'Verified',bg:'var(--success-soft)',fg:'var(--success-ink)',dot:'#00B894'},
  returned:{l:'Returned',bg:'oklch(0.96 0.03 27)',fg:'oklch(0.50 0.20 27)',dot:'#E5484D'}
};
D.STAGES = [
  {n:1,name:'Introduction',mode:'note',req:'Introduce objectives, vocabulary and real-life context.',ev:'Completion note, date/time and teaching record.',evMin:1,evHint:'Anchor-chart photo or teaching record',checks:['Learning objectives shared with the class','Key vocabulary introduced (numerator, denominator, equivalent)','Real-life context discussed (sharing a pizza, a recipe)']},
  {n:2,name:'PK testing',mode:'pk',req:'Check prior knowledge with diagnostic questions.',ev:'Results, misconceptions and support list.',evMin:1,evHint:'Scored diagnostic sheets or class results',checks:['Diagnostic administered to the whole class','A result recorded for every student','Misconceptions and support list reviewed']},
  {n:3,name:'Video instruction',mode:'video',req:'Show approved YouTube/video resource and discuss.',ev:'Presentation confirmation and comprehension check.',evMin:1,evHint:'Comprehension-check results or exit tickets',checks:['Approved video presented to the class','Discussion held and key ideas restated','Comprehension check completed']},
  {n:4,name:'Hands-on activity',mode:'part',req:'Conduct practical individual/group concept activity.',ev:'Participation record, work samples, observations.',evMin:2,evHint:'Work-sample photos and a participation record',checks:['Fraction-strip activity run in pairs or groups','Participation recorded for each student','Observations noted']},
  {n:5,name:'Guided practice',mode:'practice',req:'Teach using a practice worksheet and examples.',ev:'Checked work and support needs.',evMin:1,evHint:'Checked practice worksheets',checks:['Worksheet and worked examples taught','Student work checked in class','Support needs noted']},
  {n:6,name:'Exercise worksheet',mode:'ws',req:'Assign independent application exercises.',ev:'Submissions, marking and corrections.',evMin:2,evHint:'Marked submissions and corrections log',checks:['Independent worksheet assigned','Submissions collected and marked','Corrections completed']},
  {n:7,name:'Assessment',mode:'assess',req:'Assess learning against specific outcomes.',ev:'Scores/rubrics and mastery determination.',evMin:1,evHint:'Scored assessments or rubric',checks:['Assessment administered under standard conditions','Every student scored against outcome 5.N.7','Mastery determined from school thresholds']},
  {n:8,name:'Reteaching',mode:'reteach',req:'Intervene for students needing support; reassess.',ev:'Intervention record, reassessment and progress.',evMin:1,evHint:'Intervention record and reassessment',checks:['Reteach group formed from assessment results','Intervention delivered','Reassessment recorded or exemption justified']},
  {n:9,name:'Extra challenge',mode:'extra',req:'Provide enrichment for advanced learners.',ev:'Challenge submission and feedback.',evMin:1,evHint:'Challenge submissions and feedback',checks:['Challenge offered to advanced learners','Submissions collected','Feedback given']}
];
D.MISC = ['Adds numerators and denominators','Thinks a bigger denominator means a bigger fraction','Reads “equivalent” as “looks the same”','Cannot find common multiples','Multiplies only the numerator'];
D.TEACHERS = [
  {id:'t1',name:'Harpreet Kaur',emp:'EMP-1184',sec:'5A',photo:'assets/harpreet-kaur.jpg'},
  {id:'t2',name:'Emily Chen',emp:'EMP-1063',sec:'5B'},
  {id:'t3',name:'Michael Tremblay',emp:'EMP-1097',sec:'5C'},
  {id:'t4',name:'Jordan Fehr',emp:'EMP-1121',sec:'5D'}
];
D.PEOPLE = {
  principal:{name:'Rupinder Sidhu',title:'Principal',emp:'EMP-1007'},
  coordinator:{name:'Sarah Mitchell',title:'Academic Coordinator · Grades 3–6',emp:'EMP-1042'},
  student:{name:'Aarav Singh',title:'Grade 5A student',emp:'STU-26-0412'},
  parent:{name:'Simran Singh',title:'Parent of Aarav Singh',emp:'PAR-26-0412'}
};
D.SECCTX = {
  '5A':{cond:'Standard conditions · 45 min · Wed P2'},
  '5B':{cond:'Standard conditions · 45 min · Tue P3'},
  '5C':{cond:'Unit 2 test shortened to 30 min (assembly)'},
  '5D':{cond:'Not yet assessed this unit'}
};
D.HIST = {'5A':[72,70],'5B':[78,81],'5C':[68,66],'5D':[74,69]};
// id,name,sec,att,prior,need,pk,misc,pr,part,ws,as
const S = (id,name,sec,att,prior,need,pk,misc,pr,part,ws,as)=>({id,name,sec,att,prior,need,pk,misc:misc||[],pr,part,ws,as,wsc:ws!=null,rt:null,en:null,fb:''});
D.STUDENTS = [
  S('a1','Aarav Singh','5A',96,78,'',3,[D.MISC[0]],'secure','full',8,16),
  S('a2','Maya Thompson','5A',98,88,'',5,[],'secure','full',10,19),
  S('a3','Liam Chartrand','5A',91,61,'IEP',2,[D.MISC[1]],'support','partial',6,9),
  S('a4','Zoya Khan','5A',94,72,'ELL',3,[D.MISC[2]],'secure','full',7,13),
  S('a5','Noah Friesen','5A',89,70,'',3,[],'secure','full',9,17),
  S('a6','Anika Sharma','5A',97,85,'',4,[],'secure','full',9,null),
  S('a7','Ethan Dueck','5A',92,66,'',2,[D.MISC[3]],'support','full',7,null),
  S('a8','Sofia Martinez','5A',95,80,'',4,[],'secure','full',9,null),
  S('b1','Olivia Bergen','5B',97,82,'',4,[],'secure','full',9,18),
  S('b2','Gurleen Gill','5B',93,64,'ELL',3,[D.MISC[0]],'support','full',6,12),
  S('b3','Lucas Tran','5B',99,91,'',5,[],'secure','full',10,20),
  S('b4','Amira Hassan','5B',90,70,'',3,[D.MISC[4]],'secure','full',7,15),
  S('b5','Owen Kowalchuk','5B',88,58,'IEP',2,[D.MISC[1]],'support','partial',5,10),
  S('b6','Harleen Dhaliwal','5B',96,79,'',4,[],'secure','full',8,17),
  S('b7','Mason Penner','5B',94,69,'',3,[D.MISC[3]],'secure','full',7,14),
  S('b8','Chloe Nguyen','5B',95,80,'',4,[],'secure','full',8,16),
  S('c1','Isla Campbell','5C',95,77,'',4,[],null,null,null,null),
  S('c2','Arjun Patel','5C',92,74,'',3,[D.MISC[0]],null,null,null,null),
  S('c3','Ella Funk','5C',85,60,'IEP',2,[D.MISC[1]],null,null,null,null),
  S('c4','Kabir Sandhu','5C',96,86,'',5,[],null,null,null,null),
  S('c5','Nora Lavallée','5C',90,71,'ELL',3,[D.MISC[2]],null,null,null,null),
  S('c6','Dylan Wiebe','5C',93,80,'',4,[],null,null,null,null),
  S('c7','Simrat Brar','5C',84,62,'',2,[D.MISC[3]],null,null,null,null),
  S('c8','Emma Peters','5C',91,73,'',3,[],null,null,null,null),
  S('d1','Jaxon Reimer','5D',93,76,'',3,[D.MISC[0]],null,null,null,null),
  S('d2','Naomi Wall','5D',97,84,'',4,[],null,null,null,null),
  S('d3','Rohan Mehta','5D',94,79,'',4,[],null,null,null,null),
  S('d4','Lily Zacharias','5D',90,68,'',null,[],null,null,null,null),
  S('d5','Tyler Boyko','5D',88,63,'IEP',null,[],null,null,null,null),
  S('d6','Jasleen Sidhu','5D',95,82,'',null,[],null,null,null,null),
  S('d7','Ryan Klassen','5D',91,70,'',null,[],null,null,null,null),
  S('d8','Ava Ouellette','5D',96,77,'ELL',null,[],null,null,null,null)
];
const sb = D.STUDENTS.find(x=>x.id==='b2'); sb.rt={st:'done',plan:'Small group · number-line pairs (3 sessions)',re:16,just:''};
const s4 = D.STUDENTS.find(x=>x.id==='b4'); s4.rt={st:'done',plan:'Small group · multiply-both-parts routine',re:17,just:''};
const s5 = D.STUDENTS.find(x=>x.id==='b5'); s5.rt={st:'inprogress',plan:'1:1 with EA · fraction strips',re:null,just:''};
D.STUDENTS.find(x=>x.id==='b1').en={st:'submitted',fb:''};
D.STUDENTS.find(x=>x.id==='b3').en={st:'offered',fb:''};
D.STUDENTS.find(x=>x.id==='a1').fb='Great reasoning with the fraction strips, Aarav. Next time, write the multiplier beside each pair (×2, ×3) so your thinking is easy to follow.';
D.STUDENTS.find(x=>x.id==='a2').fb='Excellent work. You explained why 3/6 and 4/8 both equal 1/2 without prompting. Try the extra challenge pattern puzzles.';

const mk=(s,o)=>Object.assign({s,note:'',checks:[0,0,0],ev:[],rev:null,at:null,exc:null,retro:false},o||{});
const F=(id,name,size,type,by,at,extra)=>Object.assign({id,name,size,type,by,at},extra||{});
const rev=(dec,at,comment)=>({by:'Sarah Mitchell',at,dec,comment:comment||''});
D.IMPL = {
 '5A':[
  mk('verified',{note:'Introduced equivalent fractions with the pizza-sharing story. Students named fractions of a whole on mini whiteboards.',checks:[1,1,1],ev:[F('e1','5A-anchor-chart.jpg','1.8 MB','image','Harpreet Kaur','2026-11-16 10:02')],rev:rev('verified','2026-11-17 08:40'),at:'2026-11-16 10:02'}),
  mk('verified',{note:'Diagnostic: 8 of 8 completed. Common misconception: adding numerators and denominators.',checks:[1,1,1],ev:[F('e2','5A-diagnostic-results.xlsx','46 KB','xlsx','Harpreet Kaur','2026-11-17 14:20')],rev:rev('verified','2026-11-18 08:15'),at:'2026-11-17 14:20'}),
  mk('verified',{note:'Showed the approved video twice, paused at each doubling. Exit ticket: 7 of 8 correct.',checks:[1,1,1],ev:[F('e3','5A-video-exit-tickets.docx','122 KB','docx','Harpreet Kaur','2026-11-18 11:10')],rev:rev('verified','2026-11-19 08:30'),at:'2026-11-18 11:10'}),
  mk('verified',{note:'Pairs built equivalent sets with fraction strips. Liam worked with a partner and needed prompts.',checks:[1,1,1],ev:[F('e4','5A-fraction-strips-work.pdf','3.4 MB','pdf','Harpreet Kaur','2026-11-19 13:45'),F('e5','5A-participation-record.pdf','88 KB','pdf','Harpreet Kaur','2026-11-19 13:50')],rev:rev('verified','2026-11-20 08:20'),at:'2026-11-19 13:50'}),
  mk('awaiting_review',{note:'Worked examples on the board; checked all worksheets in class.',checks:[1,1,1],ev:[F('e6','5A-guided-practice-checked.pdf','2.1 MB','pdf','Harpreet Kaur','2026-11-20 15:05')],at:'2026-11-20 15:05'}),
  mk('awaiting_review',{note:'Independent worksheet collected 2026-11-23, marked, corrections completed.',checks:[1,1,1],ev:[F('e7','5A-worksheet-marks.xlsx','52 KB','xlsx','Harpreet Kaur','2026-11-23 16:12')],at:'2026-11-23 16:12'}),
  mk('in_progress',{note:'Assessment given today. 5 of 8 marked so far.',checks:[1,0,0],at:'2026-11-25 09:55'}),
  mk('not_started'),mk('not_started')
 ],
 '5B':[
  mk('verified',{note:'Introduced with a recipe context (doubling a cookie recipe).',checks:[1,1,1],ev:[F('f1','5B-intro-record.pdf','210 KB','pdf','Emily Chen','2026-11-12 09:30')],rev:rev('verified','2026-11-13 08:10'),at:'2026-11-12 09:30'}),
  mk('verified',{note:'All 8 diagnostics scored.',checks:[1,1,1],ev:[F('f2','5B-diagnostic.xlsx','40 KB','xlsx','Emily Chen','2026-11-13 11:00')],rev:rev('verified','2026-11-14 08:05'),at:'2026-11-13 11:00'}),
  mk('verified',{note:'Video + discussion; exit ticket collected.',checks:[1,1,1],ev:[F('f3','5B-exit-tickets.pdf','1.1 MB','pdf','Emily Chen','2026-11-14 10:40')],rev:rev('verified','2026-11-17 08:12'),at:'2026-11-14 10:40'}),
  mk('verified',{note:'Group activity with fraction strips.',checks:[1,1,1],ev:[F('f4','5B-hands-on-photos.pdf','4.0 MB','pdf','Emily Chen','2026-11-17 14:00'),F('f5','5B-participation.pdf','75 KB','pdf','Emily Chen','2026-11-17 14:05')],rev:rev('verified','2026-11-18 08:20'),at:'2026-11-17 14:05'}),
  mk('verified',{note:'Guided practice complete.',checks:[1,1,1],ev:[F('f6','5B-guided.pdf','1.9 MB','pdf','Emily Chen','2026-11-18 15:00')],rev:rev('verified','2026-11-19 08:25'),at:'2026-11-18 15:00'}),
  mk('verified',{note:'Worksheet marked, corrections in.',checks:[1,1,1],ev:[F('f7','5B-worksheet.pdf','2.4 MB','pdf','Emily Chen','2026-11-19 15:30'),F('f8','5B-corrections-log.xlsx','30 KB','xlsx','Emily Chen','2026-11-19 15:35')],rev:rev('verified','2026-11-20 08:30'),at:'2026-11-19 15:35'}),
  mk('awaiting_review',{note:'Assessment administered Tue P3 under standard conditions. All 8 scored.',checks:[1,1,1],ev:[F('f9','5B-assessment-scored.pdf','3.2 MB','pdf','Emily Chen','2026-11-24 12:10')],at:'2026-11-24 12:10'}),
  mk('in_progress',{note:'Four students in reteach groups.',checks:[1,1,0],at:'2026-11-25 08:50'}),
  mk('not_started')
 ],
 '5C':[
  mk('verified',{note:'Introduced with a sharing-pizza context.',checks:[1,1,1],ev:[F('g1','5C-intro.pdf','180 KB','pdf','Michael Tremblay','2026-11-13 09:50')],rev:rev('verified','2026-11-16 08:10'),at:'2026-11-13 09:50'}),
  mk('verified',{note:'Diagnostic complete.',checks:[1,1,1],ev:[F('g2','5C-diagnostic.xlsx','38 KB','xlsx','Michael Tremblay','2026-11-16 13:10')],rev:rev('verified','2026-11-17 08:12'),at:'2026-11-16 13:10'}),
  mk('returned',{note:'Showed the video and held a discussion.',checks:[1,1,0],ev:[F('g3','5C-video-notes.docx','64 KB','docx','Michael Tremblay','2026-11-18 11:20')],rev:rev('returned','2026-11-19 09:05','The video was shown, but the comprehension check isn’t attached. Please add exit-ticket results for each student and resubmit.'),at:'2026-11-18 11:20'}),
  mk('not_started',{exc:'pending',excReason:'Field trip on 2026-11-26 means I need to run the hands-on activity before the Stage 3 resubmission is reviewed. Materials are ready and the video check will be uploaded by Friday.'}),
  mk('not_started'),mk('not_started'),mk('not_started'),mk('not_started'),mk('not_started')
 ],
 '5D':[
  mk('verified',{note:'Intro done with a measuring-cups context.',checks:[1,1,1],ev:[F('h1','5D-intro.pdf','150 KB','pdf','Jordan Fehr','2026-11-17 10:10')],rev:rev('verified','2026-11-18 08:18'),at:'2026-11-17 10:10'}),
  mk('in_progress',{note:'Diagnostic given on 2026-11-23; marking in progress.',checks:[1,1,0],at:'2026-11-24 15:40'}),
  mk('not_started'),mk('not_started'),mk('not_started'),mk('not_started'),mk('not_started'),mk('not_started'),mk('not_started')
 ]
};
D.ASSIGN = {
  '5A':{teacher:'t1',start:'2026-11-16',due:'2026-11-27'},
  '5B':{teacher:'t2',start:'2026-11-12',due:'2026-11-27'},
  '5C':{teacher:'t3',start:'2026-11-13',due:'2026-11-27'},
  '5D':{teacher:'t4',start:'2026-11-17',due:'2026-11-27'}
};
D.LESSON = {
  id:'MATH5-U3-C2-T1',title:'Equivalent Fractions',subject:'Mathematics',grade:'Grade 5',unit:'Unit 3 · Fractions and Decimals',chapter:'Chapter 2 · Equivalence and comparing',topic:'Topic 1 · Equivalent fractions',version:'v1.3',status:'Approved',
  outcomes:[{code:'5.N.7',text:'Use concrete, pictorial and symbolic representations to create sets of equivalent fractions.',ver:true},{code:'5.N.8',text:'Compare and order fractions with like and unlike denominators.',ver:false}],
  objectives:['Model equivalent fractions with fraction strips and number lines.','Generate equivalent fractions by multiplying or dividing the numerator and denominator by the same number.','Explain why 2/4 and 1/2 name the same amount.'],
  prereq:['Name fractions of a whole or a set','Multiplication facts to 10 × 10','Find common multiples'],
  vocab:['numerator','denominator','equivalent fractions','fraction strip','simplest form','common factor','benchmark'],
  materials:['Fraction strips','Number lines','Grid paper','Coloured pencils','Tablets (optional)'],
  duration:'5 periods · 45 min each',
  video:{title:'Equivalent fractions with fraction strips',src:'youtube.com · Approved resource',len:'6:42',checked:'Link verified by S. Mitchell · 2026-11-12'}
};
D.VERSIONS = [
  {v:'v1.3',at:'2026-11-10',by:'Sarah Mitchell',note:'Added vocabulary strip and answer key for the reteach set.',cur:true},
  {v:'v1.2',at:'2026-09-29',by:'Sarah Mitchell',note:'Aligned assessment to 5.N.7; reduced Stage 5 worksheet to one page.'},
  {v:'v1.1',at:'2026-08-31',by:'Harpreet Kaur',note:'First classroom-tested revision (2025–26 pilot).'},
  {v:'v1.0',at:'2026-08-24',by:'Gurpreet Dhillon',note:'Approved master plan.'}
];
D.PLANS = [
  {id:'pl1',kind:'new',title:'Comparing and Ordering Fractions',code:'MATH5-U3-C2-T2',ver:'v1.0',by:'Emily Chen',at:'2026-11-23',note:'New lesson plan for the next topic, drafted with the library AI assistant and edited by hand. Includes nine stages, assessment and answer keys.',status:'pending'},
  {id:'pl2',kind:'change',title:'Equivalent Fractions',code:'MATH5-U3-C2-T1',ver:'v1.3 → v1.4',by:'Harpreet Kaur',at:'2026-11-24',note:'Add a number-line model to Stage 4 for students who find area models difficult. Two students (Liam, Ethan) needed this in this cycle.',status:'pending'}
];
D.OBS = [
  {id:'o1',sec:'5C',date:'2026-11-27',time:'10:15',focus:'Stage 3–4 delivery and evidence quality',by:'Sarah Mitchell',status:'scheduled',checks:[0,0,0,0,0,0]},
  {id:'o2',sec:'5B',date:'2026-11-19',time:'09:10',focus:'Stage 4 hands-on activity',by:'Sarah Mitchell',status:'completed',checks:[1,1,1,1,1,0]}
];
D.OBS_ITEMS = ['Objectives visible and referenced','Stage followed in order','Fraction strips used correctly','Students explain their reasoning','Differentiation for support and challenge','Evidence captured during the lesson'];
D.ACTIONS = [
  {id:'ca1',sec:'5C',who:'Michael Tremblay',text:'Resubmit Stage 3 with per-student comprehension results.',due:'2026-11-27',st:'open'},
  {id:'ca2',sec:'5D',who:'Jordan Fehr',text:'Upload marked PK diagnostics for all 8 students.',due:'2026-11-26',st:'open'},
  {id:'ca3',sec:'5A',who:'Harpreet Kaur',text:'Add misconception notes for Liam and Ethan.',due:'2026-11-24',st:'closed'}
];
D.LIB = [
  {id:'l1',t:'Approved master plan',ty:'Plan',les:'Equivalent Fractions',v:'v1.3',ext:'PDF',size:'412 KB',st:'approved',at:'2026-11-10',by:'S. Mitchell'},
  {id:'l2',t:'Introduction slides',ty:'Plan',les:'Equivalent Fractions',v:'v1.3',ext:'PPTX',size:'6.2 MB',st:'approved',at:'2026-11-10',by:'S. Mitchell'},
  {id:'l3',t:'Diagnostic quiz · prior knowledge',ty:'Assessment',les:'Equivalent Fractions',v:'v1.2',ext:'PDF',size:'188 KB',st:'approved',at:'2026-09-29',by:'S. Mitchell'},
  {id:'l4',t:'Video · Equivalent fractions with fraction strips',ty:'Video',les:'Equivalent Fractions',v:'v1.0',ext:'Link',size:'6:42',st:'approved',at:'2026-11-12',by:'S. Mitchell'},
  {id:'l5',t:'Hands-on instructions · fraction strips',ty:'Worksheet',les:'Equivalent Fractions',v:'v1.1',ext:'PDF',size:'1.4 MB',st:'approved',at:'2026-08-31',by:'H. Kaur'},
  {id:'l6',t:'Guided practice worksheet',ty:'Worksheet',les:'Equivalent Fractions',v:'v1.2',ext:'DOCX',size:'96 KB',st:'approved',at:'2026-09-29',by:'S. Mitchell'},
  {id:'l7',t:'Independent exercise worksheet',ty:'Worksheet',les:'Equivalent Fractions',v:'v1.2',ext:'DOCX',size:'104 KB',st:'approved',at:'2026-09-29',by:'S. Mitchell'},
  {id:'l8',t:'Assessment · equivalent fractions (/20)',ty:'Assessment',les:'Equivalent Fractions',v:'v1.2',ext:'PDF',size:'220 KB',st:'approved',at:'2026-09-29',by:'S. Mitchell'},
  {id:'l9',t:'Reteach set · number-line pairs',ty:'Worksheet',les:'Equivalent Fractions',v:'v1.3',ext:'PDF',size:'310 KB',st:'approved',at:'2026-11-10',by:'S. Mitchell'},
  {id:'l10',t:'Extra challenge · fraction pattern puzzles',ty:'Worksheet',les:'Equivalent Fractions',v:'v1.1',ext:'PDF',size:'275 KB',st:'approved',at:'2026-08-31',by:'H. Kaur'},
  {id:'l11',t:'Answer keys · all worksheets and assessment',ty:'Answer key',les:'Equivalent Fractions',v:'v1.3',ext:'PDF',size:'530 KB',st:'approved',at:'2026-11-10',by:'S. Mitchell'},
  {id:'l12',t:'Comparing and ordering fractions · master plan',ty:'Plan',les:'Comparing Fractions',v:'v1.0',ext:'PDF',size:'380 KB',st:'review',at:'2026-11-23',by:'E. Chen'},
  {id:'l13',t:'Comparing fractions · benchmark worksheet',ty:'Worksheet',les:'Comparing Fractions',v:'v0.3',ext:'DOCX',size:'88 KB',st:'draft',at:'2026-11-22',by:'E. Chen'},
  {id:'l14',t:'Video · Comparing with benchmarks',ty:'Video',les:'Comparing Fractions',v:'v0.1',ext:'Link',size:'5:10',st:'verify',at:'2026-11-22',by:'E. Chen'}
];
D.TH = [
  {id:'th1',subj:'Mathematics',gr:'Grade 5',mastery:80,support:65,challenge:90,live:true},
  {id:'th2',subj:'Mathematics',gr:'Grade 4',mastery:75,support:60,challenge:90},
  {id:'th3',subj:'Mathematics',gr:'Grade 6',mastery:80,support:65,challenge:92},
  {id:'th4',subj:'English Language Arts',gr:'Grade 5',mastery:75,support:60,challenge:90},
  {id:'th5',subj:'Science',gr:'Grade 5',mastery:70,support:55,challenge:88}
];
D.REMIND = [
  {id:'r1',t:'Late lessons',d:'A lesson passes its scheduled date without a stage update.',lead:'1 day',on:true},
  {id:'r2',t:'Missing stage evidence',d:'A stage is completed without the required evidence.',lead:'Immediately',on:true},
  {id:'r3',t:'Unmarked student work',d:'Worksheets or assessments sit unmarked.',lead:'2 days',on:true},
  {id:'r4',t:'Pending verification',d:'A stage waits for coordinator review.',lead:'2 days',on:true},
  {id:'r5',t:'Overdue interventions',d:'A reteach plan has no activity.',lead:'3 days',on:false},
  {id:'r6',t:'Reassessment due',d:'A reassessment window closes.',lead:'1 day',on:true}
];
D.REPORTS = [
  {id:'daily',t:'Daily implementation',d:'Every lesson scheduled today with current stage and status.',f:'PDF'},
  {id:'weekly',t:'Weekly teacher progress',d:'Stages completed per teacher this week.',f:'PDF'},
  {id:'monthly',t:'Monthly curriculum coverage',d:'Coverage by grade, subject and unit.',f:'Excel'},
  {id:'evidence',t:'Evidence compliance',d:'Required versus uploaded evidence by stage.',f:'Excel'},
  {id:'verification',t:'Verification',d:'Stages reviewed, returned and overdue for review.',f:'PDF'},
  {id:'assessment',t:'Student assessment',d:'Scores and mastery by student and outcome.',f:'Excel'},
  {id:'reteach',t:'Reteaching',d:'Intervention records and reassessment results.',f:'Excel'},
  {id:'enrichment',t:'Enrichment',d:'Challenge submissions and feedback.',f:'PDF'},
  {id:'comparison',t:'Section comparison',d:'Sections side by side with context.',f:'PDF'}
];
D.SUBJECTS = ['Mathematics','English Language Arts','Science','Social Studies','French','Physical Education'];
D.SUBJ_SHORT = ['Math','ELA','Science','Social','French','PE'];
D.GRADES = ['K','1','2','3','4','5','6','7','8','9','10'];
D.UNITS5 = [
  {id:'u1',t:'Unit 1 · Number sense to 1 000 000',cov:100,ch:[{t:'Place value',tp:['Reading and writing numbers','Rounding and estimating']}]},
  {id:'u2',t:'Unit 2 · Multiplication and division',cov:100,ch:[{t:'Multi-digit multiplication',tp:['Area models','Standard algorithm']},{t:'Division with remainders',tp:['Sharing and grouping','Long division']}]},
  {id:'u3',t:'Unit 3 · Fractions and decimals',cov:46,ch:[
    {t:'Chapter 1 · Parts of a whole and a set',tp:['Naming fractions','Fractions on a number line']},
    {t:'Chapter 2 · Equivalence and comparing',tp:['Equivalent fractions','Comparing and ordering fractions','Mixed numbers and improper fractions'],ids:['MATH5-U3-C2-T1','MATH5-U3-C2-T2','']},
    {t:'Chapter 3 · Connecting to decimals',tp:['Tenths and hundredths','Fractions ↔ decimals']}]},
  {id:'u4',t:'Unit 4 · Patterns and equations',cov:0,ch:[{t:'Patterns',tp:['Growing patterns']}]},
  {id:'u5',t:'Unit 5 · Measurement',cov:0,ch:[{t:'Perimeter and area',tp:['Rectangles']}]},
  {id:'u6',t:'Unit 6 · Data and chance',cov:0,ch:[{t:'Graphs',tp:['Bar graphs']}]}
];
D.AUDIT = [
  {at:'2026-11-24 16:22',who:'Harpreet Kaur',role:'Teacher',ty:'plan',tx:'Requested change to Equivalent Fractions v1.3 (add number-line model to Stage 4).',obj:'MATH5-U3-C2-T1'},
  {at:'2026-11-24 12:10',who:'Emily Chen',role:'Teacher',ty:'upload',tx:'Uploaded 5B-assessment-scored.pdf (3.2 MB) to Stage 7.',obj:'5B · Stage 7'},
  {at:'2026-11-23 16:12',who:'Harpreet Kaur',role:'Teacher',ty:'stage',tx:'Completed Stage 6 and sent it for review.',obj:'5A · Stage 6'},
  {at:'2026-11-23 10:40',who:'Emily Chen',role:'Teacher',ty:'plan',tx:'Submitted Comparing and Ordering Fractions v1.0 for approval.',obj:'MATH5-U3-C2-T2'},
  {at:'2026-11-23 08:50',who:'Michael Tremblay',role:'Teacher',ty:'override',tx:'Requested exception to start Stage 4 before Stage 3 is verified.',obj:'5C · Stage 4'},
  {at:'2026-11-20 08:30',who:'Sarah Mitchell',role:'Coordinator',ty:'verification',tx:'Verified Stage 6.',obj:'5B · Stage 6'},
  {at:'2026-11-20 08:20',who:'Sarah Mitchell',role:'Coordinator',ty:'verification',tx:'Verified Stage 4.',obj:'5A · Stage 4'},
  {at:'2026-11-19 09:05',who:'Sarah Mitchell',role:'Coordinator',ty:'correction',tx:'Returned Stage 3 for correction: comprehension check missing.',obj:'5C · Stage 3'},
  {at:'2026-11-12 15:30',who:'Sarah Mitchell',role:'Coordinator',ty:'plan',tx:'Verified video link and outcome code 5.N.7.',obj:'MATH5-U3-C2-T1'},
  {at:'2026-11-10 11:00',who:'Gurpreet Dhillon',role:'Principal',ty:'plan',tx:'Approved Equivalent Fractions v1.3.',obj:'MATH5-U3-C2-T1'},
  {at:'2026-08-24 09:00',who:'Gurpreet Dhillon',role:'Principal',ty:'plan',tx:'Approved master plan v1.0 and assigned it to 5A–5D.',obj:'MATH5-U3-C2-T1'}
];
D.NOTIFS = [
  {id:'n1',to:'principal',tx:'2 lesson plans are waiting for your approval.',at:'2026-11-24 16:22',go:'review'},
  {id:'n2',to:'principal',tx:'5C and 5D are behind schedule on Equivalent Fractions.',at:'2026-11-25 07:30',go:'p-compare'},
  {id:'n3',to:'coordinator',tx:'Harpreet Kaur sent Stage 6 for review (5A).',at:'2026-11-23 16:12',go:'review'},
  {id:'n4',to:'coordinator',tx:'Michael Tremblay requested a stage exception (5C).',at:'2026-11-23 08:50',go:'review'},
  {id:'n5',to:'teacher:t3',tx:'Stage 3 was returned: comprehension check missing.',at:'2026-11-19 09:05',go:'t-lesson'},
  {id:'n6',to:'teacher:t1',tx:'Stage 4 verified for 5A.',at:'2026-11-20 08:20',go:'t-lesson'},
  {id:'n7',to:'student',tx:'New feedback from Ms. Kaur on your worksheet.',at:'2026-11-24 15:00',go:'s-home'},
  {id:'n8',to:'parent',tx:'Aarav’s assessment result is ready to view.',at:'2026-11-25 09:30',go:'pa-home'}
];
D.WEEK = [
  {d:'Mon 23',date:'2026-11-23',items:[{t:'Exercise worksheet',stage:6}]},
  {d:'Tue 24',date:'2026-11-24',items:[{t:'Marking & corrections',stage:6}]},
  {d:'Wed 25',date:'2026-11-25',items:[{t:'Assessment',stage:7,today:true}]},
  {d:'Thu 26',date:'2026-11-26',items:[{t:'Reteach small groups',stage:8},{t:'Extra challenge',stage:9}]},
  {d:'Fri 27',date:'2026-11-27',items:[{t:'Deadline · evidence & review',stage:0}]}
];
})();
