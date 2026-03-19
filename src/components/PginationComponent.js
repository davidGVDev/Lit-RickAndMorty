import { LitElement, html, css } from "lit";

export class PaginationComponent extends LitElement {
  constructor() {
    super();
    this.currentPage = 1;
    this.totalPages = 1;
    this.hasNextPage = false;
    this.hasPrevPage = false;
  }

  static get properties() {
    return {
      currentPage: { type: Number },
      totalPages: { type: Number },
      hasNextPage: { type: Boolean },
      hasPrevPage: { type: Boolean },
    };
  }

  static get styles() {
    return css`
      :host {
        display: flex;
        justify-content: center;
        width: 100%;
        padding: 16px 0 24px;
      }

      .pagination {
        display: flex;
        align-items: center;
        gap: 0;
      }

      button {
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 32px;
        height: 32px;
        padding: 0 10px;
        border: 1px solid #d9dbe1;
        background-color: #ffffff;
        color: #1f2024;
        cursor: pointer;
        font-size: 14px;
        font-weight: 700;
        transition:
          background-color 0.2s ease,
          color 0.2s ease,
          border-color 0.2s ease;
      }

      button:hover:not(:disabled) {
        background-color: #f5f7fb;
      }

      button:disabled {
        cursor: not-allowed;
        opacity: 0.45;
      }

      .active {
        border-color: #4b4df3;
        color: #4b4df3;
      }

      .dots {
        cursor: default;
      }

      .prev {
        border-top-left-radius: 6px;
        border-bottom-left-radius: 6px;
      }

      .next {
        border-top-right-radius: 6px;
        border-bottom-right-radius: 6px;
      }
    `;
  }

  static get is() {
    return "pagination-component";
  }

  emitPageChange(page) {
    if (page < 1 || page > this.totalPages || page === this.currentPage) {
      return;
    }

    this.dispatchEvent(
      new CustomEvent("page-change", {
        detail: { page },
        bubbles: true,
        composed: true,
      }),
    );
  }

  getVisiblePages() {
    if (this.totalPages <= 6) {
      return Array.from({ length: this.totalPages }, (_, index) => index + 1);
    }

    if (this.currentPage <= 3) {
      return [1, 2, 3, "...", this.totalPages - 1, this.totalPages];
    }

    if (this.currentPage >= this.totalPages - 2) {
      return [
        1,
        2,
        "...",
        this.totalPages - 2,
        this.totalPages - 1,
        this.totalPages,
      ];
    }

    return [
      1,
      "...",
      this.currentPage - 1,
      this.currentPage,
      this.currentPage + 1,
      "...",
      this.totalPages,
    ];
  }

  renderPageButton(page) {
    if (page === "...") {
      return html`<button class="dots" disabled>...</button>`;
    }

    return html`
      <button
        class=${page === this.currentPage ? "active" : ""}
        @click=${() => this.emitPageChange(page)}
      >
        ${page}
      </button>
    `;
  }

  render() {
    const visiblePages = this.getVisiblePages();

    return html`
      <section class="pagination">
        <button
          class="prev"
          ?disabled=${!this.hasPrevPage}
          @click=${() => this.emitPageChange(this.currentPage - 1)}
        >
          &lt;
        </button>

        ${visiblePages.map((page) => this.renderPageButton(page))}

        <button
          class="next"
          ?disabled=${!this.hasNextPage}
          @click=${() => this.emitPageChange(this.currentPage + 1)}
        >
          &gt;
        </button>
      </section>
    `;
  }
}
customElements.define(PaginationComponent.is, PaginationComponent);
