const BaseElement = require("./base/base-element.js");

class ProductElement extends BaseElement {
    constructor() {
        super();
    }

    /**
     * Permissions delegated to the renderer iframe. Besides autoplay, Android AR through WebXR in Chrome needs
     * xr-spatial-tracking (the AR session), camera (Chrome refuses the session in a frame without it) and fullscreen
     * (the AR overlay: close button, hints). They only take effect when the renderer starts WebXR AR, which it does
     * only for projects with WebXR switched on; nothing is requested otherwise.
     */
    get permissions() {
        return ["autoplay", "xr-spatial-tracking", "camera", "fullscreen"];
    }

    get elementType() {
        return "product";
    }

    get coreAttributes() {
        return [{
            key: "product-id",
            map: "product_id"
        }];
    }

    get optionalAttributes() {
        return [{
            key: "variation-id",
            map: "variation_id"
        }, {
            key: "variation-sku",
            map: "variationSku"
        }, {
            key: "show-ar",
            map: "show_ar"
        }];
    }
}

module.exports = ProductElement;