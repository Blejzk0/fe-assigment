import { html } from "lit-html";

/**
 * Render error message component
 * @returns {TemplateResult} ErrorMessage template
 */
export const renderErrorMessage = (title, message) => {
    return html`
        <div class="error-container">
            <svg class="error-icon" viewBox="0 0 564 530" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M281.667 515H415M281.667 515H148.333M281.667 515V381.667M281.667 381.667H48.3333C29.924 381.667 15 366.743 15 348.333V48.3333C15 29.9237 29.924 15 48.3333 15H515C533.41 15 548.333 29.924 548.333 48.3333M281.667 381.667H515C533.41 381.667 548.333 366.743 548.333 348.333V181.667" stroke="var(--c-primary-light)" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M225 265C241.157 253.024 260.807 246 282 246C303.193 246 322.842 253.024 339 265" stroke="var(--c-primary-light)" stroke-width="30" stroke-linecap="round"/>
                <path d="M339 170C349.493 170 358 157.24 358 141.5C358 125.76 349.493 113 339 113C328.507 113 320 125.76 320 141.5C320 157.24 328.507 170 339 170Z" fill="var(--c-primary-light)"/>
                <path d="M225 170C235.493 170 244 157.24 244 141.5C244 125.76 235.493 113 225 113C214.507 113 206 125.76 206 141.5C206 157.24 214.507 170 225 170Z" fill="var(--c-primary-light)"/>
            </svg>

            <div class="error-content">
                <span class="error-content__title">${title}</span>
                <span class="error-content__message">${message}</span>
            </div>
        </div>
    `;
}