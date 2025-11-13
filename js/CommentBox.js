export class CommentBox extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.postId = Number(this.getAttribute('data-id'));
    this.render();
    this.loadComments();
    this.shadowRoot.querySelector('form').addEventListener('submit', (e) => this.addComment(e));
  }

  loadComments() {
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    const post = posts.find(p => p.id === this.postId);
    const list = this.shadowRoot.querySelector('.comment-list');
    list.innerHTML = '';

    if (post && post.comments) {
      post.comments.forEach((comment, index) => {
        const div = document.createElement('div');
        div.classList.add('comment-item');
        div.innerHTML = `<p>${comment}</p><button class="delete-comment-btn">Eliminar</button>`;
        div.querySelector('button').addEventListener('click', () => this.deleteComment(index));
        list.appendChild(div);
      });
    }
  }

  addComment(e) {
    e.preventDefault();
    const input = this.shadowRoot.querySelector('#comment');
    const text = input.value.trim();
    if (!text) return;

    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    const post = posts.find(p => p.id === this.postId);
    if (!post.comments) post.comments = [];
    post.comments.push(text);
    localStorage.setItem('posts', JSON.stringify(posts));
    input.value = '';
    
    this.loadComments(); // Solo recarga los comentarios locales
  }

  deleteComment(index) {
    if (confirm('¿Eliminar este comentario?')) {
      const posts = JSON.parse(localStorage.getItem('posts')) || [];
      const post = posts.find(p => p.id === this.postId);
      post.comments.splice(index, 1);
      localStorage.setItem('posts', JSON.stringify(posts));
      
      this.loadComments(); // Solo recarga los comentarios locales
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .comments { margin-top: 1em; border-top: 1px solid #FFF0F5; padding-top: 1em; }
        form { display: flex; gap: 0.5em; margin-bottom: 1em; }
        #comment { flex-grow: 1; display: block; width: 100%; padding: .375rem .75rem; font-size: 1rem; font-weight: 400; line-height: 1.5; color: #212529; background-color: #fff; border: 1px solid #ced4da; border-radius: .375rem; box-sizing: border-box; }
        button[type="submit"] { color: #fff; background-color: #581845; border-color: #581845; padding: .375rem .75rem; font-size: 1rem; border-radius: .375rem; border: 1px solid transparent; cursor: pointer; }
        .comment-item { display: flex; justify-content: space-between; align-items: center; background-color: #FFF0F5; padding: 0.5em 1em; border-radius: 8px; margin-bottom: 0.5em; }
        .comment-item p { margin: 0; color: #581845; }
        .delete-comment-btn { background: none; border: none; color: #C7007D; cursor: pointer; font-size: 0.8em; font-weight: bold; }
        .delete-comment-btn:hover { text-decoration: underline; }
      </style>
      <div class="comments">
        <form>
          <input id="comment" placeholder="Agregar comentario..." required>
          <button type="submit">Comentar</button>
        </form>
        <div class="comment-list"></div>
      </div>
    `;
  }
}
customElements.define('comment-box', CommentBox);