// --- 1. BUSCADOR / FILTRO EN TIEMPO REAL ---
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const cards = document.querySelectorAll('.card');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();

      cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const text = card.querySelector('p').textContent.toLowerCase();

        if (title.includes(searchTerm) || text.includes(searchTerm)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // --- 2. QUIZ DE AUTOEVALUACIÓN ---
  const quizContainer = document.getElementById('quiz-container');

  const preguntas = [
    {
      pregunta: "1. ¿Es seguro compartir contraseñas o datos bancarios en herramientas de IA?",
      opciones: ["Sí, siempre", "No, nunca", "Solo si es una IA famosa"],
      correcta: 1
    },
    {
      pregunta: "2. ¿Qué debes hacer si usas información generada por IA para una tarea escolar?",
      opciones: ["Copiar y pegar sin leer", "Verificar la información con fuentes confiables", "Decir que lo inventaste tú"],
      correcta: 1
    },
    {
      pregunta: "3. ¿Qué es un 'sesgo' en la Inteligencia Artificial?",
      opciones: ["Un error de conexión", "Prejuicios o tendencias injustas aprendidas de los datos", "Un virus informático"],
      correcta: 1
    },
    {
      pregunta: "4. ¿Qué es el derecho de autor en relación con el contenido generado por IA?",
      opciones: ["Todo lo que hace la IA es de tu propiedad automáticamente", "Es un tema legal en debate y se debe dar crédito si es necesario", "La IA no puede crear nada nuevo"],
      correcta: 1
    },
    {
      pregunta: "5. ¿Cuál es una buena práctica al redactar peticiones (prompts) a una IA?",
      opciones: ["Usar lenguaje claro, contexto y verificar el resultado", "Dar instrucciones confusas para ponerla a prueba", "Pedirle que resuelva exámenes en tiempo real sin revisar"],
      correcta: 0
    }
  ];

  if (quizContainer) {
    let htmlQuiz = '';

    preguntas.forEach((q, index) => {
      htmlQuiz += `
        <div style="background: white; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
          <p><strong>${q.pregunta}</strong></p>
          ${q.opciones.map((opt, i) => `
            <label style="display: block; margin: 0.5rem 0; cursor: pointer;">
              <input type="radio" name="p${index}" value="${i}"> ${opt}
            </label>
          `).join('')}
        </div>
      `;
    });

    htmlQuiz += `<button id="btnQuiz" style="background: #10b981; color: white; border: none; padding: 0.7rem 1.5rem; border-radius: 6px; cursor: pointer; font-weight: bold;">Evaluar Respuestas</button>`;
    htmlQuiz += `<p id="quizResultado" style="margin-top: 1rem; font-weight: bold;"></p>`;

    quizContainer.innerHTML = htmlQuiz;

    document.getElementById('btnQuiz').addEventListener('click', () => {
      let puntos = 0;
      preguntas.forEach((q, index) => {
        const seleccion = document.querySelector(`input[name="p${index}"]:checked`);
        if (seleccion && parseInt(seleccion.value) === q.correcta) {
          puntos++;
        }
      });

      const resultado = document.getElementById('quizResultado');
      resultado.textContent = `Puntaje: ${puntos} de ${preguntas.length} respuestas correctas.`;
      resultado.style.color = puntos === preguntas.length ? '#059669' : '#d97706';
    });
  }

  // --- 3. FORMULARIO DE CONTACTO ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('¡Gracias por tu mensaje! Nos pondremos en contacto pronto.');
      contactForm.reset();
    });
  }
});