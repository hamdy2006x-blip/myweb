// Translate Button
const translateBtn = document.getElementById('translateBtn');

translateBtn.addEventListener('click', () => {
  const heroText = document.querySelector('.hero');
  const descriptionText = document.querySelector('.description');
  const cards = document.querySelectorAll('.card');

  // Translate hero
  heroText.innerHTML = `
    <h1>أهلاً بالأمهات</h1>
    <p>
      استكشفي الدورات والتحديات والموارد المصممة خصيصاً للأمهات المهتمات بالتكنولوجيا والمهارات الرقمية.
    </p>
  `;

  // Translate description
  descriptionText.innerHTML = `
    <p>
      بصفتك أمًا على CyberLab، يمكنك الوصول إلى دروس عملية وسهلة الفهم. 
      تعلمي أساسيات السلامة الرقمية، الأدوات الإنتاجية، وتطبيقات الذكاء الاصطناعي.  
      الدورات لدينا مرنة لتناسب جدولك ويمكن الوصول إليها في أي وقت.  
      شاركي في جلسات تفاعلية وورش عمل مصممة للآباء المشغولين.  
      اكتسبي المهارات لمساعدة عائلتك ونفسك على النجاح في العالم الرقمي.
    </p>
  `;

  // Translate cards
  cards[0].querySelector('h3').textContent = 'الأدوات الرقمية';
  cards[0].querySelector('p').textContent = 'تعلمي الأدوات التقنية والإنتاجية اليومية للأمهات.';
  cards[1].querySelector('h3').textContent = 'أساسيات الذكاء الاصطناعي';
  cards[1].querySelector('p').textContent = 'افهمي الذكاء الاصطناعي وكيف يساعدك في حياتك اليومية.';
  cards[2].querySelector('h3').textContent = 'السلامة على الإنترنت';
  cards[2].querySelector('p').textContent = 'حمي عائلتك على الإنترنت وتعلمي التصفح الآمن.';
  cards[3].querySelector('h3').textContent = 'توجيه مهني';
  cards[3].querySelector('p').textContent = 'تعلمي مهارات تساعدك في عملك أو مشاريعك الشخصية.';
});

// Next Button
const nextBtn = document.querySelector('.next-btn');
nextBtn.addEventListener('click', () => {
  // Example: redirect to next page
  window.location.href = 'nextpage.html';
});