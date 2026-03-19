import { LitElement, html, css } from "lit";
import { repeat } from "lit/directives/repeat.js";

import "./CardCharacterComponent.js";
import "./ModalCharachterComponent.js";

export class GridListComponent extends LitElement {
  constructor() {
    super();
    this.characters = [];
    this.filteredCharacters = [];
    this.showOnlyFavorites = false;
    this.baseUrl = `https://rickandmortyapi.com/api/character`;
    this.currentPage = 1;
    this.totalPages = 1;
    this.hasNextPage = false;
    this.hasPrevPage = false;
    this.searchQuery = "";
    this.selectedCharacter = null;
    this.showModal = false;
    this.lastPageBeforeFavorites = 1;
    this.lastQueryBeforeFavorites = "";
  }

  static get styles() {
    return css`
      :host {
        width: 100%;
        height: auto;
        background-color: #f7f7f8;
        border-radius: 8px;
      }
      .grid-list {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-start;
        gap: 8px;
        padding: 16px;
      }
      .modal-overlay {
        position: fixed;
        inset: 0;
        background-color: rgba(0, 0, 0, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
      }
    `;
  }

  static get is() {
    return "grid-list-component";
  }

  static get properties() {
    return {
      characters: { type: Array },
      showOnlyFavorites: { type: Boolean },
      filteredCharacters: { type: Array },
      selectedCharacter: { type: Object },
      showModal: { type: Boolean },
      currentPage: { type: Number },
      totalPages: { type: Number },
      hasNextPage: { type: Boolean },
      hasPrevPage: { type: Boolean },
      searchQuery: { type: String },
    };
  }

  async firstUpdated() {
    await this.loadCharacters(1);
  }

  getFavorites() {
    return JSON.parse(localStorage.getItem("favoriteCharacters")) || [];
  }

  applyFavorites(characters) {
    const favorites = this.getFavorites();

    return characters.map((character) => ({
      ...character,
      isFavorite: favorites.some((fav) => fav.id === character.id),
    }));
  }

  updateVisibleCharacters() {
    if (this.showOnlyFavorites) {
      this.filteredCharacters = this.characters.filter(
        (character) => character.isFavorite,
      );
      return;
    }

    this.filteredCharacters = [...this.characters];
  }

  emitPaginationChange(enabled = true) {
    this.dispatchEvent(
      new CustomEvent("pagination-data-changed", {
        detail: {
          currentPage: this.currentPage,
          totalPages: this.totalPages,
          hasNextPage: this.hasNextPage,
          hasPrevPage: this.hasPrevPage,
          paginationEnabled: enabled,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  async loadCharacters(page = 1, query = this.searchQuery) {
    const params = new URLSearchParams();
    params.set("page", page);

    if (query && query.trim()) {
      params.set("name", query.trim());
    }

    const url = this.baseUrl + "?" + params.toString();

    try {
      const response = await fetch(url);

      if (!response.ok) {
        this.characters = [];
        this.filteredCharacters = [];
        this.currentPage = page;
        this.totalPages = 1;
        this.hasNextPage = false;
        this.hasPrevPage = false;
        this.emitPaginationChange();
        return;
      }

      const data = await response.json();
      const charactersWithFavorites = this.applyFavorites(data.results);

      this.characters = charactersWithFavorites;
      this.currentPage = page;
      this.totalPages = data.info.pages;
      this.hasNextPage = Boolean(data.info.next);
      this.hasPrevPage = Boolean(data.info.prev);

      this.updateVisibleCharacters();
      this.emitPaginationChange();
    } catch (error) {
      console.error("Error loading characters:", error);
      this.characters = [];
      this.filteredCharacters = [];
      this.currentPage = page;
      this.totalPages = 1;
      this.hasNextPage = false;
      this.hasPrevPage = false;
      this.emitPaginationChange();
    }
    this.emitPaginationChange(true);
  }

  loadAllFavorites() {
    const favorites = this.getFavorites().map((character) => ({
      ...character,
      isFavorite: true,
    }));
    this.characters = favorites;
    this.filteredCharacters = favorites;
    this.currentPage = 1;
    this.totalPages = 1;
    this.hasNextPage = false;
    this.hasPrevPage = false;

    this.emitPaginationChange(false);
  }

  async searchCharacters(query) {
    if (this.showOnlyFavorites) {
      return;
    }
    this.searchQuery = query.trim();
    await this.loadCharacters(1, this.searchQuery);
  }

  async goToPage(page) {
    await this.loadCharacters(page, this.searchQuery);
  }

  async toggleFavoritesFilter() {
    this.showOnlyFavorites = !this.showOnlyFavorites;
    if (this.showOnlyFavorites) {
      this.lastPageBeforeFavorites = this.currentPage;
      this.lastQueryBeforeFavorites = this.searchQuery;
      this.loadAllFavorites();
      return;
    }

    await this.loadCharacters(
      this.lastPageBeforeFavorites,
      this.lastQueryBeforeFavorites,
    );
  }

  handleFavoriteToggled(e) {
    const { character } = e.detail;
    if (this.showOnlyFavorites) {
      this.loadAllFavorites();
      return;
    }

    this.characters = this.characters.map((item) =>
      item.id === character.id ? character : item,
    );
    this.updateVisibleCharacters();
  }

  modal() {
    return this.showModal
      ? html` <div class="modal-overlay">
          <modal-character-component
            .character=${this.selectedCharacter}
            @close-modal="${this.handleCloseModal}"
          ></modal-character-component>
        </div>`
      : "";
  }

  handleOpenModal(e) {
    this.selectedCharacter = e.detail.character;
    this.showModal = true;
  }

  handleCloseModal() {
    this.showModal = false;
    this.selectedCharacter = null;
  }

  render() {
    return html`
      ${this.modal()}
      <section
        class="grid-list"
        @favorite-toggled="${this.handleFavoriteToggled}"
        @open-modal="${this.handleOpenModal}"
      >
        ${repeat(
          this.filteredCharacters,
          (character) => character.id,
          (character) =>
            html`<card-character-component
              .character=${character}
            ></card-character-component>`,
        )}
      </section>
    `;
  }
}
customElements.define(GridListComponent.is, GridListComponent);
