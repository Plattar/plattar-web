const BaseElement = require("./base/base-element.js");

class LauncherElement extends BaseElement {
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
        return "launcher";
    }

    get optionalAttributes() {
        return [
            {
                key: "config-state",
                map: "config_state"
            },
            {
                key: "qr-options",
                map: "qr_options"
            },
            {
                key: "embed-type",
                map: "embed_type"
            },
            {
                key: "product-id",
                map: "product_id"
            },
            {
                key: "scene-product-id",
                map: "scene_product_id"
            },
            {
                key: "variation-id",
                map: "variation_id"
            },
            {
                key: "variation-sku",
                map: "variation_sku"
            },
            {
                key: "ar-mode",
                map: "ar_mode"
            },
            {
                key: "show-ar-banner",
                map: "show_ar_banner"
            },
            {
                key: "scene-graph-id",
                map: "scene_graph_id"
            }
        ];
    }
}

module.exports = LauncherElement;