// =====================================
// PINKLISH - COMPLETE JAVASCRIPT
// LUXURY PINK + SURPRISE GIFT
// =====================================

document.addEventListener('DOMContentLoaded', function() {

  // ===================================
  // 1. ELEMENTS
  // ===================================

  const loginScreen = document.getElementById('loginScreen');
  const mainWebsite = document.getElementById('mainWebsite');
  const loginForm = document.getElementById('loginForm');
  const musicButton = document.getElementById('musicButton');


  // ===================================
  // 2. LOGIN MUSIC
  // ===================================

  const loginMusic = new Audio('./audio/pink.mp3');

  loginMusic.loop = true;
  loginMusic.volume = 0.35;

  async function playLoginMusic() {
    try {
      await loginMusic.play();

      if (musicButton) {
        musicButton.innerHTML = '♫ Music Playing';
        musicButton.classList.add('playing');
      }

    } catch (error) {
      if (musicButton) {
        musicButton.innerHTML = '♫ Click to Play Music';
        musicButton.classList.remove('playing');
      }
    }
  }

  function stopLoginMusic() {
    loginMusic.pause();
    loginMusic.currentTime = 0;

    if (musicButton) {
      musicButton.innerHTML = '♫ Play Login Music';
      musicButton.classList.remove('playing');
    }
  }

  if (musicButton) {
    musicButton.addEventListener('click', function() {
      if (loginMusic.paused) {
        playLoginMusic();
      } else {
        loginMusic.pause();
        musicButton.innerHTML = '♫ Play Login Music';
        musicButton.classList.remove('playing');
      }
    });
  }

  playLoginMusic();


  // ===================================
  // 3. LOGIN SYSTEM
  // ===================================

  if (loginForm) {
    loginForm.addEventListener('submit', function(event) {
      event.preventDefault();

      const name = document.getElementById('loginName').value.trim();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;

      if (!name || !email || !password) {
        alert('Please complete all fields!');
        return;
      }

      sessionStorage.setItem('pinklishName', name);

      const welcomeName = document.getElementById('welcomeName');

      if (welcomeName) {
        welcomeName.textContent = name;
      }

      stopLoginMusic();

      if (loginScreen) {
        loginScreen.classList.add('hide-login');
      }

      if (mainWebsite) {
        mainWebsite.classList.add('website-visible');
      }
    });
  }


  // ===================================
  // 4. BRITISH ENGLISH AUDIO
  // ===================================

  function speak(text) {
    if (!('speechSynthesis' in window)) {
      alert('Your browser does not support speech audio.');
      return;
    }

    if (!text || !text.trim()) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = 'en-GB';

    const speedElement = document.getElementById('speed');

    speech.rate = speedElement
      ? Number(speedElement.value)
      : 1;

    speech.pitch = 1;
    speech.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const britishVoice = voices.find(voice =>
      /^en-GB$/i.test(voice.lang)
    );

    if (britishVoice) {
      speech.voice = britishVoice;
    }

    window.speechSynthesis.speak(speech);
  }


  // ===================================
  // 5. AUDIO BUTTONS
  // ===================================

  document.querySelectorAll('[data-speak]').forEach(button => {
    button.addEventListener('click', function() {
      speak(this.getAttribute('data-speak'));
    });
  });

  const speakCustom = document.getElementById('speakCustom');

  if (speakCustom) {
    speakCustom.addEventListener('click', function() {
      const customText = document.getElementById('customText');

      if (!customText || !customText.value.trim()) {
        alert('Please enter an English word or sentence!');
        return;
      }

      speak(customText.value);
    });
  }

  const stopAudio = document.getElementById('stopAudio');

  if (stopAudio) {
    stopAudio.addEventListener('click', function() {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    });
  }


  // ===================================
  // 6. QUIZ DATA
  // ===================================

  const questions = [
    {
      question: 'What is the meaning of "Beautiful"?',
      options: ['Jelek', 'Cantik', 'Sedih', 'Marah'],
      answer: 'Cantik'
    },
    {
      question: 'Choose the correct sentence.',
      options: [
        'She are happy.',
        'She am happy.',
        'She is happy.',
        'She be happy.'
      ],
      answer: 'She is happy.'
    },
    {
      question: 'What is the meaning of "Dream"?',
      options: ['Mimpi', 'Rumah', 'Buku', 'Sekolah'],
      answer: 'Mimpi'
    },
    {
      question: 'Complete: I ___ a student.',
      options: ['is', 'are', 'am', 'be'],
      answer: 'am'
    },
    {
      question: 'What is the plural of "Book"?',
      options: ['Bookes', 'Books', 'Bookies', 'Book'],
      answer: 'Books'
    },
    {
      question: 'What is the meaning of "Thank you"?',
      options: [
        'Selamat pagi',
        'Sampai jumpa',
        'Terima kasih',
        'Maaf'
      ],
      answer: 'Terima kasih'
    },
    {
      question: 'Choose the correct article: ___ apple.',
      options: ['A', 'An', 'Thee', 'Is'],
      answer: 'An'
    },
    {
      question: 'What is the past tense of "Go"?',
      options: ['Goed', 'Going', 'Goes', 'Went'],
      answer: 'Went'
    }
  ];


  // ===================================
  // 7. QUIZ VARIABLES
  // ===================================

  let currentQuestion = 0;
  let score = 0;
  let selectedAnswer = null;
  let quizFinished = false;
  let completedQuizzes = Number(
    localStorage.getItem('pinklishCompleted') || 0
  );

  let latestScore = Number(
    localStorage.getItem('pinklishScore') || 0
  );

  let finalQuizPercentage = 0;


  // ===================================
  // 8. UPDATE PROGRESS
  // ===================================

  function updateProgress() {
    const scoreElement = document.getElementById('quiz-score');
    const completedElement = document.getElementById('quiz-completed');

    if (scoreElement) {
      scoreElement.textContent = latestScore + '%';
    }

    if (completedElement) {
      completedElement.textContent = completedQuizzes;
    }
  }


  // ===================================
  // 9. SHOW QUIZ
  // ===================================

  function showQuestion() {
    const quizContent = document.getElementById('quiz-content');
    const result = document.getElementById('quiz-result');
    const nextButton = document.getElementById('next-question');
    const restartButton = document.getElementById('restart-quiz');

    if (!quizContent || !result || !nextButton || !restartButton) {
      return;
    }

    result.textContent = '';

    nextButton.classList.remove('hidden');
    restartButton.classList.add('hidden');

    if (currentQuestion >= questions.length) {
      finishQuiz();
      return;
    }

    const q = questions[currentQuestion];

    quizContent.innerHTML = `
      <p class="eyebrow">
        QUESTION ${currentQuestion + 1} OF ${questions.length}
      </p>

      <h3 class="quiz-question">
        ${q.question}
      </h3>

      <div id="options-container">
        ${q.options.map(option => `
          <button class="quiz-option" type="button">
            ${option}
          </button>
        `).join('')}
      </div>
    `;

    const optionButtons = document.querySelectorAll('.quiz-option');

    optionButtons.forEach(button => {
      button.addEventListener('click', function() {
        if (selectedAnswer !== null) return;

        selectedAnswer = this.textContent.trim();

        optionButtons.forEach(option => {
          option.disabled = true;

          if (option.textContent.trim() === q.answer) {
            option.classList.add('correct');
          }
        });

        if (selectedAnswer === q.answer) {
          score++;
          result.textContent = '✓ Correct! Excellent work!';
        } else {
          this.classList.add('wrong');
          result.textContent =
            'Not quite! The correct answer is: ' + q.answer;
        }
      });
    });

    nextButton.textContent =
      currentQuestion === questions.length - 1
        ? 'See My Result →'
        : 'Next Question →';
  }


  // ===================================
  // 10. FINISH QUIZ - SURPRISE GIFT
  // ===================================

  function finishQuiz() {
    if (quizFinished) return;

    quizFinished = true;

    const quizContent = document.getElementById('quiz-content');
    const result = document.getElementById('quiz-result');
    const nextButton = document.getElementById('next-question');
    const restartButton = document.getElementById('restart-quiz');
    const giftOverlay = document.getElementById('giftOverlay');

    if (!quizContent || !result || !nextButton || !restartButton) {
      console.error('Quiz elements are missing.');
      return;
    }

    finalQuizPercentage = Math.round(
      (score / questions.length) * 100
    );

    // Save progress once
    completedQuizzes++;
    latestScore = finalQuizPercentage;

    localStorage.setItem(
      'pinklishCompleted',
      completedQuizzes
    );

    localStorage.setItem(
      'pinklishScore',
      latestScore
    );

    updateProgress();

    // Temporary quiz message
    quizContent.innerHTML = `
      <p class="eyebrow">QUIZ COMPLETED ♡</p>

      <h2 class="quiz-question">
        Your little surprise is ready!
      </h2>

      <p>Thank you for learning with Pinklish.</p>
    `;

    result.textContent = '';

    nextButton.classList.add('hidden');
    restartButton.classList.add('hidden');

    // Show gift popup
    if (giftOverlay) {
      giftOverlay.classList.add('show');
      createFlowerBurst();
    } else {
      console.error('giftOverlay not found in HTML.');
      showFinalScore();
    }
  }


  // ===================================
  // 11. FLOWER BURST EFFECT
  // ===================================

  function createFlowerBurst() {
    const flowers = [
      '🌸', '🌷', '🌺', '🌼', '✿', '❀', '✨'
    ];

    for (let i = 0; i < 32; i++) {
      const flower = document.createElement('span');

      flower.className = 'flower-particle';

      flower.textContent =
        flowers[Math.floor(Math.random() * flowers.length)];

      const angle = Math.random() * Math.PI * 2;
      const distance = 70 + Math.random() * 180;

      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      flower.style.setProperty('--x', x + 'px');
      flower.style.setProperty('--y', y + 'px');

      flower.style.animationDelay =
        Math.random() * 0.4 + 's';

      document.body.appendChild(flower);

      setTimeout(() => {
        flower.remove();
      }, 2500);
    }
  }


  // ===================================
  // 12. OPEN GIFT - SHOW FINAL SCORE
  // ===================================

  function showFinalScore() {
    const giftOverlay = document.getElementById('giftOverlay');
    const quizContent = document.getElementById('quiz-content');
    const result = document.getElementById('quiz-result');
    const restartButton = document.getElementById('restart-quiz');

    if (giftOverlay) {
      giftOverlay.classList.remove('show');
    }

    if (!quizContent || !result || !restartButton) return;

    const percentage = finalQuizPercentage;

    let message;

    if (percentage >= 80) {
      message = 'Outstanding! You are a Pinklish star! ✨';
    } else if (percentage >= 50) {
      message = 'Wonderful effort! Keep growing! 🌷';
    } else {
      message = 'Every expert was once a beginner. Keep going! ♡';
    }

    quizContent.innerHTML = `
      <p class="eyebrow">
        YOUR PINKLISH ACHIEVEMENT
      </p>

      <h2 class="quiz-question">
        Congratulations! ♡
      </h2>

      <h2 style="
        font-size:65px;
        color:#a95779;
        font-family:'Playfair Display',serif;
        margin:20px 0;
      ">
        ${percentage}%
      </h2>

      <p>
        You answered ${score} out of
        ${questions.length} questions correctly.
      </p>

      <p style="
        color:#a95779;
        margin-top:18px;
        font-style:italic;
      ">
        ${message}
      </p>
    `;

    result.textContent =
      'Thank you for learning with Pinklish! 🎀';

    restartButton.classList.remove('hidden');

    createFlowerBurst();
  }


  // ===================================
  // 13. OPEN GIFT BUTTON
  // ===================================

  // ===================================
// OPEN GIFT - MUSIC + FINAL SCORE
// ===================================

const openGiftButton =
    document.getElementById('openGiftButton');

if (openGiftButton) {

    openGiftButton.addEventListener('click', async function() {

        // Play existing pink.mp3 music
        try {
            loginMusic.currentTime = 0;
            await loginMusic.play();
        } catch (error) {
            console.log('Music could not be played:', error);
        }

        // Show quiz score
        showFinalScore();

    });

}


  // ===================================
  // 14. NEXT QUESTION
  // ===================================

  const nextButton = document.getElementById('next-question');

  if (nextButton) {
    nextButton.addEventListener('click', function() {
      if (quizFinished) return;

      if (selectedAnswer === null) {
        alert('Please choose an answer first!');
        return;
      }

      currentQuestion++;
      selectedAnswer = null;

      showQuestion();
    });
  }


  // ===================================
  // 15. RESTART QUIZ
  // ===================================

  const restartButton = document.getElementById('restart-quiz');

  if (restartButton) {
    restartButton.addEventListener('click', function() {
      currentQuestion = 0;
      score = 0;
      selectedAnswer = null;
      quizFinished = false;
      finalQuizPercentage = 0;

      const giftOverlay = document.getElementById('giftOverlay');

      if (giftOverlay) {
        giftOverlay.classList.remove('show');
      }

      showQuestion();
    });
  }


  // ===================================
  // 16. SPARKLING STARS
  // ===================================

  function createSparkles() {
    const symbols = ['✦', '✧', '⋆', '✩', '♡'];

    for (let i = 0; i < 35; i++) {
      const sparkle = document.createElement('span');

      sparkle.className = 'sparkle';

      sparkle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      sparkle.style.left = Math.random() * 100 + 'vw';
      sparkle.style.top = Math.random() * 100 + 'vh';

      sparkle.style.fontSize =
        (Math.random() * 12 + 8) + 'px';

      sparkle.style.animationDelay =
        Math.random() * 3 + 's';

      sparkle.style.animationDuration =
        (Math.random() * 2 + 1.5) + 's';

      document.body.appendChild(sparkle);
    }
  }


  // ===================================
  // 17. RESTORE NAME
  // ===================================

  const savedName = sessionStorage.getItem('pinklishName');

  if (savedName) {
    const welcomeName = document.getElementById('welcomeName');

    if (welcomeName) {
      welcomeName.textContent = savedName;
    }
  }


  // ===================================
  // 18. INITIALISE WEBSITE
  // ===================================

  updateProgress();
  showQuestion();
  createSparkles();

  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
  }

});