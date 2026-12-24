const OUT = {
  whoami: ['Sherlock', 'Cyber security student.', 'Hardware security, pentesting, microcontrollers.'],
  projects: ['MC Auto Clicker', 'ChessShovel', 'Framed Chess'],
  skills: ['Kali Linux', 'ESP32 and microcontrollers', 'Wireless network security'],
};

export function initWhoami() {
  const box = document.getElementById('who');
  const out = document.getElementById('whoOut');
  if (!box || !out) return;
  let timer;
  box.addEventListener('click', (event) => {
    const cmd = event.target.closest('[data-cmd]')?.dataset.cmd;
    if (!cmd) return;
    clearTimeout(timer);
    const text = `$ ${cmd}\n${OUT[cmd].join('\n')}`;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { out.textContent = text; return; }
    let i = 0;
    const type = () => {
      out.textContent = text.slice(0, ++i);
      if (i < text.length) timer = setTimeout(type, 18);
    };
    type();
  });
}
