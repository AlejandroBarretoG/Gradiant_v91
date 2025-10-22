/*
 * Versión: v1.2 (Fix - Null Check)
 * Reseña de Cambios:
 * - Añadidas guardas (null checks) en los métodos `update` y `render`
 * para prevenir errores `TypeError` si el objeto `layer` es null o undefined
 * al intentar acceder a sus propiedades como `isRestrictedType`.
 */
// tools/gradient_slider.js
(function() {
    'use strict';
    window.GradiantTools = window.GradiantTools || {};

    class GradientSlider {
        constructor(stateManager, shadowRoot) {
            this.shadowRoot = shadowRoot;
            this.stateManager = stateManager;
            
            this.gradientBar = this.shadowRoot.getElementById('gradient-bar');
            this.stopInputsContainer = this.shadowRoot.getElementById('stop-inputs');
            
            this.stops = [];
            this.activeStopIndex = 0;
            this.layer = null;

            this._initEventListeners();
        }

        update(layer) {
            // [NUEVO v1.2] Guarda para evitar errores si layer es null/undefined
            if (!layer) {
                console.warn("GradientSlider.update() recibió un layer nulo o indefinido.");
                this.layer = null; // Asegura que el estado interno refleje la invalidez
                this.render(); // Llama a render para limpiar la UI si es necesario
                return;
            }
            // ... (Resto del método sin cambios) ...
            this.layer = layer;
            this.stops = layer.stops || []; // Asegura que stops sea un array
            this.activeStopIndex = layer.activeStopIndex;
            this.render();
        }

        render() {
            // [MODIFICADO v1.2] Guarda movida al inicio
            if (!this.layer || !this.gradientBar || !this.stopInputsContainer) {
                 // Limpiar UI si no hay capa o elementos DOM
                 if(this.gradientBar) this.gradientBar.innerHTML = '';
                 if(this.stopInputsContainer) this.stopInputsContainer.innerHTML = '';
                 return;
            }
            // ... (Resto del método sin cambios) ...
            this.gradientBar.innerHTML = '';
            this.stopInputsContainer.innerHTML = '';
            // Acceso seguro a isRestrictedType gracias a la guarda anterior
            const isNoColorStops = this.layer.isRestrictedType; 
            this.gradientBar.style.background = window.GradiantTools.generateSingleGradientCss(this.layer);
            this.gradientBar.classList.toggle('is-no-stops', isNoColorStops);
            
            // Asegurarse de que this.stops sea un array antes de iterar
            const stopsToRender = Array.isArray(this.stops) ? this.stops : [];

            stopsToRender.forEach((stop, index) => {
                const stopEl = document.createElement('div');
                stopEl.className = 'color-stop';
                stopEl.style.left = `${stop.position}%`;
                stopEl.style.backgroundColor = `rgba(${stop.color.r}, ${stop.color.g}, ${stop.color.b}, ${stop.color.a})`;
                stopEl.dataset.index = index;
                if (index === this.activeStopIndex) {
                    stopEl.classList.add('active');
                }
                this.gradientBar.appendChild(stopEl);
                const inputEl = document.createElement('input');
                inputEl.type = 'number';
                inputEl.value = stop.position;
                inputEl.dataset.index = index;
                if (index === this.activeStopIndex) {
                    inputEl.classList.add('active');
                }
                this.stopInputsContainer.appendChild(inputEl);
            });
        }

        _initEventListeners() {
            // ... (Sin cambios) ...
            // [NUEVO v1.2] Añadir guardas por si los elementos no existen
            if (!this.gradientBar || !this.stopInputsContainer) return;

            this.gradientBar.addEventListener('mousedown', e => {
                // [NUEVO v1.2] Guarda adicional por si this.layer es null
                if (!this.layer) return; 
                if (e.target.classList.contains('color-stop')) {
                    this._handleStopMouseDown(e);
                } else {
                    this._handleBarMouseDown(e);
                }
            });
            this.stopInputsContainer.addEventListener('change', e => {
                 // [NUEVO v1.2] Guarda adicional por si this.layer es null
                if (!this.layer) return;
                const target = e.target;
                if (target.type === 'number' && target.dataset.index) {
                    // Acceso seguro a isRestrictedType
                    if (this.layer.isRestrictedType) return; 
                    const index = parseInt(target.dataset.index, 10);
                    let position = parseInt(target.value, 10);
                    position = Math.round(Math.max(0, Math.min(100, position)));
                    this._dispatchEvent('stopMove', { index, position });
                }
            });
        }

        _handleStopMouseDown(e) {
             // [NUEVO v1.2] Guarda adicional
            if (!this.layer) return; 
            // ... (Resto sin cambios) ...
            const index = parseInt(e.target.dataset.index, 10);
            this._dispatchEvent('stopSelect', { index });
            if (e.detail === 2) {
                // Acceso seguro a isRestrictedType y stops
                if (this.stops && this.stops.length > 2 && !this.layer.isRestrictedType) { 
                    this._dispatchEvent('stopRemove', { index });
                }
                return;
            }
            // Acceso seguro a isRestrictedType
            if (this.layer.isRestrictedType) return; 
            const onMouseMove = (moveEvent) => {
                const rect = this.gradientBar.getBoundingClientRect();
                let percent = (moveEvent.clientX - rect.left) / rect.width * 100;
                percent = Math.round(Math.max(0, Math.min(100, percent)));
                this._dispatchEvent('stopMove', { index, position: percent });
            };
            const onMouseUp = () => {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            };
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp, { once: true });
        }

        _handleBarMouseDown(e) {
             // [NUEVO v1.2] Guarda adicional
            if (!this.layer) return;
            // Acceso seguro a isRestrictedType
            if (this.layer.isRestrictedType) return; 
            // ... (Resto sin cambios) ...
            const rect = this.gradientBar.getBoundingClientRect();
            const position = Math.round((e.clientX - rect.left) / rect.width * 100);
            this._dispatchEvent('stopAdd', { position });
        }
        
        _dispatchEvent(eventName, detail) {
            // [NUEVO v1.2] Guarda
            if (!this.gradientBar) return; 
            // ... (Resto sin cambios) ...
            const event = new CustomEvent(eventName, {
                detail,
                bubbles: true,
                cancelable: true
            });
            this.gradientBar.dispatchEvent(event);
        }
    }

    window.GradiantTools.GradientSlider = GradientSlider;
})();