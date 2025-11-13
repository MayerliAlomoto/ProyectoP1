export class SurveyWidget extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.initializeVotes();
    this.render();
  }

  initializeVotes() {
    let counts = JSON.parse(localStorage.getItem('surveyCounts'));
    if (!counts) {
      localStorage.setItem('surveyCounts', JSON.stringify({
        libro: 8,
        series: 12,
        skincare: 5
      }));
    }
  }

  handleVote(option) {
    localStorage.setItem('surveyUserVoted', 'true');
    let counts = JSON.parse(localStorage.getItem('surveyCounts'));
    counts[option]++;
    localStorage.setItem('surveyCounts', JSON.stringify(counts));
    this.render();
  }

  render() {
    const userVoted = localStorage.getItem('surveyUserVoted') === 'true';

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }
        h4 { font-family: 'Dancing Script', cursive; color: #C7007D; font-size: 1.8rem; border-bottom: 1px dashed #FFC0CB; padding-bottom: 10px; margin-bottom: 15px; margin-top: 0; }
        p { font-family: 'Quicksand', sans-serif; font-size: 0.95em; line-height: 1.6; margin-bottom: 1em; }
        .option-button { display: block; width: 100%; background: #FFF0F5; border: 1px solid #FFC0CB; border-radius: 8px; padding: 10px; margin-bottom: 8px; cursor: pointer; font-family: 'Quicksand', sans-serif; font-weight: bold; color: #581845; transition: background 0.2s ease; }
        .option-button:hover { background: #ffffff; }
        .result-bar { background-color: #FFF0F5; border-radius: 5px; margin-bottom: 8px; overflow: hidden; font-size: 0.9em; }
        .result-bar-fill { background-color: #E4007C; color: white; padding: 8px 12px; white-space: nowrap; font-weight: bold; }
      </style>
      <div>
        <h4>📊 Encuesta del Mes</h4>
        <p>¿Qué prefieres para una tarde de relax?</p>
        <div id="survey-content"></div>
      </div>
    `;

    if (userVoted) {
      this.renderResults();
    } else {
      this.renderOptions();
    }
  }

  renderOptions() {
    this.shadowRoot.querySelector('#survey-content').innerHTML = `
      <button class="option-button" data-vote="libro">Libro y café ☕</button>
      <button class="option-button" data-vote="series">Maratón de series 🍿</button>
      <button class="option-button" data-vote="skincare">Tarde de skincare 🧖‍♀️</button>
    `;
    this.shadowRoot.querySelectorAll('.option-button').forEach(btn => {
      btn.addEventListener('click', () => this.handleVote(btn.dataset.vote));
    });
  }

  renderResults() {
    const counts = JSON.parse(localStorage.getItem('surveyCounts'));
    const totalVotes = counts.libro + counts.series + counts.skincare;
    
    const libroPercent = Math.round((counts.libro / totalVotes) * 100);
    const seriesPercent = Math.round((counts.series / totalVotes) * 100);
    const skincarePercent = Math.round((counts.skincare / totalVotes) * 100);

    this.shadowRoot.querySelector('#survey-content').innerHTML = `
      <div class="result-bar">
        <div class="result-bar-fill" style="width: ${libroPercent}%">
          ☕ Libro (${libroPercent}%)
        </div>
      </div>
      <div class="result-bar">
        <div class="result-bar-fill" style="width: ${seriesPercent}%">
          🍿 Series (${seriesPercent}%)
        </div>
      </div>
      <div class="result-bar">
        <div class="result-bar-fill" style="width: ${skincarePercent}%">
          🧖‍♀️ Skincare (${skincarePercent}%)
        </div>
      </div>
    `;
  }
}

customElements.define('survey-widget', SurveyWidget);