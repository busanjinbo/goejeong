document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileBtn.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      });
    });
  }

  // Copy to Clipboard Functionality
  window.copyText = function(text, buttonElement, type) {
    // Create a temporary textarea to hold the text
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    
    // Select and copy
    tempInput.select();
    tempInput.setSelectionRange(0, 99999); // For mobile devices
    
    try {
      document.execCommand('copy');
      
      // Show specific message
      if (type === 'account') {
        alert('김진주를 응원해주셔서 감사합니다. 후원계좌가 복사되었습니다.');
      } else {
        alert('연락처가 복사되었습니다.');
      }
      
      // Visual feedback
      const originalText = buttonElement.innerHTML;
      buttonElement.innerHTML = '복사완료 <i class="fas fa-check"></i>';
      buttonElement.style.backgroundColor = '#16a34a'; // Green success color
      
      setTimeout(() => {
        buttonElement.innerHTML = originalText;
        buttonElement.style.backgroundColor = ''; // Reset to default
      }, 2000);
      
    } catch (err) {
      alert('복사에 실패했습니다. 직접 복사해주세요.');
    }
    
    // Remove temporary element
    document.body.removeChild(tempInput);
  };
});
