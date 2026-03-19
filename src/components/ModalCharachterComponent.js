import { LitElement, html, css } from "lit";

const closeIconUrl = new URL("../assets/icons/x-bold.png", import.meta.url)
  .href;

export class ModalCharacterComponent extends LitElement {
  constructor() {
    super();
  }

  static get styles() {
    return css`
      :host {
        display: block;
        width: 260px;
        height: 460px;
        background-color: white;
        margin: 8px;
        border-radius: 8px;
      }
      .modal-character {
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
      }
      .character-name {
        font-size: 16px;
        font-weight: bold;
        letter-spacing: 0.02em;
      }
      .close-button {
        display: flex;
        width: 80px;
        height: 22px;
        justify-content: flex-end;
        align-items: center;
        gap: 8px;
        background-color: #ffe1e1;
        margin: 9px 8px 0 auto;
        padding: 0 8px;
        border-radius: 8px;
        cursor: pointer;
      }
      .close-text {
        font-size: 11px;
        font-weight: bold;
        color: #c73a3a;
      }
      .icon {
        width: 18px;
        height: 18px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .icon img {
        width: 18px;
        height: 18px;
        object-fit: contain;
        display: block;
      }
      .charachter-details {
        font-size: 12px;
      }
      .details {
        display: flex;
        gap: 16px;
        justify-content: center;
      }
      .location {
        display: flex;
        align-items: center;
        justify-content: center;
        width: fit-content;
        max-width: calc(100% - 32px);
        padding: 4px 12px;
        margin: 8px auto 0;
        font-size: 12px;
        text-align: center;
        background-color: #fcead5;
        border-radius: 10px;
        white-space: normal;
        word-break: break-word;
      }

      .detail-status {
        background-color: #d1f3ff;
        padding: 6px;
        margin: 3px 0;
        border-radius: 10px;
      }
      .detail-gender {
        background-color: #d6dfff;
        padding: 6px;
        margin: 3px 0;
        border-radius: 10px;
      }
      .detail-species {
        background-color: #d4ffd6;
        padding: 6px;
        margin: 3px 0;
        border-radius: 10px;
      }
      .detail-origin {
        background-color: #fcfad1;
        padding: 6px;
        margin: 3px 0;
        border-radius: 10px;
      }
    `;
  }

  static get properties() {
    return {
      character: { type: Object },
    };
  }

  static get is() {
    return "modal-character-component";
  }

  closeModal() {
    this.dispatchEvent(
      new CustomEvent("close-modal", { bubbles: true, composed: true }),
    );
  }

  render() {
    if (!this.character) return html``;
    return html`
      <div class="close-button" @click="${this.closeModal}">
        <p class="close-text">CERRAR</p>
        <div class="icon">
          <img src="${closeIconUrl}" alt="Close Icon" />
        </div>
      </div>

      <div class="modal-character">
        <img
          class="character-image"
          src="${this.character.image}"
          alt="${this.character.name}"
        />
        <span class="character-name">${this.character.name}</span>
      </div>

      <div class="charachter-details">
        <div class="details">
          <span class="detail detail-status"
            ><b>Estado: </b> ${this.character.status}</span
          >
          <span class="detail detail-gender"
            ><b>Género: </b> ${this.character.gender}</span
          >
        </div>
        <div class="details">
          <span class="detail detail-species"
            ><b>Especie: </b> ${this.character.species}</span
          >
          <span class="detail detail-origin"
            ><b>Origen: </b> ${this.character.origin.name}</span
          >
        </div>
      </div>

      <span class="location"
        ><b>Ubicación: </b> ${this.character.location.name}</span
      >
    `;
  }
}

customElements.define(ModalCharacterComponent.is, ModalCharacterComponent);
