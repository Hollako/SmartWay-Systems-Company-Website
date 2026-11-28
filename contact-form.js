(() => {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.style.opacity = '.6'; btn.disabled = true;
      try {
        const res = await fetch(form.action, { method:'POST', body: new FormData(form), headers:{ Accept:'application/json' } });
        if (res.ok) {
          document.getElementById('form-success').style.display = 'block';
          document.getElementById('form-error').style.display = 'none';
          form.reset();
        } else { throw new Error(); }
      } catch(err) {
        document.getElementById('form-error').style.display = 'block';
        document.getElementById('form-success').style.display = 'none';
      }
      btn.style.opacity = '1'; btn.disabled = false;
    });
  }
})();
