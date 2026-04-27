import { html } from "lit-html";
import imageAliases from "../assets/data/image_aliases.json";
import { appendNotification } from "../notifications";

const quantities = new Map();

//#region Helpers

const getQuantity = (productId) => quantities.get(productId) ?? 1;

const formatPrice = (price) => {
    const hasDecimals = price % 1 !== 0;
    return price.toLocaleString('sk-SK', {
        minimumFractionDigits: hasDecimals ? 2 : 0,
        maximumFractionDigits: hasDecimals ? 2 : 0
    });
};

//#endregion

//#region Handlers

const handleCompare = (product) => {
    console.log("Compare clicked", product.id);
};

const handleWishlist = (product) => {
    console.log("Wishlist clicked", product.id);
};

const handleAddToCart = (product) => {
    const productQuantity = getQuantity(product.id);

    productQuantity > 10 ?
        appendNotification(`Prekročili ste maximálne množstvo produktu. Maximálne množstvo: 10.`, 'warning')
        :
        appendNotification(`${product.name} (${productQuantity}x) úspešne pridané do košíka.`, 'add_to_cart');
};

const handleSetQuantity = (productId, value) => {
    const newValue = Math.min(Math.max(1, value), 9999);
    quantities.set(productId, newValue);

    const element = document.querySelector(`#product-card-${productId}`);
    element.querySelector("#quantity-input").value = newValue;
};

//#endregion


/**
 * Render product badges
 */
const renderProductBadges = (badges) => badges.map(badge => html`
    <div class="c-solution-products__badge c-solution-products__badge--${badge.type}">
        ${badge.label}
    </div>
`);

/**
 * Render product component
 * @returns {TemplateResult} Product template
 */
