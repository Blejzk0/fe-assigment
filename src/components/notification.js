
import { html } from "lit-html";
import { removeNotification } from "../notifications";

/**
 * Render notification icon
 */
const renderIcon = (type) => {
    let icon = html`<svg class="notification-body__icon" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.5 23.5V16.5" stroke="var(--n-color)" stroke-width="3" stroke-linecap="round"/>
        <path d="M16.5 31.5C24.7843 31.5 31.5 24.7843 31.5 16.5C31.5 8.21573 24.7843 1.5 16.5 1.5C8.21573 1.5 1.5 8.21573 1.5 16.5C1.5 24.7843 8.21573 31.5 16.5 31.5Z" stroke="var(--n-color)" stroke-width="3"/>
        <path d="M16.5 9.5C17.6046 9.5 18.5 10.3954 18.5 11.5C18.5 12.6046 17.6046 13.5 16.5 13.5C15.3954 13.5 14.5 12.6046 14.5 11.5C14.5 10.3954 15.3954 9.5 16.5 9.5Z" fill="var(--n-color)"/>
    </svg>`;

    switch(type) {
        case 'add_to_cart':
            icon = html`<svg class="notification-body__icon" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M31.5 4.83333L28.1667 16.5H8.79452M29.8333 23.1667H9.83333L6.5 1.5H1.5M14.8333 6.5L18.1667 9.83333L24.8333 3.16667M11.5 29.8333C11.5 30.7538 10.7538 31.5 9.83333 31.5C8.91287 31.5 8.16667 30.7538 8.16667 29.8333C8.16667 28.9128 8.91287 28.1667 9.83333 28.1667C10.7538 28.1667 11.5 28.9128 11.5 29.8333ZM29.8333 29.8333C29.8333 30.7538 29.0872 31.5 28.1667 31.5C27.2462 31.5 26.5 30.7538 26.5 29.8333C26.5 28.9128 27.2462 28.1667 28.1667 28.1667C29.0872 28.1667 29.8333 28.9128 29.8333 29.8333Z" stroke="var(--n-color)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
            break;
        case 'error':
            icon = html`<svg class="notification-body__icon" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.5 31.5C24.7843 31.5 31.5 24.7843 31.5 16.5C31.5 8.21573 24.7843 1.5 16.5 1.5C8.21573 1.5 1.5 8.21573 1.5 16.5C1.5 24.7843 8.21573 31.5 16.5 31.5Z" stroke="var(--n-color)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22.5 9.5L9.5 22.5" stroke="var(--n-color)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22.5 22.5L9.5 9.5" stroke="var(--n-color)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
            break;
        case 'warning':
            icon = html`<svg class="notification-body__icon" viewBox="0 0 33 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.5003 18.4966V11.161M15.429 2.1419C15.5333 1.94781 15.6879 1.78567 15.8765 1.67267C16.0651 1.55966 16.2807 1.5 16.5003 1.5C16.7199 1.5 16.9354 1.55966 17.124 1.67267C17.3126 1.78567 17.4673 1.94781 17.5716 2.1419L31.3526 27.6942C31.4532 27.8804 31.5039 28.0897 31.4998 28.3016C31.4956 28.5134 31.4367 28.7206 31.3288 28.9027C31.2209 29.0847 31.0677 29.2355 30.8843 29.3402C30.7008 29.445 30.4935 29.5 30.2825 29.5H2.71808C2.50716 29.5001 2.29983 29.4452 2.1164 29.3406C1.93298 29.2361 1.77975 29.0854 1.67174 28.9035C1.56373 28.7216 1.50464 28.5146 1.50026 28.3028C1.49588 28.091 1.54637 27.8817 1.64676 27.6954L15.4302 2.14312L15.429 2.1419Z" stroke="var(--n-color)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M18.5 23.5C18.5 24.0304 18.2893 24.5391 17.9142 24.9142C17.5391 25.2893 17.0304 25.5 16.5 25.5C15.9696 25.5 15.4609 25.2893 15.0858 24.9142C14.7107 24.5391 14.5 24.0304 14.5 23.5C14.5 22.9696 14.7107 22.4609 15.0858 22.0858C15.4609 21.7107 15.9696 21.5 16.5 21.5C17.0304 21.5 17.5391 21.7107 17.9142 22.0858C18.2893 22.4609 18.5 22.9696 18.5 23.5Z" fill="var(--n-color)"/>
            </svg>`;
            break;
        case 'success':
            console.log('succ');
            icon = html`<svg class="notification-body__icon" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24.3492 12.4497L15.1568 21.6421C14.7662 22.0327 14.1331 22.0327 13.7426 21.6421L9.49992 17.3995" stroke="var(--n-color)" stroke-width="3" stroke-linecap="round"/>
                <path d="M16.5 31.5C24.7843 31.5 31.5 24.7843 31.5 16.5C31.5 8.21573 24.7843 1.5 16.5 1.5C8.21573 1.5 1.5 8.21573 1.5 16.5C1.5 24.7843 8.21573 31.5 16.5 31.5Z" stroke="var(--n-color)" stroke-width="3"/>
            </svg>`;
            break;
    }

    return icon;
}

/**
 * Render notification component
 * @returns {TemplateResult} Notification template
 */
export const renderNotification = (notification) => {
    return html`
        <div class="notification-body notification-body--${notification.type} ${notification.isFadingOut ? ' fade-out' : ''} ${notification.isFadingIn ? ' fade-in' : ''}">
            ${renderIcon(notification.type)}

            <span class="notification-body__message">${notification.message}</span>

            <button @click=${() => removeNotification(notification.uuid, document.querySelector(`#notification-${notification.uuid}`))} class="notification-body__close-button">×</button>
        </div>
    `;
}