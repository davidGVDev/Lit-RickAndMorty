import { LitElement, html, css } from "lit";

// Componentes
import "./src/components/HeaderComponent.js";
import "./src/components/SearchFavoritesComponent.js";
import "./src/components/GridListComponent.js";
import "./src/components/PginationComponent.js";

export class HomePage extends LitElement {
  constructor() {
    super();
    this.currentPage = 1;
    this.totalPages = 1;
    this.hasNextPage = false;
    this.hasPrevPage = false;
    this.paginationEnabled = true;
  }

  static get is() {
    return "home-page";
  }

  static get styles() {
    return css`
      :host {
        display: flex;
        justify-content: center;
      }
      .container {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 1160px;
        height: 100vh;
        font-family: "Arial", sans-serif;
      }
    `;
  }

  static get properties() {
    return {
      currentPage: { type: Number },
      totalPages: { type: Number },
      hasNextPage: { type: Boolean },
      hasPrevPage: { type: Boolean },
      paginationEnabled: { type: Boolean },
    };
  }

  getGridList() {
    return this.shadowRoot.querySelector("grid-list-component");
  }

  handleToggleFavorites() {
    const gridList = this.getGridList();
    gridList?.toggleFavoritesFilter();
  }

  handleSearchCharacter(e) {
    const gridList = this.getGridList();
    gridList?.searchCharacters(e.detail.query);
  }

  handlePaginationDataChanged(e) {
    this.currentPage = e.detail.currentPage;
    this.totalPages = e.detail.totalPages;
    this.hasNextPage = e.detail.hasNextPage;
    this.hasPrevPage = e.detail.hasPrevPage;
    this.paginationEnabled = e.detail.paginationEnabled ?? true;
  }

  handlePageChange(e) {
    const gridList = this.getGridList();
    gridList?.goToPage(e.detail.page);
  }

  render() {
    return html`
      <div class="container">
        <header-component></header-component>

        <search-favorites-component
          @toggle-favorites-filter=${this.handleToggleFavorites}
          @search-character=${this.handleSearchCharacter}
        ></search-favorites-component>

        <grid-list-component
          @pagination-data-changed=${this.handlePaginationDataChanged}
        ></grid-list-component>

        ${this.paginationEnabled
          ? html`
              <pagination-component
                .currentPage=${this.currentPage}
                .totalPages=${this.totalPages}
                .hasNextPage=${this.hasNextPage}
                .hasPrevPage=${this.hasPrevPage}
                @page-change=${this.handlePageChange}
              ></pagination-component>
            `
          : ""}
      </div>
    `;
  }
}
customElements.define(HomePage.is, HomePage);