export const renderProduct = (product) => {
    return html`
        <div id="product-card-${product.id}" class="c-solution-products__card">
            <div class="c-solution-products__card-top">
                <div class="c-solution-products__badge-group">
                    ${renderProductBadges(product.badges)}
                </div>
    
                <div class="c-solution-products__badge-group">
                    <button
                        class="c-solution-products__icon-button animated__in-out"
                        @click=${(e) => { e.preventDefault(); e.stopPropagation(); handleCompare(product); }}
                        aria-label="Porovnať produkty"
                    >
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.51855 0.0501709V1.95837C8.80054 2.06622 9.0395 2.25971 9.20605 2.50623L13.3672 1.64099L13.4062 1.63318L13.4229 1.66931L15.3008 5.70642H16.0498V6.4281C16.0498 8.04962 14.7309 9.36853 13.1094 9.36853C11.4879 9.36853 10.1689 8.04962 10.1689 6.4281V5.70642H10.918L12.2021 2.94275L9.44141 3.51697C9.3684 4.0502 9.00635 4.49031 8.51855 4.67712V12.5814H9.60547C10.3846 12.5814 11.0186 13.2154 11.0186 13.9945V14.4877H12.0498V15.5248H3.98145V14.4877H5.0127V13.9945C5.0127 13.2154 5.64664 12.5814 6.42578 12.5814H7.48145V4.6781C7.17867 4.56221 6.9248 4.34868 6.75781 4.07556L3.63672 4.724L5.08203 7.83142H5.83105V8.5531C5.83105 10.1746 4.51215 11.4935 2.89062 11.4935C1.2691 11.4935 -0.0498047 10.1746 -0.0498047 8.5531V7.83142H0.699219L2.51953 3.91833L2.53027 3.8949L2.55469 3.89001L6.56934 3.05408C6.66225 2.55062 7.01389 2.13828 7.48145 1.95935V0.0501709H8.51855ZM6.42578 13.6185C6.2188 13.6185 6.0498 13.7875 6.0498 13.9945V14.4877H9.98145V13.9945C9.98145 13.7875 9.81248 13.6185 9.60547 13.6185H6.42578ZM1.01562 8.86853C1.16642 9.7682 1.94884 10.4564 2.89062 10.4564C3.83241 10.4564 4.61483 9.7682 4.76562 8.86853H1.01562ZM11.2344 6.74353C11.3852 7.6432 12.1676 8.33142 13.1094 8.33142C14.0512 8.33142 14.8336 7.6432 14.9844 6.74353H11.2344ZM1.84473 7.83142H3.93652L2.89062 5.57947L1.84473 7.83142ZM12.0635 5.70642H14.1553L13.1094 3.45447L12.0635 5.70642ZM8 2.89978C7.76915 2.89978 7.58105 3.08787 7.58105 3.31873C7.58105 3.54958 7.76915 3.73767 8 3.73767C8.23085 3.73767 8.41895 3.54958 8.41895 3.31873C8.41895 3.08787 8.23085 2.89978 8 2.89978Z" fill="#070216" stroke="#070216" stroke-width="0.1"/>
                        </svg>
                    </button>
    
                    <button
                        class="c-solution-products__icon-button animated__in-out"
                        @click=${(e) => { e.preventDefault(); e.stopPropagation(); handleWishlist(product); }}
                        aria-label="Pridať produkt do obľubených produktov"
                    >
                        <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13.6609 1.87454C13.3204 1.53387 12.9161 1.26364 12.4711 1.07926C12.0262 0.894886 11.5492 0.799988 11.0676 0.799988C10.5859 0.799988 10.109 0.894886 9.66401 1.07926C9.21903 1.26364 8.81475 1.53387 8.47424 1.87454L7.76758 2.5812L7.06091 1.87454C6.37311 1.18674 5.44026 0.800344 4.46758 0.800344C3.49489 0.800344 2.56204 1.18674 1.87424 1.87454C1.18645 2.56233 0.800049 3.49518 0.800049 4.46787C0.800049 5.44056 1.18645 6.37341 1.87424 7.0612L2.58091 7.76787L7.76758 12.9545L12.9542 7.76787L13.6609 7.0612C14.0016 6.7207 14.2718 6.31641 14.4562 5.87144C14.6406 5.42647 14.7355 4.94953 14.7355 4.46787C14.7355 3.98621 14.6406 3.50927 14.4562 3.0643C14.2718 2.61933 14.0016 2.21504 13.6609 1.87454V1.87454Z" stroke="#070216" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </div>

            <a href="${product.link}">
                <img
                    src="${imageAliases[product.imageUrl] ?? product.imageUrl}"
                    alt="${product.name}"
                    class="c-solution-products__card-image"
                />
            </a>

            <div class="c-solution-products__card-body">
                <div class="c-solution-products__card-content">
                    <div class="c-solution-products__card-info">
                        <div class="c-solution-products__rating" style="--rating: ${product.rating}">
                            <p class="c-solution-products__review-count">(${product.reviewCount})</p>
                        </div>
                        <p class="c-solution-products__card-name">${product.name}</p>
                        <p class="c-solution-products__card-sku">${product.sku}</p>
                    </div>
    
                    <div class="c-solution-products__card-pricing">
                        <p class="c-solution-products__price-original">${formatPrice(product.originalPrice)} ${product.currency}</p>
                        <p class="c-solution-products__price">${formatPrice(product.salePrice)} ${product.currency}</p>
                        <p class="c-solution-products__price-ex-vat">${formatPrice(product.priceWithoutVAT)} ${product.currency} bez DPH</p>
                    </div>
    
                    <p class="c-solution-products__stock">${product.stock}</p>
                </div>
    
                <div class="c-solution-products__card-actions">
                    <div class="c-solution-products__quantity">
                        <button
                            class="c-solution-products__quantity-button animated__in-out"
                            @click=${() => handleSetQuantity(product.id, getQuantity(product.id) - 1)}
                            aria-label="Odobrať množstvo produktu o 1"
                        >
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 7V5H12V7H0Z" fill="black"/>
                            </svg>

                        </button>
    
                        <input id="quantity-input" aria-label="Množstvo produktu" type="number" pattern="[0-9]*" value="${getQuantity(product.id)}" @change=${(e) => handleSetQuantity(product.id, e.target.value)} min="1" max="9999" step="1" class="c-solution-products__quantity-value" />
    
                        <button
                            class="c-solution-products__quantity-button animated__in-out"
                            @click=${(e) => {e.preventDefault(); e.stopPropagation(); handleSetQuantity(product.id, getQuantity(product.id) + 1)}}
                            aria-label="Pridať množstvo produktu o 1"
                        >
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M7 5V0H5V5H0V7H5V12H7V7H12V5H7Z" fill="#070216"/>
                            </svg>
                        </button>
                    </div>
    
                    <button
                        class="c-solution-products__add-to-cart"
                        @click=${(e) => { e.preventDefault(); e.stopPropagation(); handleAddToCart(product); }}
                    >   
                        <svg width="22" height="21" viewBox="0 0 24 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19.4C19.8693 16.009 20.3268 15.8526 20.6925 15.5583C21.0581 15.264 21.3086 14.8504 21.4 14.39L23 6H6M10 21C10 21.5523 9.55228 22 9 22C8.44772 22 8 21.5523 8 21C8 20.4477 8.44772 20 9 20C9.55228 20 10 20.4477 10 21ZM21 21C21 21.5523 20.5523 22 20 22C19.4477 22 19 21.5523 19 21C19 20.4477 19.4477 20 20 20C20.5523 20 21 20.4477 21 21Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        <span class="sc-text">Do košíka</span>
                    </button>
                </div>
            </div>
        </div>
    `
}