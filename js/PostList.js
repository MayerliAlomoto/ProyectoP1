import './PostCard.js';

class PostList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.renderPosts();
    // Ya no escucha eventos globales
  }

  renderPosts() {
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    this.shadowRoot.innerHTML = `
      <style>
        .posts { margin-top: 1em; }
        p { text-align: center; color: #581845; font-style: italic; }
      </style>
      <div class="posts"></div>
      <p>${posts.length === 0 ? 'No hay posts aún. ¡Sé la primera!' : ''}</p>
    `;

    const container = this.shadowRoot.querySelector('.posts');
    
    posts.slice().reverse().forEach(post => {
      const card = document.createElement('post-card');
      card.setAttribute('data-id', post.id);
      card.post = post;
      container.appendChild(card);
    });
  }
}
customElements.define('post-list', PostList);