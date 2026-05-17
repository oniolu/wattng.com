// ━━━ SCROLL REVEAL ━━━
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => {
  observer.observe(el);
});

// ━━━ SUPABASE WAITLIST ━━━
// Supabase project URL and anon public key
// Make sure your 'Waitlist' table has an INSERT policy allowing public access,
// OR disable Row Level Security (RLS) on the waitlist table in Supabase.
const db = window.supabase.createClient(
  'https://simcmkfisojaeukhlrcl.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNpbWNta2Zpc29qYWV1a2hscmNsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxNzQyNjgsImV4cCI6MjA4Nzc1MDI2OH0.OWEk4VWRDYgD91Yg-rNLRO2cE3YWQyN-VbHhOEQ7oKs'
);

async function joinWaitlist() {
  const name  = document.getElementById('wl-name').value.trim();
  const email = document.getElementById('wl-email').value.trim();
  const org   = document.getElementById('wl-org').value.trim();
  const msg   = document.getElementById('wl-msg');

  // Basic presence check
  if (!name || !email) {
    msg.textContent = '⚠ PLEASE ENTER YOUR NAME AND EMAIL.';
    msg.className = 'waitlist-msg error';
    return;
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    msg.textContent = '⚠ PLEASE ENTER A VALID EMAIL ADDRESS.';
    msg.className = 'waitlist-msg error';
    return;
  }

  const btn = document.querySelector('.waitlist-btn');
  btn.textContent = 'SUBMITTING...';
  btn.disabled = true;

  let error;
  try {
    const res = await db
      .from('Waitlist')
      .insert({ name, email, organisation: org });
    error = res.error;
  } catch (e) {
    btn.disabled = false;
    btn.textContent = 'JOIN THE WAITLIST →';
    msg.textContent = '⚠ NETWORK ERROR. PLEASE CHECK YOUR CONNECTION.';
    msg.className = 'waitlist-msg error';
    return;
  }

  btn.disabled = false;
  btn.textContent = 'JOIN THE WAITLIST →';

  if (error) {
    if (error.code === '23505') {
      msg.textContent = '✓ YOU ARE ALREADY ON THE LIST. WE WILL BE IN TOUCH.';
      msg.className = 'waitlist-msg success';
    } else {
      msg.textContent = '⚠ SOMETHING WENT WRONG. PLEASE TRY AGAIN.';
      msg.className = 'waitlist-msg error';
    }
  } else {
    msg.textContent = '⚡ YOU ARE IN. WATTNG WILL FIND YOU WHEN IT IS TIME.';
    msg.className = 'waitlist-msg success';
    document.getElementById('wl-name').value = '';
    document.getElementById('wl-email').value = '';
    document.getElementById('wl-org').value = '';
  }
}
