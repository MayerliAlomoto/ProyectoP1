class PostForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.shadowRoot.querySelector('form').addEventListener('submit', (e) => this.handleSubmit(e));
    this.shadowRoot.querySelector('#image').addEventListener('change', (e) => this.convertImage(e));
  }

  convertImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.base64Image = reader.result;
    reader.readAsDataURL(file);
  }

  handleSubmit(e) {
    e.preventDefault();
    const name = this.shadowRoot.querySelector('#name').value;
    const date = this.shadowRoot.querySelector('#date').value;
    const category = this.shadowRoot.querySelector('#category').value;
    const title = this.shadowRoot.querySelector('#title').value;
    const content = this.shadowRoot.querySelector('#content').value;

    const post = {
      id: Date.now(),
      name, date, title, content, category,
      image: this.base64Image || '',
      comments: [],
      reactions: { heart: 0, sparkle: 0, tear: 0 }
    };

    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    posts.push(post);
    localStorage.setItem('posts', JSON.stringify(posts));

    alert('¡Post creado con éxito!');
    this.shadowRoot.querySelector('form').reset();
    this.base64Image = '';

    // LÓGICA "7MO SEMESTRE": Llamamos a los componentes directamente
    document.querySelector('post-list').renderPosts();
    document.querySelector('popular-posts')?.renderWidget();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; margin-bottom: 2em; }
        .form-container { background-color: #ffffff; border: 1px solid #FFC0CB; padding: 1.5em; border-radius: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
        h3 { color: #C7007D; text-align: center; font-family: 'Dancing Script', cursive; font-size: 2em; margin-top: 0; }
        input[type="text"], input[type="date"], textarea, select { display: block; width: 100%; padding: .375rem .75rem; font-size: 1rem; font-weight: 400; line-height: 1.5; color: #212529; background-color: #fff; background-clip: padding-box; border: 2px solid #ced4da; border-radius: .375rem; transition: border-color .15s ease-in-out,box-shadow .15s ease-in-out; margin-bottom: 1em; box-sizing: border-box; font-family: 'Quicksand', sans-serif; }
        input:focus, textarea:focus, select:focus { border-color: #E4007C; box-shadow: 0 0 0 .25rem rgba(228, 0, 124, 0.25); outline: 0; }
        input[type="file"] { border: none; margin-bottom: 1em; }
        label { margin-bottom: 0.5em; color: #581845; }
        button { display: inline-block; font-weight: 400; line-height: 1.5; color: #fff; text-align: center; cursor: pointer; background-color: #E4007C; border: 1px solid #E4007C; padding: .375rem .75rem; font-size: 1rem; border-radius: .375rem; transition: all .15s ease-in-out; width: 100%; font-family: 'Quicksand', sans-serif; font-weight: 700; }
        button:hover { background-color: #C7007D; border-color: #C7007D; }
      </style>
      
      <div class="form-container">
        <h3>✨ Animate a escribir, tranquila, solo chicas ✨</h3>
        <form>
          <input id="name" placeholder="Tu nombre" required>
          <input type="date" id="date" required>
          <label for="category">Elige una categoría:</label>
          <select id="category" required>
            <option value="General">General</option>
            <option value="Inspiración">Inspiración</option>
            <option value="Moda">Moda</option>
            <option value="Estudios">Estudios</option>
            <option value="Mi Día">Mi Día</option>
          </select>
          <input id="title" placeholder="Título" required>
          <textarea id="content" placeholder="¿En qué estás pensando?" rows="4" required></textarea>
          <label for="image">Añade una imagen (opcional):</label>
          <input type="file" id="image" accept="image/*">
          <button type="submit">Publicar</button>
        </form>
      </div>
    `;
  }
}
customElements.define('post-form', PostForm);