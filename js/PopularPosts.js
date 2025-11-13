export class PopularPosts extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.renderWidget();
    // Ya no escucha eventos globales
  }

  calculateTotalReactions(post) {
    if (!post.reactions) return 0;
    return (post.reactions.heart || 0) + 
           (post.reactions.sparkle || 0) + 
           (post.reactions.tear || 0);
  }

  renderWidget() {
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    
    const popular = posts
      .map(post => ({
        ...post,
        totalReactions: this.calculateTotalReactions(post)
      }))
      .sort((a, b) => b.totalReactions - a.totalReactions)
      .slice(0, 3);

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; margin-bottom: 2em; }
        h4 { font-family: 'Dancing Script', cursive; color: #C7007D; font-size: 1.8rem; border-bottom: 1px dashed #FFC0CB; padding-bottom: 10px; margin-bottom: 15px; margin-top: 0; }
        ol { list-style: none; padding-left: 0; counter-reset: popular-counter; }
        li { font-family: 'Quicksand', sans-serif; font-weight: bold; color: #581845; margin-bottom: 15px; display: flex; align-items: center; }
        li::before { counter-increment: popular-counter; content: counter(popular-counter); font-size: 1.2em; font-weight: 700; color: #E4007C; background-color: #FFF0F5; border: 1px solid #FFC0CB; border-radius: 50%; width: 30px; height: 30px; display: inline-block; text-align: center; line-height: 28px; margin-right: 12px; }
        p { font-style: italic; font-size: 0.9em; }
      </style>
      <div>
        <h4>🏆 Posts Populares</h4>
        ${popular.length === 0 ? '<p>¡Aún no hay reacciones!</p>' : ''}
        <ol>
          ${popular.map(post => `
            <li>${post.title}</li>
          `).join('')}
        </ol>
      </div>
    `;
  }
}

customElements.define('popular-posts', PopularPosts);