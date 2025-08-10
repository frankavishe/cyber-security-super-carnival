// Phishing card handler
document.querySelectorAll('.btns button').forEach(b=>b.addEventListener('click',()=>{
  const ans=b.dataset.answer;
  const el=document.getElementById('phishResult');
  if(ans==='phish') el.textContent='Correct — this is a phishing example (suspicious sender + urgent CTA).';
  else el.textContent='Incorrect — this looks like phishing.';
}))

// Simple quiz
const quiz = [{q:'Which protects your account best?', opts:['Short unique password','Long passphrase + 2FA','Reused password across sites'], a:1}];
let i=0,score=0;
const optsEl=document.getElementById('options');
function render(){
  const item=quiz[i]; document.getElementById('qtext').textContent=item.q;
  optsEl.innerHTML=''; item.opts.forEach((o,idx)=>{
    const li=document.createElement('li');
    const btn=document.createElement('button'); btn.textContent=o; btn.style.marginTop='6px';
    btn.onclick=()=>{ if(idx===item.a) score++; document.getElementById('score').textContent=`Score: ${score}/${i+1}`; };
    li.appendChild(btn); optsEl.appendChild(li);
  })
}
render(); document.getElementById('next').onclick=()=>{ i++; if(i<quiz.length) render(); else alert('Quiz finished — score: '+score); }