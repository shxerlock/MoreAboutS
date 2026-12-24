const OUT = {
  help: 'Commands: whoami, projects, skills, learn, contact, clear',
  whoami: 'Sherlock\nCyber security student.\nHardware security, pentesting, microcontrollers.',
  projects: 'MC Auto Clicker\nChessShovel\nFramed Chess',
  skills: 'Kali Linux\nESP32 and microcontrollers\nWireless network security',
  learn: '1. Build a lab you own (virtual machines)\n2. Learn Linux and networking\n3. Practise on TryHackMe or Hack The Box\n4. Open Kali Tools for commands and guides',
  contact: 'ChessShovel Discord, GitHub: shxerlock\nshxerlock@proton.me',
};

export function initWhoami() {
  const box = document.getElementById('who');
  const out = document.getElementById('whoOut');
  const input = document.getElementById('whoIn');
  if (!box || !out || !input) return;
  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') { out.textContent = ''; return; }
    const reply = Object.hasOwn(OUT, cmd) ? OUT[cmd] : `${cmd}: command not found. Try help`;
    out.textContent += `\n\n$ ${cmd}\n${reply}`;
    out.scrollTop = out.scrollHeight;
  };
  box.addEventListener('click', (e) => {
    const cmd = e.target.closest('[data-cmd]')?.dataset.cmd;
    if (cmd) run(cmd);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    run(input.value);
    input.value = '';
  });
}
