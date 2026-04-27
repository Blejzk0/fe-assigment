import { html } from "lit-html";
import { loadData } from "../dataLoader.js";
import imageAliases from "../assets/data/image_aliases.json";
import { renderProduct } from "../components/product.js";
import { renderErrorMessage } from "../components/error_message.js";
import { appendNotification, notificationState } from "../notifications.js";
import { renderNotification } from "../components/notification.js";
import { validateEmail } from "../api/emailApi.js";
import { categoryCard } from "../components/category_card.js";

/**
 * Solution Page
*/

//#region Helpers

const validateInput = (input) => {
    input.classList.remove('invalid');

    const isEmpty = !input.value.trim();
    const isRequired = input.hasAttribute('required');

    // Checks whether input is required and is empty
    if (isRequired && isEmpty) {
        input.classList.add('invalid');
        input.setCustomValidity('Toto pole je povinné.');
        input.reportValidity();
        return false;
    }

    // Compare inputs regex pattern with its input
    const pattern = new RegExp(input.pattern);
    const isValid = pattern.test(input.value.trim());

    input.classList.toggle('invalid', !isValid);
    input.setCustomValidity(isValid ? '' : input.title);
    input.reportValidity();

    return isValid;
}

const toggleCtaModal = (open) => {
    document.querySelector("#solution-cta-modal").classList.toggle('is-open', open);
}

//#endregion

//#region Handlers

const handleCtaClick = () => {
    toggleCtaModal(true);
};

const handleCtaModalSubmit = async () => {
    const emailInput = document.querySelector('#email-input');
    const nameInput = document.querySelector('#fullname-input');
    const phoneInput = document.querySelector('#phone-input');
    const sourceInput = document.querySelector('#source-input');

    // Validate every input
    const allValid = [emailInput, nameInput, phoneInput, sourceInput].every(input => validateInput(input));

    if(!allValid) return;

    // Validate email
    const emailValidity = await validateEmail(emailInput.value);
    if(!emailValidity.success) {appendNotification("E-mail musí byť z @riesenia.com domeny.", "error", 4000); return}
    
    appendNotification('Tajná ponuka bola zaslaná na váš e-mail.', 'success');
    toggleCtaModal(false);
}

const handleBannerClick = () => {
    document.querySelector('.l-solution__content').scrollIntoView({ behavior: 'smooth' });
};

//#endregion



// Solution main banner
const solutionBanner = (banner) => html`
    <div class="c-solution-banner">
        <div class="c-solution-banner__image"></div>
        <div class="c-solution-banner__overlay"></div>

        <div class="c-solution-banner__content">
            <h1 class="c-solution-banner__content__title">${banner.title}</h1>
            <div class="c-solution-banner__content__description">${banner.description}</div>
            <button class="c-solution-banner__content__button" @click=${() => handleBannerClick()}>
                <span class="sb-text">${banner.ctaText}</span>
                <svg class="sb-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.16663 10H15.8333M15.8333 10L9.99996 4.16669M15.8333 10L9.99996 15.8334" stroke="currentColor" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </div>
    </div>
`;

// Solution CTA banner
const solutionCta = (ctaBanner) => html`
    <div class="c-solution-cta">
        <div class="c-solution-cta__image"></div>
        <div class="c-solution-cta__overlay"></div>
        <div class="c-solution-cta__content">
            <h2 class="c-solution-cta__content__title">${ctaBanner.title}</h2>
            <div class="c-solution-cta__content__description">${ctaBanner.description}</div>
            <button class="c-solution-cta__content__button" @click=${() => handleCtaClick()}>
                <span class="sc-text">${ctaBanner.ctaText}</span>
                <svg class="sc-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.16663 10H15.8333M15.8333 10L9.99996 4.16669M15.8333 10L9.99996 15.8334" stroke="currentColor" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </div>
    </div>
`;

