  const buttons = document.querySelectorAll('.btn-test-drive');
  
  buttons.forEach(button => {
    button.addEventListener('click', function() {
      alert('Наш менеджер скоро свяжется с вами!');
    });
  });