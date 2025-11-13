import './CommentBox.js';

export class PostCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  set post(data) {
    this._post = data;
    this.render();
  }
  get post() {
    return this._post;
  }
  connectedCallback() {
    // Los listeners se asignan en render()
  }

  deletePost() {
    if (confirm('¿Eliminar este post?')) {
      let posts = JSON.parse(localStorage.getItem('posts')) || [];
      posts = posts.filter(p => p.id !== this._post.id);
      localStorage.setItem('posts', JSON.stringify(posts));

      // LÓGICA "7MO SEMESTRE": Llamada directa
      document.querySelector('post-list').renderPosts();
      document.querySelector('popular-posts')?.renderWidget();
    }
  }

  addReaction(emojiType) {
    let posts = JSON.parse(localStorage.getItem('posts')) || [];
    let post = posts.find(p => p.id === this._post.id);
    
    if (!post.reactions) {
      post.reactions = { heart: 0, sparkle: 0, tear: 0 };
    }
    post.reactions[emojiType]++;
    localStorage.setItem('posts', JSON.stringify(posts));
    
    // LÓGICA "7MO SEMESTRE": Llamada directa
    document.querySelector('popular-posts')?.renderWidget();

    this._post = post;
    this.render();
  }

  formatDate(dateString) {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateParts = dateString.split('-');
    const date = new Date(Date.UTC(dateParts[0], dateParts[1] - 1, dateParts[2]));
    return date.toLocaleDateString('es-ES', options);
  }

  render() {
    if (!this._post) return;
    const reactions = this._post.reactions || { heart: 0, sparkle: 0, tear: 0 };

    this.shadowRoot.innerHTML = `
      <style>
        .card { border: 1px solid #FFC0CB; border-radius: 15px; padding: 1.5em; margin-bottom: 1em; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.05); transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .card:hover { transform: translateY(-8px); box-shadow: 0 10px 20px rgba(199, 0, 125, 0.2); }
        img { max-width: 100%; border-radius: 10px; margin-top: 1em; }
        h2 { color: #581845; margin-top: 0.2em; font-family: 'Quicksand', sans-serif; font-weight: 700; }
        p { color: #333; font-family: 'Quicksand', sans-serif; }
        .delete-btn { background: none; color: #E4007C; border: 1px solid #FFC0CB; border-radius: 5px; cursor: pointer; font-weight: bold; padding: 0.2em 0.5em; font-size: 0.8em; float: right; }
        .delete-btn:hover { background-color: #FFF0F5; }
        .meta-info { display: flex; justify-content: space-between; flex-wrap: wrap; font-size: 0.9em; color: #581845; margin-bottom: 0.5em; border-bottom: 1px dashed #FFC0CB; padding-bottom: 0.5em; }
        .meta-info span { color: #C7007D; font-weight: bold; }
        .author { font-weight: bold; }
        .date { font-style: italic; }
        .category-badge { background-color: #FFF0F5; color: #C7007D; padding: 0.3em 0.8em; border-radius: 15px; font-size: 0.8em; font-weight: bold; margin-bottom: 10px; display: inline-block; }
        .reactions { margin-top: 1em; border-top: 1px solid #FFF0F5; padding-top: 1em; display: flex; gap: 10px; }
        .react-btn { background: #FFF0F5; border: 1px solid #FFC0CB; border-radius: 20px; padding: 5px 12px; cursor: pointer; font-size: 1.1rem; transition: all 0.2s ease; }
        .react-btn:hover { background: #ffffff; transform: scale(1.1); }
        .react-count { font-size: 0.9rem; color: #581845; margin-left: 2px; font-weight: bold; }
      </style>
      
      <div class="card">
        <button class="delete-btn">Eliminar</button>
        <div class="meta-info">
          <div class="author">Hecho por: <span>${this._post.name}</span></div>
          <div class="date">Publicado el: <span>${this.formatDate(this._post.date)}</span></div>
        </div>
        <span class="category-badge">${this._post.category}</span>
        <h2>${this._post.title}</h2>
        <p>${this._post.content}</p>
        ${this._post.image ? `<img src="${this._post.image}">` : ''}
        
        <div class="reactions">
          <button class="react-btn" data-emoji="heart">💖<span class="react-count">${reactions.heart}</span></button>
          <button class="react-btn" data-emoji="sparkle">✨<span class="react-count">${reactions.sparkle}</span></button>
          <button class="react-btn" data-emoji="tear">🥹<span class="react-count">${reactions.tear}</span></button>
        </div>
        
        <comment-box data-id="${this._post.id}"></comment-box>
      </div>
    `;
    
    // Re-asignar eventos
    this.shadowRoot.querySelector('.react-btn[data-emoji="heart"]').addEventListener('click', () => this.addReaction('heart'));
    this.shadowRoot.querySelector('.react-btn[data-emoji="sparkle"]').addEventListener('click', () => this.addReaction('sparkle'));
    this.shadowRoot.querySelector('.react-btn[data-emoji="tear"]').addEventListener('click', () => this.addReaction('tear'));
    this.shadowRoot.querySelector('.delete-btn').addEventListener('click', () => this.deletePost());
  }
}
customElements.define('post-card', PostCard);