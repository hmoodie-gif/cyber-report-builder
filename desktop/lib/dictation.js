// Dictation for the builder pages, offline, with the speech recogniser Windows already has (System.Speech, en-US).
// start() runs a small PowerShell recogniser that prints a line per phrase it hears; each line goes to the page,
// which puts it into the box being edited as if typed. Nothing is recorded or kept.
'use strict';
const {spawn} = require('child_process');

const PS = `
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$r = New-Object System.Speech.Recognition.SpeechRecognitionEngine([System.Globalization.CultureInfo]'en-US')
$r.LoadGrammar((New-Object System.Speech.Recognition.DictationGrammar))
$r.SetInputToDefaultAudioDevice()
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Register-ObjectEvent $r SpeechHypothesized -Action { [Console]::Out.WriteLine('P ' + $EventArgs.Result.Text); [Console]::Out.Flush() } | Out-Null
Register-ObjectEvent $r SpeechRecognized -Action { if ($EventArgs.Result.Confidence -ge 0.3) { [Console]::Out.WriteLine('F ' + $EventArgs.Result.Text); [Console]::Out.Flush() } } | Out-Null
$r.RecognizeAsync([System.Speech.Recognition.RecognizeMode]::Multiple)
[Console]::Out.WriteLine('S listening'); [Console]::Out.Flush()
while ($true) { Start-Sleep -Milliseconds 200; if ([Console]::In.Peek() -ge 0) { break } }
$r.RecognizeAsyncCancel()
`;

class Dictation {
  constructor(send){ this.send = send; this.p = null; this.timer = null; }
  available(){ return process.platform === 'win32'; }
  start(){
    if (this.p) return {ok: true};
    if (!this.available()) return {error: {code: 'unavailable'}};
    this.send('state', {state: 'starting'});
    const p = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', PS], {windowsHide: true, stdio: ['pipe', 'pipe', 'pipe']});
    this.p = p; let buf = '', err = '';
    p.stdout.on('data', d => {
      buf += d.toString('utf8'); let i;
      while ((i = buf.indexOf('\n')) >= 0){
        const line = buf.slice(0, i).replace(/\r$/, ''); buf = buf.slice(i + 1);
        if (line.startsWith('S ')) this.send('state', {state: 'listening'});
        else if (line.startsWith('P ')) this.send('partial', {text: line.slice(2)});
        else if (line.startsWith('F ')){ this.send('partial', {text: ''}); this.send('final', {text: line.slice(2) + ' '}); }
      }
    });
    p.stderr.on('data', d => { err += d.toString('utf8'); });
    p.on('close', () => { const failed = !!err.trim() && this.p === p && !this.stopping; this.p = null; this.stopping = false; clearTimeout(this.timer);
      this.send('state', {state: 'idle', reason: failed ? (/audio|device|microphone/i.test(err) ? 'upstream_error' : 'unavailable') : 'stopped'}); });
    this.timer = setTimeout(() => this.stop(), 60 * 60 * 1000); // an hour at most, as on claude.ai
    return {ok: true};
  }
  stop(){ if (!this.p) return {ok: true}; this.stopping = true; this.send('state', {state: 'finishing'}); try { this.p.stdin.write('x\n'); } catch (e) {} const p = this.p; setTimeout(() => { if (this.p === p) p.kill(); }, 1500); return {ok: true}; }
}
module.exports = {Dictation};
