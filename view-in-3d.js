/* <view-in-3d src="sofa-3d-viewer-ar.html"></view-in-3d>
   Put it inside the picture's container (the container needs position: relative).
   Set arm="left" or arm="right" to match the chosen configuration; change it any time.
   Style it from your own CSS: --v3d-bg, --v3d-ink, --v3d-radius, --v3d-font. */
customElements.define('view-in-3d', class extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const label = this.getAttribute('label') || 'View in 3D';
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>
      :host{position:absolute;right:16px;bottom:16px;z-index:2}
      button{font:500 15px/1 var(--v3d-font,system-ui,sans-serif);white-space:nowrap;min-height:44px;padding:0 18px;border:0;cursor:pointer;
        background:var(--v3d-bg,#111);color:var(--v3d-ink,#fff);border-radius:var(--v3d-radius,4px)}
      button:focus-visible{outline:2px solid currentColor;outline-offset:3px}
      dialog{border:0;padding:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:var(--v3d-bg,#111)}
      iframe{border:0;width:100%;height:calc(100% - 52px);margin-top:52px;display:block}
      .x{position:absolute;right:8px;top:4px}
    </style><button class="o" type="button"></button>
    <dialog><button class="x" type="button">Close</button></dialog>`;
    const open = root.querySelector('.o'), dlg = root.querySelector('dialog');
    open.textContent = label;
    dlg.setAttribute('aria-label', label);
    open.onclick = () => {
      if (!dlg.querySelector('iframe')) {           // the model loads only when asked for
        const f = document.createElement('iframe');
        f.title = label;
        f.allow = 'camera; gyroscope; accelerometer';   // for the phone camera view
        dlg.prepend(f);
      }
      const arm = this.getAttribute('arm') === 'right' ? '#right' : '#left', f = dlg.querySelector('iframe');
      if (f.dataset.arm !== arm) { f.dataset.arm = arm; f.src = this.getAttribute('src') + arm; }
      dlg.showModal();
    };
    root.querySelector('.x').onclick = () => dlg.close();
  }
});
