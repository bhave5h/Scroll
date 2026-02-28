export class CafeTransformationExperience {
    private fgCanvas: HTMLCanvasElement;
    private fgCtx: CanvasRenderingContext2D | null;
    private frames: HTMLImageElement[] = [];
    private totalFrames: number = 120;
    private currentFrameIndex: number = 0;
    private isLoaded: boolean = false;
    private animationFrameId: number | null = null;
    private resizeDebounceId: number | null = null;
    private loadingPromise: Promise<void> | null = null;
    private resizeObserver: ResizeObserver | null = null;

    constructor(fgCanvas: HTMLCanvasElement) {
        this.fgCanvas = fgCanvas;
        this.fgCtx = fgCanvas.getContext("2d", { alpha: false, willReadFrequently: false });
        this.initResizeListener();
    }

    /**
     * Preload frame 1 immediately and resolve so the First Contentful Paint (FCP) happens instantly.
     * The remaining 119 frames are loaded silently in the background.
     */
    public async loadFrames(): Promise<void> {
        if (this.isLoaded) return Promise.resolve();
        if (this.loadingPromise) return this.loadingPromise;

        this.loadingPromise = new Promise((resolve, reject) => {
            // Initialize empty array for all 120 frames
            this.frames = new Array(this.totalFrames).fill(null);

            // 1. Load the very first frame to unblock the UI immediately
            const firstImg = new Image();
            firstImg.onload = () => {
                this.frames[0] = firstImg;
                this.isLoaded = true; // Mark as loaded enough to start rendering
                resolve(); // Unblock the React component immediately

                // 2. Cascade load the remaining 119 frames in the background
                this.loadRemainingFramesContingent();
            };

            firstImg.onerror = (e) => {
                console.error("Failed to load initial frame", e);
                reject(e);
            };

            firstImg.src = `/frames/f1_001.png`;
        });

        return this.loadingPromise;
    }

    private loadRemainingFramesContingent() {
        for (let i = 2; i <= this.totalFrames; i++) {
            const img = new Image();
            const indexStr = i.toString().padStart(3, "0");

            img.onload = () => {
                this.frames[i - 1] = img;
            };

            img.src = `/frames/f1_${indexStr}.png`;
        }
    }

    /**
     * Start rendering the canvas (testing frame 0 initially to verify scaling).
     */
    public renderInitialFrame() {
        if (!this.isLoaded || !this.frames[0]) return;
        this.currentFrameIndex = 0;
        this.drawFrame(this.currentFrameIndex);
    }

    /**
     * Externally driven progress (0.0 to 1.0).
     * Maps progress linearly to frame index and renders smoothly.
     */
    public setFrameProgress(progress: number) {
        if (!this.isLoaded) return;

        // Clamp progress strictly between 0 and 1
        const clampedProgress = Math.max(0, Math.min(1, progress));

        // Maps progress strictly into our array index (0 to 119)
        const targetIndex = Math.floor(clampedProgress * (this.totalFrames - 1));

        // Redraw only if index shifts to save CPU cycles
        if (targetIndex !== this.currentFrameIndex) {
            this.currentFrameIndex = targetIndex;
            this.drawFrame(targetIndex);
        }
    }

    /**
     * Calculates object-fit: cover bound equivalents for the foreground.
     */
    private calculateCoverBounds(canvasW: number, canvasH: number, imgRatio: number, scaleMultiplier: number = 1.0) {
        const canvasRatio = canvasW / canvasH;
        let drawWidth, drawHeight;

        if (canvasRatio > imgRatio) {
            drawWidth = canvasW * scaleMultiplier;
            drawHeight = (canvasW / imgRatio) * scaleMultiplier;
        } else {
            drawWidth = (canvasH * imgRatio) * scaleMultiplier;
            drawHeight = canvasH * scaleMultiplier;
        }

        return {
            drawWidth,
            drawHeight,
            offsetX: (canvasW - drawWidth) / 2,
            offsetY: (canvasH - drawHeight) / 2
        };
    }

    /**
     * Calculates object-fit: contain bound equivalents for the foreground.
     */
    private calculateContainBounds(canvasW: number, canvasH: number, imgRatio: number) {
        const canvasRatio = canvasW / canvasH;
        let drawWidth, drawHeight;

        if (canvasRatio > imgRatio) {
            drawHeight = canvasH;
            drawWidth = canvasH * imgRatio;
        } else {
            drawWidth = canvasW;
            drawHeight = canvasW / imgRatio;
        }

        return {
            drawWidth,
            drawHeight,
            offsetX: (canvasW - drawWidth) / 2,
            offsetY: (canvasH - drawHeight) / 2
        };
    }

    /**
     * Draws the frame to the foreground (cover) canvas.
     */
    private drawFrame(index: number) {
        if (!this.fgCtx || !this.frames[index]) return;

        const img = this.frames[index];

        // Use logical clientWidth/clientHeight because ctx is already scaled by DPR
        const canvasWidth = this.fgCanvas.clientWidth || window.innerWidth;
        const canvasHeight = this.fgCanvas.clientHeight || window.innerHeight;
        const imgRatio = img.width / img.height;

        // Foreground operates as a true 100% full-screen cover
        const fgBounds = this.calculateCoverBounds(canvasWidth, canvasHeight, imgRatio, 1.0);

        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
        }

        this.animationFrameId = requestAnimationFrame(() => {
            // Clear Context optimally
            this.fgCtx!.fillStyle = "#0a0a0a";
            this.fgCtx!.fillRect(0, 0, canvasWidth, canvasHeight);

            // Draw Foreground (No longer letterboxed)
            this.fgCtx?.drawImage(img, fgBounds.offsetX, fgBounds.offsetY, fgBounds.drawWidth, fgBounds.drawHeight);
        });
    }

    /**
     * Handle responsive aspect ratio utilizing ResizeObserver and devicePixelRatio.
     */
    private initResizeListener() {
        this.handleResize(); // Initial sizing

        this.resizeObserver = new ResizeObserver(() => {
            this.debouncedResize();
        });

        if (this.fgCanvas.parentElement) {
            this.resizeObserver.observe(this.fgCanvas.parentElement);
        } else {
            window.addEventListener("resize", this.handleResizeBind);
        }
    }

    private handleResizeBind = () => this.debouncedResize();

    private debouncedResize() {
        if (this.resizeDebounceId !== null) {
            cancelAnimationFrame(this.resizeDebounceId);
        }
        this.resizeDebounceId = requestAnimationFrame(() => {
            this.handleResize();
        });
    }

    private handleResize() {
        const dpr = window.devicePixelRatio || 1;
        const container = this.fgCanvas.parentElement;
        const displayWidth = container ? container.clientWidth : window.innerWidth;
        const displayHeight = container ? container.clientHeight : window.innerHeight;

        const setupCanvas = (cvs: HTMLCanvasElement, ctx: CanvasRenderingContext2D | null) => {
            cvs.width = displayWidth * dpr;
            cvs.height = displayHeight * dpr;
            cvs.style.width = `${displayWidth}px`;
            cvs.style.height = `${displayHeight}px`;
            ctx?.scale(dpr, dpr);
        };

        setupCanvas(this.fgCanvas, this.fgCtx);

        if (this.isLoaded && this.frames[this.currentFrameIndex]) {
            this.drawFrame(this.currentFrameIndex);
        }
    }

    /**
     * Cleanup event listeners and aggressively nullify image memory.
     */
    public destroy() {
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
        window.removeEventListener("resize", this.handleResizeBind);

        if (this.animationFrameId !== null) cancelAnimationFrame(this.animationFrameId);
        if (this.resizeDebounceId !== null) cancelAnimationFrame(this.resizeDebounceId);

        // Explicitly nullify frame source data for garbage collection
        this.frames.forEach((img) => {
            if (img) {
                img.onload = null;
                img.onerror = null;
                img.src = "";
            }
        });
        this.frames = [];
    }
}
