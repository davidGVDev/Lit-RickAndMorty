import { LitElement, html, css } from "lit";

const searchIconUrl = new URL("../assets/icons/search.png", import.meta.url)
  .href;
const starIconUrl = new URL("../assets/icons/star.png", import.meta.url).href;

export class SearchFavoritesComponent extends LitElement {
  constructor() {
    super();
  }

  static get styles() {
    return css`
      :host {
        display: block;
        width: 100%;
        margin: 16px 0;
      }

      .search-favorites {
        display: flex;
        width: 100%;
        justify-content: space-between;
        align-items: center;
      }

      .search,
      .favorites {
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-sizing: border-box;
        background-color: #f7f7f8;
        width: 200px;
        height: 39px;
        border-radius: 8px;
        padding: 0 12px;
      }
      .search {
        gap: 8px;
      }
      .favorites {
        font-size: 16px;
        line-height: 1;
        cursor: pointer;
      }
      .icon {
        width: 16px;
        height: 16px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .icon img {
        width: 16px;
        height: 16px;
        object-fit: contain;
        display: block;
      }
      .input {
        display: inline-flex;
        align-items: center;
      }
      .search .input {
        flex: 1;
      }
      .search input {
        width: 100%;
        border: none;
        outline: none;
        background: transparent;
        color: #9b9ca0;
        font-size: 16px;
        line-height: 1;
      }
      .search input::placeholder {
        color: #b8b9be;
      }
      .favorites .input span {
        color: #1f2024;
        font-size: 16px;
        line-height: 1;
      }

      .favorite-star {
        width: 30px;
        height: 30px;
        border-radius: 6px;
        background-color: #4b4df3;
        line-height: 1;
      }

      .favorite-star img {
        width: 18px;
        height: 18px;
        filter: brightness(0) invert(1);
      }
    `;
  }

  static get is() {
    return "search-favorites-component";
  }

  toggleFavorites() {
    this.dispatchEvent(
      new CustomEvent("toggle-favorites-filter", {
        bubbles: true,
        composed: true,
      }),
    );
  }

  handleSearchInput(e) {
    this.dispatchEvent(
      new CustomEvent("search-character", {
        detail: { query: e.target.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    return html`
      <section class="search-favorites">
        <div class="search">
          <span class="icon">
            <img src="${searchIconUrl}" alt="search icon" />
          </span>
          <span class="input">
            <input
              type="text"
              placeholder="Buscar..."
              @input="${this.handleSearchInput}"
            />
          </span>
        </div>
        <div class="favorites" @click="${this.toggleFavorites}">
          <span class="input">
            <span>Mis favoritos</span>
          </span>
          <span class="icon favorite-star" aria-label="star icon">
            <img src="${starIconUrl}" alt="star icon" />
          </span>
        </div>
      </section>
    `;
  }
}
customElements.define(SearchFavoritesComponent.is, SearchFavoritesComponent);
