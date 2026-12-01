/**
 * VLSI Insights Admin CMS Controller (admin-cms.js)
 * Powers the 4 CMS Editor Tabs in frontend/pages/admin.html:
 *   1. tabPrograms             (Programs catalog CRUD)
 *   2. tabWrittenTestimonials  (Testimonials page copy + Written Student Reviews CRUD)
 *   3. tabAboutOwner           (About Me page written content)
 *   4. tabAboutCompany         (About Company page written content)
 */
(function (global) {
  'use strict';

  if (!global.VlsiCMS) return;
  var CMS = global.VlsiCMS;
  var esc = CMS.escapeHtml;

  var state = {
    programs: [],
    editingProgramId: null,
    testimonials: null,
    editingReviewId: null,
    aboutOwner: null,
    aboutCompany: null
  };

  function getAdminEmail() {
    var el = document.getElementById('adminCurrentEmail');
    return (el && el.textContent && el.textContent.trim()) || 'admin';
  }

  function toast(msg) {
    var box = document.getElementById('adminToast');
    var txt = document.getElementById('adminToastMsg');
    if (txt) txt.textContent = msg;
    if (box) {
      box.classList.add('show');
      setTimeout(function () { box.classList.remove('show'); }, 3500);
    }
  }

  function updateSyncBanner(result, label) {
    var banner = document.getElementById('cmsSyncStatusBanner');
    if (!banner) return;
    if (result && result.syncedToCloud) {
      banner.style.display = 'flex';
      banner.style.background = '#ECFDF5';
      banner.style.borderColor = '#A7F3D0';
      banner.style.color = '#065F46';
      banner.innerHTML = '<span><strong>Synced to Cloud:</strong> ' + esc(label) + ' is now live for all visitors on vlsiinsights.com.</span>';
    } else if (result) {
      banner.style.display = 'flex';
      banner.style.background = '#FFFBEB';
      banner.style.borderColor = '#FDE68A';
      banner.style.color = '#92400E';
      banner.innerHTML = '<span><strong>Saved Locally (Cloud Sync Pending):</strong> ' + esc(label) + ' saved on this browser. To sync for all visitors, sign in with your Supabase admin password/Google and ensure <code>site_content</code> table exists in Supabase (' + esc(result.error || 'table/auth required') + ').</span>';
    }
  }

  function refreshIcons(root) {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons(root ? { root: root } : undefined);
    }
  }

  // ==========================================================================
  // 1. PROGRAMS EDITOR
  // ==========================================================================
  function renderProgramsTable() {
    var tbody = document.getElementById('cmsProgramsTableBody');
    var kpi = document.getElementById('kpiPrograms');
    if (kpi) kpi.textContent = state.programs.length;
    if (!tbody) return;

    if (!state.programs.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--admin-text-mid);padding:28px;">No programs found. Click "Add New Program" or "Restore Defaults".</td></tr>';
      return;
    }

    tbody.innerHTML = state.programs.map(function (p) {
      var modCount = Array.isArray(p.modules) ? p.modules.length : 0;
      return (
        '<tr>' +
          '<td><strong>' + esc(p.title) + '</strong><div style="font-size:0.75rem;color:var(--admin-text-mid);">' + esc(p.subtitle || '') + '</div></td>' +
          '<td><span class="admin-badge-pill">' + esc(p.categoryLabel || p.category || 'VLSI') + '</span></td>' +
          '<td>' + esc(p.duration || '-') + '</td>' +
          '<td><strong>' + esc(p.price || 'Inquire') + '</strong></td>' +
          '<td>' + modCount + ' module' + (modCount === 1 ? '' : 's') + '</td>' +
          '<td style="text-align:right;white-space:nowrap;">' +
            '<button type="button" class="btn-view-site" style="padding:5px 10px;font-size:0.75rem;margin-right:6px;" data-edit-program="' + esc(p.id) + '">Edit</button>' +
            '<button type="button" class="btn-delete-row" data-delete-program="' + esc(p.id) + '">Delete</button>' +
          '</td>' +
        '</tr>'
      );
    }).join('');
  }

  function renderModuleEditorRows(modules) {
    var wrap = document.getElementById('progModulesContainer');
    if (!wrap) return;
    var list = Array.isArray(modules) ? modules : [];
    if (!list.length) {
      wrap.innerHTML = '<div style="font-size:0.8125rem;color:var(--admin-text-mid);padding:10px 0;">No curriculum modules yet. Click "+ Add Module" to add one.</div>';
      return;
    }
    wrap.innerHTML = list.map(function (m, idx) {
      return (
        '<div class="cms-repeat-row" data-mod-row style="background:#F8FAFC;border:1px solid var(--admin-border);border-radius:10px;padding:12px;margin-bottom:10px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
            '<strong style="font-size:0.8125rem;">Module ' + (idx + 1) + '</strong>' +
            '<button type="button" class="btn-delete-row" data-remove-repeat-row>Remove</button>' +
          '</div>' +
          '<input type="text" class="form-input" data-mod-title placeholder="Module Title" value="' + esc(m.title || '') + '" style="margin-bottom:8px;">' +
          '<textarea class="form-textarea" data-mod-topics rows="3" placeholder="Topics (one per line)">' + esc((m.topics || []).join('\n')) + '</textarea>' +
        '</div>'
      );
    }).join('');
  }

  function openProgramEditor(progId) {
    var card = document.getElementById('cmsProgramEditorCard');
    var heading = document.getElementById('cmsProgramEditorHeading');
    var p = progId ? state.programs.find(function (x) { return x.id === progId; }) : null;
    state.editingProgramId = p ? p.id : null;

    if (heading) heading.textContent = p ? ('Edit Program: ' + p.title) : 'Add New Training Program';
    document.getElementById('progId').value = p ? p.id : '';
    document.getElementById('progId').readOnly = !!p;
    document.getElementById('progTitle').value = p ? (p.title || '') : '';
    document.getElementById('progSubtitle').value = p ? (p.subtitle || '') : '';
    document.getElementById('progCategory').value = p ? (p.category || 'vlsi') : 'vlsi';
    document.getElementById('progSubtrack').value = p ? (p.subtrack || '') : 'frontend';
    document.getElementById('progCategoryLabel').value = p ? (p.categoryLabel || 'VLSI Frontend') : 'VLSI Frontend';
    document.getElementById('progIcon').value = p ? (p.icon || 'cpu') : 'cpu';
    document.getElementById('progDuration').value = p ? (p.duration || '') : '8 Weeks';
    document.getElementById('progLevel').value = p ? (p.level || '') : 'Job-Oriented';
    document.getElementById('progPrice').value = p ? (p.price || '') : '30,000/-';
    document.getElementById('progPriceNum').value = p && p.priceNum != null ? p.priceNum : 30000;
    document.getElementById('progBrochure').value = p ? (p.brochure || '') : '';
    document.getElementById('progDescription').value = p ? (p.description || '') : '';
    document.getElementById('progTopics').value = p && Array.isArray(p.topics) ? p.topics.join('\n') : '';
    document.getElementById('progPrerequisites').value = p ? (p.prerequisites || '') : '';
    renderModuleEditorRows(p ? p.modules : []);

    if (card) {
      card.style.display = 'block';
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function collectModulesFromEditor() {
    var rows = document.querySelectorAll('#progModulesContainer [data-mod-row]');
    var mods = [];
    rows.forEach(function (row) {
      var title = (row.querySelector('[data-mod-title]').value || '').trim();
      var topics = (row.querySelector('[data-mod-topics]').value || '')
        .split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      if (title) mods.push({ title: title, topics: topics });
    });
    return mods;
  }

  async function handleSaveProgram(e) {
    e.preventDefault();
    var title = document.getElementById('progTitle').value.trim();
    if (!title) return;

    var rawId = document.getElementById('progId').value.trim();
    var id = rawId || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('prog-' + Date.now());
    var subtrack = document.getElementById('progSubtrack').value.trim();

    var existing = state.programs.find(function (x) { return x.id === (state.editingProgramId || id); });
    var updated = Object.assign({}, existing || {}, {
      id: state.editingProgramId || id,
      title: title,
      subtitle: document.getElementById('progSubtitle').value.trim(),
      category: document.getElementById('progCategory').value,
      categoryLabel: document.getElementById('progCategoryLabel').value.trim() || 'VLSI Program',
      icon: document.getElementById('progIcon').value.trim() || 'cpu',
      duration: document.getElementById('progDuration').value.trim(),
      level: document.getElementById('progLevel').value.trim(),
      price: document.getElementById('progPrice').value.trim(),
      priceNum: parseInt(document.getElementById('progPriceNum').value, 10) || 0,
      brochure: document.getElementById('progBrochure').value.trim(),
      description: document.getElementById('progDescription').value.trim(),
      topics: document.getElementById('progTopics').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean),
      prerequisites: document.getElementById('progPrerequisites').value.trim(),
      modules: collectModulesFromEditor()
    });
    if (subtrack) updated.subtrack = subtrack;
    else delete updated.subtrack;

    if (state.editingProgramId) {
      state.programs = state.programs.map(function (p) { return p.id === state.editingProgramId ? updated : p; });
    } else {
      state.programs.unshift(updated);
    }

    var res = await CMS.save('programs', state.programs, getAdminEmail());
    renderProgramsTable();
    updateSyncBanner(res, 'Program "' + title + '"');
    toast('Saved program: ' + title);
    document.getElementById('cmsProgramEditorCard').style.display = 'none';
    state.editingProgramId = null;
  }

  // ==========================================================================
  // 2. WRITTEN TESTIMONIALS & PAGE COPY EDITOR
  // ==========================================================================
  function populateTestimonialsCopy() {
    var d = state.testimonials;
    if (!d) return;
    var map = {
      tHeroBadge: d.heroBadge,
      tHeroTitle: d.heroTitle,
      tHeroSubtitle: d.heroSubtitle,
      tWrittenLabel: d.writtenSectionLabel,
      tWrittenTitle: d.writtenSectionTitle,
      tWrittenSubtitle: d.writtenSectionSubtitle,
      tWallLabel: d.wallLabel,
      tWallTitle: d.wallTitle,
      tWallSubtitle: d.wallSubtitle,
      tCtaTitle: d.ctaTitle,
      tCtaDesc: d.ctaDesc
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = map[id] || '';
    });
  }

  function renderReviewsTable() {
    var tbody = document.getElementById('cmsReviewsTableBody');
    if (!tbody || !state.testimonials) return;
    var list = Array.isArray(state.testimonials.reviews) ? state.testimonials.reviews : [];

    if (!list.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--admin-text-mid);padding:28px;">No written testimonials yet. Add one above!</td></tr>';
      return;
    }

    tbody.innerHTML = list.map(function (r) {
      return (
        '<tr>' +
          '<td><strong>' + esc(r.name) + '</strong>' + (r.company ? ' <span class="admin-badge-pill">' + esc(r.company) + '</span>' : '') + '</td>' +
          '<td>' + esc(r.role || '') + '</td>' +
          '<td style="max-width:360px;font-size:0.8125rem;color:var(--admin-text-mid);">' + esc(r.quote || '') + '</td>' +
          '<td>' + (parseInt(r.rating, 10) || 5) + ' / 5</td>' +
          '<td style="text-align:right;white-space:nowrap;">' +
            '<button type="button" class="btn-view-site" style="padding:5px 10px;font-size:0.75rem;margin-right:6px;" data-edit-review="' + esc(r.id) + '">Edit</button>' +
            '<button type="button" class="btn-delete-row" data-delete-review="' + esc(r.id) + '">Delete</button>' +
          '</td>' +
        '</tr>'
      );
    }).join('');
  }

  async function handleSaveTestimonialsCopy(e) {
    e.preventDefault();
    state.testimonials = Object.assign({}, state.testimonials, {
      heroBadge: document.getElementById('tHeroBadge').value.trim(),
      heroTitle: document.getElementById('tHeroTitle').value.trim(),
      heroSubtitle: document.getElementById('tHeroSubtitle').value.trim(),
      writtenSectionLabel: document.getElementById('tWrittenLabel').value.trim(),
      writtenSectionTitle: document.getElementById('tWrittenTitle').value.trim(),
      writtenSectionSubtitle: document.getElementById('tWrittenSubtitle').value.trim(),
      wallLabel: document.getElementById('tWallLabel').value.trim(),
      wallTitle: document.getElementById('tWallTitle').value.trim(),
      wallSubtitle: document.getElementById('tWallSubtitle').value.trim(),
      ctaTitle: document.getElementById('tCtaTitle').value.trim(),
      ctaDesc: document.getElementById('tCtaDesc').value.trim()
    });
    var res = await CMS.save('testimonials', state.testimonials, getAdminEmail());
    updateSyncBanner(res, 'Testimonials Page Copy');
    toast('Testimonials page headings updated!');
  }

  async function handleSaveReview(e) {
    e.preventDefault();
    var name = document.getElementById('revName').value.trim();
    var quote = document.getElementById('revQuote').value.trim();
    if (!name || !quote) return;

    var reviewObj = {
      id: state.editingReviewId || ('rev_' + Date.now()),
      name: name,
      company: document.getElementById('revCompany').value.trim(),
      role: document.getElementById('revRole').value.trim(),
      avatar: document.getElementById('revAvatar').value.trim(),
      rating: parseInt(document.getElementById('revRating').value, 10) || 5,
      quote: quote
    };

    var reviews = Array.isArray(state.testimonials.reviews) ? state.testimonials.reviews.slice() : [];
    if (state.editingReviewId) {
      reviews = reviews.map(function (r) { return r.id === state.editingReviewId ? reviewObj : r; });
    } else {
      reviews.unshift(reviewObj);
    }
    state.testimonials.reviews = reviews;

    var res = await CMS.save('testimonials', state.testimonials, getAdminEmail());
    renderReviewsTable();
    updateSyncBanner(res, 'Written Testimonial by ' + name);
    toast(state.editingReviewId ? 'Updated testimonial!' : 'Added new testimonial!');
    state.editingReviewId = null;
    document.getElementById('formWrittenReview').reset();
    document.getElementById('btnSaveReviewLabel').textContent = 'Publish Written Testimonial';
    document.getElementById('btnCancelReviewEdit').style.display = 'none';
  }

  // ==========================================================================
  // 3. ABOUT ME (OWNER) EDITOR
  // ==========================================================================
  function renderRepeatList(containerId, items, fields, addLabel) {
    var wrap = document.getElementById(containerId);
    if (!wrap) return;
    var list = Array.isArray(items) ? items : [];
    wrap.innerHTML = list.map(function (item, idx) {
      var inputsHtml = fields.map(function (f) {
        var val = item[f.key] != null ? item[f.key] : '';
        if (f.type === 'textarea') {
          return '<label class="form-label" style="margin-top:6px;">' + esc(f.label) + '</label>' +
            '<textarea class="form-textarea" rows="2" data-field="' + esc(f.key) + '">' + esc(val) + '</textarea>';
        }
        return '<label class="form-label" style="margin-top:6px;">' + esc(f.label) + '</label>' +
          '<input type="text" class="form-input" data-field="' + esc(f.key) + '" value="' + esc(val) + '">';
      }).join('');

      return (
        '<div class="cms-repeat-row" data-repeat-item style="background:#F8FAFC;border:1px solid var(--admin-border);border-radius:10px;padding:14px;margin-bottom:10px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
            '<strong style="font-size:0.8125rem;color:var(--admin-text-hi);">#' + (idx + 1) + '</strong>' +
            '<button type="button" class="btn-delete-row" data-remove-repeat-row>Remove</button>' +
          '</div>' +
          inputsHtml +
        '</div>'
      );
    }).join('');
  }

  function collectRepeatList(containerId) {
    var rows = document.querySelectorAll('#' + containerId + ' [data-repeat-item]');
    var out = [];
    rows.forEach(function (row) {
      var obj = {};
      var hasVal = false;
      row.querySelectorAll('[data-field]').forEach(function (inp) {
        var k = inp.getAttribute('data-field');
        var v = (inp.value || '').trim();
        obj[k] = v;
        if (v) hasVal = true;
      });
      if (hasVal) out.push(obj);
    });
    return out;
  }

  var OWNER_STAT_FIELDS = [
    { key: 'value', label: 'Number / Value (e.g. 500+)' },
    { key: 'label', label: 'Metric Title' },
    { key: 'desc', label: 'Short Description', type: 'textarea' }
  ];
  var OWNER_JOURNEY_FIELDS = [
    { key: 'meta', label: 'Years & Tag (e.g. 2023 - PRESENT · FOUNDER)' },
    { key: 'title', label: 'Role / Degree Title' },
    { key: 'desc', label: 'Description', type: 'textarea' }
  ];
  var OWNER_EXPERTISE_FIELDS = [
    { key: 'title', label: 'Expertise Area Title' },
    { key: 'desc', label: 'Description', type: 'textarea' }
  ];
  var OWNER_NOTABLE_FIELDS = [
    { key: 'title', label: 'Achievement Title' },
    { key: 'desc', label: 'Description', type: 'textarea' }
  ];
  var OWNER_SPEAKING_FIELDS = [
    { key: 'type', label: 'Type (e.g. IEEE Research Paper)' },
    { key: 'title', label: 'Talk / Paper Title' },
    { key: 'event', label: 'Publication / Event Details' }
  ];

  function populateAboutOwnerForm() {
    var d = state.aboutOwner;
    if (!d) return;
    document.getElementById('aoBadge').value = d.badge || '';
    document.getElementById('aoName').value = d.name || '';
    document.getElementById('aoRole').value = d.role || '';
    document.getElementById('aoHeadshotLabel').value = d.headshotLabel || '';
    document.getElementById('aoHeadshotSub').value = d.headshotSub || '';
    document.getElementById('aoVisionHeading').value = d.visionHeading || '';
    document.getElementById('aoPullQuote').value = d.pullQuote || '';
    document.getElementById('aoBioParagraphs').value = (d.bioParagraphs || []).join('\n\n');
    document.getElementById('aoCtaHeading').value = d.ctaHeading || '';
    document.getElementById('aoCtaDesc').value = d.ctaDesc || '';

    renderRepeatList('aoStatsWrap', d.stats, OWNER_STAT_FIELDS);
    renderRepeatList('aoJourneyWrap', d.journey, OWNER_JOURNEY_FIELDS);
    renderRepeatList('aoExpertiseWrap', d.expertise, OWNER_EXPERTISE_FIELDS);
    renderRepeatList('aoNotableWrap', d.notable, OWNER_NOTABLE_FIELDS);
    renderRepeatList('aoSpeakingWrap', d.speaking, OWNER_SPEAKING_FIELDS);
  }

  async function handleSaveAboutOwner(e) {
    e.preventDefault();
    var payload = Object.assign({}, state.aboutOwner, {
      badge: document.getElementById('aoBadge').value.trim(),
      name: document.getElementById('aoName').value.trim(),
      role: document.getElementById('aoRole').value.trim(),
      headshotLabel: document.getElementById('aoHeadshotLabel').value.trim(),
      headshotSub: document.getElementById('aoHeadshotSub').value.trim(),
      visionHeading: document.getElementById('aoVisionHeading').value.trim(),
      pullQuote: document.getElementById('aoPullQuote').value.trim(),
      bioParagraphs: document.getElementById('aoBioParagraphs').value.split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean),
      stats: collectRepeatList('aoStatsWrap'),
      journey: collectRepeatList('aoJourneyWrap'),
      expertise: collectRepeatList('aoExpertiseWrap'),
      notable: collectRepeatList('aoNotableWrap'),
      speaking: collectRepeatList('aoSpeakingWrap'),
      ctaHeading: document.getElementById('aoCtaHeading').value.trim(),
      ctaDesc: document.getElementById('aoCtaDesc').value.trim()
    });
    state.aboutOwner = payload;
    var res = await CMS.save('about_owner', payload, getAdminEmail());
    updateSyncBanner(res, 'About Me Page');
    toast('About Me page updated!');
  }

  // ==========================================================================
  // 4. ABOUT COMPANY EDITOR
  // ==========================================================================
  var COMP_PILLAR_FIELDS = [
    { key: 'title', label: 'Pillar Title' },
    { key: 'desc', label: 'Description', type: 'textarea' }
  ];
  var COMP_VALUE_FIELDS = [
    { key: 'title', label: 'Value Title' },
    { key: 'body', label: 'Value Statement', type: 'textarea' }
  ];
  var COMP_SERVICE_FIELDS = [
    { key: 'title', label: 'Service Title' },
    { key: 'desc', label: 'Service Description', type: 'textarea' }
  ];
  var COMP_TEAM_FIELDS = [
    { key: 'name', label: 'Member Name' },
    { key: 'role', label: 'Role / Title' },
    { key: 'avatar', label: 'Photo Path / URL (e.g. images/team/pranjal-sharma.jpg)' },
    { key: 'linkedin', label: 'LinkedIn URL' },
    { key: 'bio', label: 'Short Bio', type: 'textarea' }
  ];

  function populateAboutCompanyForm() {
    var d = state.aboutCompany;
    if (!d) return;
    document.getElementById('acHeroBadge').value = d.heroBadge || '';
    document.getElementById('acHeroTitle').value = d.heroTitle || '';
    document.getElementById('acHeroSubtitle').value = d.heroSubtitle || '';
    document.getElementById('acStoryHeading').value = d.storyHeading || '';
    document.getElementById('acStoryParagraphs').value = (d.storyParagraphs || []).join('\n\n');
    document.getElementById('acPillarsHeading').value = d.pillarsHeading || '';
    document.getElementById('acValuesHeading').value = d.valuesHeading || '';
    document.getElementById('acServicesHeading').value = d.servicesHeading || '';
    document.getElementById('acTeamHeading').value = d.teamHeading || '';
    document.getElementById('acTestiHeading').value = d.testimonialsHeading || '';
    document.getElementById('acTestiSubtitle').value = d.testimonialsSubtitle || '';
    document.getElementById('acCtaHeading').value = d.ctaHeading || '';
    document.getElementById('acCtaDesc').value = d.ctaDesc || '';

    renderRepeatList('acPillarsWrap', d.pillars, COMP_PILLAR_FIELDS);
    renderRepeatList('acValuesWrap', d.values, COMP_VALUE_FIELDS);
    renderRepeatList('acServicesWrap', d.services, COMP_SERVICE_FIELDS);
    renderRepeatList('acTeamWrap', d.team, COMP_TEAM_FIELDS);
  }

  async function handleSaveAboutCompany(e) {
    e.preventDefault();
    var payload = Object.assign({}, state.aboutCompany, {
      heroBadge: document.getElementById('acHeroBadge').value.trim(),
      heroTitle: document.getElementById('acHeroTitle').value.trim(),
      heroSubtitle: document.getElementById('acHeroSubtitle').value.trim(),
      storyHeading: document.getElementById('acStoryHeading').value.trim(),
      storyParagraphs: document.getElementById('acStoryParagraphs').value.split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean),
      pillarsHeading: document.getElementById('acPillarsHeading').value.trim(),
      pillars: collectRepeatList('acPillarsWrap'),
      valuesHeading: document.getElementById('acValuesHeading').value.trim(),
      values: collectRepeatList('acValuesWrap'),
      servicesHeading: document.getElementById('acServicesHeading').value.trim(),
      services: collectRepeatList('acServicesWrap'),
      teamHeading: document.getElementById('acTeamHeading').value.trim(),
      team: collectRepeatList('acTeamWrap'),
      testimonialsHeading: document.getElementById('acTestiHeading').value.trim(),
      testimonialsSubtitle: document.getElementById('acTestiSubtitle').value.trim(),
      ctaHeading: document.getElementById('acCtaHeading').value.trim(),
      ctaDesc: document.getElementById('acCtaDesc').value.trim()
    });
    state.aboutCompany = payload;
    var res = await CMS.save('about_company', payload, getAdminEmail());
    updateSyncBanner(res, 'About Company Page');
    toast('About Company page updated!');
  }

  // ==========================================================================
  // 5. EVENT BINDING & INIT
  // ==========================================================================
  function appendRepeatRow(containerId, fields) {
    var existing = collectRepeatList(containerId);
    existing.push({});
    renderRepeatList(containerId, existing, fields);
  }

  async function initCmsAdmin() {
    state.programs = await CMS.load('programs');
    state.testimonials = await CMS.load('testimonials');
    state.aboutOwner = await CMS.load('about_owner');
    state.aboutCompany = await CMS.load('about_company');

    renderProgramsTable();
    populateTestimonialsCopy();
    renderReviewsTable();
    populateAboutOwnerForm();
    populateAboutCompanyForm();
    refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var fProg = document.getElementById('formCmsProgram');
    if (fProg) fProg.addEventListener('submit', handleSaveProgram);

    var fTCopy = document.getElementById('formTestimonialsCopy');
    if (fTCopy) fTCopy.addEventListener('submit', handleSaveTestimonialsCopy);

    var fRev = document.getElementById('formWrittenReview');
    if (fRev) fRev.addEventListener('submit', handleSaveReview);

    var fOwner = document.getElementById('formAboutOwner');
    if (fOwner) fOwner.addEventListener('submit', handleSaveAboutOwner);

    var fComp = document.getElementById('formAboutCompany');
    if (fComp) fComp.addEventListener('submit', handleSaveAboutCompany);

    // Delegated clicks
    document.addEventListener('click', async function (e) {
      var t = e.target;

      if (t.closest('#btnAddNewProgram')) {
        openProgramEditor(null);
        return;
      }
      if (t.closest('#btnCancelProgramEdit')) {
        document.getElementById('cmsProgramEditorCard').style.display = 'none';
        state.editingProgramId = null;
        return;
      }
      if (t.closest('#btnAddProgramModule')) {
        var mods = collectModulesFromEditor();
        mods.push({ title: 'Module ' + (mods.length + 1) + ': ', topics: [] });
        renderModuleEditorRows(mods);
        return;
      }
      if (t.closest('#btnResetPrograms')) {
        if (!confirm('Restore all 17 default training programs? Custom edits will be reset.')) return;
        state.programs = await CMS.reset('programs');
        renderProgramsTable();
        toast('Programs restored to defaults.');
        return;
      }

      var editProgBtn = t.closest('[data-edit-program]');
      if (editProgBtn) {
        openProgramEditor(editProgBtn.getAttribute('data-edit-program'));
        return;
      }
      var delProgBtn = t.closest('[data-delete-program]');
      if (delProgBtn) {
        var pid = delProgBtn.getAttribute('data-delete-program');
        if (!confirm('Delete this program from the catalog?')) return;
        state.programs = state.programs.filter(function (p) { return p.id !== pid; });
        var res = await CMS.save('programs', state.programs, getAdminEmail());
        renderProgramsTable();
        updateSyncBanner(res, 'Programs Catalog');
        toast('Program removed.');
        return;
      }

      var editRevBtn = t.closest('[data-edit-review]');
      if (editRevBtn) {
        var rid = editRevBtn.getAttribute('data-edit-review');
        var rev = (state.testimonials.reviews || []).find(function (r) { return r.id === rid; });
        if (rev) {
          state.editingReviewId = rev.id;
          document.getElementById('revName').value = rev.name || '';
          document.getElementById('revCompany').value = rev.company || '';
          document.getElementById('revRole').value = rev.role || '';
          document.getElementById('revAvatar').value = rev.avatar || '';
          document.getElementById('revRating').value = rev.rating || 5;
          document.getElementById('revQuote').value = rev.quote || '';
          document.getElementById('btnSaveReviewLabel').textContent = 'Update Written Testimonial';
          document.getElementById('btnCancelReviewEdit').style.display = 'inline-flex';
          document.getElementById('formWrittenReview').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }
      if (t.closest('#btnCancelReviewEdit')) {
        state.editingReviewId = null;
        document.getElementById('formWrittenReview').reset();
        document.getElementById('btnSaveReviewLabel').textContent = 'Publish Written Testimonial';
        document.getElementById('btnCancelReviewEdit').style.display = 'none';
        return;
      }
      var delRevBtn = t.closest('[data-delete-review]');
      if (delRevBtn) {
        var drid = delRevBtn.getAttribute('data-delete-review');
        if (!confirm('Delete this written testimonial?')) return;
        state.testimonials.reviews = (state.testimonials.reviews || []).filter(function (r) { return r.id !== drid; });
        var rRes = await CMS.save('testimonials', state.testimonials, getAdminEmail());
        renderReviewsTable();
        updateSyncBanner(rRes, 'Written Testimonials');
        toast('Testimonial deleted.');
        return;
      }
      if (t.closest('#btnResetTestimonials')) {
        if (!confirm('Restore default testimonials copy and written reviews?')) return;
        state.testimonials = await CMS.reset('testimonials');
        populateTestimonialsCopy();
        renderReviewsTable();
        toast('Testimonials restored to defaults.');
        return;
      }

      if (t.closest('#btnResetAboutOwner')) {
        if (!confirm('Restore default About Me page text?')) return;
        state.aboutOwner = await CMS.reset('about_owner');
        populateAboutOwnerForm();
        toast('About Me restored to defaults.');
        return;
      }
      if (t.closest('#btnResetAboutCompany')) {
        if (!confirm('Restore default About Company page text?')) return;
        state.aboutCompany = await CMS.reset('about_company');
        populateAboutCompanyForm();
        toast('About Company restored to defaults.');
        return;
      }

      // Dynamic repeatable rows add/remove
      var rmBtn = t.closest('[data-remove-repeat-row]');
      if (rmBtn) {
        var row = rmBtn.closest('.cms-repeat-row');
        if (row) row.remove();
        return;
      }
      if (t.closest('#btnAddOwnerJourney')) { appendRepeatRow('aoJourneyWrap', OWNER_JOURNEY_FIELDS); return; }
      if (t.closest('#btnAddOwnerExpertise')) { appendRepeatRow('aoExpertiseWrap', OWNER_EXPERTISE_FIELDS); return; }
      if (t.closest('#btnAddOwnerNotable')) { appendRepeatRow('aoNotableWrap', OWNER_NOTABLE_FIELDS); return; }
      if (t.closest('#btnAddOwnerSpeaking')) { appendRepeatRow('aoSpeakingWrap', OWNER_SPEAKING_FIELDS); return; }
      if (t.closest('#btnAddCompPillar')) { appendRepeatRow('acPillarsWrap', COMP_PILLAR_FIELDS); return; }
      if (t.closest('#btnAddCompValue')) { appendRepeatRow('acValuesWrap', COMP_VALUE_FIELDS); return; }
      if (t.closest('#btnAddCompService')) { appendRepeatRow('acServicesWrap', COMP_SERVICE_FIELDS); return; }
      if (t.closest('#btnAddCompTeam')) { appendRepeatRow('acTeamWrap', COMP_TEAM_FIELDS); return; }
    });

    initCmsAdmin();
  });

  global.addEventListener('supabase:ready', initCmsAdmin);
})(window);
