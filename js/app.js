/* ==========================================================================
   SPECLAB — Industry Specification 3D Explorer Application Controller
   Classic script, zero build step, works identically on file:// and HTTPS.
   Integrates window.SPEC_DATA, window.ATLAS_LABELS, and window.ATLAS_ANNOTATE.
   ========================================================================== */
(function () {
  'use strict';

  var SPEC_THEME_DEFAULTS = {
    nvme: {
      color: '#DC2626',
      dark: '#B91C1C',
      softBg: '#FEF2F2',
      softBorder: '#FECACA',
      ring: 'rgba(220, 38, 38, 0.22)',
      shortBadge: 'NVMe 2.4',
      tabLabel: 'NVMe Base \u00B7 Rev 2.4'
    },
    hbf: {
      color: '#D97706',
      dark: '#B45309',
      softBg: '#FFFBEB',
      softBorder: '#FDE68A',
      ring: 'rgba(217, 119, 6, 0.24)',
      shortBadge: 'OCP HBF',
      tabLabel: 'OCP HBF \u00B7 v0.7.0'
    },
    ocp: {
      color: '#059669',
      dark: '#047857',
      softBg: '#ECFDF5',
      softBorder: '#A7F3D0',
      ring: 'rgba(5, 150, 105, 0.22)',
      shortBadge: 'OCP DSSD v2.7',
      tabLabel: 'OCP DSSD \u00B7 v2.7'
    }
  };

  var COMPARE_MATRIX = [
    {
      dimension: 'Scope',
      nvme: 'Core host-to-controller storage protocol covering queue pairs, `Admin`/`Fabrics`/`I/O` command sets, namespaces, `FDP`, `ANA`, and Rev. 2.4 cloud virtualization.',
      hbf: 'Near-compute 3D-stacked NAND flash memory tier (`8-Hi`/`16-Hi` CBA dies + logic base die) co-packaged with AI accelerators between `HBM` and `eSSD`.',
      ocp: 'Hyperscale datacenter NVMe SSD platform requirements (`253 pp`) layering fleet telemetry, power/thermal envelopes, `E1.S`/`E3.S` compliance, security, and `BMC` management atop NVMe.'
    },
    {
      dimension: 'Primary Transport / Interface',
      nvme: 'Memory-based `PCIe` (`BAR0` MMIO doorbells + host DRAM rings) and message-based `NVMe-oF` (`RDMA`, `NVMe/TCP`, `FC-NVMe` capsules).',
      hbf: 'Die-to-die `UCIe` chiplet interconnect over silicon/organic interposer with `16` independent `AXI` streaming channels (read fast path + `SRAM WAB`).',
      ocp: '`PCIe Gen5`/`Gen6` (`x4`/`x8`) in-band host link + `SMBus`/`I2C`/`I3C` & `MCTP` over `PCIe VDM` out-of-band `NVMe-MI` management bus (`E1.S`/`E1.L`/`E3.S`/`E3.L`).'
    },
    {
      dimension: 'Key Data Structures / Log Pages',
      nvme: '`64B SQE` (`16 Dwords`), `16B CQE` (`4 Dwords`), `PRP` page lists & chained `SGL` descriptors, `BAR0` `CAP`/`CC`/`CSTS`, `CDQ`, and `FDP` `RUH` descriptors.',
      hbf: 'Interleaving map (`c = \u230Ax / I\u230B mod C`), `4 KiB` page / `Die \u2192 Plane \u2192 Block` geometry, `SRAM WAB`, Zone Remap (`0x08`), and `1024-bit REDCAP` `MMIO 0x14C` (`0x0A`).',
      ocp: 'OCP `SMART / Cloud Health (0xC0)`, `Error Recovery (0xC1)`, `Error Injection (0xC2)`, `Latency Monitor (0xC3)`, `Device Capabilities (0xC4)`–`0xC7`, and `Telemetry String Log (0xC9)`.'
    },
    {
      dimension: 'Reliability, Thermal & Security',
      nvme: 'Dual-port HA & `ANA` failover, `Endurance Groups`, `3-level` controller reset state machine, `Key Per I/O`, and `DH-HMAC-CHAP` in-band authentication.',
      hbf: 'Base-die `ECC` (`0x4` UECC / `0x5` CECC), patrol refresh, `MAXPEC`/`AVGPEC` wear tracking, and vertical thermal ladder (`RTT`/`LTT`/`STT`/`CATTRIP`, `Status 0x9`).',
      ocp: 'Deterministic `PLP` holdup & capacitor health, panic/assert dump & `0xC2` fault injection, `TMT1`/`TMT2` thermal throttling, `TCG Opal`/`Ruby`, `Secure Boot`, `SPDM` attestation & `Sanitize`.'
    },
    {
      dimension: 'Primary Use Case',
      nvme: 'General-purpose server, enterprise SAN, and cloud disaggregated block, key-value, and zoned storage across PCIe and network fabrics.',
      hbf: 'High-capacity, high-bandwidth (`0.4\u20133.0 TB/s`, up to `550 GB/stack`) read-heavy AI inference model weights, `KV-cache` offload, and `RAG` embeddings beside GPUs/XPUs.',
      ocp: 'Standardized fleet-wide hyperscale datacenter `eSSD` qualification, observability, and out-of-band `BMC` lifecycle management (Meta, Microsoft, HPE, Dell, Google).'
    }
  ];

  var DEFAULT_SPECS = [
    {
      id: 'nvme',
      shortName: 'NVMe Base \u00B7 Rev 2.4',
      name: 'NVM Express\u00AE Base Specification',
      version: 'Revision 2.4',
      ratified: 'Ratified July 31, 2026',
      organization: 'NVM Express, Inc.',
      color: '#DC2626',
      softBg: '#FEF2F2',
      summary: 'End-to-end host-to-controller NVMe protocol, transports, queue pairs, binary SQE/CQE formats, PRP/SGL addressing, FDP, ANA, and Rev 2.4 cloud extensions.',
      sourceRef: 'NVM Express Base Specification Revision 2.4',
      categories: [
        { id: 'principles', label: 'Principles' },
        { id: 'topologies', label: 'Topologies' },
        { id: 'commands', label: 'Commands & Queues' },
        { id: 'layouts', label: 'Binary & Data Layouts' }
      ]
    },
    {
      id: 'hbf',
      shortName: 'OCP HBF \u00B7 v0.7.0',
      name: 'OCP High Bandwidth Flash (HBF\u2122) Architecture Specification',
      version: 'v0.7.0 Final',
      ratified: 'Released August 2026',
      organization: 'OCP Base Die Spec (SanDisk & SK hynix)',
      color: '#D97706',
      softBg: '#FFFBEB',
      summary: 'High-bandwidth 3D stacked NAND flash tier co-packaged with AI accelerators over UCIe/interposer fabrics, covering multi-channel protocols, buffers, TSV stacks, and MMIO.',
      sourceRef: 'OCP High Bandwidth Flash (HBF) Specification v0.7.0',
      categories: [
        { id: 'principles', label: 'Principles' },
        { id: 'topologies', label: 'Topologies' },
        { id: 'commands', label: 'Protocols & Buffers' },
        { id: 'layouts', label: 'Stack, Geometry & MMIO' }
      ]
    },
    {
      id: 'ocp',
      shortName: 'OCP DSSD \u00B7 v2.7',
      name: 'OCP Datacenter NVMe\u00AE SSD Specification',
      version: 'Version 2.7',
      ratified: 'Published Jan 2026 \u00B7 253 pp',
      organization: 'OCP Storage \u00B7 Meta, Microsoft, HPE, Dell, Google',
      color: '#059669',
      softBg: '#ECFDF5',
      summary: 'Hyperscale datacenter NVMe SSD specification defining E1.S/E3.S form factors, PCIe Gen5/Gen6 power and thermal budgets, SMART/Cloud Health (0xC0) and Telemetry log pages, Error Injection (0xC2), TCG/SPDM security, and NVMe-MI BMC management.',
      sourceRef: 'OCP Datacenter NVMe SSD Specification v2.7 (253 pp \u00B7 Published Jan 2026)',
      categories: [
        { id: 'principles', label: 'Principles & Compliance' },
        { id: 'platform', label: 'Platform & Power' },
        { id: 'telemetry', label: 'Log Pages & Telemetry' },
        { id: 'security', label: 'Security & NVMe-MI' }
      ]
    }
  ];

  var VALID_MODES = { carousel: true, grid: true };
  var VALID_TABS = { overview: true, layout: true, components: true };
  var VALID_LABEL_MODES = { full: true, pins: true, off: true };

  var state = {
    specId: 'nvme',
    category: 'all',
    searchQuery: '',
    browseMode: 'carousel',
    activeTab: 'overview',
    activePlateId: null,
    labelMode: 'full',
    lightboxOpen: false,
    compareOpen: false,
    stageLockedPart: null,
    lightboxLockedPart: null
  };

  var stageAnnoCtl = null;
  var lightboxAnnoCtl = null;
  var stageImgLoadToken = 0;
  var lightboxImgLoadToken = 0;
  var lastFocusedBeforeModal = null;

  var dom = {};

  function $(id) {
    return document.getElementById(id);
  }

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Formats inline backtick snippets (`SQE`, `0x14C`, `REDCAP`) into crisp <code> pills */
  function formatTechText(raw) {
    if (raw == null) return '';
    var text = String(raw);
    var parts = text.split(/(`[^`]+`)/g);
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i];
      if (seg.length >= 2 && seg.charAt(0) === '`' && seg.charAt(seg.length - 1) === '`') {
        out += '<code>' + esc(seg.slice(1, -1)) + '</code>';
      } else {
        out += esc(seg);
      }
    }
    return out;
  }

  /* ========================================================================
     DEFENSIVE DATA ACCESSORS
     ======================================================================== */

  function getSpecData() {
    var d = window.SPEC_DATA;
    if (!d || typeof d !== 'object') {
      return { meta: null, specs: DEFAULT_SPECS, plates: [] };
    }
    var specs = Array.isArray(d.specs) && d.specs.length ? d.specs : DEFAULT_SPECS;
    var plates = Array.isArray(d.plates) ? d.plates : [];
    return { meta: d.meta || null, specs: specs, plates: plates };
  }

  function getSpecs() {
    return getSpecData().specs;
  }

  function getAllPlates() {
    return getSpecData().plates;
  }

  function getSpecTheme(specOrId) {
    var id = typeof specOrId === 'string' ? specOrId : (specOrId && specOrId.id) || 'nvme';
    var base = SPEC_THEME_DEFAULTS[id] || SPEC_THEME_DEFAULTS.nvme;
    var spObj = typeof specOrId === 'object' && specOrId ? specOrId : null;
    return {
      color: (spObj && spObj.color) || base.color,
      dark: base.dark,
      softBg: (spObj && spObj.softBg) || base.softBg,
      softBorder: base.softBorder,
      ring: base.ring,
      shortBadge: base.shortBadge || (spObj && spObj.shortName) || id.toUpperCase(),
      tabLabel: base.tabLabel || (spObj && (spObj.shortName || spObj.name)) || id
    };
  }

  function getSpecById(specId) {
    var specs = getSpecs();
    for (var i = 0; i < specs.length; i++) {
      if (specs[i].id === specId) return specs[i];
    }
    return specs[0] || DEFAULT_SPECS[0];
  }

  function getOtherSpecs(specId) {
    var specs = getSpecs();
    var others = [];
    for (var i = 0; i < specs.length; i++) {
      if (specs[i].id !== specId) others.push(specs[i]);
    }
    return others;
  }

  function getPlateById(plateId) {
    if (!plateId) return null;
    var plates = getAllPlates();
    for (var i = 0; i < plates.length; i++) {
      if (plates[i].id === plateId) return plates[i];
    }
    return null;
  }

  function getPlatesForSpec(specId) {
    var plates = getAllPlates();
    var result = [];
    for (var i = 0; i < plates.length; i++) {
      if (plates[i].spec === specId) result.push(plates[i]);
    }
    return result;
  }

  function getCategoryLabel(specObj, catId) {
    if (!catId || catId === 'all') return 'All';
    var cats = (specObj && Array.isArray(specObj.categories)) ? specObj.categories : [];
    for (var i = 0; i < cats.length; i++) {
      if (cats[i].id === catId) return cats[i].label || catId;
    }
    return catId.charAt(0).toUpperCase() + catId.slice(1);
  }

  function buildSearchHaystack(plate) {
    var chunks = [
      plate.id,
      plate.number,
      plate.category,
      plate.acronym,
      plate.title,
      plate.subtitle,
      plate.specSection,
      plate.principle,
      plate.example
    ];
    if (Array.isArray(plate.aliases)) chunks.push(plate.aliases.join(' '));
    if (Array.isArray(plate.fields)) chunks.push(plate.fields.join(' '));
    if (Array.isArray(plate.specs)) {
      for (var i = 0; i < plate.specs.length; i++) {
        var sp = plate.specs[i];
        if (sp) chunks.push((sp.label || '') + ' ' + (sp.value || ''));
      }
    }
    if (plate.layoutTable) {
      chunks.push(plate.layoutTable.title || '');
      if (Array.isArray(plate.layoutTable.columns)) {
        chunks.push(plate.layoutTable.columns.join(' '));
      }
      if (Array.isArray(plate.layoutTable.rows)) {
        for (var r = 0; r < plate.layoutTable.rows.length; r++) {
          var row = plate.layoutTable.rows[r];
          if (Array.isArray(row)) {
            chunks.push(row.join(' '));
          } else if (row && typeof row === 'object') {
            var vals = Object.keys(row).map(function (k) { return row[k]; });
            chunks.push(vals.join(' '));
          }
        }
      }
    }
    if (Array.isArray(plate.submodules)) {
      for (var s = 0; s < plate.submodules.length; s++) {
        var sub = plate.submodules[s];
        if (sub) chunks.push((sub.name || '') + ' ' + (sub.role || ''));
      }
    }
    if (Array.isArray(plate.connections)) {
      for (var c = 0; c < plate.connections.length; c++) {
        var conn = plate.connections[c];
        if (conn) chunks.push((conn.targetId || '') + ' ' + (conn.relation || ''));
      }
    }
    if (window.ATLAS_LABELS && window.ATLAS_LABELS[plate.id] && Array.isArray(window.ATLAS_LABELS[plate.id].items)) {
      var items = window.ATLAS_LABELS[plate.id].items;
      for (var l = 0; l < items.length; l++) {
        chunks.push((items[l].label || '') + ' ' + (items[l].sub || ''));
      }
    }
    return chunks.join(' ').toLowerCase();
  }

  function matchesSearch(plate, query) {
    var q = (query || '').trim().toLowerCase();
    if (!q) return true;
    var tokens = q.split(/\s+/);
    var hay = buildSearchHaystack(plate);
    for (var i = 0; i < tokens.length; i++) {
      if (tokens[i] && hay.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function getFilteredPlates(specId, categoryId, query) {
    var specPlates = getPlatesForSpec(specId);
    var out = [];
    for (var i = 0; i < specPlates.length; i++) {
      var p = specPlates[i];
      if (categoryId && categoryId !== 'all' && p.category !== categoryId) continue;
      if (!matchesSearch(p, query)) continue;
      out.push(p);
    }
    return out;
  }

  function getActivePlate(filtered) {
    if (!filtered || !filtered.length) return null;
    for (var i = 0; i < filtered.length; i++) {
      if (filtered[i].id === state.activePlateId) return filtered[i];
    }
    return filtered[0];
  }

  function getFilmstripShortLabel(plate) {
    if (plate.acronym && plate.acronym.length <= 22) return plate.acronym;
    var t = plate.title || plate.id || '';
    if (t.length <= 24) return t;
    return t.slice(0, 22).trim() + '\u2026';
  }

  /* ========================================================================
     URL QUERY PARAMETER SYNC (?spec=&plate=&mode=&tab=)
     ======================================================================== */

  function readQueryParams() {
    var params;
    try {
      params = new URLSearchParams(window.location.search || '');
    } catch (e) {
      return;
    }

    var qSpec = (params.get('spec') || '').toLowerCase();
    var qPlate = params.get('plate') || '';
    var qMode = (params.get('mode') || '').toLowerCase();
    var qTab = (params.get('tab') || '').toLowerCase();

    var specs = getSpecs();
    var validSpecIds = {};
    for (var i = 0; i < specs.length; i++) validSpecIds[specs[i].id] = true;

    if (qSpec && validSpecIds[qSpec]) {
      state.specId = qSpec;
    }

    if (qPlate) {
      var found = getPlateById(qPlate);
      if (found) {
        state.specId = found.spec;
        state.activePlateId = found.id;
      } else {
        state.activePlateId = null;
      }
    } else {
      state.activePlateId = null;
    }

    if (VALID_MODES[qMode]) {
      state.browseMode = qMode;
    }

    if (VALID_TABS[qTab]) {
      state.activeTab = qTab;
    }
  }

  function syncUrlParams() {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set('spec', state.specId);
      if (state.activePlateId) {
        url.searchParams.set('plate', state.activePlateId);
      } else {
        url.searchParams.delete('plate');
      }
      url.searchParams.set('mode', state.browseMode);
      url.searchParams.set('tab', state.activeTab);
      window.history.replaceState(null, '', url.toString());
    } catch (e) {
      /* Safe no-op under restricted file:// origins */
    }
  }

  /* ========================================================================
     THEME & HEADER HYDRATION
     ======================================================================== */

  function applySpecTheme(specObj) {
    document.body.setAttribute('data-spec', specObj.id);
    if (specObj.color) {
      document.body.style.setProperty('--spec-accent', specObj.color);
    } else {
      document.body.style.removeProperty('--spec-accent');
    }
    if (specObj.softBg) {
      document.body.style.setProperty('--spec-soft-bg', specObj.softBg);
    } else {
      document.body.style.removeProperty('--spec-soft-bg');
    }
  }

  function getSpecTabLabel(sp) {
    if (!sp) return '';
    if (sp.id === 'nvme') return 'NVMe Base \u00B7 Rev 2.4';
    if (sp.id === 'hbf') return 'OCP HBF \u00B7 v0.7.0';
    if (sp.id === 'ocp') return 'OCP DSSD \u00B7 v2.7';
    return sp.shortName || sp.name || sp.id;
  }

  function renderMetaAndHeader() {
    var data = getSpecData();
    if (data.meta) {
      if (data.meta.brand && dom.brandTitle) dom.brandTitle.textContent = data.meta.brand;
      if (data.meta.tagline && dom.brandSubtitle) {
        dom.brandSubtitle.textContent = data.meta.tagline.length <= 42
          ? data.meta.tagline
          : 'Industry Specification 3D Explorer';
        dom.brandSubtitle.title = data.meta.tagline;
      }
    }

    var specs = data.specs;
    var html = '';
    for (var i = 0; i < specs.length; i++) {
      var sp = specs[i];
      var count = getPlatesForSpec(sp.id).length;
      var active = sp.id === state.specId;
      var theme = getSpecTheme(sp);
      html +=
        '<button type="button" class="spec-tab' + (active ? ' is-active' : '') + '"' +
        ' role="tab" aria-selected="' + (active ? 'true' : 'false') + '"' +
        ' data-spec-id="' + esc(sp.id) + '"' +
        ' style="--tab-accent:' + esc(theme.color) + ';--tab-soft:' + esc(theme.softBg) + ';--tab-ring:' + esc(theme.ring) + ';">' +
        '<span class="spec-tab-dot" aria-hidden="true"></span>' +
        '<span class="spec-tab-label">' + esc(getSpecTabLabel(sp)) + '</span>' +
        '<span class="spec-tab-count">' + esc(count) + ' ' + (count === 1 ? 'plate' : 'plates') + '</span>' +
        '</button>';
    }
    dom.specTrackSwitcher.innerHTML = html;

    /* Sync browse mode buttons */
    var modeBtns = document.querySelectorAll('.mode-btn[data-browse-mode]');
    for (var m = 0; m < modeBtns.length; m++) {
      var isAct = modeBtns[m].getAttribute('data-browse-mode') === state.browseMode;
      modeBtns[m].classList.toggle('is-active', isAct);
      modeBtns[m].setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }
  }

  function renderIdentityStrip(specObj, filteredCount, totalSpecCount) {
    var isNvme = specObj.id === 'nvme';
    var isHbf = specObj.id === 'hbf';
    var isOcp = specObj.id === 'ocp';

    var officialName = isOcp
      ? 'OCP Datacenter NVMe\u00AE SSD Specification'
      : (specObj.name || specObj.shortName || '');
    var versionText = isOcp
      ? 'Version 2.7'
      : (specObj.version || '');
    var ratifiedText = isOcp
      ? 'Published Jan 2026 \u00B7 253 pp'
      : (specObj.ratified || '');
    var orgText = isOcp
      ? 'OCP Storage \u00B7 Meta, Microsoft, HPE, Dell, Google'
      : (specObj.organization || '');

    dom.specOfficialName.textContent = officialName;
    dom.specVersionBadge.textContent = versionText;
    dom.specVersionBadge.hidden = !versionText;

    dom.specRatifiedBadge.textContent = ratifiedText;
    dom.specRatifiedBadge.hidden = !ratifiedText;

    dom.specOrgBadge.textContent = orgText;
    dom.specOrgBadge.hidden = !orgText;

    dom.nvmeEssdCta.hidden = !isNvme;

    dom.specSourceRef.hidden = !isHbf;
    if (isHbf && specObj.sourceRef) {
      dom.specSourceRef.title = specObj.sourceRef;
    }

    dom.ocpSystemCta.hidden = !isOcp;
    if (isOcp) {
      dom.ocpSystemCta.title = specObj.sourceRef || 'Open 3D Host \u2194 eSSD & NVMe-MI Lab';
    }

    /* Category Filter Pills (dynamically counted against current search query!) */
    var specPlates = getPlatesForSpec(specObj.id);
    var catList = [{ id: 'all', label: 'All' }];
    var rawCats = Array.isArray(specObj.categories) ? specObj.categories : [];
    for (var i = 0; i < rawCats.length; i++) {
      if (rawCats[i] && rawCats[i].id && rawCats[i].id !== 'all') {
        catList.push(rawCats[i]);
      }
    }

    var pillsHtml = '';
    for (var c = 0; c < catList.length; c++) {
      var cat = catList[c];
      var count = 0;
      for (var p = 0; p < specPlates.length; p++) {
        if (cat.id === 'all' || specPlates[p].category === cat.id) {
          if (matchesSearch(specPlates[p], state.searchQuery)) count++;
        }
      }
      var active = state.category === cat.id;
      pillsHtml +=
        '<button type="button" class="cat-pill' + (active ? ' is-active' : '') + '"' +
        ' role="tab" aria-selected="' + (active ? 'true' : 'false') + '"' +
        ' data-category-id="' + esc(cat.id) + '">' +
        '<span>' + esc(cat.label) + '</span>' +
        '<span class="cat-pill-count">(' + esc(count) + ')</span>' +
        '</button>';
    }
    dom.categoryFilterPills.innerHTML = pillsHtml;

    /* Search controls & result counter */
    var hasQuery = state.searchQuery.trim().length > 0;
    var hasFilter = hasQuery || state.category !== 'all';
    if (dom.specSearchInput.value !== state.searchQuery) {
      dom.specSearchInput.value = state.searchQuery;
    }
    dom.searchClearBtn.hidden = !hasQuery;
    dom.searchKbd.hidden = hasQuery;
    dom.resetFiltersBtn.hidden = !hasFilter;

    if (filteredCount === totalSpecCount) {
      dom.resultCounter.textContent = totalSpecCount + ' ' + (totalSpecCount === 1 ? 'plate' : 'plates');
    } else {
      dom.resultCounter.textContent = filteredCount + ' / ' + totalSpecCount + ' plates';
    }
  }

  function renderFooter(specObj) {
    var data = getSpecData();
    var editionText = (data.meta && data.meta.edition)
      ? data.meta.edition
      : ((specObj && specObj.sourceRef) || 'Industry Specification 3D Explorer');
    dom.footerEdition.textContent = editionText;
    dom.footerEdition.title = (specObj && specObj.sourceRef) ? specObj.sourceRef : editionText;

    var others = getOtherSpecs(specObj.id);
    if (others.length) {
      var html = '';
      for (var i = 0; i < others.length; i++) {
        var other = others[i];
        var theme = getSpecTheme(other);
        var label = getSpecTabLabel(other);
        html +=
          '<button type="button" class="footer-switch-btn" data-target-spec="' + esc(other.id) + '"' +
          ' title="Switch to ' + esc(label) + '"' +
          ' aria-label="Switch to ' + esc(label) + '"' +
          ' style="--btn-accent:' + esc(theme.color) + ';--btn-soft:' + esc(theme.softBg) + ';">' +
          '<span class="footer-switch-dot" aria-hidden="true"></span>' +
          '<span>' + esc(label) + '</span>' +
          '<span aria-hidden="true">&rarr;</span>' +
          '</button>';
      }
      dom.footerSwitchGroup.innerHTML = html;
      dom.footerSwitchGroup.hidden = false;
    } else {
      dom.footerSwitchGroup.innerHTML = '';
      dom.footerSwitchGroup.hidden = true;
    }

    var specCount = data.specs.length;
    dom.openCompareBtn.textContent = specCount >= 3 ? 'Compare All ' + specCount + ' Specs' : 'Compare Specs';
  }

  /* ========================================================================
     FILMSTRIP RENDERING
     ======================================================================== */

  function renderFilmstrip(filtered, activePlate) {
    var html = '';
    for (var i = 0; i < filtered.length; i++) {
      var p = filtered[i];
      var isActive = activePlate && p.id === activePlate.id;
      html +=
        '<button type="button" class="filmstrip-item' + (isActive ? ' is-active' : '') + '"' +
        ' role="tab" aria-selected="' + (isActive ? 'true' : 'false') + '"' +
        ' data-plate-id="' + esc(p.id) + '"' +
        ' title="' + esc((p.number ? p.number + ' — ' : '') + (p.title || '')) + '">' +
        '<span class="filmstrip-num">' + esc(p.number || (i + 1)) + '</span>' +
        '<span class="filmstrip-label">' + esc(getFilmstripShortLabel(p)) + '</span>' +
        '</button>';
    }
    dom.filmstripTrack.innerHTML = html;

    var activeBtn = dom.filmstripTrack.querySelector('.filmstrip-item.is-active');
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      try {
        activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      } catch (e) {
        activeBtn.scrollIntoView();
      }
    }
    window.requestAnimationFrame(updateFilmstripScrollButtons);
  }

  function updateFilmstripScrollButtons() {
    var track = dom.filmstripTrack;
    if (!track) return;
    var maxScroll = track.scrollWidth - track.clientWidth;
    dom.filmstripPrev.disabled = track.scrollLeft <= 2;
    dom.filmstripNext.disabled = maxScroll <= 2 || track.scrollLeft >= maxScroll - 2;
  }

  /* ========================================================================
     ANNOTATIONS & LABELED PARTS MOUNTING (STAGE & LIGHTBOX)
     ======================================================================== */

  function destroyStageAnnotations() {
    if (stageAnnoCtl) {
      stageAnnoCtl.destroy();
      stageAnnoCtl = null;
    }
    state.stageLockedPart = null;
  }

  function destroyLightboxAnnotations() {
    if (lightboxAnnoCtl) {
      lightboxAnnoCtl.destroy();
      lightboxAnnoCtl = null;
    }
    state.lightboxLockedPart = null;
  }

  function syncLabelModeButtons(containerEl) {
    if (!containerEl) return;
    var btns = containerEl.querySelectorAll('[data-label-mode]');
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute('data-label-mode') === state.labelMode;
      btns[i].classList.toggle('is-active', active);
      btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function renderPartsChips(chipsHostEl, stripEl, items, isLightbox) {
    if (!items || !items.length) {
      stripEl.hidden = true;
      chipsHostEl.innerHTML = '';
      return;
    }
    stripEl.hidden = false;
    var html = '';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var tip = it.label + (it.sub ? ' \u2014 ' + it.sub : '');
      html +=
        '<button type="button" class="part-chip" data-part-n="' + esc(it.n) + '"' +
        ' data-part-scope="' + (isLightbox ? 'lightbox' : 'stage') + '"' +
        ' title="' + esc(tip) + '">' +
        '<span class="part-chip-num">' + esc(it.n) + '</span>' +
        '<span class="part-chip-label">' + esc(it.label) + '</span>' +
        '</button>';
    }
    chipsHostEl.innerHTML = html;
  }

  function setChipHighlight(chipsHostEl, activeN, lockedN) {
    if (!chipsHostEl) return;
    var chips = chipsHostEl.querySelectorAll('.part-chip');
    for (var i = 0; i < chips.length; i++) {
      var n = chips[i].getAttribute('data-part-n');
      var isAct = activeN != null && String(activeN) === String(n);
      var isLock = lockedN != null && String(lockedN) === String(n);
      chips[i].classList.toggle('is-active', isAct || isLock);
      chips[i].classList.toggle('is-locked', isLock);
    }
  }

  function mountVisualPlate(opts) {
    var plate = opts.plate;
    var isLightbox = opts.isLightbox;
    var hostEl = opts.hostEl;
    var imgEl = opts.imgEl;
    var fallbackEl = opts.fallbackEl;
    var labelsControlEl = opts.labelsControlEl;
    var partsStripEl = opts.partsStripEl;
    var partsChipsEl = opts.partsChipsEl;

    if (isLightbox) {
      destroyLightboxAnnotations();
      lightboxImgLoadToken++;
    } else {
      destroyStageAnnotations();
      stageImgLoadToken++;
    }
    var myToken = isLightbox ? lightboxImgLoadToken : stageImgLoadToken;

    function showFallback() {
      imgEl.hidden = true;
      fallbackEl.hidden = false;
      labelsControlEl.hidden = true;
      partsStripEl.hidden = true;
      partsChipsEl.innerHTML = '';
      if (!isLightbox) {
        dom.placeholderCode.textContent = (plate.number ? plate.number + ' \u00B7 ' : '') + '3D CUTAWAY PLATE';
        dom.placeholderTitle.textContent = plate.title || 'Illustration Pending';
        dom.placeholderDesc.textContent = plate.specSection
          ? 'Specification plate for ' + plate.specSection + '. All engineering details, layouts, and traces remain available below.'
          : 'The 16:9 3D specification cutaway asset will appear here once loaded.';
      } else {
        dom.lightboxFallbackTitle.textContent = plate.title || 'Illustration Pending';
      }
    }

    function attachAnnotations() {
      if ((isLightbox ? lightboxImgLoadToken : stageImgLoadToken) !== myToken) return;
      imgEl.hidden = false;
      fallbackEl.hidden = true;

      var hasLabels = !!(window.ATLAS_ANNOTATE && typeof window.ATLAS_ANNOTATE.has === 'function' && window.ATLAS_ANNOTATE.has(plate.id));
      if (!hasLabels) {
        labelsControlEl.hidden = true;
        partsStripEl.hidden = true;
        partsChipsEl.innerHTML = '';
        return;
      }

      labelsControlEl.hidden = false;
      syncLabelModeButtons(labelsControlEl);

      var ctl = window.ATLAS_ANNOTATE.mount(hostEl, plate.id, {
        img: imgEl,
        mode: state.labelMode,
        autoCompact: true,
        compactBelow: 520,
        onHover: function (n) {
          var locked = isLightbox ? state.lightboxLockedPart : state.stageLockedPart;
          if (n != null) {
            setChipHighlight(partsChipsEl, n, locked);
          } else if (locked != null) {
            ctl.highlight(locked);
            setChipHighlight(partsChipsEl, locked, locked);
          } else {
            setChipHighlight(partsChipsEl, null, null);
          }
        }
      });

      if (isLightbox) {
        lightboxAnnoCtl = ctl;
      } else {
        stageAnnoCtl = ctl;
      }

      var items = ctl.getItems ? ctl.getItems() : [];
      renderPartsChips(partsChipsEl, partsStripEl, items, isLightbox);
      window.requestAnimationFrame(function () {
        if (ctl && typeof ctl.refresh === 'function') ctl.refresh();
      });
    }

    if (!plate.imagePath) {
      imgEl.removeAttribute('src');
      showFallback();
      return;
    }

    imgEl.onload = function () {
      if ((isLightbox ? lightboxImgLoadToken : stageImgLoadToken) !== myToken) return;
      attachAnnotations();
    };
    imgEl.onerror = function () {
      if ((isLightbox ? lightboxImgLoadToken : stageImgLoadToken) !== myToken) return;
      showFallback();
    };

    imgEl.hidden = false;
    fallbackEl.hidden = true;
    imgEl.alt = (plate.title || 'Specification 3D Cutaway') + (plate.specSection ? ' (' + plate.specSection + ')' : '');

    if (imgEl.getAttribute('src') === plate.imagePath && imgEl.complete) {
      if (imgEl.naturalWidth > 0) {
        attachAnnotations();
      } else {
        showFallback();
      }
    } else {
      imgEl.src = plate.imagePath;
      if (imgEl.complete && imgEl.naturalWidth > 0) {
        attachAnnotations();
      }
    }
  }

  /* ========================================================================
     CAROUSEL STAGE & 3-TAB DATASHEET RENDERING
     ======================================================================== */

  function buildBadgesHtml(plate, specObj) {
    var catLabel = getCategoryLabel(specObj, plate.category);
    var html = '';
    if (plate.number) {
      html += '<span class="plate-num-badge">' + esc(plate.number) + '</span>';
    }
    if (catLabel) {
      html += '<span class="plate-cat-badge">' + esc(catLabel) + '</span>';
    }
    if (plate.specSection) {
      html += '<span class="plate-section-badge">' + esc(plate.specSection) + '</span>';
    }
    return html;
  }

  function renderCarouselStage(filtered, activePlate, specObj) {
    var idx = filtered.indexOf(activePlate);
    if (idx < 0) idx = 0;

    dom.stageBadges.innerHTML = buildBadgesHtml(activePlate, specObj);
    dom.stageTitle.textContent = activePlate.title || '';
    dom.stageSubtitle.textContent = activePlate.subtitle || '';
    dom.stageSubtitle.hidden = !activePlate.subtitle;

    dom.stageCounter.textContent = (idx + 1) + ' / ' + filtered.length;
    dom.stagePrevBtn.disabled = filtered.length <= 1;
    dom.stageNextBtn.disabled = filtered.length <= 1;

    if (activePlate.acronym) {
      dom.stageAcronymTag.textContent = activePlate.acronym;
      dom.stageAcronymTag.hidden = false;
    } else {
      dom.stageAcronymTag.hidden = true;
    }

    mountVisualPlate({
      plate: activePlate,
      isLightbox: false,
      hostEl: dom.stageArtHost,
      imgEl: dom.stageArtImg,
      fallbackEl: dom.stageArtFallback,
      labelsControlEl: dom.stageLabelsControl,
      partsStripEl: dom.stagePartsStrip,
      partsChipsEl: dom.stagePartsChips
    });

    renderDatasheet(activePlate);
  }

  function renderDatasheet(plate) {
    var layoutRows = (plate.layoutTable && Array.isArray(plate.layoutTable.rows)) ? plate.layoutTable.rows.length : 0;
    var subCount = Array.isArray(plate.submodules) ? plate.submodules.length : 0;
    var connCount = Array.isArray(plate.connections) ? plate.connections.length : 0;

    dom.dsLayoutCount.textContent = String(layoutRows);
    dom.dsCompCount.textContent = String(subCount + connCount);

    renderOverviewTab(plate);
    renderLayoutTab(plate);
    renderComponentsTab(plate);
    syncDatasheetTabs();
  }

  function syncDatasheetTabs() {
    var tabs = dom.datasheetTabs.querySelectorAll('.ds-tab[data-ds-tab]');
    for (var i = 0; i < tabs.length; i++) {
      var id = tabs[i].getAttribute('data-ds-tab');
      var active = id === state.activeTab;
      tabs[i].classList.toggle('is-active', active);
      tabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
    }
    dom.dsPanelOverview.hidden = state.activeTab !== 'overview';
    dom.dsPanelLayout.hidden = state.activeTab !== 'layout';
    dom.dsPanelComponents.hidden = state.activeTab !== 'components';
  }

  function renderOverviewTab(plate) {
    var html = '';

    /* 4-Cell Quantitative Specs Strip */
    var specsArr = Array.isArray(plate.specs) ? plate.specs : [];
    if (specsArr.length) {
      html += '<div class="specs-strip">';
      for (var i = 0; i < specsArr.length; i++) {
        var sp = specsArr[i] || {};
        html +=
          '<div class="spec-cell">' +
          '<span class="spec-cell-label">' + esc(sp.label || '') + '</span>' +
          '<span class="spec-cell-value">' + formatTechText(sp.value || '') + '</span>' +
          '</div>';
      }
      html += '</div>';
    }

    /* Side-by-Side Specification Principle & Real-World Trace */
    html += '<div class="overview-two-col">';
    html +=
      '<div class="ds-block">' +
      '<h3 class="ds-block-heading">Specification Principle &amp; Rules</h3>' +
      '<p class="ds-block-text">' + formatTechText(plate.principle || 'No specification principle documented.') + '</p>' +
      '</div>';
    html +=
      '<div class="ds-block ds-block-trace">' +
      '<h3 class="ds-block-heading">Concrete Real-World Trace</h3>' +
      '<p class="ds-block-text">' + formatTechText(plate.example || 'No trace documented.') + '</p>' +
      '</div>';
    html += '</div>';

    /* Bottom Meta Row: Engineering Disciplines & Aliases */
    var fields = Array.isArray(plate.fields) ? plate.fields : [];
    var aliases = Array.isArray(plate.aliases) ? plate.aliases : [];
    if (fields.length || aliases.length) {
      html += '<div class="overview-meta-footer">';
      if (fields.length) {
        html += '<div class="meta-tag-group"><span class="meta-group-label">Engineering Disciplines</span>';
        for (var f = 0; f < fields.length; f++) {
          html += '<span class="field-tag">' + esc(fields[f]) + '</span>';
        }
        html += '</div>';
      }
      if (aliases.length) {
        html += '<div class="meta-tag-group"><span class="meta-group-label">Spec Terms</span>';
        for (var a = 0; a < aliases.length; a++) {
          html += '<span class="alias-tag">' + esc(aliases[a]) + '</span>';
        }
        html += '</div>';
      }
      html += '</div>';
    }

    dom.dsPanelOverview.innerHTML = html;
  }

  function renderLayoutTab(plate) {
    var lt = plate.layoutTable;
    if (!lt || !Array.isArray(lt.rows) || !lt.rows.length) {
      dom.dsPanelLayout.innerHTML = '<div class="ds-empty-note">No binary, register, or bit layout table is defined for this specification plate.</div>';
      return;
    }

    var cols = Array.isArray(lt.columns) && lt.columns.length
      ? lt.columns
      : ['Offset / Code', 'Field / Register', 'Width / Type', 'Specification Semantics'];

    var html =
      '<div class="layout-table-header">' +
      '<h3 class="layout-table-title">' + formatTechText(lt.title || 'Specification Structure Table') + '</h3>' +
      '<div class="layout-table-meta">' +
      (plate.specSection ? '<span class="plate-section-badge">' + esc(plate.specSection) + '</span>' : '') +
      '<span class="result-counter">' + esc(lt.rows.length) + ' entries</span>' +
      '</div>' +
      '</div>';

    html += '<div class="layout-table-scroll"><table class="spec-layout-table"><thead><tr>';
    for (var c = 0; c < cols.length; c++) {
      html += '<th scope="col">' + formatTechText(cols[c]) + '</th>';
    }
    html += '</tr></thead><tbody>';

    for (var r = 0; r < lt.rows.length; r++) {
      var rawRow = lt.rows[r];
      var cells = [];
      if (Array.isArray(rawRow)) {
        cells = rawRow;
      } else if (rawRow && typeof rawRow === 'object') {
        for (var k = 0; k < cols.length; k++) {
          var key = cols[k];
          cells.push(rawRow[key] != null ? rawRow[key] : rawRow[key.toLowerCase()]);
        }
      }

      html += '<tr>';
      for (var ci = 0; ci < cols.length; ci++) {
        var rawVal = cells[ci] != null ? String(cells[ci]) : '';
        var hasTicks = rawVal.indexOf('`') !== -1;
        if (ci === 0) {
          html += '<td class="lt-col-offset">' + formatTechText(rawVal) + '</td>';
        } else if (ci === 1) {
          if (!hasTicks && rawVal.length <= 28) {
            html += '<td class="lt-col-field"><span class="lt-field-pill">' + esc(rawVal) + '</span></td>';
          } else {
            html += '<td class="lt-col-field lt-col-wrap">' + formatTechText(rawVal) + '</td>';
          }
        } else if (ci === 2 && cols.length >= 4) {
          if (!hasTicks && rawVal.length <= 22) {
            html += '<td class="lt-col-width"><span class="lt-width-pill">' + esc(rawVal) + '</span></td>';
          } else {
            html += '<td class="lt-col-width lt-col-wrap">' + formatTechText(rawVal) + '</td>';
          }
        } else {
          html += '<td class="lt-col-desc">' + formatTechText(rawVal) + '</td>';
        }
      }
      html += '</tr>';
    }

    html += '</tbody></table></div>';
    dom.dsPanelLayout.innerHTML = html;
  }

  function renderComponentsTab(plate) {
    var subs = Array.isArray(plate.submodules) ? plate.submodules : [];
    var conns = Array.isArray(plate.connections) ? plate.connections : [];

    var html = '<div class="components-two-col">';

    /* Left: 3D Model Submodules */
    html += '<div>';
    html +=
      '<div class="comp-section-head">' +
      '<h3 class="comp-section-title">3D Model Submodules</h3>' +
      '<span class="result-counter">' + esc(subs.length) + ' parts</span>' +
      '</div>';

    if (subs.length) {
      html += '<div class="submodules-list">';
      for (var i = 0; i < subs.length; i++) {
        var sub = subs[i] || {};
        var col = sub.color || 'var(--spec-accent)';
        html +=
          '<div class="submodule-card" style="--sub-color:' + esc(col) + ';">' +
          '<span class="submodule-swatch" aria-hidden="true"></span>' +
          '<div class="submodule-body">' +
          '<div class="submodule-name"><span class="submodule-dot" aria-hidden="true"></span><span>' + esc(sub.name || '') + '</span></div>' +
          '<p class="submodule-role">' + formatTechText(sub.role || '') + '</p>' +
          '</div>' +
          '</div>';
      }
      html += '</div>';
    } else {
      html += '<div class="ds-empty-note">No submodules listed for this plate.</div>';
    }
    html += '</div>';

    /* Right: Related Spec Plates (with automatic cross-spec support) */
    html += '<div>';
    html +=
      '<div class="comp-section-head">' +
      '<h3 class="comp-section-title">Related Spec Plates</h3>' +
      '<span class="result-counter">' + esc(conns.length) + ' refs</span>' +
      '</div>';

    if (conns.length) {
      html += '<div class="connections-list">';
      for (var j = 0; j < conns.length; j++) {
        var conn = conns[j] || {};
        var target = getPlateById(conn.targetId);
        if (!target) continue;
        var targetSpec = getSpecById(target.spec);
        var isCross = target.spec !== plate.spec;
        var targetTheme = getSpecTheme(targetSpec || target.spec);
        var connAccent = targetTheme.color;
        var connSoft = targetTheme.softBg;
        var crossLabel = targetTheme.shortBadge + ' \u00B7 Cross-Spec';

        html +=
          '<button type="button" class="connection-btn" data-jump-plate="' + esc(target.id) + '"' +
          ' style="--conn-accent:' + esc(connAccent) + ';--conn-soft:' + esc(connSoft) + ';">' +
          '<div class="connection-main">' +
          '<div class="connection-top">' +
          '<span class="connection-num">' + esc(target.number || target.id) + '</span>' +
          '<span class="connection-title">' + esc(target.title || '') + '</span>' +
          (isCross ? '<span class="connection-cross-badge">' + esc(crossLabel) + '</span>' : '') +
          '</div>' +
          '<p class="connection-relation">' + formatTechText(conn.relation || '') + '</p>' +
          '</div>' +
          '<span class="connection-arrow" aria-hidden="true">&rarr;</span>' +
          '</button>';
      }
      html += '</div>';
    } else {
      html += '<div class="ds-empty-note">No cross-referenced specification plates listed.</div>';
    }
    html += '</div>';

    html += '</div>';
    dom.dsPanelComponents.innerHTML = html;
  }

  /* ========================================================================
     MODE B: VISUAL CARD GRID RENDERING
     ======================================================================== */

  function renderCardGrid(filtered, activePlate, specObj) {
    var html = '';
    for (var i = 0; i < filtered.length; i++) {
      var p = filtered[i];
      var isCurrent = activePlate && p.id === activePlate.id;
      var catLabel = getCategoryLabel(specObj, p.category);
      var topSpecs = Array.isArray(p.specs) ? p.specs.slice(0, 2) : [];

      html +=
        '<article class="plate-card' + (isCurrent ? ' is-current' : '') + '" data-grid-plate-id="' + esc(p.id) + '" tabindex="0" role="button" aria-label="Inspect ' + esc(p.title || p.id) + ' in 3D Carousel">' +
        '<div class="plate-card-thumb">';

      if (p.imagePath) {
        html +=
          '<img src="' + esc(p.imagePath) + '" alt="' + esc(p.title || '') + '" loading="eager" decoding="async"' +
          ' onerror="this.hidden=true;if(this.nextElementSibling)this.nextElementSibling.hidden=false;">' +
          '<div class="card-thumb-fallback" hidden><span>' + esc(p.number || '') + '</span><span>3D CUTAWAY PENDING</span></div>';
      } else {
        html += '<div class="card-thumb-fallback"><span>' + esc(p.number || '') + '</span><span>3D CUTAWAY PENDING</span></div>';
      }

      html +=
        '<div class="card-thumb-overlay-top">' +
        '<span class="plate-num-badge">' + esc(p.number || (i + 1)) + '</span>' +
        '<span class="card-cat-overlay">' + esc(catLabel) + '</span>' +
        '</div>' +
        '</div>';

      html += '<div class="plate-card-body">';
      if (p.specSection) {
        html += '<div class="plate-card-section">' + esc(p.specSection) + '</div>';
      }
      html += '<h2 class="plate-card-title">' + esc(p.title || '') + '</h2>';
      html += '<p class="plate-card-summary">' + formatTechText(p.principle || p.subtitle || '') + '</p>';

      if (topSpecs.length) {
        html += '<div class="card-mini-specs">';
        for (var s = 0; s < topSpecs.length; s++) {
          html +=
            '<div class="card-mini-spec">' +
            '<span class="card-mini-spec-label">' + esc(topSpecs[s].label || '') + '</span>' +
            '<span class="card-mini-spec-val">' + formatTechText(topSpecs[s].value || '') + '</span>' +
            '</div>';
        }
        html += '</div>';
      }

      html +=
        '<div class="plate-card-footer">' +
        '<span class="card-acronym">' + esc(p.acronym || '') + '</span>' +
        '<span class="card-inspect-btn">Inspect 3D Plate <span aria-hidden="true">&rarr;</span></span>' +
        '</div>' +
        '</div></article>';
    }

    dom.cardGridContainer.innerHTML = html;
  }

  /* ========================================================================
     FULLSCREEN LIGHTBOX & COMPARE MODALS
     ======================================================================== */

  function renderLightbox(filtered, activePlate, specObj) {
    if (!state.lightboxOpen || !activePlate) return;
    var idx = filtered.indexOf(activePlate);
    if (idx < 0) idx = 0;

    dom.lightboxBadges.innerHTML = buildBadgesHtml(activePlate, specObj);
    dom.lightboxTitle.textContent = activePlate.title || '';
    dom.lightboxSubtitle.textContent = activePlate.subtitle || '';
    dom.lightboxSubtitle.hidden = !activePlate.subtitle;
    dom.lightboxCounter.textContent = (idx + 1) + ' / ' + filtered.length;
    dom.lightboxPrevBtn.disabled = filtered.length <= 1;
    dom.lightboxNextBtn.disabled = filtered.length <= 1;

    if (activePlate.acronym) {
      dom.lightboxAcronymTag.textContent = activePlate.acronym;
      dom.lightboxAcronymTag.hidden = false;
    } else {
      dom.lightboxAcronymTag.hidden = true;
    }

    mountVisualPlate({
      plate: activePlate,
      isLightbox: true,
      hostEl: dom.lightboxArtHost,
      imgEl: dom.lightboxArtImg,
      fallbackEl: dom.lightboxArtFallback,
      labelsControlEl: dom.lightboxLabelsControl,
      partsStripEl: dom.lightboxPartsStrip,
      partsChipsEl: dom.lightboxPartsChips
    });
  }

  function openLightbox() {
    var filtered = getFilteredPlates(state.specId, state.category, state.searchQuery);
    var activePlate = getActivePlate(filtered);
    if (!activePlate) return;

    lastFocusedBeforeModal = document.activeElement;
    state.lightboxOpen = true;
    dom.lightboxModal.hidden = false;
    document.body.classList.add('modal-open');
    renderLightbox(filtered, activePlate, getSpecById(state.specId));
    dom.lightboxSheet.focus();
  }

  function closeLightbox() {
    if (!state.lightboxOpen) return;
    state.lightboxOpen = false;
    destroyLightboxAnnotations();
    dom.lightboxModal.hidden = true;
    if (!state.compareOpen) document.body.classList.remove('modal-open');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  function openCompareModal() {
    lastFocusedBeforeModal = document.activeElement;
    state.compareOpen = true;
    renderCompareModal();
    dom.compareModal.hidden = false;
    document.body.classList.add('modal-open');
    dom.compareSheet.focus();
  }

  function closeCompareModal() {
    if (!state.compareOpen) return;
    state.compareOpen = false;
    dom.compareModal.hidden = true;
    if (!state.lightboxOpen) document.body.classList.remove('modal-open');
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  function renderCompareModal() {
    var specs = getSpecs();
    var html = '';

    /* 1. Side-by-Side Architecture Comparison Table */
    html += '<div class="compare-table-wrap"><table class="compare-spec-table"><thead><tr>';
    html += '<th scope="col" class="compare-dim-th">Dimension</th>';
    for (var h = 0; h < specs.length; h++) {
      var hsp = specs[h];
      var hTheme = getSpecTheme(hsp);
      var hCount = getPlatesForSpec(hsp.id).length;
      html +=
        '<th scope="col" class="compare-col-th" style="--col-accent:' + esc(hTheme.color) + ';">' +
        '<div class="compare-col-head">' +
        '<span class="compare-col-title"><span class="compare-col-dot" aria-hidden="true"></span>' + esc(getSpecTabLabel(hsp)) + '</span>' +
        '<span class="spec-badge" style="--badge-bg:' + esc(hTheme.color) + ';">' + esc(hCount) + ' plates</span>' +
        '</div>' +
        '<div class="compare-col-sub">' + esc(hsp.id === 'ocp' ? 'Published Jan 2026 \u00B7 253 pp' : (hsp.ratified || hsp.organization || '')) + '</div>' +
        '</th>';
    }
    html += '</tr></thead><tbody>';

    for (var r = 0; r < COMPARE_MATRIX.length; r++) {
      var row = COMPARE_MATRIX[r];
      html += '<tr><th scope="row">' + esc(row.dimension) + '</th>';
      for (var c = 0; c < specs.length; c++) {
        var cid = specs[c].id;
        var cellText = row[cid] || specs[c].summary || '\u2014';
        html += '<td>' + formatTechText(cellText) + '</td>';
      }
      html += '</tr>';
    }
    html += '</tbody></table></div>';

    /* 2. Track Plate Catalog & Quick-Jump Cards */
    html += '<div class="compare-grid' + (specs.length === 2 ? ' is-two-col' : '') + '">';
    for (var i = 0; i < specs.length; i++) {
      var sp = specs[i];
      var plates = getPlatesForSpec(sp.id);
      var theme = getSpecTheme(sp);
      var isCurrent = sp.id === state.specId;
      var cardName = sp.id === 'ocp' ? 'OCP Datacenter NVMe\u00AE SSD Specification' : (sp.name || sp.shortName);
      var cardVer = sp.id === 'ocp' ? 'Version 2.7' : (sp.version || '');
      var cardRatified = sp.id === 'ocp' ? 'Published Jan 2026 \u00B7 253 pp' : sp.ratified;
      var cardOrg = sp.id === 'ocp' ? 'OCP Storage \u00B7 Meta, Microsoft, HPE, Dell, Google' : sp.organization;

      html +=
        '<div class="compare-track-card" style="--cmp-accent:' + esc(theme.color) + ';--cmp-soft:' + esc(theme.softBg) + ';--cmp-border:' + esc(theme.softBorder) + ';">' +
        '<div class="compare-track-head">' +
        '<h3 class="compare-track-name">' + esc(cardName) + '</h3>' +
        '<span class="spec-badge" style="--badge-bg:' + esc(theme.color) + ';">' + esc(cardVer) + '</span>' +
        '</div>' +
        '<div class="compare-track-meta">' + esc([cardRatified, cardOrg, plates.length + ' plates'].filter(Boolean).join(' \u00B7 ')) + '</div>' +
        '<p class="compare-track-summary">' + formatTechText(sp.summary || '') + '</p>';

      if (plates.length) {
        html += '<ul class="compare-plate-list">';
        for (var p = 0; p < plates.length; p++) {
          html +=
            '<li class="compare-plate-item">' +
            '<button type="button" class="compare-plate-btn" data-compare-plate="' + esc(plates[p].id) + '">' +
            '<span class="compare-plate-num">' + esc(plates[p].number || (p + 1)) + '</span>' +
            '<span>' + esc(plates[p].title || '') + '</span>' +
            '</button>' +
            '</li>';
        }
        html += '</ul>';
      }

      html +=
        '<button type="button" class="compare-open-btn" data-compare-switch="' + esc(sp.id) + '">' +
        (isCurrent ? 'Continue Exploring ' : 'Open ') + esc(getSpecTabLabel(sp)) + ' <span aria-hidden="true">&rarr;</span>' +
        '</button>' +
        '</div>';
    }
    html += '</div>';
    dom.compareModalBody.innerHTML = html;
  }

  /* ========================================================================
     MAIN RENDER PIPELINE
     ======================================================================== */

  function renderAll() {
    var allPlates = getAllPlates();
    var specObj = getSpecById(state.specId);
    applySpecTheme(specObj);
    renderMetaAndHeader();
    renderFooter(specObj);

    /* Defensive pending-data screen if js/spec-data.js hasn't loaded yet */
    if (!allPlates.length) {
      renderIdentityStrip(specObj, 0, 0);
      dom.dataMissingState.hidden = false;
      dom.emptyState.hidden = true;
      dom.carouselWorkspace.hidden = true;
      dom.gridWorkspace.hidden = true;
      destroyStageAnnotations();
      return;
    }

    dom.dataMissingState.hidden = true;

    var specTotal = getPlatesForSpec(state.specId).length;
    var filtered = getFilteredPlates(state.specId, state.category, state.searchQuery);
    renderIdentityStrip(specObj, filtered.length, specTotal);

    if (!filtered.length) {
      dom.emptyState.hidden = false;
      dom.carouselWorkspace.hidden = true;
      dom.gridWorkspace.hidden = true;
      destroyStageAnnotations();

      var activeTrackLabel = getSpecTabLabel(specObj);
      dom.emptyStateCode.textContent = specTotal === 0
        ? '0 PLATES LOADED IN ' + activeTrackLabel.toUpperCase()
        : '0 MATCHING PLATES IN ' + activeTrackLabel.toUpperCase();
      dom.emptyStateTitle.textContent = specTotal === 0
        ? 'Plates for ' + activeTrackLabel + ' are not yet loaded'
        : 'No plates match your filters in ' + activeTrackLabel;
      dom.emptyStateDesc.textContent = specTotal === 0
        ? 'Switch to another loaded specification track or wait for this track catalog to finish loading.'
        : (state.searchQuery.trim()
          ? 'No matches for "' + state.searchQuery.trim() + '" in this specification track.'
          : 'No plates found in the selected category.');

      /* Smart Cross-Spec Match Hints across ALL other tracks (keeps tracks separated while guiding engineers!) */
      var otherSpecs = getOtherSpecs(state.specId);
      var trimmedQuery = state.searchQuery.trim();
      var crossHtml = '';
      if (trimmedQuery && otherSpecs.length) {
        for (var oi = 0; oi < otherSpecs.length; oi++) {
          var otherSp = otherSpecs[oi];
          var otherMatches = getFilteredPlates(otherSp.id, 'all', trimmedQuery);
          if (otherMatches.length) {
            var hintTheme = getSpecTheme(otherSp);
            crossHtml +=
              '<button type="button" class="tech-btn cross-spec-hint-btn"' +
              ' data-cross-spec-id="' + esc(otherSp.id) + '"' +
              ' style="--hint-accent:' + esc(hintTheme.color) + ';--hint-soft:' + esc(hintTheme.softBg) + ';--hint-border:' + esc(hintTheme.softBorder) + ';">' +
              '<span class="footer-switch-dot" style="background:' + esc(hintTheme.color) + ';" aria-hidden="true"></span>' +
              '<span>Found ' + esc(otherMatches.length) + ' ' + (otherMatches.length === 1 ? 'match' : 'matches') +
              ' in ' + esc(getSpecTabLabel(otherSp)) + ' \u2014 Switch Track \u2192</span>' +
              '</button>';
          }
        }
      }

      if (crossHtml) {
        dom.emptyCrossSpecList.innerHTML = crossHtml;
        dom.emptyCrossSpecList.hidden = false;
      } else {
        dom.emptyCrossSpecList.innerHTML = '';
        dom.emptyCrossSpecList.hidden = true;
      }

      if (state.lightboxOpen) closeLightbox();
      syncUrlParams();
      return;
    }

    dom.emptyState.hidden = true;
    var activePlate = getActivePlate(filtered);
    state.activePlateId = activePlate.id;

    if (state.browseMode === 'carousel') {
      dom.carouselWorkspace.hidden = false;
      dom.gridWorkspace.hidden = true;
      renderFilmstrip(filtered, activePlate);
      renderCarouselStage(filtered, activePlate, specObj);
    } else {
      dom.carouselWorkspace.hidden = true;
      dom.gridWorkspace.hidden = false;
      destroyStageAnnotations();
      renderCardGrid(filtered, activePlate, specObj);
    }

    if (state.lightboxOpen) {
      renderLightbox(filtered, activePlate, specObj);
    }

    syncUrlParams();
  }

  /* ========================================================================
     STATE MUTATION ACTIONS
     ======================================================================== */

  function selectSpec(specId, opts) {
    opts = opts || {};
    var specObj = getSpecById(specId);
    if (!specObj) return;
    if (state.specId !== specObj.id) {
      state.specId = specObj.id;
      state.category = 'all';
      if (!opts.keepSearch) {
        state.searchQuery = '';
      }
      state.activePlateId = opts.plateId || null;
      if (state.lightboxOpen) closeLightbox();
    } else if (opts.plateId) {
      state.activePlateId = opts.plateId;
    }
    renderAll();
  }

  function stepPlate(delta) {
    var filtered = getFilteredPlates(state.specId, state.category, state.searchQuery);
    if (filtered.length <= 1) return;
    var active = getActivePlate(filtered);
    var idx = filtered.indexOf(active);
    var nextIdx = (idx + delta + filtered.length) % filtered.length;
    state.activePlateId = filtered[nextIdx].id;
    renderAll();
  }

  function setLabelMode(mode) {
    if (!VALID_LABEL_MODES[mode]) return;
    state.labelMode = mode;
    syncLabelModeButtons(dom.stageLabelsControl);
    syncLabelModeButtons(dom.lightboxLabelsControl);
    if (stageAnnoCtl && typeof stageAnnoCtl.setMode === 'function') {
      stageAnnoCtl.setMode(mode);
    }
    if (lightboxAnnoCtl && typeof lightboxAnnoCtl.setMode === 'function') {
      lightboxAnnoCtl.setMode(mode);
    }
  }

  function jumpToPlate(targetId) {
    var target = getPlateById(targetId);
    if (!target) return;
    if (target.spec !== state.specId) {
      state.specId = target.spec;
      state.category = 'all';
      state.searchQuery = '';
    } else {
      /* Ensure target isn't hidden by active category or search filter */
      var curFiltered = getFilteredPlates(state.specId, state.category, state.searchQuery);
      var visible = false;
      for (var i = 0; i < curFiltered.length; i++) {
        if (curFiltered[i].id === target.id) {
          visible = true;
          break;
        }
      }
      if (!visible) {
        state.category = 'all';
        state.searchQuery = '';
      }
    }
    state.browseMode = 'carousel';
    state.activePlateId = target.id;
    renderAll();

    if (dom.activePlateStage && typeof dom.activePlateStage.scrollIntoView === 'function') {
      try {
        dom.activePlateStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (e) {
        dom.activePlateStage.scrollIntoView();
      }
    }
  }

  function resetFilters() {
    state.category = 'all';
    state.searchQuery = '';
    renderAll();
  }

  /* ========================================================================
     EVENT BINDING
     ======================================================================== */

  function bindPartChipEvents(chipsHostEl, isLightbox) {
    chipsHostEl.addEventListener('mouseover', function (ev) {
      var btn = ev.target.closest('.part-chip');
      if (!btn) return;
      var n = btn.getAttribute('data-part-n');
      var ctl = isLightbox ? lightboxAnnoCtl : stageAnnoCtl;
      var locked = isLightbox ? state.lightboxLockedPart : state.stageLockedPart;
      if (ctl) ctl.highlight(n);
      setChipHighlight(chipsHostEl, n, locked);
    });

    chipsHostEl.addEventListener('mouseout', function (ev) {
      var btn = ev.target.closest('.part-chip');
      if (!btn) return;
      var ctl = isLightbox ? lightboxAnnoCtl : stageAnnoCtl;
      var locked = isLightbox ? state.lightboxLockedPart : state.stageLockedPart;
      if (locked != null) {
        if (ctl) ctl.highlight(locked);
        setChipHighlight(chipsHostEl, locked, locked);
      } else {
        if (ctl) ctl.highlight(null);
        setChipHighlight(chipsHostEl, null, null);
      }
    });

    chipsHostEl.addEventListener('focusin', function (ev) {
      var btn = ev.target.closest('.part-chip');
      if (!btn) return;
      var n = btn.getAttribute('data-part-n');
      var ctl = isLightbox ? lightboxAnnoCtl : stageAnnoCtl;
      var locked = isLightbox ? state.lightboxLockedPart : state.stageLockedPart;
      if (ctl) ctl.highlight(n);
      setChipHighlight(chipsHostEl, n, locked);
    });

    chipsHostEl.addEventListener('focusout', function () {
      var ctl = isLightbox ? lightboxAnnoCtl : stageAnnoCtl;
      var locked = isLightbox ? state.lightboxLockedPart : state.stageLockedPart;
      if (ctl) ctl.highlight(locked);
      setChipHighlight(chipsHostEl, locked, locked);
    });

    chipsHostEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.part-chip');
      if (!btn) return;
      var n = btn.getAttribute('data-part-n');
      var ctl = isLightbox ? lightboxAnnoCtl : stageAnnoCtl;
      var currentLocked = isLightbox ? state.lightboxLockedPart : state.stageLockedPart;
      var nextLocked = (currentLocked != null && String(currentLocked) === String(n)) ? null : n;
      if (isLightbox) {
        state.lightboxLockedPart = nextLocked;
      } else {
        state.stageLockedPart = nextLocked;
      }
      if (ctl) ctl.highlight(nextLocked);
      setChipHighlight(chipsHostEl, nextLocked, nextLocked);
    });
  }

  function bindEvents() {
    /* Header: Spec Track Switcher */
    dom.specTrackSwitcher.addEventListener('click', function (ev) {
      var tab = ev.target.closest('.spec-tab[data-spec-id]');
      if (!tab) return;
      selectSpec(tab.getAttribute('data-spec-id'));
    });

    /* Header: Browse Mode Switch */
    var modeBtns = document.querySelectorAll('.mode-btn[data-browse-mode]');
    for (var i = 0; i < modeBtns.length; i++) {
      modeBtns[i].addEventListener('click', function (ev) {
        var mode = ev.currentTarget.getAttribute('data-browse-mode');
        if (!VALID_MODES[mode] || state.browseMode === mode) return;
        state.browseMode = mode;
        renderAll();
      });
    }

    /* Brand home link resets filters smoothly */
    dom.brandHomeLink.addEventListener('click', function (ev) {
      ev.preventDefault();
      state.browseMode = 'carousel';
      resetFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* Identity Strip: Category Pills */
    dom.categoryFilterPills.addEventListener('click', function (ev) {
      var pill = ev.target.closest('.cat-pill[data-category-id]');
      if (!pill) return;
      var catId = pill.getAttribute('data-category-id');
      if (state.category === catId) return;
      state.category = catId;
      renderAll();
    });

    /* Identity Strip: Live Search */
    dom.specSearchInput.addEventListener('input', function () {
      state.searchQuery = dom.specSearchInput.value;
      renderAll();
    });

    dom.searchClearBtn.addEventListener('click', function () {
      state.searchQuery = '';
      dom.specSearchInput.value = '';
      dom.specSearchInput.focus();
      renderAll();
    });

    dom.resetFiltersBtn.addEventListener('click', resetFilters);
    dom.emptyResetBtn.addEventListener('click', resetFilters);

    dom.emptyCrossSpecList.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-cross-spec-id]');
      if (!btn) return;
      var targetSpecId = btn.getAttribute('data-cross-spec-id');
      if (targetSpecId) {
        selectSpec(targetSpecId, { keepSearch: true });
      }
    });

    /* Filmstrip: Plate Selection & Horizontal Scroll */
    dom.filmstripTrack.addEventListener('click', function (ev) {
      var item = ev.target.closest('.filmstrip-item[data-plate-id]');
      if (!item) return;
      var pid = item.getAttribute('data-plate-id');
      if (state.activePlateId === pid) return;
      state.activePlateId = pid;
      renderAll();
    });

    dom.filmstripTrack.addEventListener('scroll', updateFilmstripScrollButtons);
    window.addEventListener('resize', updateFilmstripScrollButtons);

    dom.filmstripPrev.addEventListener('click', function () {
      dom.filmstripTrack.scrollBy({ left: -260, behavior: 'smooth' });
    });

    dom.filmstripNext.addEventListener('click', function () {
      dom.filmstripTrack.scrollBy({ left: 260, behavior: 'smooth' });
    });

    /* Stage: Prev / Next Plate Stepper */
    dom.stagePrevBtn.addEventListener('click', function () { stepPlate(-1); });
    dom.stageNextBtn.addEventListener('click', function () { stepPlate(1); });

    /* Stage & Lightbox: Label Mode Toggles */
    function onLabelToggleClick(ev) {
      var btn = ev.target.closest('[data-label-mode]');
      if (!btn) return;
      setLabelMode(btn.getAttribute('data-label-mode'));
    }
    dom.stageLabelsControl.addEventListener('click', onLabelToggleClick);
    dom.lightboxLabelsControl.addEventListener('click', onLabelToggleClick);

    /* Stage & Lightbox: Interactive Labeled Parts Chips */
    bindPartChipEvents(dom.stagePartsChips, false);
    bindPartChipEvents(dom.lightboxPartsChips, true);

    /* Stage: Fullscreen Expand */
    dom.stageExpandBtn.addEventListener('click', openLightbox);

    /* Datasheet 3-Tab Switcher */
    dom.datasheetTabs.addEventListener('click', function (ev) {
      var tab = ev.target.closest('.ds-tab[data-ds-tab]');
      if (!tab) return;
      var tabId = tab.getAttribute('data-ds-tab');
      if (!VALID_TABS[tabId] || state.activeTab === tabId) return;
      state.activeTab = tabId;
      syncDatasheetTabs();
      syncUrlParams();
    });

    /* Tab 3: Clickable Related Spec Plates (including cross-spec jumps!) */
    dom.dsPanelComponents.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-jump-plate]');
      if (!btn) return;
      jumpToPlate(btn.getAttribute('data-jump-plate'));
    });

    /* Card Grid: Click or Enter to inspect in Carousel */
    dom.cardGridContainer.addEventListener('click', function (ev) {
      var card = ev.target.closest('.plate-card[data-grid-plate-id]');
      if (!card) return;
      state.activePlateId = card.getAttribute('data-grid-plate-id');
      state.browseMode = 'carousel';
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    dom.cardGridContainer.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      var card = ev.target.closest('.plate-card[data-grid-plate-id]');
      if (!card) return;
      ev.preventDefault();
      state.activePlateId = card.getAttribute('data-grid-plate-id');
      state.browseMode = 'carousel';
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* Lightbox Modal Controls */
    dom.lightboxPrevBtn.addEventListener('click', function () { stepPlate(-1); });
    dom.lightboxNextBtn.addEventListener('click', function () { stepPlate(1); });
    dom.lightboxCloseBtn.addEventListener('click', closeLightbox);
    dom.lightboxBackdrop.addEventListener('click', closeLightbox);

    /* Footer Quick Track Switch & Compare Modal */
    dom.footerSwitchGroup.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.footer-switch-btn[data-target-spec]');
      if (!btn) return;
      var targetSpec = btn.getAttribute('data-target-spec');
      if (targetSpec) {
        selectSpec(targetSpec);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    dom.openCompareBtn.addEventListener('click', openCompareModal);
    dom.compareCloseBtn.addEventListener('click', closeCompareModal);
    dom.compareBackdrop.addEventListener('click', closeCompareModal);

    dom.compareModalBody.addEventListener('click', function (ev) {
      var plateBtn = ev.target.closest('[data-compare-plate]');
      if (plateBtn) {
        var plateId = plateBtn.getAttribute('data-compare-plate');
        closeCompareModal();
        jumpToPlate(plateId);
        return;
      }
      var btn = ev.target.closest('[data-compare-switch]');
      if (!btn) return;
      var targetSpec = btn.getAttribute('data-compare-switch');
      closeCompareModal();
      selectSpec(targetSpec);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* Global Keyboard Shortcuts */
    document.addEventListener('keydown', function (ev) {
      var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toUpperCase() : '';
      var isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (ev.key === 'Escape') {
        if (state.lightboxOpen) {
          ev.preventDefault();
          closeLightbox();
          return;
        }
        if (state.compareOpen) {
          ev.preventDefault();
          closeCompareModal();
          return;
        }
        if (isTyping && ev.target === dom.specSearchInput) {
          if (state.searchQuery) {
            state.searchQuery = '';
            dom.specSearchInput.value = '';
            renderAll();
          } else {
            dom.specSearchInput.blur();
          }
        }
        return;
      }

      if (isTyping) return;

      if (ev.key === '/' && !state.lightboxOpen && !state.compareOpen) {
        ev.preventDefault();
        dom.specSearchInput.focus();
        dom.specSearchInput.select();
        return;
      }

      if (state.compareOpen) return;

      if (state.lightboxOpen || state.browseMode === 'carousel') {
        if (ev.key === 'ArrowLeft') {
          ev.preventDefault();
          stepPlate(-1);
        } else if (ev.key === 'ArrowRight') {
          ev.preventDefault();
          stepPlate(1);
        }
      }
    });

    /* Browser History Back/Forward Sync */
    window.addEventListener('popstate', function () {
      readQueryParams();
      renderAll();
    });
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */

  function cacheDom() {
    dom.brandHomeLink = $('brand-home-link');
    dom.brandTitle = $('brand-title');
    dom.brandSubtitle = $('brand-subtitle');
    dom.specTrackSwitcher = $('spec-track-switcher');

    dom.specIdentityStrip = $('spec-identity-strip');
    dom.specOfficialName = $('spec-official-name');
    dom.specVersionBadge = $('spec-version-badge');
    dom.specRatifiedBadge = $('spec-ratified-badge');
    dom.specOrgBadge = $('spec-org-badge');
    dom.nvmeEssdCta = $('nvme-essd-cta');
    dom.specSourceRef = $('spec-source-ref');
    dom.ocpSystemCta = $('ocp-system-cta');
    dom.categoryFilterPills = $('category-filter-pills');
    dom.specSearchInput = $('spec-search-input');
    dom.searchClearBtn = $('search-clear-btn');
    dom.searchKbd = $('search-kbd');
    dom.resultCounter = $('result-counter');
    dom.resetFiltersBtn = $('reset-filters-btn');

    dom.dataMissingState = $('data-missing-state');
    dom.emptyState = $('empty-state');
    dom.emptyStateCode = $('empty-state-code');
    dom.emptyStateTitle = $('empty-state-title');
    dom.emptyStateDesc = $('empty-state-desc');
    dom.emptyResetBtn = $('empty-reset-btn');
    dom.emptyCrossSpecList = $('empty-cross-spec-list');

    dom.carouselWorkspace = $('carousel-workspace');
    dom.filmstripPrev = $('filmstrip-prev');
    dom.filmstripTrack = $('filmstrip-track');
    dom.filmstripNext = $('filmstrip-next');
    dom.activePlateStage = $('active-plate-stage');
    dom.stageBadges = $('stage-badges');
    dom.stageTitle = $('stage-title');
    dom.stageSubtitle = $('stage-subtitle');
    dom.stagePrevBtn = $('stage-prev-btn');
    dom.stageCounter = $('stage-counter');
    dom.stageNextBtn = $('stage-next-btn');
    dom.stageAcronymTag = $('stage-acronym-tag');
    dom.stageLabelsControl = $('stage-labels-control');
    dom.stageExpandBtn = $('stage-expand-btn');
    dom.stageArtHost = $('stage-art-host');
    dom.stageArtImg = $('stage-art-img');
    dom.stageArtFallback = $('stage-art-fallback');
    dom.placeholderCode = $('placeholder-code');
    dom.placeholderTitle = $('placeholder-title');
    dom.placeholderDesc = $('placeholder-desc');
    dom.stagePartsStrip = $('stage-parts-strip');
    dom.stagePartsChips = $('stage-parts-chips');

    dom.datasheetTabs = $('datasheet-tabs');
    dom.dsLayoutCount = $('ds-layout-count');
    dom.dsCompCount = $('ds-comp-count');
    dom.dsPanelOverview = $('ds-panel-overview');
    dom.dsPanelLayout = $('ds-panel-layout');
    dom.dsPanelComponents = $('ds-panel-components');

    dom.gridWorkspace = $('grid-workspace');
    dom.cardGridContainer = $('card-grid-container');

    dom.lightboxModal = $('lightbox-modal');
    dom.lightboxBackdrop = $('lightbox-backdrop');
    dom.lightboxSheet = $('lightbox-sheet');
    dom.lightboxBadges = $('lightbox-badges');
    dom.lightboxTitle = $('lightbox-title');
    dom.lightboxSubtitle = $('lightbox-subtitle');
    dom.lightboxPrevBtn = $('lightbox-prev-btn');
    dom.lightboxCounter = $('lightbox-counter');
    dom.lightboxNextBtn = $('lightbox-next-btn');
    dom.lightboxCloseBtn = $('lightbox-close-btn');
    dom.lightboxAcronymTag = $('lightbox-acronym-tag');
    dom.lightboxLabelsControl = $('lightbox-labels-control');
    dom.lightboxArtHost = $('lightbox-art-host');
    dom.lightboxArtImg = $('lightbox-art-img');
    dom.lightboxArtFallback = $('lightbox-art-fallback');
    dom.lightboxFallbackTitle = $('lightbox-fallback-title');
    dom.lightboxPartsStrip = $('lightbox-parts-strip');
    dom.lightboxPartsChips = $('lightbox-parts-chips');

    dom.compareModal = $('compare-modal');
    dom.compareBackdrop = $('compare-backdrop');
    dom.compareSheet = $('compare-sheet');
    dom.compareCloseBtn = $('compare-close-btn');
    dom.compareModalBody = $('compare-modal-body');

    dom.footerEdition = $('footer-edition');
    dom.footerSwitchGroup = $('footer-switch-group');
    dom.openCompareBtn = $('open-compare-btn');
  }

  function init() {
    cacheDom();
    readQueryParams();
    bindEvents();
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
