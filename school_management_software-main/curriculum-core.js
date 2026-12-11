(function(){
function init(){
const D = window.CURDATA, C = {};
const SECS = ['5A','5B','5C','5D'];
C.SECS = SECS;
C.fresh = () => {
  const M = JSON.parse(JSON.stringify({impl:D.IMPL,stu:D.STUDENTS,audit:D.AUDIT,notifs:D.NOTIFS,plans:D.PLANS,obs:D.OBS,acts:D.ACTIONS,lib:D.LIB,th:D.TH,remind:D.REMIND,assign:D.ASSIGN,versions:D.VERSIONS,outcomes:D.LESSON.outcomes}));
  M.exports = []; M.read = {}; M.v = 3; return M;
};
const pad = n => String(n).padStart(2,'0');
C.now = () => { const d = new Date(); return D.TODAY + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
C.th = M => M.th.find(t => t.live);
C.pct = s => s.as == null ? null : Math.round(s.as / 20 * 100);
C.mastery = (M, s) => { const p = C.pct(s); if (p == null) return null; const t = C.th(M); return p >= t.mastery ? 'mastered' : p >= t.support ? 'developing' : 'support'; };
C.needsRt = (M, s) => { const p = C.pct(s); return p != null && p < C.th(M).mastery; };
C.needsEn = (M, s) => { const p = C.pct(s); return p != null && p >= C.th(M).challenge; };
C.rt = (M, s) => C.needsRt(M, s) ? (s.rt || {st:'needed',plan:'',re:null,just:''}) : null;
C.en = (M, s) => C.needsEn(M, s) ? (s.en || {st:'offered',fb:''}) : null;
C.stu = (M, sec) => M.stu.filter(s => s.sec === sec);
C.done = st => st.s === 'awaiting_review' || st.s === 'verified';
C.unlocked = (M, sec, i, strict) => i === 0 || !strict || C.done(M.impl[sec][i-1]) || M.impl[sec][i].exc === 'granted';
C.curIdx = (M, sec) => { const a = M.impl[sec]; for (let i = 0; i < 9; i++) if (!C.done(a[i])) return i; return 8; };
C.stats = (M, sec) => {
  const a = M.impl[sec], ss = C.stu(M, sec);
  const done = a.filter(C.done).length, ver = a.filter(x => x.s === 'verified').length;
  let need = 0, have = 0; a.forEach((x, i) => { const m = D.STAGES[i].evMin; need += m; have += Math.min(x.ev.length, m); });
  const as = ss.filter(s => s.as != null), ms = as.filter(s => C.mastery(M, s) === 'mastered').length;
  return {done, ver, instr: Math.round(done/9*100), evid: Math.round(have/need*100), vrf: Math.round(ver/9*100), mast: as.length ? Math.round(ms/as.length*100) : null, assessed: as.length, n: ss.length};
};
C.PLAN = ['2026-11-13','2026-11-16','2026-11-18','2026-11-19','2026-11-20','2026-11-23','2026-11-25','2026-11-26','2026-11-27'];
C.overdue = (M, sec) => M.impl[sec].filter((x, i) => C.PLAN[i] < D.TODAY && !C.done(x)).length;
C.agg = (M, secs) => {
  const r = secs.map(s => C.stats(M, s)); const avg = k => Math.round(r.reduce((t, x) => t + x[k], 0) / r.length);
  const as = r.reduce((t, x) => t + x.assessed, 0); const ms = secs.reduce((t, s) => t + C.stu(M, s).filter(x => C.mastery(M, x) === 'mastered').length, 0);
  return {instr: avg('instr'), evid: avg('evid'), vrf: avg('vrf'), mast: as ? Math.round(ms/as*100) : null, assessed: as};
};
C.ready = (M, sec, i) => {
  const st = M.impl[sec][i], d = D.STAGES[i], ss = C.stu(M, sec), out = [];
  const un = st.checks.filter(x => !x).length;
  if (un) out.push(un + ' completion requirement' + (un > 1 ? 's' : '') + ' not ticked');
  if (!st.note.trim()) out.push('Add a completion note');
  if (st.ev.length < d.evMin) out.push('Upload ' + (d.evMin - st.ev.length) + ' more evidence file' + (d.evMin - st.ev.length > 1 ? 's' : ''));
  const cnt = (f, msg) => { const n = ss.filter(f).length; if (n) out.push(n + ' ' + msg); };
  if (d.mode === 'pk') cnt(s => s.pk == null, 'diagnostic result(s) missing');
  if (d.mode === 'part') cnt(s => s.part == null, 'participation record(s) missing');
  if (d.mode === 'practice') cnt(s => s.pr == null, 'practice check(s) missing');
  if (d.mode === 'ws') cnt(s => s.ws == null, 'worksheet mark(s) missing');
  if (d.mode === 'assess') cnt(s => s.as == null, 'assessment score(s) missing');
  if (d.mode === 'reteach') cnt(s => C.needsRt(M, s) && !['done','notreq'].includes((C.rt(M, s)||{}).st), 'student(s) still need reteaching or a justification');
  if (d.mode === 'extra') cnt(s => C.needsEn(M, s) && !['feedback','notreq'].includes((C.en(M, s)||{}).st), 'student(s) still need challenge feedback');
  return out;
};
C.log = (M, who, role, ty, tx, obj) => { M.audit.unshift({at: C.now(), who, role, ty, tx, obj}); };
C.notify = (M, to, tx, go) => { M.notifs.unshift({id: 'n' + Date.now() + Math.floor(Math.random()*99), to, tx, at: C.now(), go}); };
C.fmtSize = b => b < 1024 ? b + ' B' : b < 1048576 ? Math.round(b/1024) + ' KB' : (b/1048576).toFixed(1) + ' MB';
C.extOf = n => { const e = (n.split('.').pop() || '').toLowerCase(); return ['jpg','jpeg','png','heic','gif','webp'].includes(e) ? 'image' : e; };
C.csv = (head, rows) => [head].concat(rows).map(r => r.map(c => '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"').join(',')).join('\r\n');
C.pdf = (title, lines) => {
  const esc = s => String(s).replace(/[–—]/g, '-').replace(/[^\x20-\x7E]/g, '?').replace(/[\\()]/g, '\\$&');
  const per = 44, pages = []; for (let i = 0; i < lines.length; i += per) pages.push(lines.slice(i, i + per)); if (!pages.length) pages.push([]);
  const o = [], kids = [];
  o[1] = '<< /Type /Catalog /Pages 2 0 R >>'; o[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
  pages.forEach((pl, pi) => {
    const pid = 4 + pi * 2, cid = 5 + pi * 2; kids.push(pid + ' 0 R');
    let s = 'BT /F1 11 Tf 50 750 Td 15 TL\n'; pl.forEach(l => { s += '(' + esc(l) + ') Tj T*\n'; }); s += 'ET';
    o[pid] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents ' + cid + ' 0 R /Resources << /Font << /F1 3 0 R >> >> >>';
    o[cid] = '<< /Length ' + s.length + ' >>\nstream\n' + s + '\nendstream';
  });
  o[2] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>';
  let out = '%PDF-1.4\n'; const off = [];
  for (let i = 1; i < o.length; i++) { off[i] = out.length; out += i + ' 0 obj\n' + o[i] + '\nendobj\n'; }
  const x = out.length; out += 'xref\n0 ' + o.length + '\n0000000000 65535 f \n';
  for (let i = 1; i < o.length; i++) out += String(off[i]).padStart(10, '0') + ' 00000 n \n';
  out += 'trailer\n<< /Size ' + o.length + ' /Root 1 0 R >>\nstartxref\n' + x + '\n%%EOF';
  return new Blob([out], {type: 'application/pdf'});
};
C.exportRows = (M, id) => {
  const T = D.TEACHERS, tn = sec => (T.find(t => t.sec === sec) || {}).name, SN = i => D.STAGES[i].name;
  if (id === 'daily') return {head:['Section','Teacher','Lesson','Current stage','Status','Last update'], rows: SECS.map(s => { const i = C.curIdx(M, s), st = M.impl[s][i]; return [s, tn(s), D.LESSON.title, (i+1) + '. ' + SN(i), D.STATUS[st.s].l, st.at || '']; })};
  if (id === 'weekly') return {head:['Teacher','Section','Stages completed','Awaiting review','Returned','Verified'], rows: SECS.map(s => { const a = M.impl[s]; return [tn(s), s, a.filter(C.done).length, a.filter(x => x.s === 'awaiting_review').length, a.filter(x => x.s === 'returned').length, a.filter(x => x.s === 'verified').length]; })};
  if (id === 'monthly') return {head:['Grade','Subject','Unit','Coverage %'], rows: D.UNITS5.map(u => ['Grade 5','Mathematics',u.t,u.cov])};
  if (id === 'evidence') { const r = []; SECS.forEach(s => M.impl[s].forEach((x, i) => r.push([s, (i+1) + '. ' + SN(i), D.STAGES[i].evMin, x.ev.length, x.ev.length >= D.STAGES[i].evMin ? 'Complete' : 'Missing']))); return {head:['Section','Stage','Required files','Uploaded','Compliance'], rows: r}; }
  if (id === 'verification') { const r = []; SECS.forEach(s => M.impl[s].forEach((x, i) => r.push([s, (i+1) + '. ' + SN(i), D.STATUS[x.s].l, x.rev ? x.rev.by : '', x.rev ? x.rev.at : '']))); return {head:['Section','Stage','Status','Reviewer','Reviewed'], rows: r}; }
  if (id === 'assessment') return {head:['Section','Student','Score /20','Percent','Mastery'], rows: M.stu.filter(s => s.as != null).map(s => [s.sec, s.name, s.as, C.pct(s), C.mastery(M, s)])};
  if (id === 'reteach') return {head:['Section','Student','Assessment %','Intervention','Reassessment /20','Status'], rows: M.stu.filter(s => C.needsRt(M, s)).map(s => { const r = C.rt(M, s); return [s.sec, s.name, C.pct(s), r.plan || '', r.re == null ? '' : r.re, r.st]; })};
  if (id === 'enrichment') return {head:['Section','Student','Assessment %','Status','Feedback'], rows: M.stu.filter(s => C.needsEn(M, s)).map(s => { const e = C.en(M, s); return [s.sec, s.name, C.pct(s), e.st, e.fb || '']; })};
  return {head:['Section','Instruction %','Evidence %','Verified %','Mastery %','Attendance %','Learning needs','Prior attainment %','Assessment conditions'], rows: SECS.map(s => { const k = C.stats(M, s), ss = C.stu(M, s); return [s, k.instr, k.evid, k.vrf, k.mast == null ? 'n/a' : k.mast, (ss.reduce((t, x) => t + x.att, 0)/ss.length).toFixed(1), ss.filter(x => x.need).length, Math.round(ss.reduce((t, x) => t + x.prior, 0)/ss.length), D.SECCTX[s].cond]; })};
};
window.CURCORE = C;
}
(function wait(){ if (window.CURDATA) init(); else setTimeout(wait, 20); })();
})();
