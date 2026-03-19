import { LitElement, html, css } from "lit";

const starFillUrl = new URL("../assets/icons/star-fill.png", import.meta.url)
  .href;
const starBoldUrl = new URL("../assets/icons/star-bold.png", import.meta.url)
  .href;

export class CardCharacterComponent extends LitElement {
  constructor() {
    super();
    this.character = {};
  }

  static get styles() {
    return css`
      :host {
        display: block;
        width: 260px;
        height: auto;
        background-color: white;
        margin: 8px;
        border-radius: 8px;
      }
      .card-character {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        padding: 16px;
      }
      .character-image {
        width: 240px;
        height: 240px;
        border-radius: 8px;
        object-fit: cover;
        cursor: pointer;
      }
      .name-favorite {
        display: flex;
        width: 100%;
        justify-content: space-between;
        align-items: center;
      }
      .character-name {
        font-size: 14px;
        font-weight: bold;
        letter-spacing: 0.02em;
      }
      .favorite-star {
        width: 16px;
        height: 16px;
      }
      .favorite-star-container {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        background-color: #f7f7f8;
        border-radius: 100%;
        cursor: pointer;
      }
    `;
  }

  static get is() {
    return "card-character-component";
  }

  static get properties() {
    return {
      character: { type: Object },
    };
  }

  renderIcon() {
    return html`
      ${this.character.isFavorite
        ? html`<img
            class="favorite-star"
            src="${starFillUrl}"
            alt="Star Fill"
          />`
        : html`<img
            class="favorite-star"
            src="${starBoldUrl}"
            alt="Star Bold"
          />`}
    `;
  }

  toggleFavorite() {
    const updatedCharacter = {
      ...this.character,
      isFavorite: !this.character.isFavorite,
    };
    this.character = updatedCharacter;

    let favorites =
      JSON.parse(localStorage.getItem("favoriteCharacters")) || [];

    if (updatedCharacter.isFavorite) {
      if (!favorites.find((fav) => fav.id === updatedCharacter.id)) {
        favorites.push(updatedCharacter);
      }
    } else {
      favorites = favorites.filter((fav) => fav.id !== updatedCharacter.id);
    }

    localStorage.setItem("favoriteCharacters", JSON.stringify(favorites));
    this.dispatchEvent(
      new CustomEvent("favorite-toggled", {
        detail: { character: updatedCharacter },
        bubbles: true,
        composed: true,
      }),
    );
  }

  handleImageClick() {
    this.dispatchEvent(
      new CustomEvent("open-modal", {
        detail: { character: this.character },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    if (!this.character || !this.character.image) {
      return html`<div class="card-character">Cargando...</div>`;
    }
    return html`
      <div class="card-character">
        <img
          class="character-image"
          src="${this.character.image}"
          alt="${this.character.name}"
          @click="${this.handleImageClick}"
        />
        <div class="name-favorite">
          <span class="character-name">${this.character.name}</span>
          <div class="favorite-star-container" @click="${this.toggleFavorite}">
            ${this.renderIcon()}
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define(CardCharacterComponent.is, CardCharacterComponent);
