/**
 * VLSI Insights Website CMS (site-cms.js)
 * Manages admin-editable content for:
 *   1. programs        -> programs.html
 *   2. testimonials    -> testimonials.html & about-company.html spotlight
 *   3. about_owner     -> about-owner.html (About Me)
 *   4. about_company   -> about-company.html (About Company)
 *
 * Dual persistence:
 *   - Primary: Supabase table `site_content` (visible to all visitors globally)
 *   - Cache/Fallback: localStorage (`vlsi_cms_<key>`) for instant render & offline safety
 */
(function (global) {
  'use strict';

  var STORAGE_PREFIX = 'vlsi_cms_';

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
        name: 'Pooja Shukla',
        company: 'NXP',
        role: 'RTL Design Engineer · Batch of 2023',
        avatar: 'images/Students_photo/Pooja%20Shukla.jpeg',
        rating: 5,
        quote: 'Unlike standard theoretical college labs, here we simulated actual multi-clock SoCs. Building SystemVerilog testbenches with UVM factory overrides gave me immense confidence.'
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
    } catch (e) {}
  }

  function removeLocal(key) {
    try {
      localStorage.removeItem(STORAGE_PREFIX + key);
    } catch (e) {}
  }

  function getDefault(key) {
    if (key === 'programs') return clone(global.VLSI_DEFAULT_PROGRAMS || []);
    if (key === 'testimonials') return clone(DEFAULT_TESTIMONIALS);
    if (key === 'about_owner') return clone(DEFAULT_ABOUT_OWNER);
    if (key === 'about_company') return clone(DEFAULT_ABOUT_COMPANY);
    if (key === 'blogs') return [];
    return {};
  }

  function mergeDefaults(key, data) {
    var def = getDefault(key);
    if (!data) return def;
    if (Array.isArray(def)) {
      if (key === 'blogs') return Array.isArray(data) ? data : [];
      return Array.isArray(data) && data.length > 0 ? data : def;
    }
    return Object.assign({}, def, data);
  }

  /**
   * Synchronous instant getter (from localStorage cache or defaults)
   */
  function getCached(key) {
    return mergeDefaults(key, getLocal(key));
  }

  /**
   * Async loader: fetches latest from Supabase `site_content`, updates cache,
   * and falls back cleanly to localStorage / defaults if offline or table missing.
   */
  async function load(key) {
    var fallback = getCached(key);
    var client = getClient();
    if (!client || !client.from) return fallback;

    try {
      var res = await client
        .from('site_content')
        .select('payload, updated_at')
        .eq('content_key', key)
        .maybeSingle();

      if (!res.error && res.data && res.data.payload) {
        var merged = mergeDefaults(key, res.data.payload);
        setLocal(key, merged);
        return merged;
      }
    } catch (e) {
      // Table not created yet or offline — fallback silently
    }
    return fallback;
  }

  /**
   * Saves content to localStorage immediately AND attempts Supabase upsert.
   * Returns { ok: true, syncedToCloud: boolean, error?: string }
   */
  async function save(key, payload, adminEmail) {
    setLocal(key, payload);
    var client = getClient();
    if (!client || !client.from) {
      return { ok: true, syncedToCloud: false, error: 'Supabase client unavailable (saved locally).' };
    }

    try {
      var res = await client
        .from('site_content')
        .upsert(
          {
            content_key: key,
            payload: payload,
            updated_by: adminEmail || 'admin',
            updated_at: new Date().toISOString()
          },
          { onConflict: 'content_key' }
        );

      if (res.error) {
        return { ok: true, syncedToCloud: false, error: res.error.message };
      }
      return { ok: true, syncedToCloud: true };
    } catch (e) {
      return { ok: true, syncedToCloud: false, error: e.message || 'Cloud sync failed' };
    }
  }

  async function reset(key) {
    removeLocal(key);
    var client = getClient();
    if (client && client.from) {
      try {
        await client.from('site_content').delete().eq('content_key', key);
      } catch (e) {}
    }
    return getDefault(key);
  }

  global.VlsiCMS = {
    STORAGE_PREFIX: STORAGE_PREFIX,
    DEFAULT_TESTIMONIALS: DEFAULT_TESTIMONIALS,
    DEFAULT_ABOUT_OWNER: DEFAULT_ABOUT_OWNER,
    DEFAULT_ABOUT_COMPANY: DEFAULT_ABOUT_COMPANY,
    escapeHtml: escapeHtml,
    getDefault: getDefault,
    getCached: getCached,
    load: load,
    save: save,
    reset: reset
  };
})(window);
