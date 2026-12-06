/* The site's time-up chime, shared by Writing Lab and Eye Care so both ring the same sound.
   Two gentle bell notes (G5 → C6), played twice, about 5 seconds, at normal volume.
   No sound file: the clip is built here, in the page.

   Use:  window.ywChime.wake(true)   inside a click/tap/key handler (lets the page make sound later)
         window.ywChime.play()       when time is up
         window.ywChime.rest()       when the timer page closes (stops waking sound on every tap)

   Browsers only let a page make sound when a click started it, and time-up is not a
   click. So the chime is a short sound clip (an <audio> element) that the timer click
   "unlocks": once it has played from a click, the browser lets it play again later.
   Safari doesn't count a *muted* play as permission, so the unlock plays the clip for
   real, but only its silent lead-in (LEAD seconds of silence before the first note).
   Web Audio stays as the backup, unlocked Safari's way (a tiny silent sound on click). */
(function(){
  if(window.ywChime) return;
  var actx=null, clip=null, clipReady=false, unlocking=false, chiming=false, armed=false;
  var LEAD=0.5;

  // The notes as numbers: [pitch Hz, start s, loudness, ring-out s]. Each note has a faint
  // overtone an octave up (a small bell's warmth) and fades in over 60ms (no click).
  // The two-note phrase plays twice (at 0s and 2.4s) and each note rings for 3.5s, so
  // you hear it for about 5s: still gentle, but hard to miss.
  var NOTES=[];
  [0.05,2.4].forEach(function(at){
    NOTES.push([784,at,0.3,3.5],[1568,at,0.06,1.75],[1047,at+0.35,0.3,3.5],[2094,at+0.35,0.06,1.75]);
  });
  var CLIP_SECONDS=6.4;
  var ATTACK=0.06, FLOOR=0.0001;
  function envelope(dt,peak,ring){
    if(dt<0||dt>ring) return 0;
    if(dt<ATTACK) return peak*Math.pow(FLOOR/peak,1-dt/ATTACK);
    return peak*Math.pow(FLOOR/peak,(dt-ATTACK)/(ring-ATTACK));
  }
  // Build the clip once (no file to download): a short mono WAV.
  function makeClip(){
    try{
      var rate=22050, n=Math.round(rate*(LEAD+CLIP_SECONDS)), buf=new ArrayBuffer(44+n*2), v=new DataView(buf);
      function str(o,t){ for(var i=0;i<t.length;i++) v.setUint8(o+i,t.charCodeAt(i)) }
      str(0,'RIFF'); v.setUint32(4,36+n*2,true); str(8,'WAVEfmt '); v.setUint32(16,16,true);
      v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,rate,true);
      v.setUint32(28,rate*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true);
      str(36,'data'); v.setUint32(40,n*2,true);
      for(var i=0;i<n;i++){
        var t=i/rate-LEAD, x=0;
        for(var k=0;k<NOTES.length;k++){
          var nt=NOTES[k], dt=t-nt[1];
          if(dt>=0&&dt<=nt[3]) x+=envelope(dt,nt[2],nt[3])*Math.sin(2*Math.PI*nt[0]*dt);
        }
        v.setInt16(44+i*2,Math.max(-1,Math.min(1,x))*32767,true);
      }
      clip=new Audio(URL.createObjectURL(new Blob([buf],{type:'audio/wav'})));
      clip.preload='auto';
      clip.addEventListener('ended',function(){ chiming=false });
    }catch(e){ clip=null }
  }

  // Call from a click: play the clip's silent lead-in once (not muted), then stop, so
  // the browser trusts this clip later. Nothing is heard: the first note starts at LEAD.
  function unlockClip(){
    if(!clip||clipReady||unlocking||chiming) return;
    unlocking=true;
    try{
      clip.currentTime=0;
      var pr=clip.play();
      var done=function(){
        if(!chiming){ clip.pause(); clip.currentTime=0 }   // a real chime started? let it ring
        clipReady=true; unlocking=false;
      };
      if(pr&&pr.then) pr.then(done,function(){ unlocking=false }); else done();
    }catch(e){ unlocking=false }
  }
  // fromClick: true only inside a click/tap/key handler, where browsers allow sound.
  function wake(fromClick){
    if(!clip) makeClip();
    if(fromClick){ armed=true; unlockClip() }
    try{
      var C=window.AudioContext||window.webkitAudioContext; if(!C) return;
      if(!actx) actx=new C();
      if(actx.state!=='running') actx.resume();   // Safari also uses 'interrupted'
      if(fromClick){                              // Safari's unlock: start a silent sound
        var src=actx.createBufferSource();
        src.buffer=actx.createBuffer(1,1,22050);
        src.connect(actx.destination); src.start(0);
      }
    }catch(e){}
  }
  // While a timer page is open, any tap or key press, or coming back to the tab, wakes
  // sound again (browsers, Safari most of all, pause it after a while in the background).
  ['pointerdown','keydown'].forEach(function(ev){
    document.addEventListener(ev,function(){ if(armed) wake(true) },true);
  });
  document.addEventListener('visibilitychange',function(){
    if(!document.hidden && armed && actx) wake(false);
  });

  function playWebAudio(){
    try{
      if(!actx) return;
      if(actx.state!=='running') actx.resume();
      NOTES.forEach(function(nt){
        var t0=actx.currentTime+nt[1], o=actx.createOscillator(), g=actx.createGain();
        o.type='sine'; o.frequency.value=nt[0];
        g.gain.setValueAtTime(FLOOR,t0);
        g.gain.exponentialRampToValueAtTime(nt[2],t0+ATTACK);
        g.gain.exponentialRampToValueAtTime(FLOOR,t0+nt[3]);
        o.connect(g); g.connect(actx.destination);
        o.start(t0); o.stop(t0+nt[3]+0.05);
      });
    }catch(e){}
  }
  function play(){
    if(!clip){ playWebAudio(); return }
    try{
      chiming=true;
      clip.currentTime=LEAD-0.05;                 // skip most of the silent lead-in
      var pr=clip.play();
      if(pr&&pr.catch) pr.catch(function(){ chiming=false; playWebAudio() });   // refused → Web Audio
    }catch(e){ chiming=false; playWebAudio() }
  }
  // The timer page closed: stop waking sound on every tap and let the audio rest.
  function rest(){
    armed=false;
    try{ if(clip&&chiming){ clip.pause(); chiming=false } }catch(e){}
    try{ if(actx&&actx.state==='running') actx.suspend() }catch(e){}
  }

  makeClip();
  window.ywChime={wake:wake,play:play,rest:rest};
})();
