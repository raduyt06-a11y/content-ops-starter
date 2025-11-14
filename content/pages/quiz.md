---
title: Quiz
slug: /quiz
sections:
  - type: GenericSection
    title:
      text: Quiz despre Fukushima
      color: text-dark
      type: TitleBlock
    subtitle: Testează-ți cunoștințele despre dezastrul nuclear
    text: >
      Ai citit despre evenimentele din martie 2011? Acum este timpul să îți 
      testezi cunoștințele! Acest quiz conține 10 întrebări despre dezastrul 
      de la Fukushima Daiichi.
    badge:
      label: Învățare Interactivă
      color: text-primary
      type: Badge
    elementId: ''
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        padding:
          - pt-16
          - pl-16
          - pb-8
          - pr-16
  - type: GenericSection
    title:
      text: ''
      color: text-dark
      type: TitleBlock
    subtitle: ''
    text: >
      <div id="quiz-container" style="max-width: 800px; margin: 0 auto;">
        <div id="quiz-content" style="background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); padding: 30px;">
          <div id="question-container">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
              <span style="color: #666; font-size: 14px;">Întrebarea <span id="current-question">1</span> din <span id="total-questions">10</span></span>
              <span style="background: #e3f2fd; padding: 6px 12px; border-radius: 6px; font-weight: 600; color: #1976d2;">Scor: <span id="score">0</span></span>
            </div>
            <h3 id="question-text" style="font-size: 20px; margin-bottom: 25px; color: #1a1a1a;"></h3>
            <div id="options-container" style="display: flex; flex-direction: column; gap: 12px;">
            </div>
            <button id="next-button" style="margin-top: 25px; padding: 12px 32px; background: #1976d2; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; display: none; width: 100%;">Următoarea Întrebare</button>
          </div>
          <div id="results-container" style="display: none; text-align: center;">
            <h2 style="color: #1976d2; margin-bottom: 20px;">Quiz Finalizat!</h2>
            <div style="font-size: 48px; font-weight: bold; color: #1976d2; margin: 30px 0;">
              <span id="final-score"></span>/10
            </div>
            <p id="result-message" style="font-size: 18px; margin: 20px 0; color: #555;"></p>
            <button id="restart-button" style="margin-top: 25px; padding: 12px 32px; background: #1976d2; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">Încearcă Din Nou</button>
          </div>
        </div>
      </div>
      
      <script>
        const quizData = [
          {
            question: "Ce magnitudine a avut cutremurul Tōhoku din 11 martie 2011?",
            options: ["7.5", "8.3", "9.1", "10.0"],
            correct: 2
          },
          {
            question: "Ce înălțime au avut valurile de tsunami care au lovit centrala Fukushima?",
            options: ["8 metri", "10 metri", "14 metri", "20 metri"],
            correct: 2
          },
          {
            question: "Câte reactoare nucleare funcționau la centrala Fukushima Daiichi la momentul cutremurului?",
            options: ["2", "3", "4", "6"],
            correct: 1
          },
          {
            question: "Ce a cauzat pierderea sistemelor de răcire la reactoare?",
            options: [
              "Cutremurul a distrus conductele",
              "Tsunami-ul a inundat generatoarele diesel",
              "Operatorii au greșit procedurile",
              "Lipsă de combustibil"
            ],
            correct: 1
          },
          {
            question: "Câte persoane au fost evacuate din zona din jurul centralei?",
            options: ["50,000", "85,000", "154,000", "200,000"],
            correct: 2
          },
          {
            question: "La ce nivel pe Scala INES a fost clasificat accidentul de la Fukushima?",
            options: ["Nivel 5", "Nivel 6", "Nivel 7", "Nivel 8"],
            correct: 2
          },
          {
            question: "Ce s-a întâmplat în data de 12 martie 2011 la reactorul 1?",
            options: [
              "A fost repornit cu succes",
              "A avut loc o explozie de hidrogen",
              "A fost inundat complet",
              "A fost evacuat personalul"
            ],
            correct: 1
          },
          {
            question: "Care este costul total estimat al dezastrului?",
            options: ["50 miliarde USD", "100 miliarde USD", "200 miliarde USD", "500 miliarde USD"],
            correct: 2
          },
          {
            question: "Cât timp se estimează că va dura decontaminarea completă a centralei?",
            options: ["5-10 ani", "15-20 ani", "30-40 ani", "50-60 ani"],
            correct: 2
          },
          {
            question: "Ce procent din materialul radioactiv de la Cernobîl a fost eliberat la Fukushima?",
            options: ["5-10%", "10-20%", "30-40%", "50-60%"],
            correct: 1
          }
        ];
        
        let currentQuestion = 0;
        let score = 0;
        let answered = false;
        
        function loadQuestion() {
          answered = false;
          const question = quizData[currentQuestion];
          document.getElementById('current-question').textContent = currentQuestion + 1;
          document.getElementById('total-questions').textContent = quizData.length;
          document.getElementById('question-text').textContent = question.question;
          document.getElementById('next-button').style.display = 'none';
          
          const optionsContainer = document.getElementById('options-container');
          optionsContainer.innerHTML = '';
          
          question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.textContent = option;
            button.style.cssText = 'padding: 15px 20px; text-align: left; border: 2px solid #ddd; background: white; border-radius: 8px; cursor: pointer; transition: all 0.2s; font-size: 16px;';
            button.onmouseover = () => {
              if (!answered) button.style.background = '#f5f5f5';
            };
            button.onmouseout = () => {
              if (!answered) button.style.background = 'white';
            };
            button.onclick = () => selectAnswer(index, button);
            optionsContainer.appendChild(button);
          });
        }
        
        function selectAnswer(selectedIndex, selectedButton) {
          if (answered) return;
          answered = true;
          
          const question = quizData[currentQuestion];
          const buttons = document.getElementById('options-container').children;
          
          if (selectedIndex === question.correct) {
            selectedButton.style.background = '#4caf50';
            selectedButton.style.color = 'white';
            selectedButton.style.borderColor = '#4caf50';
            score++;
            document.getElementById('score').textContent = score;
          } else {
            selectedButton.style.background = '#f44336';
            selectedButton.style.color = 'white';
            selectedButton.style.borderColor = '#f44336';
            buttons[question.correct].style.background = '#4caf50';
            buttons[question.correct].style.color = 'white';
            buttons[question.correct].style.borderColor = '#4caf50';
          }
          
          Array.from(buttons).forEach(btn => btn.style.cursor = 'not-allowed');
          
          document.getElementById('next-button').style.display = 'block';
        }
        
        function nextQuestion() {
          currentQuestion++;
          if (currentQuestion < quizData.length) {
            loadQuestion();
          } else {
            showResults();
          }
        }
        
        function showResults() {
          document.getElementById('question-container').style.display = 'none';
          document.getElementById('results-container').style.display = 'block';
          document.getElementById('final-score').textContent = score;
          
          let message = '';
          const percentage = (score / quizData.length) * 100;
          
          if (percentage === 100) {
            message = 'Excelent! Cunoști foarte bine subiectul!';
          } else if (percentage >= 70) {
            message = 'Foarte bine! Ai o înțelegere solidă a evenimentelor.';
          } else if (percentage >= 50) {
            message = 'Bine! Dar ar fi util să recitești secțiunea de Istoric.';
          } else {
            message = 'Mai este loc de îmbunătățire. Recomandăm să recitești materialele.';
          }
          
          document.getElementById('result-message').textContent = message;
        }
        
        function restartQuiz() {
          currentQuestion = 0;
          score = 0;
          document.getElementById('score').textContent = '0';
          document.getElementById('question-container').style.display = 'block';
          document.getElementById('results-container').style.display = 'none';
          loadQuestion();
        }
        
        document.getElementById('next-button').addEventListener('click', nextQuestion);
        document.getElementById('restart-button').addEventListener('click', restartQuiz);
        
        loadQuestion();
      </script>
    colors: bg-light-fg-dark
    styles:
      self:
        padding:
          - pt-8
          - pl-16
          - pb-16
          - pr-16
  - type: GenericSection
    title:
      text: Continuă Învățarea
      color: text-dark
      type: TitleBlock
    subtitle: Explorează mai multe resurse
    text: >
      După ce ai finalizat quiz-ul, poți continua să înveți mai multe despre 
      dezastrul de la Fukushima vizitând celelalte secțiuni ale site-ului.
    actions:
      - label: Cronologie Detaliată
        url: /istoric
        icon: arrowRight
        iconPosition: right
        style: primary
        type: Button
      - label: Întreabă Asistentul AI
        url: /asistent
        icon: arrowRight
        iconPosition: right
        style: secondary
        type: Button
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pt-16
          - pl-16
          - pb-16
          - pr-16
        textAlign: center
seo:
  metaTitle: Quiz Fukushima - Testează-ți Cunoștințele
  metaDescription: Quiz interactiv despre dezastrul nuclear de la Fukushima. Testează-ți cunoștințele despre evenimentele din martie 2011.
  type: Seo
type: PageLayout
---
