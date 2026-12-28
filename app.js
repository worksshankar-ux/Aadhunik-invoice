/**
 * Invoice & Quotation Builder — Application Logic
 * Pure vanilla JavaScript with localStorage persistence & crisp A4 print.
 */

(function () {
  'use strict';

  const DATA = window.CATALOG_DATA;
  const STORAGE_DRAFT_KEY = 'mrc_invoice_current_draft_v1';
  const STORAGE_SAVED_KEY = 'mrc_invoice_saved_bills_v1';
  const STORAGE_SHEETS_KEY = 'mrc_invoice_sheets_cfg_v1';

  const $ = (id) => document.getElementById(id);

  // ---------- Helpers ----------
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMoney(num) {
    const n = Number(num) || 0;
    return n.toFixed(2);
  }

  function formatDisplayDate(iso) {
    if (!iso) return '';
    const parts = iso.split('-');
    if (parts.length !== 3) return iso;
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }

  function uid() {
    return 'row_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  }

  function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getVendorRate(item, vendorId) {
    if (item.rates && item.rates[vendorId]) return { ...item.rates[vendorId], exact: true };
    if (item.rates && item.rates.aadhunik) return { ...item.rates.aadhunik, exact: false };
    const firstKey = Object.keys(item.rates || {})[0];
    if (firstKey) return { ...item.rates[firstKey], exact: false };
    return { price: 0, discount: 0, gstLabel: '-', exact: false };
  }

  function numberToIndianWords(amount) {
    const rounded = Math.round((Number(amount) || 0) * 100) / 100;
    const rupees = Math.floor(rounded);
    const paise = Math.round((rounded - rupees) * 100);

    if (rupees === 0 && paise === 0) return 'Rupees Zero Only';

    const ones = [
      '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
      'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
      'Seventeen', 'Eighteen', 'Nineteen'
    ];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    function twoDigits(n) {
      if (n < 20) return ones[n];
      return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + ones[n % 10] : '');
    }

    function convert(n) {
      let str = '';
      const crore = Math.floor(n / 10000000);
      n %= 10000000;
      const lakh = Math.floor(n / 100000);
      n %= 100000;
      const thousand = Math.floor(n / 1000);
      n %= 1000;
      const hundred = Math.floor(n / 100);
      n %= 100;

      if (crore) str += twoDigits(crore) + ' Crore ';
      if (lakh) str += twoDigits(lakh) + ' Lakh ';
      if (thousand) str += twoDigits(thousand) + ' Thousand ';
      if (hundred) str += ones[hundred] + ' Hundred ';
      if (n) str += (str ? 'and ' : '') + twoDigits(n) + ' ';
      return str.trim();
    }

    let result = 'Rupees ' + (rupees ? convert(rupees) : 'Zero');
    if (paise > 0) {
      result += ' and ' + twoDigits(paise) + ' Paise';
    }
    return result + ' Only';
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  // ---------- Calculation ----------
  function computeLine(item) {
    const price = Math.max(0, Number(item.price) || 0);
    const qty = Math.max(0, Number(item.qty) || 0);
    const discountPct = Math.min(100, Math.max(0, Number(item.discount) || 0));
    const base = price * qty;
    const discountAmt = base * (discountPct / 100);
    const taxable = base - discountAmt;

    // Parse GST field:
    //   - Numeric (e.g. "18" or "18%") -> EXTRA GST added on top of taxable amount
    //   - Text (e.g. "18% Incl.", "Included", "-") -> NO extra GST added
    const rawGst = String(item.gst ?? '-').trim();
    const numericMatch = rawGst.match(/^\d+(\.\d+)?%?$/);
    let gstPct = 0;
    let gstAmt = 0;
    if (numericMatch) {
      gstPct = parseFloat(rawGst);
      gstAmt = Math.round(taxable * (gstPct / 100) * 100) / 100;
    }

    const rowTaxable = Math.round(taxable * 100) / 100;
    const total = Math.round((rowTaxable + gstAmt) * 100) / 100;
    return { base, discountAmt, taxable: rowTaxable, gstPct, gstAmt, total };
  }

  function computeTotals(items, autoRoundOff) {
    let subTotalBase = 0;
    let totalDiscount = 0;
    let totalTaxable = 0;
    let totalGst = 0;
    let rawGrand = 0;

    items.forEach((it) => {
      const c = computeLine(it);
      subTotalBase += c.base;
      totalDiscount += c.discountAmt;
      totalTaxable += c.taxable;
      totalGst += c.gstAmt;
      rawGrand += c.total;
    });

    totalTaxable = Math.round(totalTaxable * 100) / 100;
    totalGst = Math.round(totalGst * 100) / 100;
    rawGrand = Math.round((totalTaxable + totalGst) * 100) / 100;
    let roundOff = 0;
    let finalGrand = rawGrand;

    if (autoRoundOff) {
      const frac = Math.round((rawGrand - Math.floor(rawGrand)) * 100) / 100;
      // Match PDF billing style (p.9 & p.10): .50 rounds down with (-) 0.50
      finalGrand = frac > 0.5 ? Math.ceil(rawGrand) : Math.floor(rawGrand);
      roundOff = Math.round((finalGrand - rawGrand) * 100) / 100;
    }

    return {
      subTotalBase: Math.round(subTotalBase * 100) / 100,
      totalDiscount: Math.round(totalDiscount * 100) / 100,
      totalTaxable,
      totalGst,
      rawGrand,
      roundOff,
      finalGrand
    };
  }

  // ---------- Default State ----------
  function buildStateFromPreset(presetId) {
    const preset = DATA.presets.find((p) => p.id === presetId) || DATA.presets[0];
    const vendor = DATA.vendors[preset.vendorId] || DATA.vendors.aadhunik;

    const lineItems = preset.itemIds
      .map((id) => DATA.items.find((it) => it.id === id))
      .filter(Boolean)
      .map((it) => {
        const rate = getVendorRate(it, vendor.id);
        return {
          rowId: uid(),
          catalogId: it.id,
          name: it.name,
          unit: it.unit,
          medium: it.medium,
          price: rate.price,
          qty: it.defaultQty,
          discount: rate.discount,
          gst: rate.gstLabel || '-'
        };
      });

    return {
      vendorId: vendor.id,
      docType: 'INVOICE',
      docNoLabel: 'Invoice No',
      docNo: preset.docNo,
      date: preset.date || getTodayISO(),
      customerName: preset.customerName,
      customerAddress: preset.customerAddress,
      greeting: preset.greeting,
      note: vendor.defaultNote,
      terms: vendor.defaultTerms.join('\n'),
      columns: {
        medium: !!preset.columns.medium,
        discount: !!preset.columns.discount,
        gst: !!preset.columns.gst
      },
      autoRoundOff: preset.autoRoundOff !== false,
      showWords: true,
      showSubTotal: false,
      items: lineItems
    };
  }

  function loadInitialState() {
    try {
      const saved = localStorage.getItem(STORAGE_DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.items) && DATA.vendors[parsed.vendorId]) {
          return parsed;
        }
      }
    } catch (_) {
      // ignore corrupted storage
    }
    // Start with the 3D/2D Map Books preset (p.10) showing round-off & discount cleanly
    return buildStateFromPreset('preset-3d-map');
  }

  let state = loadInitialState();
  let activeCategory = 'All';
  let searchQuery = '';
  let previewZoomMode = 'fit'; // 'fit' | 'manual'
  let manualZoom = 1;

  function updateSheetScale() {
    const scrollEl = $('sheetScroll');
    const stageEl = $('sheetScaleStage');
    const innerEl = $('sheetScaleInner');
    const sheetEl = $('invoiceSheet');
    if (!scrollEl || !stageEl || !innerEl || !sheetEl) return;

    // Reset transform to measure true natural A4 size (210mm x 297mm+)
    const naturalW = sheetEl.offsetWidth || 794;
    const naturalH = sheetEl.scrollHeight || sheetEl.offsetHeight || 1123;
    const availW = scrollEl.clientWidth;

    // When preview panel is hidden (e.g. mobile Edit tab), skip shrinking to 0
    if (availW <= 0) return;

    let scale = 1;
    if (previewZoomMode === 'fit') {
      scale = Math.min(1, availW / naturalW);
      scale = Math.max(0.28, scale);
    } else {
      scale = manualZoom;
    }

    innerEl.style.width = naturalW + 'px';
    innerEl.style.transform = `scale(${scale.toFixed(4)})`;
    stageEl.style.width = Math.round(naturalW * scale) + 'px';
    stageEl.style.height = Math.round(naturalH * scale) + 'px';

    const label = $('zoomLabel');
    if (label) label.textContent = Math.round(scale * 100) + '%';
    const fitBtn = $('btnZoomFit');
    const fullBtn = $('btnZoomFull');
    if (fitBtn) fitBtn.classList.toggle('active', previewZoomMode === 'fit');
    if (fullBtn) fullBtn.classList.toggle('active', previewZoomMode === 'manual' && Math.abs(manualZoom - 1) < 0.01);
  }

  function persistDraft() {
    try {
      localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore quota errors
    }
  }

  // ---------- Populate Static Dropdowns ----------
  function populateSelects() {
    const vendorSel = $('vendorSelect');
    vendorSel.innerHTML = Object.values(DATA.vendors)
      .map((v) => `<option value="${escapeHtml(v.id)}">${escapeHtml(v.name)}</option>`)
      .join('');

    const presetSel = $('presetSelect');
    presetSel.innerHTML = DATA.presets
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.label)}</option>`)
      .join('');

    const pills = $('categoryPills');
    pills.innerHTML = DATA.categories
      .map(
        (cat) =>
          `<button type="button" class="cat-pill ${cat === activeCategory ? 'active' : ''}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join('');
  }

  // ---------- Sync State -> Left Form Controls ----------
  function syncFormControls() {
    $('vendorSelect').value = state.vendorId;
    $('docType').value = state.docType;
    $('docNoLabel').value = state.docNoLabel;
    $('docNo').value = state.docNo;
    $('docDate').value = state.date;
    $('customerName').value = state.customerName;
    $('customerAddress').value = state.customerAddress;
    $('greetingLine').value = state.greeting;
    $('noteText').value = state.note;
    $('termsText').value = state.terms;
    $('toggleMedium').checked = !!state.columns.medium;
    $('toggleDiscount').checked = !!state.columns.discount;
    $('toggleGst').checked = !!state.columns.gst;
    $('toggleRoundOff').checked = !!state.autoRoundOff;
    $('toggleWords').checked = !!state.showWords;
    $('toggleSubTotal').checked = !!state.showSubTotal;
  }

  // ---------- Catalogue Rendering ----------
  function getFilteredCatalog() {
    const q = searchQuery.trim().toLowerCase();
    return DATA.items.filter((it) => {
      const catOk = activeCategory === 'All' || it.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        it.name.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q) ||
        (it.medium && it.medium.toLowerCase().includes(q))
      );
    });
  }

  function renderCatalog() {
    const list = getFilteredCatalog();
    const heading = $('catalogHeading');
    if (heading) heading.textContent = `Catalogue Items (${DATA.items.length})`;
    $('catalogCount').textContent = `${list.length} item${list.length === 1 ? '' : 's'}`;

    const container = $('catalogList');
    if (!list.length) {
      container.innerHTML = `<div class="saved-empty">Koi item match nahi hua. Custom Item form se add kar sakte hain.</div>`;
      return;
    }

    container.innerHTML = list
      .map((it) => {
        const rate = getVendorRate(it, state.vendorId);
        const discTag = rate.discount > 0 ? `<span class="meta-tag meta-tag-disc">${rate.discount}% off</span>` : '';
        const medTag = it.medium ? `<span class="meta-tag">${escapeHtml(it.medium)}</span>` : '';
        const altTag = !rate.exact ? `<span class="meta-tag meta-tag-alt" title="Using Aadhunik Creators reference rate">Std rate</span>` : '';
        const gstRaw = String(rate.gstLabel || '-').trim();
        let gstTag = '';
        if (gstRaw && gstRaw !== '-') {
          const isExtra = /^\d+(\.\d+)?%?$/.test(gstRaw);
          if (isExtra) {
            gstTag = `<span class="meta-tag meta-tag-gst-extra">+${escapeHtml(gstRaw.replace(/%$/, ''))}% GST</span>`;
          } else {
            gstTag = `<span class="meta-tag meta-tag-gst-incl">${escapeHtml(gstRaw)}</span>`;
          }
        }
        const priceHtml = it.rateMissing
          ? `<span class="meta-tag meta-tag-tbd">Rate TBD</span>`
          : `<strong>₹${formatMoney(rate.price)}</strong>`;

        return `
          <div class="catalog-item">
            <div class="catalog-item-info">
              <div class="catalog-item-name">${escapeHtml(it.name)}</div>
              <div class="catalog-item-meta">
                ${priceHtml}
                ${medTag}${discTag}${gstTag}${altTag}
              </div>
            </div>
            <button type="button" class="catalog-add-btn" data-add-id="${escapeHtml(it.id)}">+ Add</button>
          </div>
        `;
      })
      .join('');
  }

  function addCatalogItem(itemId, silent) {
    const it = DATA.items.find((x) => x.id === itemId);
    if (!it) return;
    const rate = getVendorRate(it, state.vendorId);

    // If same catalog item already exists in bill, increment qty cleanly
    const existing = state.items.find((row) => row.catalogId === it.id);
    if (existing) {
      existing.qty = (Number(existing.qty) || 0) + 1;
      if (!silent) showToast(`Qty increased: ${it.name}`);
    } else {
      state.items.push({
        rowId: uid(),
        catalogId: it.id,
        name: it.name,
        unit: it.unit,
        medium: it.medium,
        price: rate.price,
        qty: it.defaultQty || 1,
        discount: rate.discount,
        gst: rate.gstLabel || '-'
      });
      if (it.medium) state.columns.medium = true;
      if (rate.discount > 0) state.columns.discount = true;
      if (rate.gstLabel && rate.gstLabel !== '-') state.columns.gst = true;
      syncFormControls();
      if (!silent) showToast(`Added: ${it.name}`);
    }

    persistDraft();
    renderInvoice();
  }

  // ---------- Saved Bills History ----------
  function getSavedBills() {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function setSavedBills(arr) {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(arr));
    } catch (_) {
      // ignore
    }
  }

  // ---------- Google Sheets Cloud Sync ----------
  function loadSheetsConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_SHEETS_KEY);
      if (raw) {
        const cfg = JSON.parse(raw);
        return {
          url: String(cfg.url || '').trim(),
          pin: String(cfg.pin || '').trim(),
          autoSync: cfg.autoSync !== false
        };
      }
    } catch (_) {
      // ignore
    }
    return { url: '', pin: '', autoSync: true };
  }

  let sheetsCfg = loadSheetsConfig();

  function saveSheetsConfig() {
    try {
      localStorage.setItem(STORAGE_SHEETS_KEY, JSON.stringify(sheetsCfg));
    } catch (_) {
      // ignore
    }
  }

  function setSheetsStatus(msg, mode) {
    const el = $('sheetsStatus');
    const badge = $('sheetsBadge');
    if (el) {
      el.textContent = msg;
      el.classList.remove('ok', 'err');
      if (mode === 'ok') el.classList.add('ok');
      if (mode === 'err') el.classList.add('err');
    }
    if (badge) {
      badge.classList.remove('connected', 'error');
      if (mode === 'ok') {
        badge.textContent = 'Connected';
        badge.classList.add('connected');
      } else if (mode === 'err') {
        badge.textContent = 'Error';
        badge.classList.add('error');
      } else if (sheetsCfg.url && sheetsCfg.pin) {
        badge.textContent = 'Ready';
        badge.classList.add('connected');
      } else {
        badge.textContent = 'Off';
      }
    }
  }

  function syncSheetsControls() {
    if ($('sheetsUrl')) $('sheetsUrl').value = sheetsCfg.url;
    if ($('sheetsPin')) $('sheetsPin').value = sheetsCfg.pin;
    if ($('sheetsAutoSync')) $('sheetsAutoSync').checked = !!sheetsCfg.autoSync;
    if (sheetsCfg.url && sheetsCfg.pin) {
      setSheetsStatus('Ready to sync with Google Sheets.', '');
    }
  }

  function readSheetsInputs() {
    sheetsCfg.url = ($('sheetsUrl').value || '').trim();
    sheetsCfg.pin = ($('sheetsPin').value || '').trim();
    sheetsCfg.autoSync = $('sheetsAutoSync').checked;
    saveSheetsConfig();
  }

  function hasValidSheetsCfg() {
    return /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec(\?.*)?$/.test(sheetsCfg.url) && sheetsCfg.pin.length > 0;
  }

  async function sheetsGet(action) {
    const sep = sheetsCfg.url.includes('?') ? '&' : '?';
    const url = `${sheetsCfg.url}${sep}action=${encodeURIComponent(action)}&pin=${encodeURIComponent(sheetsCfg.pin)}`;
    const res = await fetch(url, { method: 'GET', redirect: 'follow' });
    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (_) {
      throw new Error('Invalid response. Deploy settings mein "Anyone" check karein.');
    }
    if (!data.ok) throw new Error(data.error || 'Request failed');
    return data;
  }

  async function sheetsPost(payload) {
    // Use text/plain to avoid CORS preflight OPTIONS on Google Apps Script
    const res = await fetch(sheetsCfg.url, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...payload, pin: sheetsCfg.pin })
    });
    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (_) {
      throw new Error('Invalid response. Deploy settings mein "Anyone" check karein.');
    }
    if (!data.ok) throw new Error(data.error || 'Save failed');
    return data;
  }

  async function pushBillToSheet(bill) {
    if (!hasValidSheetsCfg()) return false;
    const vendor = DATA.vendors[bill.snapshot.vendorId] || DATA.vendors.aadhunik;
    const totals = computeTotals(bill.snapshot.items, bill.snapshot.autoRoundOff);
    const customerShort = (bill.snapshot.customerAddress.split('\n')[1] || bill.snapshot.customerName || 'Customer')
      .replace(/,$/, '')
      .trim();

    await sheetsPost({
      action: 'save',
      firmName: vendor.name,
      customerShort,
      totalAmount: totals.finalGrand,
      bill
    });
    return true;
  }

  async function pullBillsFromSheet(silent) {
    if (!hasValidSheetsCfg()) {
      if (!silent) setSheetsStatus('Valid Google Apps Script URL aur Secret PIN daalein.', 'err');
      return;
    }
    try {
      if (!silent) setSheetsStatus('Google Sheet se bills load ho rahe hain...', '');
      const data = await sheetsGet('list');
      const remoteBills = Array.isArray(data.bills) ? data.bills : [];

      // Merge remote & local bills by id (keep newest)
      const byId = new Map();
      getSavedBills().forEach((b) => byId.set(b.id, b));
      remoteBills.forEach((rb) => {
        rb.synced = true;
        byId.set(rb.id, rb);
      });

      const merged = Array.from(byId.values())
        .sort((a, b) => String(b.savedAt || '').localeCompare(String(a.savedAt || '')))
        .slice(0, 100);

      setSavedBills(merged);
      renderSavedBills();
      setSheetsStatus(`Synced! Google Sheet mein ${remoteBills.length} bill${remoteBills.length === 1 ? '' : 's'} mile.`, 'ok');
      if (!silent) showToast(`Loaded ${remoteBills.length} bills from Google Sheet`);
    } catch (err) {
      setSheetsStatus('Sync error: ' + err.message, 'err');
      if (!silent) showToast('Sheet sync failed');
    }
  }

  function renderSavedBills() {
    const bills = getSavedBills();
    $('savedCount').textContent = `${bills.length} saved`;
    const container = $('savedList');
    if (!bills.length) {
      container.innerHTML = `<div class="saved-empty">Abhi koi bill save nahi hai. Upar "Save" button dabayein.</div>`;
      return;
    }

    container.innerHTML = bills
      .map((b) => {
        const totals = computeTotals(b.snapshot.items, b.snapshot.autoRoundOff);
        const cloudTag = b.synced ? `<span class="cloud-tag" title="Saved in Google Sheet">Sheet</span>` : '';
        return `
          <div class="saved-item">
            <div class="saved-item-main" data-load-saved="${escapeHtml(b.id)}">
              <div class="saved-item-title">${escapeHtml(b.label)}${cloudTag}</div>
              <div class="saved-item-sub">${escapeHtml(formatDisplayDate(b.snapshot.date))} · ${b.snapshot.items.length} items · ₹${formatMoney(totals.finalGrand)}</div>
            </div>
            <button type="button" class="icon-btn-del" data-del-saved="${escapeHtml(b.id)}" title="Delete saved bill">✕</button>
          </div>
        `;
      })
      .join('');
  }

  // ---------- Invoice Preview Renderer ----------
  function buildHeaderHtml(vendor) {
    const formattedDate = formatDisplayDate(state.date);
    const titleBar = `
      <div class="inv-title-bar">
        <div class="inv-title-left">${escapeHtml(state.docNoLabel)} : ${escapeHtml(state.docNo || '____')}</div>
        <div class="inv-title-center">${escapeHtml(state.docType)}</div>
        <div class="inv-title-right">Dated : ${escapeHtml(formattedDate || '__________')}</div>
      </div>
    `;

    if (vendor.layout === 'boxed-split') {
      const emailsHtml = vendor.email
        ? `<div class="inv-email-row"><span>E-mail :</span><div>${vendor.email
            .split(',')
            .map((e) => `<span class="email-link">${escapeHtml(e.trim())}</span>`)
            .join('<br />')}</div></div>`
        : '';

      return `
        <div class="inv-header-split">
          <div class="inv-seller-box">
            ${vendor.gstn ? `<div class="inv-gstn-line">GSTN : ${escapeHtml(vendor.gstn)}</div>` : ''}
            <div class="inv-firm-name-big">${escapeHtml(vendor.name)}</div>
            <div class="inv-seller-details">
              <div>${vendor.addressLines.map((l) => escapeHtml(l)).join('<br />')}</div>
              ${emailsHtml}
              ${vendor.phone ? `<div>MOBILE : ${escapeHtml(vendor.phone)}</div>` : ''}
            </div>
          </div>
          <div class="inv-buyer-box">
            <div class="inv-buyer-row">
              <span class="inv-buyer-label">M/S :</span>
              <span>${escapeHtml(state.customerName)}</span>
            </div>
            <div class="inv-buyer-row">
              <span class="inv-buyer-label">Address :</span>
              <span class="inv-buyer-addr">${escapeHtml(state.customerAddress)}</span>
            </div>
          </div>
        </div>
        ${titleBar}
      `;
    }

    // Centered header (DesignArt, Agrawal, Khukhrain)
    const metaStripClass = vendor.phone ? 'inv-meta-strip' : 'inv-meta-strip single-center';
    return `
      <div class="inv-header-centered">
        <div class="inv-centered-name">${escapeHtml(vendor.name)}</div>
        ${vendor.tagline ? `<div class="inv-tagline">${escapeHtml(vendor.tagline)}</div>` : ''}
        <div class="inv-centered-address">${vendor.addressLines.map((l) => escapeHtml(l)).join('<br />')}</div>
        <div class="${metaStripClass}">
          ${vendor.gstn ? `<span>GSTIN : ${escapeHtml(vendor.gstn)}</span>` : ''}
          ${vendor.phone ? `<span>Contact : ${escapeHtml(vendor.phone)}</span>` : ''}
        </div>
      </div>
      ${titleBar}
      <div class="inv-buyer-below">
        <div><strong>To :</strong> ${escapeHtml(state.customerName)}</div>
        <div class="inv-buyer-inline">${escapeHtml(state.customerAddress)}</div>
      </div>
    `;
  }

  function renderInvoice() {
    const vendor = DATA.vendors[state.vendorId] || DATA.vendors.aadhunik;
    const sheet = $('invoiceSheet');
    sheet.className = `invoice-sheet layout-${vendor.layout}`;

    const showMedium = !!state.columns.medium;
    const showDiscount = !!state.columns.discount;
    const showGst = !!state.columns.gst;

    const totalCols = 6 + (showMedium ? 1 : 0) + (showDiscount ? 1 : 0) + (showGst ? 1 : 0);
    const totals = computeTotals(state.items, state.autoRoundOff);

    const rowsHtml = state.items.length
      ? state.items
          .map((item, idx) => {
            const c = computeLine(item);
            const qtyDisplay = Number(item.qty) < 10 && Number.isInteger(Number(item.qty))
              ? String(item.qty).padStart(2, '0')
              : String(item.qty);

            return `
              <tr data-row-id="${escapeHtml(item.rowId)}">
                <td class="col-sn">${idx + 1}</td>
                <td>
                  <input class="cell-edit screen-only-input" type="text" data-field="name" value="${escapeHtml(item.name)}" aria-label="Item name" />
                  <span class="cell-print-text">${escapeHtml(item.name)}</span>
                </td>
                <td class="col-unit">
                  <input class="cell-edit center" type="text" data-field="unit" value="${escapeHtml(item.unit)}" aria-label="Unit" />
                </td>
                <td class="col-price">
                  <input class="cell-edit right" type="number" min="0" step="0.01" data-field="price" value="${escapeHtml(item.price)}" aria-label="Price" />
                </td>
                <td class="col-qty">
                  <input class="cell-edit center" type="number" min="0" step="1" data-field="qty" value="${escapeHtml(item.qty)}" title="Qty: ${escapeHtml(qtyDisplay)}" aria-label="Quantity" />
                </td>
                ${
                  showMedium
                    ? `<td class="col-medium"><input class="cell-edit center" type="text" data-field="medium" value="${escapeHtml(item.medium || '')}" aria-label="Medium" /></td>`
                    : ''
                }
                ${
                  showDiscount
                    ? `<td class="col-disc"><input class="cell-edit center" type="number" min="0" max="100" step="0.1" data-field="discount" value="${escapeHtml(item.discount ?? 0)}" aria-label="Discount percent" /></td>`
                    : ''
                }
                ${
                  showGst
                    ? `<td class="col-gst"><input class="cell-edit center" type="text" data-field="gst" value="${escapeHtml(item.gst ?? '-')}" aria-label="GST" /></td>`
                    : ''
                }
                <td class="col-total num">${formatMoney(c.taxable)}</td>
                <td class="col-act no-print">
                  <div class="row-actions">
                    <button type="button" class="row-btn" data-action="up" title="Move up" ${idx === 0 ? 'disabled' : ''}>↑</button>
                    <button type="button" class="row-btn" data-action="down" title="Move down" ${idx === state.items.length - 1 ? 'disabled' : ''}>↓</button>
                    <button type="button" class="row-btn del" data-action="delete" title="Remove row">✕</button>
                  </div>
                </td>
              </tr>
            `;
          })
          .join('')
      : `<tr class="empty-table-row"><td colspan="${totalCols + 1}">Left panel ke Catalogue ya Custom Item se items add karein.</td></tr>`;

    // Build summary rows cleanly inside the table footer matching PDF style
    let summaryRows = '';
    const labelColSpan = totalCols - 1;

    if (state.items.length > 0) {
      if (state.showSubTotal && totals.totalDiscount > 0) {
        summaryRows += `
          <tr class="summary-row">
            <td colspan="${labelColSpan}" class="num">Sub Total (Before Discount)</td>
            <td class="num">${formatMoney(totals.subTotalBase)}</td>
            <td class="col-act no-print"></td>
          </tr>
          <tr class="summary-row">
            <td colspan="${labelColSpan}" class="num">Less : Total Discount</td>
            <td class="num">(-) ${formatMoney(totals.totalDiscount)}</td>
            <td class="col-act no-print"></td>
          </tr>
        `;
      }

      if (state.showSubTotal || totals.totalGst > 0) {
        summaryRows += `
          <tr class="summary-row">
            <td colspan="${labelColSpan}" class="num">${totals.totalGst > 0 ? 'Sub Total (Taxable / Net Amount)' : 'Sub Total'}</td>
            <td class="num">${formatMoney(totals.totalTaxable)}</td>
            <td class="col-act no-print"></td>
          </tr>
        `;
      }

      if (totals.totalGst > 0) {
        summaryRows += `
          <tr class="summary-row">
            <td colspan="${labelColSpan}" class="num">Add : GST Extra (on applicable items)</td>
            <td class="num">${formatMoney(totals.totalGst)}</td>
            <td class="col-act no-print"></td>
          </tr>
        `;
      }

      const showRoundOffStack = state.autoRoundOff && Math.abs(totals.roundOff) > 0.0001;
      const grandCellHtml = showRoundOffStack
        ? `<div class="roundoff-stack">
            <span>${formatMoney(totals.rawGrand)}</span>
            <span>(${totals.roundOff < 0 ? '-' : '+'}) ${formatMoney(Math.abs(totals.roundOff))}</span>
            <span>${formatMoney(totals.finalGrand)}</span>
          </div>`
        : formatMoney(totals.finalGrand);

      summaryRows += `
        <tr class="summary-row grand-total">
          <td colspan="${labelColSpan}" class="center">Grand Total Amount</td>
          <td class="num">${grandCellHtml}</td>
          <td class="col-act no-print"></td>
        </tr>
      `;
    }

    const termsList = state.terms
      .split('\n')
      .map((line) => line.replace(/^\d+[\.\)]\s*/, '').trim())
      .filter(Boolean);

    sheet.innerHTML = `
      ${buildHeaderHtml(vendor)}

      <div class="inv-greeting">${escapeHtml(state.greeting)}</div>

      <div class="inv-table-wrap">
        <table class="inv-table">
          <thead>
            <tr>
              <th class="col-sn">S.N</th>
              <th>Nomenclature</th>
              <th class="col-unit">A/U</th>
              <th class="col-price">Price</th>
              <th class="col-qty">Qty</th>
              ${showMedium ? '<th class="col-medium">Medium</th>' : ''}
              ${showDiscount ? '<th class="col-disc">Discount<br />%</th>' : ''}
              ${showGst ? '<th class="col-gst">GST %</th>' : ''}
              <th class="col-total">Total Amt<br />(In Rs)</th>
              <th class="col-act no-print">Edit</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
            ${summaryRows}
          </tbody>
        </table>
      </div>

      ${
        state.showWords && state.items.length > 0
          ? `<div class="inv-words"><strong>Amount in Words :</strong> ${escapeHtml(numberToIndianWords(totals.finalGrand))}</div>`
          : ''
      }

      ${
        state.note
          ? `<div class="inv-note"><strong>Note :</strong> ${escapeHtml(state.note)}</div>`
          : ''
      }

      <div class="inv-spacer"></div>

      <footer class="inv-footer">
        <div class="inv-terms">
          <div class="inv-terms-title">TERMS &amp; CONDITIONS</div>
          <ol class="inv-terms-list">
            ${termsList.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
          </ol>
        </div>

        <div class="inv-sign-box">
          <div class="inv-sign-for">${escapeHtml(vendor.signatory)}</div>
          <div class="inv-sign-label">Authorized Signatory</div>
        </div>
      </footer>
    `;

    // Keep full A4 proportions scaled accurately on mobile & desktop
    requestAnimationFrame(updateSheetScale);
  }

  // ---------- Event Bindings ----------
  function bindEvents() {
    // Mobile tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        document.querySelector('.workspace').setAttribute('data-active-tab', tab);
        document.querySelectorAll('.tab-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        if (tab === 'preview') {
          requestAnimationFrame(updateSheetScale);
        }
      });
    });

    // Zoom controls for full A4 preview
    $('btnZoomFit').addEventListener('click', () => {
      previewZoomMode = 'fit';
      updateSheetScale();
    });
    $('btnZoomFull').addEventListener('click', () => {
      previewZoomMode = 'manual';
      manualZoom = 1;
      updateSheetScale();
    });
    $('btnZoomIn').addEventListener('click', () => {
      if (previewZoomMode === 'fit') {
        const scrollEl = $('sheetScroll');
        const sheetEl = $('invoiceSheet');
        manualZoom = Math.min(1, scrollEl.clientWidth / (sheetEl.offsetWidth || 794));
      }
      previewZoomMode = 'manual';
      manualZoom = Math.min(1.5, Math.round((manualZoom + 0.1) * 100) / 100);
      updateSheetScale();
    });
    $('btnZoomOut').addEventListener('click', () => {
      if (previewZoomMode === 'fit') {
        const scrollEl = $('sheetScroll');
        const sheetEl = $('invoiceSheet');
        manualZoom = Math.min(1, scrollEl.clientWidth / (sheetEl.offsetWidth || 794));
      }
      previewZoomMode = 'manual';
      manualZoom = Math.max(0.3, Math.round((manualZoom - 0.1) * 100) / 100);
      updateSheetScale();
    });

    window.addEventListener('resize', () => {
      requestAnimationFrame(updateSheetScale);
    });

    // Print
    $('btnPrint').addEventListener('click', () => {
      window.print();
    });

    // Save draft to Saved Bills list (+ Google Sheet if connected)
    $('btnSaveDraft').addEventListener('click', async () => {
      const bills = getSavedBills();
      const vendor = DATA.vendors[state.vendorId] || DATA.vendors.aadhunik;
      const buyerShort = (state.customerAddress.split('\n')[1] || state.customerName || 'Customer').replace(/,$/, '').trim();
      const label = `${state.docNoLabel} ${state.docNo || '-'} · ${buyerShort} (${vendor.shortName})`;
      const bill = {
        id: 'bill_' + Date.now(),
        label,
        savedAt: new Date().toISOString(),
        synced: false,
        snapshot: JSON.parse(JSON.stringify(state))
      };
      bills.unshift(bill);
      setSavedBills(bills.slice(0, 100));
      renderSavedBills();

      if (sheetsCfg.autoSync && hasValidSheetsCfg()) {
        setSheetsStatus('Google Sheet mein save ho raha hai...', '');
        try {
          await pushBillToSheet(bill);
          const updated = getSavedBills().map((b) => (b.id === bill.id ? { ...b, synced: true } : b));
          setSavedBills(updated);
          renderSavedBills();
          setSheetsStatus('Saved in Google Sheet!', 'ok');
          showToast('Saved locally & Google Sheet!');
        } catch (err) {
          setSheetsStatus('Local save OK, Sheet error: ' + err.message, 'err');
          showToast('Saved locally (Sheet sync failed)');
        }
      } else {
        showToast('Bill saved to history!');
      }
    });

    // Google Sheets Sync Controls
    ['sheetsUrl', 'sheetsPin', 'sheetsAutoSync'].forEach((id) => {
      $(id).addEventListener('change', () => {
        readSheetsInputs();
        setSheetsStatus(hasValidSheetsCfg() ? 'Ready — "Connect & Test" dabayein.' : 'Valid URL aur Secret PIN daalein.', '');
      });
    });

    $('btnSheetsConnect').addEventListener('click', async () => {
      readSheetsInputs();
      if (!hasValidSheetsCfg()) {
        setSheetsStatus('URL https://script.google.com/macros/s/.../exec format mein aur PIN zaroori hai.', 'err');
        return;
      }
      setSheetsStatus('Testing connection...', '');
      try {
        const res = await sheetsGet('ping');
        setSheetsStatus(`Connected! Sheet mein ${res.count} saved bill${res.count === 1 ? '' : 's'} hain.`, 'ok');
        showToast('Google Sheet connected!');
      } catch (err) {
        setSheetsStatus('Connection failed: ' + err.message, 'err');
      }
    });

    $('btnSheetsPull').addEventListener('click', async () => {
      readSheetsInputs();
      await pullBillsFromSheet(false);
    });

    // Clear items
    $('btnClear').addEventListener('click', () => {
      if (state.items.length === 0) return;
      if (!confirm('Saare items bill se hata dein?')) return;
      state.items = [];
      persistDraft();
      renderInvoice();
      showToast('Bill cleared');
    });

    // Vendor change
    $('vendorSelect').addEventListener('change', (e) => {
      state.vendorId = e.target.value;
      const vendor = DATA.vendors[state.vendorId];
      if (vendor) {
        state.note = vendor.defaultNote;
        state.terms = vendor.defaultTerms.join('\n');
      }
      syncFormControls();
      persistDraft();
      renderCatalog();
      renderInvoice();
      showToast(`Firm changed: ${vendor ? vendor.shortName : state.vendorId}`);
    });

    // Sync firm rates button
    $('btnApplyVendorRates').addEventListener('click', () => {
      let updated = 0;
      state.items.forEach((row) => {
        if (!row.catalogId) return;
        const catItem = DATA.items.find((x) => x.id === row.catalogId);
        if (!catItem) return;
        const rate = getVendorRate(catItem, state.vendorId);
        row.price = rate.price;
        row.discount = rate.discount;
        row.gst = rate.gstLabel || '-';
        updated++;
      });
      persistDraft();
      renderInvoice();
      const vendor = DATA.vendors[state.vendorId];
      showToast(updated > 0 ? `Updated ${updated} items to ${vendor.shortName} rates` : 'No catalogue items in bill to sync');
    });

    // Load PDF Preset
    $('btnLoadPreset').addEventListener('click', () => {
      const presetId = $('presetSelect').value;
      const currentDocType = state.docType;
      const currentDocNoLabel = state.docNoLabel;
      state = buildStateFromPreset(presetId);
      // Preserve user's chosen Invoice/Quotation title
      state.docType = currentDocType;
      state.docNoLabel = currentDocNoLabel;
      syncFormControls();
      persistDraft();
      renderCatalog();
      renderInvoice();
      showToast('Sample bill loaded!');
    });

    // Form field bindings
    const simpleBindings = [
      ['docType', 'docType'],
      ['docNoLabel', 'docNoLabel'],
      ['docNo', 'docNo'],
      ['docDate', 'date'],
      ['customerName', 'customerName'],
      ['customerAddress', 'customerAddress'],
      ['greetingLine', 'greeting'],
      ['noteText', 'note'],
      ['termsText', 'terms']
    ];
    simpleBindings.forEach(([elId, key]) => {
      $(elId).addEventListener('input', (e) => {
        state[key] = e.target.value;
        persistDraft();
        renderInvoice();
      });
    });

    // Toggles
    const colToggles = [
      ['toggleMedium', 'medium'],
      ['toggleDiscount', 'discount'],
      ['toggleGst', 'gst']
    ];
    colToggles.forEach(([elId, colKey]) => {
      $(elId).addEventListener('change', (e) => {
        state.columns[colKey] = e.target.checked;
        persistDraft();
        renderInvoice();
      });
    });

    $('toggleRoundOff').addEventListener('change', (e) => {
      state.autoRoundOff = e.target.checked;
      persistDraft();
      renderInvoice();
    });
    $('toggleWords').addEventListener('change', (e) => {
      state.showWords = e.target.checked;
      persistDraft();
      renderInvoice();
    });
    $('toggleSubTotal').addEventListener('change', (e) => {
      state.showSubTotal = e.target.checked;
      persistDraft();
      renderInvoice();
    });

    // Catalogue Search & Category Pills
    $('catalogSearch').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });

    $('categoryPills').addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      document.querySelectorAll('.cat-pill').forEach((p) => p.classList.toggle('active', p === btn));
      renderCatalog();
    });

    $('catalogList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-id]');
      if (!btn) return;
      addCatalogItem(btn.dataset.addId, false);
    });

    $('btnAddCategory').addEventListener('click', () => {
      const filtered = getFilteredCatalog();
      if (!filtered.length) return;
      filtered.forEach((it) => addCatalogItem(it.id, true));
      showToast(`Added ${filtered.length} catalogue items!`);
    });

    // Custom Item Form
    $('customItemForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('customName').value.trim();
      if (!name) return;
      const medium = $('customMedium').value.trim();
      const discount = Number($('customDiscount').value) || 0;
      const gst = $('customGst').value.trim() || '-';

      state.items.push({
        rowId: uid(),
        catalogId: null,
        name,
        unit: $('customUnit').value.trim() || 'Nos',
        medium,
        price: Number($('customPrice').value) || 0,
        qty: Number($('customQty').value) || 1,
        discount,
        gst
      });

      if (medium) state.columns.medium = true;
      if (discount > 0) state.columns.discount = true;
      if (gst && gst !== '-') state.columns.gst = true;

      e.target.reset();
      $('customUnit').value = 'Nos';
      $('customQty').value = '1';
      $('customDiscount').value = '0';
      $('customGst').value = '-';

      syncFormControls();
      persistDraft();
      renderInvoice();
      showToast(`Added custom item: ${name}`);
    });

    // Inline Editing inside Invoice Preview Table
    const sheet = $('invoiceSheet');
    sheet.addEventListener('change', (e) => {
      const input = e.target.closest('[data-field]');
      if (!input) return;
      const tr = input.closest('tr[data-row-id]');
      if (!tr) return;
      const row = state.items.find((r) => r.rowId === tr.dataset.rowId);
      if (!row) return;

      const field = input.dataset.field;
      if (field === 'price' || field === 'qty' || field === 'discount') {
        row[field] = Number(input.value) || 0;
      } else {
        row[field] = input.value;
      }

      persistDraft();
      renderInvoice();
    });

    // Row actions (move up, move down, delete)
    sheet.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const tr = btn.closest('tr[data-row-id]');
      if (!tr) return;
      const idx = state.items.findIndex((r) => r.rowId === tr.dataset.rowId);
      if (idx === -1) return;

      const action = btn.dataset.action;
      if (action === 'delete') {
        state.items.splice(idx, 1);
      } else if (action === 'up' && idx > 0) {
        const tmp = state.items[idx - 1];
        state.items[idx - 1] = state.items[idx];
        state.items[idx] = tmp;
      } else if (action === 'down' && idx < state.items.length - 1) {
        const tmp = state.items[idx + 1];
        state.items[idx + 1] = state.items[idx];
        state.items[idx] = tmp;
      }

      persistDraft();
      renderInvoice();
    });

    // Saved bills click handlers
    $('savedList').addEventListener('click', (e) => {
      const loadEl = e.target.closest('[data-load-saved]');
      if (loadEl) {
        const bills = getSavedBills();
        const found = bills.find((b) => b.id === loadEl.dataset.loadSaved);
        if (found) {
          state = JSON.parse(JSON.stringify(found.snapshot));
          syncFormControls();
          persistDraft();
          renderCatalog();
          renderInvoice();
          showToast('Saved bill loaded!');
        }
        return;
      }

      const delEl = e.target.closest('[data-del-saved]');
      if (delEl) {
        const billId = delEl.dataset.delSaved;
        const target = getSavedBills().find((b) => b.id === billId);
        const next = getSavedBills().filter((b) => b.id !== billId);
        setSavedBills(next);
        renderSavedBills();

        if (target && target.synced && hasValidSheetsCfg()) {
          sheetsPost({ action: 'delete', billId })
            .then(() => showToast('Bill deleted locally & from Sheet'))
            .catch(() => showToast('Deleted locally (Sheet delete failed)'));
        } else {
          showToast('Saved bill deleted');
        }
      }
    });
  }

  // ---------- Init ----------
  populateSelects();
  syncFormControls();
  syncSheetsControls();
  renderCatalog();
  renderSavedBills();
  renderInvoice();
  bindEvents();
  if (hasValidSheetsCfg()) {
    pullBillsFromSheet(true);
  }
})();
