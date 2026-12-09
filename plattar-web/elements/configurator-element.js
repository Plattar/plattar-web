const BaseElement = require("./base/base-element.js");

class ConfiguratorElement extends BaseElement {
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
        return "configurator";
    }

    get elementFullLocation() {
        if (this.hasAttribute("show-ui")) {
            const state = this.getAttribute("show-ui");

            if (state === "true") {
                const server = this.hasAttribute("server") ? this.getAttribute("server") : "production";

                switch (server) {
                    case "production": return `https://configurator.plattar.com/index.html${this.allMappedAttributesQuery}`;
                    case "staging": return `https://configurator.plattar.space/index.html${this.allMappedAttributesQuery}`;
                    case "review": return `https://configurator-review.plattar.com/index.html${this.allMappedAttributesQuery}`;
                    case "dev": return `https://localhost/configurator/dist/index.html${this.allMappedAttributesQuery}`;
                    default: throw new Error(`ConfiguratorElement.elementFullLocation - attribute "server" must be one of "production", "staging", "review" or "dev" but was "${server}"`);
                }
            }
        }

        return super.elementFullLocation;
    }

    get optionalAttributes() {
        return [
            {
                key: "config-state",
                map: "config_state"
            },
            {
                key: "show-ar",
                map: "show_ar"
            },
            {
                key: "scene-graph-id",
                map: "scene_graph_id"
            }
        ];
    }
}

module.exports = ConfiguratorElement;