import { LitElement, html, css } from "lit";

export class HeaderComponent extends LitElement {
  constructor() {
    super();
  }

  static get is() {
    return "header-component";
  }

  static get styles() {
    return css`
      header {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }
      h1,
      h2 {
        margin: 0;
        padding: 0.5rem;
      }
      h2 {
        letter-spacing: 0.1rem;
      }
    `;
  }

  render() {
    return html`
      <header>
        <h1>Ejercició frontend</h1>
        <h2>Base de datos de personajes</h2>
      </header>
    `;
  }
}
customElements.define(HeaderComponent.is, HeaderComponent);
