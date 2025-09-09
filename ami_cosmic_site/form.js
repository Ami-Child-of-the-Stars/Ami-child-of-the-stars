
document.getElementById('amiForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const form = e.target;
  fetch(form.action, {
    method: form.method,
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  }).then(response => {
    if (response.ok) {
      form.style.display = 'none';
      document.querySelector('.ami-response').classList.remove('hidden');
    } else {
      alert("There was an error. Please try again later.");
    }
  });
});
