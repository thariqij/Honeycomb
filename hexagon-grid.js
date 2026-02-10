/**
 * Hexagon Grid Background Module
 * 
 * Generates a responsive honeycomb hexagonal grid as a background.
 * Automatically scales based on CSS variables.
 * 
 * Usage:
 * 1. Include this script in your HTML: <script src="hexagon-grid.js"></script>
 * 2. Add <div id="hex-background"></div> to your HTML
 * 3. Include the CSS variables in your stylesheet
 * 4. Call HexagonGrid.init() when DOM is ready (or it auto-initializes)
 */

const HexagonGrid = {
    // Configuration
    config: {
        containerId: 'hex-background',
        autoInit: true,
        // Hexagonal grid pattern (14 hexagons total)
        // Using axial coordinates (q, r) system
        hexagonalPattern: [
            // Row 0: 2 hexagons centered (q offset +1)
            {q: 1, r: 0}, {q: 2, r: 0},
            // Row 1: 3 hexagons (q offset 0)
            {q: 0, r: 1}, {q: 1, r: 1}, {q: 2, r: 1},
            // Row 2: 4 hexagons (q offset 0)
            {q: 0, r: 2}, {q: 1, r: 2}, {q: 2, r: 2}, {q: 3, r: 2},
            // Row 3: 3 hexagons (q offset 0)
            {q: 0, r: 3}, {q: 1, r: 3}, {q: 2, r: 3},
            // Row 4: 2 hexagons centered (q offset +1)
            {q: 1, r: 4}, {q: 2, r: 4}
        ],
        startX: 0,          // Will be calculated to center the grid
        startY: 0           // Will be calculated for equal padding
    },

    /**
     * Initialize the hexagon grid
     */
    init: function() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.generate());
        } else {
            this.generate();
        }

        // Note: Window resize removed - we want a fixed 6x4 grid
        // If you want responsive grid in the future, uncomment below:
        // window.addEventListener('resize', () => this.regenerate());
    },

    /**
     * Generate the hexagon background grid
     * Uses axial coordinate system (q, r) for hexagonal layout
     */
    generate: function() {
        const container = document.getElementById(this.config.containerId);
        
        if (!container) {
            console.error(`HexagonGrid: Container with id "${this.config.containerId}" not found`);
            return;
        }
        
        // Get window dimensions
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        const headerHeight = 50; // Header is 50px
        
        // Create temporary element to read gap-ratio
        const tempGapElement = document.createElement('div');
        tempGapElement.style.padding = 'var(--gap-ratio)';
        tempGapElement.style.visibility = 'hidden';
        tempGapElement.style.position = 'absolute';
        document.body.appendChild(tempGapElement);
        
        const gapComputedStyle = getComputedStyle(tempGapElement);
        const GAP = parseFloat(gapComputedStyle.paddingTop);
        
        document.body.removeChild(tempGapElement);
        
        // Create temporary hexagon to get dimensions
        const tempHex = document.createElement('div');
        tempHex.className = 'hexagon-wrap';
        tempHex.style.visibility = 'hidden';
        tempHex.style.position = 'absolute';
        container.appendChild(tempHex);
        
        const computedStyle = getComputedStyle(tempHex);
        const HEX_WIDTH = parseFloat(computedStyle.width);
        const HEX_HEIGHT = parseFloat(computedStyle.height);
        
        container.removeChild(tempHex);
        
        // Calculate grid dimensions
        // Max q is 3 (row 2), max r is 4
        const gridWidth = 4 * (HEX_WIDTH + GAP); // 4 columns at widest point
        const gridHeight = 5 * (HEX_HEIGHT * 0.75 + GAP); // 5 rows with 0.75 overlap
        
        // Calculate centering offsets
        // Equal padding on left, right, and bottom
        // Top has header (50px) + same padding as other sides
        const availableWidth = windowWidth;
        const availableHeight = windowHeight - headerHeight;
        
        const paddingX = (availableWidth - gridWidth) / 2;
        const paddingY = (availableHeight - gridHeight) / 2;
        
        this.config.startX = paddingX;
        this.config.startY = headerHeight + paddingY;
        
        console.log('HexagonGrid: Generating hexagonal pattern with 14 hexagons (2-3-4-3-2)');
        console.log('Grid dimensions:', gridWidth, 'x', gridHeight);
        console.log('Centering at:', this.config.startX, ',', this.config.startY);
        
        // Generate hexagons using axial coordinates
        this.config.hexagonalPattern.forEach((coord) => {
            const {q, r} = coord;
            
            // Convert axial coordinates (q, r) to pixel position (x, y)
            // Standard hexagonal grid formula for "odd-r" horizontal layout:
            // x = q * (width + gap) + (r % 2) * (width + gap) / 2
            // y = r * (height * 0.75 + gap)
            
            let x = this.config.startX + q * (HEX_WIDTH + GAP);
            
            // Honeycomb offset for odd rows
            if (r % 2 === 1) {
                x += (HEX_WIDTH + GAP) / 2;
            }
            
            // Vertical spacing (25% overlap)
            let y = this.config.startY + r * (HEX_HEIGHT * 0.75 + GAP);
            
            // Create elements in correct order
            const hexShadow = document.createElement('div');
            hexShadow.className = 'hexagon-shadow';
            
            // Store axial coordinates as data attributes for reference
            hexShadow.dataset.q = q;
            hexShadow.dataset.r = r;
            
            const hexWrap = document.createElement('div');
            hexWrap.className = 'hexagon-wrap';
            
            const hexSlot = document.createElement('div');
            hexSlot.className = 'hexagon-slot';
            
            // Build hierarchy: shadow > wrap > slot
            hexWrap.appendChild(hexSlot);
            hexShadow.appendChild(hexWrap);
            
            // Apply position to shadow (outermost element)
            hexShadow.style.left = x + 'px';
            hexShadow.style.top = y + 'px';
            
            // Add to container
            container.appendChild(hexShadow);
        });
    },

    /**
     * Regenerate the grid (clear and rebuild)
     */
    regenerate: function() {
        const container = document.getElementById(this.config.containerId);
        if (container) {
            container.innerHTML = '';
            this.generate();
        }
    },

    /**
     * Clear the grid
     */
    clear: function() {
        const container = document.getElementById(this.config.containerId);
        if (container) {
            container.innerHTML = '';
        }
    }
};

// Auto-initialize if enabled
if (HexagonGrid.config.autoInit) {
    HexagonGrid.init();
}

// Export for use in other scripts (optional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HexagonGrid;
}