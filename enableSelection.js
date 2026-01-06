(function enableTextSelection() {
    // Remove CSS restrictions
    const style = document.createElement('style');
    style.innerHTML = `
    * {
      -webkit-user-select: text !important;
      -moz-user-select: text !important;
      -ms-user-select: text !important;
      user-select: text !important;
    }
  `;
    document.head.appendChild(style);

    // Remove event handlers that block selection and right-click
    const eventsToBlock = ['contextmenu', 'selectstart', 'mousedown', 'mouseup', 'keydown'];
    eventsToBlock.forEach(event => {
        document.addEventListener(event, e => e.stopPropagation(), true);
    });

    // Remove inline handlers (like oncontextmenu) on body
    if (document.body) {
        document.body.oncontextmenu = null;
        document.body.onselectstart = null;
        document.body.onmousedown = null;
    }
})();
