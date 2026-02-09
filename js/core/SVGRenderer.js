/**
 * SVGRenderer - Single Responsibility: Render SVG content to DOM
 * Implements Single Responsibility Principle
 */
export default class SVGRenderer {
    /**
     * Render SVG content to a DOM element
     * @param {string} containerId - ID of container element
     * @param {string} svgContent - SVG markup string
     */
    render(containerId, svgContent) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.warn(`Container with ID "${containerId}" not found`);
            return;
        }
        container.innerHTML = svgContent;
    }

    /**
     * Render widget and store XML code
     * @param {Widget} widget - Widget instance
     * @param {Object} theme - Theme configuration
     * @param {string} containerId - ID of render container
     * @param {string} storageId - ID of storage textarea
     * @param {Object} data - Optional dynamic data
     */
    renderWidget(widget, theme, containerId, storageId, data = {}) {
        try {
            const svgContent = widget.generate(theme, data);
            this.render(containerId, svgContent);
            this.storeXML(storageId, svgContent);
        } catch (error) {
            console.error(`Error rendering widget ${widget.getId()}:`, error);
            this.renderError(containerId, `Error: ${error.message}`);
        }
    }

    /**
     * Store SVG content with XML declaration
     * @param {string} storageId - ID of storage element
     * @param {string} svgContent - SVG markup string
     */
    storeXML(storageId, svgContent) {
        const storage = document.getElementById(storageId);
        if (!storage) {
            console.warn(`Storage element with ID "${storageId}" not found`);
            return;
        }

        const xmlContent = '<?xml version="1.0" standalone="no"?>\r\n' + svgContent.trim();
        storage.value = xmlContent;
    }

    /**
     * Render error message in container
     * @param {string} containerId - ID of container element
     * @param {string} message - Error message
     */
    renderError(containerId, message) {
        const errorSvg = `
      <svg width="400" height="100" viewBox="0 0 400 100" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="100" fill="#1a1a1a"/>
        <text x="200" y="50" text-anchor="middle" font-family="monospace" font-size="12" fill="#ff5555">
          ${message}
        </text>
      </svg>
    `;
        this.render(containerId, errorSvg);
    }

    /**
     * Clear container content
     * @param {string} containerId - ID of container element
     */
    clear(containerId) {
        this.render(containerId, '');
    }

    /**
     * Download SVG key rendered as PNG
     * @param {string} containerId - ID of the container holding the SVG
     * @param {string} filename - Desired filename
     */
    downloadPNG(containerId, filename) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const svg = container.querySelector('svg');
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const img = new Image();
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);

        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = svg.getAttribute('width') || 500;
            canvas.height = svg.getAttribute('height') || 200;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            URL.revokeObjectURL(url);

            const pngUrl = canvas.toDataURL('image/png');
            const downloadLink = document.createElement('a');
            downloadLink.href = pngUrl;
            downloadLink.download = `${filename}.png`;
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        };
        img.src = url;
    }
}