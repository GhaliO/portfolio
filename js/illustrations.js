/*
  Simple line drawings used on a project card until it has a real screenshot.
  They are decoration, not data: no labels, no numbers, hidden from screen readers.
  Colors come from css/styles.css (.art-*), so they follow the light and dark themes.
*/

const ILLUSTRATIONS = {
  line: `
    <path class="art-rule" d="M40 60H360M40 100H360M40 140H360M40 180H360"/>
    <path class="art-fill" d="M40 168 72 160 104 164 136 146 168 150 200 128 232 132 264 108 296 98 328 82 360 70V200H40Z"/>
    <path class="art-line" d="M40 168 72 160 104 164 136 146 168 150 200 128 232 132 264 108 296 98 328 82 360 70"/>
    <path class="art-soft art-dash" d="M40 176 104 168 168 162 232 150 296 128 360 112"/>
    <circle class="art-dot" cx="360" cy="70" r="5"/>`,

  document: `
    <rect class="art-panel" x="70" y="42" width="116" height="152" rx="8"/>
    <path class="art-soft" d="M88 68h58M88 84h80M88 100h72M88 132h80M88 148h64M88 164h76"/>
    <rect class="art-mark" x="84" y="110" width="88" height="12" rx="3"/>
    <path class="art-line" d="M202 118h34m-9-9 9 9-9 9"/>
    <rect class="art-panel" x="252" y="76" width="92" height="84" rx="8"/>
    <path class="art-line" d="M268 98h38"/>
    <path class="art-soft" d="M268 116h60M268 130h60M268 144h34"/>`,

  dashboard: `
    <rect class="art-panel" x="56" y="40" width="288" height="156" rx="10"/>
    <path class="art-soft" d="M76 62h48M148 62h48M220 62h48"/>
    <path class="art-rule" d="M56 80H344M214 80V196"/>
    <path class="art-bar" d="M80 176v-28M102 176v-48M124 176v-36M146 176v-62M168 176v-52"/>
    <path class="art-bar art-bar-strong" d="M190 176v-74"/>
    <circle class="art-ring" cx="279" cy="138" r="32"/>
    <circle class="art-ring art-ring-strong" cx="279" cy="138" r="32" pathLength="100" stroke-dasharray="64 100" transform="rotate(-90 279 138)"/>`,

  scatter: `
    <path class="art-rule" d="M56 36V196H352"/>
    <path class="art-fill" d="M64 170 344 48V82L64 190Z"/>
    <path class="art-line" d="M64 180 344 64"/>
    <g class="art-points"><circle cx="84" cy="184" r="4"/><circle cx="98" cy="158" r="4"/><circle cx="118" cy="164" r="4"/><circle cx="132" cy="142" r="4"/><circle cx="150" cy="154" r="4"/><circle cx="166" cy="128" r="4"/><circle cx="184" cy="138" r="4"/><circle cx="200" cy="112" r="4"/><circle cx="214" cy="126" r="4"/><circle cx="234" cy="102" r="4"/><circle cx="250" cy="112" r="4"/><circle cx="268" cy="82" r="4"/><circle cx="288" cy="96" r="4"/><circle cx="304" cy="68" r="4"/><circle cx="326" cy="80" r="4"/></g>`,

  process: `
    <path class="art-rule" d="M36 40H364V200H36ZM36 120H364"/>
    <path class="art-soft" d="M76 80h26M158 80h26M218 80h28M201 97v43"/>
    <circle class="art-panel" cx="64" cy="80" r="11"/>
    <rect class="art-panel" x="102" y="62" width="56" height="36" rx="7"/>
    <path class="art-diamond" d="M201 63l17 17-17 17-17-17z"/>
    <rect class="art-panel" x="246" y="62" width="56" height="36" rx="7"/>
    <rect class="art-panel art-panel-strong" x="173" y="142" width="56" height="36" rx="7"/>
    <path class="art-line" d="M229 160h98V94"/>
    <path class="art-soft" d="M302 80h12"/>
    <circle class="art-dot-ring" cx="327" cy="80" r="12"/>`,
};
