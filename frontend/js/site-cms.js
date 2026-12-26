/**
 * VLSI Insights Website CMS (site-cms.js)
 * Manages admin-editable content for:
 *   1. programs        -> programs.html
 *   2. testimonials    -> testimonials.html & about-company.html spotlight
 *   3. achievers       -> testimonials.html Wall of Achievers (custom uploads & deleted defaults)
 *   4. promo_sale      -> index.html popup, announcement bar, programs.html & cart.html discounts
 *   5. about_owner     -> about-owner.html (About Me)
 *   6. about_company   -> about-company.html (About Company)
 *   7. blogs           -> blog.html & post.html
 *
 * Dual persistence:
 *   - Primary: Supabase table `site_content` (visible to all visitors globally)
 *   - Cache/Fallback: localStorage (`vlsi_cms_<key>`) with timestamp & pendingSync tracking
 *     so refreshes NEVER wipe out unsynced local edits/deletions.
 */
(function (global) {
  'use strict';

  var STORAGE_PREFIX = 'vlsi_cms_';
  var META_PREFIX = 'vlsi_cms_meta_';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url, fallback) {
    var fb = fallback !== undefined ? fallback : '#';
    var raw = String(url == null ? '' : url).trim();
    if (!raw) return fb;
    var normalized = raw.replace(/[\u0000-\u001F\u007F]+/g, '');
    if (/^(javascript|vbscript|file):/i.test(normalized)) return fb;
    if (/^data:/i.test(normalized)) {
      return /^data:image\/(png|jpe?g|webp|gif|avif);base64,/i.test(normalized) ? raw : fb;
    }
    if (/^(https?:\/\/|\/(?![\/\\])|\.\/|\.\.\/|#|images\/|pages\/|mailto:|tel:)/i.test(normalized)) {
      return raw;
    }
    if (/^[^:/?#\\]+(?:[/?#]|$)/.test(raw)) {
      return raw;
    }
    return fb;
  }

  // Default end date for the seasonal Christmas & New Year promo (14 days from default seed)
  function getDefaultPromoEndIso() {
    var d = new Date('2027-01-03T23:59:59+05:30');
    if (d.getTime() <= Date.now()) {
      d = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    }
    return d.toISOString();
  }

  var DEFAULT_PROMO_SALE = {
    enabled: true,
    theme: 'christmas_newyear',
    badge: 'Christmas & New Year offer',
    headline: 'Holiday & New Year Silicon Sale',
    subheadline: 'Start 2027 with hands-on RTL, SystemVerilog, UVM, FPGA, and Embedded training. Savings apply automatically on eligible programs.',
    discountType: 'percentage',
    discountValue: 20,
    promoCode: 'NEWYEAR20',
    scope: 'all',
    selectedProgramIds: [],
    startsAt: '',
    endsAt: getDefaultPromoEndIso(),
    ctaText: 'View discounted programs',
    redirectUrl: 'pages/programs.html?sale=1',
    popupDelaySeconds: 1.5,
    frequency: 'session',
    showAnnouncementBar: true,
    showCountdown: true,
    showSnowEffect: true,
    siteVibesEnabled: true,
    footerNote: 'Discount auto-applies on eligible training programs'
  };

  var DEFAULT_ACHIEVERS_STATE = {
    custom: [],
    deleted: []
  };

  // ==========================================================================
  // DEFAULT CONTENT (Matches existing live copy 1:1)
  // ==========================================================================
  var DEFAULT_TESTIMONIALS = {
    heroBadge: 'Straight from the Engineers',
    heroTitle: 'Engineering Stories & Testimonials',
    heroSubtitle: 'Real experiences and feedback from graduates and professionals working across RTL design, UVM verification, and silicon tape-out flows.',
    writtenSectionLabel: 'Verified Alumni Reviews',
    writtenSectionTitle: 'What Our Students Say',
    writtenSectionSubtitle: 'Honest feedback from engineers who completed our hands-on RTL, SystemVerilog, UVM, and scripting tracks.',
    wallLabel: 'Alumni Success & Placements',
    wallTitle: 'Wall of Achievers',
    wallSubtitle: 'Meet the engineers who trained with VLSI Insights and transitioned into top semiconductor MNCs, design teams, and live campus training programs.',
    ctaTitle: 'Ready to Launch Your Semiconductor Career?',
    ctaDesc: 'Join hundreds of successful engineers trained on production EDA tool flows with verified placement assistance.',
    reviews: [
      {
        id: 'rev_1',
        name: 'Rahul',
        company: 'Qualcomm',
        role: 'RTL Design Engineer · Batch of 2024',
        avatar: 'images/Students_photo/rahul.jpg',
        rating: 5,
        quote: 'The deep-dive RTL microarchitecture module gave me the exact hands-on experience needed to clear multi-round interviews at a leading semiconductor firm.'
      },
      {
        id: 'rev_2',
        name: 'Arjun Mehta',
        company: 'Intel',
        role: 'ASIC Verification Engineer · Batch of 2024',
        avatar: '',
        rating: 5,
        quote: 'The UVM testbench and AXI protocol verification project gave me the practical confidence I needed. The interviewers specifically grilled me on constrained random test generation, and I was able to answer from real lab experience.'
      },
      {
        id: 'rev_3',
        name: 'Priyam Roy',
        company: 'Cadence',
        role: 'Scripting Engineer · Batch of 2024',
        avatar: 'images/Students_photo/Priyam%20Roy.jpeg',
        rating: 5,
        quote: 'Automating EDA regression runs using Python, Makefile, and TCL scripting was an eye-opener. It helped me land an automation role managing high-throughput verification farms.'
      }
    ]
  };

  var DEFAULT_ABOUT_OWNER = {
    badge: 'About Me',
    name: 'Pranjal Sharma',
    role: 'Chip Design Engineer turned Educator. Helping electronics graduates break into the semiconductor industry since 2023.',
    headshotLabel: 'Pranjal Sharma',
    headshotSub: 'CEO & Founder · Chip Design Specialist',
    stats: [
      { value: '500+', label: 'Students Trained', desc: 'Graduates placed at leading technology companies across India and abroad' },
      { value: '50+', label: 'MNC Hiring Partners', desc: 'Multinational companies who actively hire from the VLSI Insights network' },
      { value: '3+', label: 'Years in Industry', desc: 'Real-world experience at NXP Semiconductors, Agnisys, and 3ST Technologies' },
      { value: '2', label: 'IEEE Publications', desc: 'Research papers published in IEEE (2022) covering communication and chip verification' }
    ],
    visionLabel: 'Vision',
    visionHeading: 'In His Own Words',
    pullQuote: '"Empowering the Next Generation of VLSI Enthusiasts — every electronics graduate deserves a real shot at a career in chip design."',
    bioParagraphs: [
      'I started VLSI Insights because I faced those exact challenges myself. Fresh out of engineering college, I had a degree but no practical skills that companies actually look for. There was a huge gap between what universities teach and what the semiconductor industry needs — and almost nobody was bridging it.',
      "After working at top MNC's and getting an M.Tech with Honours, I realised I could use everything I learned on the job to help the next batch of engineers skip the years of confusion I went through. Since founding VLSI Insights in 2023, we have trained over 500 students and placed them in technology companies across India and abroad."
    ],
    journeyHeading: 'Professional Journey',
    journey: [
      {
        meta: '2016 - 2020 · EDUCATION',
        title: 'B.Tech in Electronics Engineering',
        desc: 'Completed a Bachelor of Technology from Raj Kumar Goel Institute of Technology, AKTU — building a strong foundation in electronics and digital systems.'
      },
      {
        meta: '2020 - 2021 · FIRST INDUSTRY ROLE',
        title: 'Chip Design Engineer, 3ST Technologies',
        desc: 'Started his professional journey working on 5G technology projects, gaining hands-on experience in real-world chip design workflows used by major telecom companies.'
      },
      {
        meta: '2021 - 2022 · ADVANCED ENGINEERING',
        title: 'Design Verification Engineer, Agnisys',
        desc: 'Worked at a leading chip automation company, specialising in verifying that chip designs behave correctly before they go into production. Also completed an M.Tech with Honours from AKTU (Ajay Kumar Garg Engineering College) alongside this role.'
      },
      {
        meta: '2022 - 2023 · SEMICONDUCTOR LEADERSHIP',
        title: 'Engineer, NXP Semiconductors & Semi Designs',
        desc: "Joined NXP Semiconductors — one of the world's largest chip makers — working on complex digital chip projects. Also published two research papers in IEEE, the world's leading engineering journal."
      },
      {
        meta: '2023 - PRESENT · FOUNDER',
        title: 'CEO & Founder, VLSI Insights',
        desc: 'Founded VLSI Insights to close the gap between college education and industry expectations. Has since trained over 500 students and placed them in top technology companies, partnering with 50+ MNCs along the way.'
      }
    ],
    expertiseHeading: 'Areas of Expertise',
    expertise: [
      { title: 'Chip Design', desc: 'Designing the logic and structure of digital chips, from the early concept stage all the way to a working prototype ready for manufacturing.' },
      { title: 'Design Verification', desc: 'Testing and validating chip designs using industry-standard tools to make sure everything works correctly before it goes into production.' },
      { title: '5G Technology', desc: 'Hands-on experience with 5G communication systems at the hardware level, understanding how modern networks are built into chips.' },
      { title: 'Embedded Systems', desc: 'Programming microcontrollers and small computers that power everyday devices — from medical equipment to smart home gadgets.' },
      { title: 'Research & Publishing', desc: "Published researcher in IEEE — the world's largest technical professional organisation. Research covers communication protocols and chip testing methods." },
      { title: 'Career Mentoring', desc: 'Trained 500+ students and guided them from college graduation to landing real jobs at top technology companies — with a practical, industry-first approach.' }
    ],
    notableHeading: 'Notable Work & Achievements',
    notable: [
      {
        title: 'IEEE Research Publication',
        desc: 'Published two research papers in IEEE (2022): one on UART Communication Protocol analysis and one on FIFO design and verification using layered testbench and assertion techniques. Both are widely referenced in the engineering community.'
      },
      {
        title: '500+ Engineers Placed at Top Companies',
        desc: 'Built the VLSI Insights training program from scratch and has successfully helped over 500 graduates land jobs at leading technology companies across India and internationally, partnering with 50+ MNCs to make it happen.'
      },
      {
        title: 'Industry Experience at NXP Semiconductors',
        desc: 'Worked directly at NXP Semiconductors, one of the top chip-making companies in the world. This real industry experience is what makes VLSI Insights training different — every lesson is grounded in actual workplace practice.'
      }
    ],
    speakingHeading: 'Speaking & Technical Writing',
    speaking: [
      { type: 'IEEE Research Paper', title: 'Analysis of UART Communication Protocol', event: 'Published in IEEE · 2022 · Lead Author' },
      { type: 'IEEE Research Paper', title: 'Design and Verification of Generic FIFO Using Layered Testbench and Assertion Technique', event: 'Published in IEEE · 2022 · Lead Author' },
      { type: 'Career Guidance', title: 'How to Break into the Semiconductor Industry', event: 'VLSI Insights YouTube Channel · vlsiinsights9' },
      { type: 'Mentorship Programme', title: 'From Electronics Graduate to Chip Design Professional', event: '500+ Students Mentored · Ongoing' }
    ],
    ctaHeading: 'Connect Directly with Pranjal Sharma',
    ctaDesc: 'Whether you want to join a training program, get career advice, or explore a corporate partnership — Pranjal is directly reachable and happy to help.'
  };

  var DEFAULT_ABOUT_COMPANY = {
    heroBadge: 'About the Company',
    heroTitle: 'We bridge academia and the semiconductor industry',
    heroSubtitle: 'Founded by veteran tape-out engineers to resolve the chronic disconnect between textbook digital theory and high-stakes silicon execution.',
    storyHeading: 'Founded on a practical problem',
    storyParagraphs: [
      'Every year, thousands of engineering graduates step out with degrees in electronics and computer engineering, yet semiconductor design houses face acute hiring pinches for job-ready verification and physical design specialists. Traditional curricula lean heavily on outdated textbook syntheses, rarely exposing students to modern multi-corner timing closure, SystemVerilog UVM testbenches, or commercial EDA toolchains.',
      "VLSI Insights was established to dismantle that barrier. We built a training and consulting ecosystem where learning mimics actual engineering cycles in Tier-1 design centers. Our learners don't memorize definitions; they write synthesizable RTL, debug race conditions, design clock-domain crossing synchronizers, and bring peripheral IP blocks through full verification suites.",
      'Over the past five years, we have expanded from intensive student mentoring batches to trusted academic partnerships with leading universities and corporate upskilling programs for global semiconductor enterprises. By uniting technical rigor with hands-on labs, we equip engineers to walk directly onto active project floors on day one.'
    ],
    pillarsHeading: 'Core Operational Focus',
    pillars: [
      { title: 'Tape-out Fidelity', desc: 'Simulating true industry constraints, design rule checks, and signoff metrics across every lab exercise.' },
      { title: 'Curriculum Agility', desc: 'Continuously updating tracks to match current EDA methodologies, RISC-V extensions, and edge AI workloads.' },
      { title: 'Accountable Mentorship', desc: 'Direct technical reviews, code pull-request feedback, and one-on-one architecture critiques from working professionals.' }
    ],
    valuesHeading: 'Our Mission and Values',
    values: [
      { title: 'Practical Precision', body: 'Hands-on EDA labs and silicon-realistic testbenches always take precedence over passive lectures. If it cannot be simulated, synthesized, and verified, it is not ready for the floor.' },
      { title: 'Industry Fidelity', body: 'Our training tracks and consulting offerings are mapped directly to live Tier-1 semiconductor job profiles and production requirements, ensuring zero ramp-up time for recruited engineers.' },
      { title: 'Sustainable Mentorship', body: 'We invest in long-term engineering development. Our mentors remain lifelong technical contacts, fostering an alumni network spanning leading fabless and EDA enterprises.' }
    ],
    servicesHeading: 'Services at a Glance',
    services: [
      { title: 'VLSI Designs', desc: 'Front-end RTL coding, synthesis, static timing analysis, and physical implementation cycles.' },
      { title: 'Embedded Systems', desc: 'Bare-metal microcontrollers, FreeRTOS architectures, driver development, and board bring-up.' },
      { title: 'AI Models', desc: 'Deploying quantized inference pipelines, edge ML optimizations, and hardware acceleration.' },
      { title: 'SOC Verification', desc: 'UVM testbench architecture, constrained random verification, and functional coverage closure.' },
      { title: 'Digital Marketing', desc: 'Technical content strategy, SEO, and paid performance campaigns for engineering enterprises.' },
      { title: 'Web Development', desc: 'Modern web applications, high-performance dashboards, and secure educational client portals.' }
    ],
    teamHeading: 'Our Leadership & Core Team',
    team: [
      {
        name: 'Pranjal Sharma',
        initials: 'PS',
        role: 'CEO & Founder',
        avatar: 'images/team/pranjal-sharma.jpg',
        bio: 'CEO and Founder of VLSI Insights. Experienced Design Verification Engineer specializing in AMBA protocols, Verilog, high-performance interconnect architectures, UVM testbenches, and industry mentorship.',
        linkedin: 'https://www.linkedin.com/in/pranjalsharma98/'
      },
      {
        name: 'Mansi Kaushik',
        initials: 'MK',
        role: 'Director',
        avatar: 'images/team/mansi-kaushik.jpg',
        bio: 'Director at VLSI Insights leading performance marketing strategy, digital operations, lead generation, multichannel automation campaigns, and student outreach.',
        linkedin: 'https://www.linkedin.com/in/themansikaushik'
      },
      {
        name: 'Amol Singhal',
        initials: 'AS',
        role: 'Lead Web Developer & Technical Systems Architect',
        avatar: 'images/team/amol-singhal.jpg',
        bio: 'Leads web development and technology infrastructure at VLSI Insights, architecting modern web platforms, interactive learning tools, and automated digital workflows.',
        linkedin: 'https://www.linkedin.com/in/amol-singhal257/'
      }
    ],
    testimonialsHeading: 'What Our Engineers & Partners Say',
    testimonialsSubtitle: 'Engineers trained at VLSI Insights are currently working at tier-1 semiconductor companies including Qualcomm, Synopsys, Intel, Cadence, ARM, and NXP.',
    ctaHeading: 'Want to collaborate with VLSI Insights?',
    ctaDesc: 'Whether you represent an institution seeking placement curriculum alignment or an enterprise looking to upskill design engineers, we are ready to partner.'
  };

  function getClient() {
    if (typeof global.getSupabaseClient === 'function') {
      return global.getSupabaseClient();
    }
    return global.sb || null;
  }

  function getLocal(key) {
    try {
      var raw = localStorage.getItem(STORAGE_PREFIX + key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }

  function setLocal(key, payload) {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(payload));
      return { ok: true };
    } catch (e) {
      return { ok: false, error: (e && e.name === 'QuotaExceededError') ? 'Browser storage is full (try a smaller image or image URL).' : (e.message || 'localStorage write failed') };
    }
  }

  function removeLocal(key) {
    try {
      localStorage.removeItem(STORAGE_PREFIX + key);
      localStorage.removeItem(META_PREFIX + key);
    } catch (e) {}
  }

  function getMeta(key) {
    try {
      var raw = localStorage.getItem(META_PREFIX + key);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { updatedAt: null, pendingSync: false };
  }

  function setMeta(key, meta) {
    try {
      localStorage.setItem(META_PREFIX + key, JSON.stringify(meta));
    } catch (e) {}
  }

  function getDefault(key) {
    if (key === 'programs') return clone(global.VLSI_DEFAULT_PROGRAMS || []);
    if (key === 'testimonials') return clone(DEFAULT_TESTIMONIALS);
    if (key === 'achievers') return clone(DEFAULT_ACHIEVERS_STATE);
    if (key === 'promo_sale') return clone(DEFAULT_PROMO_SALE);
    if (key === 'about_owner') return clone(DEFAULT_ABOUT_OWNER);
    if (key === 'about_company') return clone(DEFAULT_ABOUT_COMPANY);
    if (key === 'blogs') return [];
    if (key === 'admin_emails') return [];
    if (key === 'google_reviews') return { businessName: 'VLSI Insights', rating: 0, userRatingCount: 0, googleMapsUri: 'https://www.google.com/search?q=vlsi+insights+reviews#lrd=0x84de0b105d8aa553:0x5e516d39320f619a,1', reviews: [], syncedAt: null };
    return {};
  }

  function mergeDefaults(key, data) {
    var def = getDefault(key);
    if (data == null) return def;
    if (Array.isArray(def)) {
      if (key === 'blogs' || key === 'admin_emails') return Array.isArray(data) ? data : [];
      return Array.isArray(data) && data.length > 0 ? data : def;
    }
    var merged = Object.assign({}, def, data);
    // Explicitly preserve empty arrays for user-curated lists (e.g. deleted all reviews)
    if (key === 'testimonials' && Array.isArray(data.reviews)) {
      merged.reviews = data.reviews;
    }
    if (key === 'achievers') {
      merged.custom = Array.isArray(data.custom) ? data.custom : [];
      merged.deleted = Array.isArray(data.deleted) ? data.deleted : [];
    }
    if (key === 'promo_sale') {
      merged.selectedProgramIds = Array.isArray(data.selectedProgramIds) ? data.selectedProgramIds : [];
    }
    return merged;
  }

  /**
   * Synchronous instant getter (from localStorage cache or defaults)
   */
  function getCached(key) {
    return mergeDefaults(key, getLocal(key));
  }

  /**
   * Async loader: fetches latest from Supabase `site_content`, compares timestamps
   * so unsynced local edits/deletions are NEVER overwritten on refresh.
   */
  async function load(key) {
    var localRaw = getLocal(key);
    var localMeta = getMeta(key);
    var fallback = mergeDefaults(key, localRaw);
    var client = getClient();
    if (!client || !client.from) return fallback;

    try {
      var res = await client
        .from('site_content')
        .select('payload, updated_at')
        .eq('content_key', key)
        .maybeSingle();

      if (!res.error && res.data && res.data.payload) {
        var cloudTs = res.data.updated_at ? Date.parse(res.data.updated_at) : 0;
        var localTs = localMeta.updatedAt ? Date.parse(localMeta.updatedAt) : 0;

        // If the browser has newer or pending unsynced edits, keep local copy!
        if (localRaw !== null && (localMeta.pendingSync || (localTs && cloudTs && localTs > cloudTs))) {
          return fallback;
        }

        var merged = mergeDefaults(key, res.data.payload);
        setLocal(key, merged);
        setMeta(key, {
          updatedAt: res.data.updated_at || new Date().toISOString(),
          pendingSync: false
        });
        return merged;
      }
    } catch (e) {
      // Table not created yet or offline — fallback silently
    }
    return fallback;
  }

  /**
   * Saves content to localStorage immediately (with timestamp + pendingSync)
   * AND attempts Supabase upsert.
   * Returns { ok: boolean, localSaved: boolean, syncedToCloud: boolean, error?: string }
   */
  async function save(key, payload, adminEmail) {
    var nowIso = new Date().toISOString();
    var localRes = setLocal(key, payload);
    if (localRes.ok) {
      setMeta(key, { updatedAt: nowIso, pendingSync: true });
    }

    var client = getClient();
    if (!client || !client.from) {
      return {
        ok: localRes.ok,
        localSaved: localRes.ok,
        syncedToCloud: false,
        error: localRes.ok ? 'Supabase client unavailable (saved locally).' : localRes.error
      };
    }

    try {
      var res = await client
        .from('site_content')
        .upsert(
          {
            content_key: key,
            payload: payload,
            updated_by: adminEmail || 'admin',
            updated_at: nowIso
          },
          { onConflict: 'content_key' }
        );

      if (res.error) {
        return {
          ok: localRes.ok,
          localSaved: localRes.ok,
          syncedToCloud: false,
          error: res.error.message
        };
      }
      if (localRes.ok) {
        setMeta(key, { updatedAt: nowIso, pendingSync: false });
      }
      return { ok: true, localSaved: localRes.ok, syncedToCloud: true };
    } catch (e) {
      return {
        ok: localRes.ok,
        localSaved: localRes.ok,
        syncedToCloud: false,
        error: e.message || 'Cloud sync failed'
      };
    }
  }

  async function reset(key) {
    var defVal = getDefault(key);
    var nowIso = new Date().toISOString();
    var deletedInCloud = false;
    var client = getClient();
    if (client && client.from) {
      try {
        var delRes = await client.from('site_content').delete().eq('content_key', key);
        if (!delRes || !delRes.error) deletedInCloud = true;
      } catch (e) {}
    }
    if (deletedInCloud) {
      removeLocal(key);
    } else {
      // Keep reset state locally with pendingSync so refresh NEVER brings back old cloud row
      setLocal(key, defVal);
      setMeta(key, { updatedAt: nowIso, pendingSync: true });
    }
    return defVal;
  }

  global.VlsiCMS = {
    STORAGE_PREFIX: STORAGE_PREFIX,
    META_PREFIX: META_PREFIX,
    DEFAULT_TESTIMONIALS: DEFAULT_TESTIMONIALS,
    DEFAULT_PROMO_SALE: DEFAULT_PROMO_SALE,
    DEFAULT_ABOUT_OWNER: DEFAULT_ABOUT_OWNER,
    DEFAULT_ABOUT_COMPANY: DEFAULT_ABOUT_COMPANY,
    escapeHtml: escapeHtml,
    safeUrl: safeUrl,
    getDefault: getDefault,
    getCached: getCached,
    getMeta: getMeta,
    load: load,
    save: save,
    reset: reset
  };
})(window);