const solutionCtaModal = () => html`
    <div class="c-solution-cta-modal">
        <div class="c-solution-cta-modal__body"> 
            <button @click="${() => toggleCtaModal(false)}" class="modal-close-button" aria-label="Zavrieť vyskakovaciu ponuku">
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.0128 14.8631C16.0883 14.9386 16.1482 15.0282 16.189 15.1268C16.2299 15.2255 16.2509 15.3312 16.2509 15.438C16.2509 15.5447 16.2299 15.6504 16.189 15.7491C16.1482 15.8477 16.0883 15.9373 16.0128 16.0128C15.9373 16.0883 15.8477 16.1482 15.7491 16.189C15.6504 16.2299 15.5447 16.2509 15.438 16.2509C15.3312 16.2509 15.2255 16.2299 15.1268 16.189C15.0282 16.1482 14.9386 16.0883 14.8631 16.0128L8.12545 9.27412L1.3878 16.0128C1.23534 16.1653 1.02856 16.2509 0.812952 16.2509C0.597344 16.2509 0.390566 16.1653 0.238108 16.0128C0.08565 15.8603 4.25015e-09 15.6536 0 15.438C-4.25015e-09 15.2223 0.08565 15.0156 0.238108 14.8631L6.97678 8.12545L0.238108 1.3878C0.08565 1.23534 0 1.02856 0 0.812952C0 0.597344 0.08565 0.390566 0.238108 0.238108C0.390566 0.08565 0.597344 0 0.812952 0C1.02856 0 1.23534 0.08565 1.3878 0.238108L8.12545 6.97678L14.8631 0.238108C15.0156 0.08565 15.2223 -4.25015e-09 15.438 0C15.6536 4.25015e-09 15.8603 0.08565 16.0128 0.238108C16.1653 0.390566 16.2509 0.597344 16.2509 0.812952C16.2509 1.02856 16.1653 1.23534 16.0128 1.3878L9.27412 8.12545L16.0128 14.8631Z" fill="#070216"/>
                </svg>
            </button>

            <div class="title-container">
                <span class="modal-title">Tajná ponuka produktov Dewalt len pre vás</span>
                <span class="required-fields">* povinné polia</span>
            </div>

            <form class="form-container" novalidate @submit="${async (e) => {e.preventDefault(); handleCtaModalSubmit();}}">
                <div class="field" id="field-email">
                    <label for="email">E-mail <r>*</r></label>
                    <input class="input-field" type="email" id="email-input" @input=${e => setInputValue(e.target.id, e.target.value)} autocomplete="email" maxlength="254" minlenght="3" required pattern="[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,256}" />
                </div>

                <div class="columns">
                    <div class="field" id="field-name">
                        <label for="fullname">Meno a priezvisko <r>*</r></label>
                        <input class="input-field" type="text" id="fullname-input" @input=${e => setInputValue(e.target.id, e.target.value)} autocomplete="name" minlenght="2" maxlength="100" required pattern="[a-zA-ZáäčďéíľĺňóôŕšťúýžÁÄČĎÉÍĽĹŇÓÔŔŠŤÚÝŽ'\\-\\s]{2,100}" title="Len písmena, bez špecialných znakov." />
                    </div>

                    <div class="field" id="field-phone">
                        <label for="phone">Telefónne číslo (mobil) <r>*</r></label>
                        <input class="input-field" type="tel" id="phone-input" @input=${e => setInputValue(e.target.id, e.target.value)} placeholder="+421 _ _ _  _ _ _   _ _ _" autocomplete="tel" minlength="13" maxlength="16" required pattern="\\+421\\s?[0-9]{3}\\s?[0-9]{3}\\s?[0-9]{3}" title="Zadajte číslo vo formáte +421 000 000 000." />
                    </div>
                </div>

                <div class="field" id="field-source">
                    <label for="source">Odkiaľ ste sa o tejto ponuke dozvedeli? <r>*</r></label>
                    <select class="input-field input-field__select" id="source-input" @input=${e => setInputValue(e.target.id, e.target.value)} required>
                        <option value="">— Vyberte možnosť —</option>
                        <option value="google">Google / vyhľadávač</option>
                        <option value="social">Sociálne siete</option>
                        <option value="friend">Od priateľa alebo známeho</option>
                        <option value="ad">Reklama (online / tlač)</option>
                        <option value="email">Priamo z vášho webu</option>
                        <option value="event">Podujatie alebo veľtrh</option>
                        <option value="other">Iné</option>
                    </select>
                </div>

                <div class="form-cta">
                    <button type="submit" class="cta-button form-cta__button">
                        <span class="sc-text">Získať tajnú ponuku</span>
                        <svg class="sc-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4.16663 10H15.8333M15.8333 10L9.99996 4.16669M15.8333 10L9.99996 15.8334" stroke="currentColor" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>

                    <span class="form-cta__privacy-policy-message">Odoslaním formuláru súhlasíte so <a href="/spracovanie-osobnych-udajov">spracovaním osobných údajov</a></span>
                </div>
            </form>
        </div>
    </div>
`
// Solution categories
const solutionCategories = (categories) => html`
    <div class="c-solution-categories__grid">
        <div class="c-solution-categories__grid__rows">
            <div class="c-solution-categories__grid__row">
                ${[categories[0], categories[1]].map(category => category ? categoryCard(category) : '')}
            </div>
            <div class="c-solution-categories__grid__row">
                ${categories[2] ? categoryCard(categories[2]) : ''}
                ${categories[3] ? categoryCard(categories[3], false, 'c-solution-categories__overlay--100') : ''}
            </div>
        </div>
        ${categories[4] ? categoryCard(categories[4], true, 'c-solution-categories__overlay--200') : ''}
    </div>
`;

// Main page template
export const renderSolutionPage = (data) => {
    console.log('Rendering the page...');
    
    if (!data) {
        return html`<div class="l-solution">Loading...</div>`;
    }

    return html`
        <div class="l-solution">
            <div class="l-solution__banner">
                <div class="l-container">
                    ${data.banner ? solutionBanner(data.banner) : html``}
                </div>
            </div>

            <div class="l-solution__content">
                <div class="l-container is-shorter">
                    <div class="c-solution-content">
                        <div class="c-solution-products__grid">
                            <div class="c-solution-content__cta">
                                ${data.ctaBanner ? solutionCta(data.ctaBanner) : html``}
                            </div>

                            ${data.products || data.product.length <= 0 ? data.products.map(product => product ? renderProduct(product) : html``) : renderErrorMessage("Produkty sa nenašli", "Niečo sa pokazilo, skúste prosím neskôr.")}
                        </div>
                    </div>
                </div>
            </div>

            <div id="solution-cta-modal" class="l-dialog">
                ${solutionCtaModal()}
            </div>

            <div class="l-solution__categories">
                <div class="l-container is-shorter">
                    <div class="c-solution-categories">
                        <p class="c-solution-categories__title">Top kategórie produktov</p>

                        ${data.categories ? solutionCategories(data.categories) : renderErrorMessage("Katégorie sa nenašli", "Niečo sa pokazilo, skúste prosím neskôr.")}
                </div>
            </div>
        </div>
    `;
};

export const loadAndRenderSolutionPage = async () => {
    try {
        const data = await loadData();
        return renderSolutionPage(data);
    } catch (error) {
        return html`<div class="l-solution">Error loading data: ${error.message}</div>`;
    }
};