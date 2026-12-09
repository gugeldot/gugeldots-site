// ==========================================================================
// Reports page - report cards, PDF viewer and language toggle
// ==========================================================================

// Set `pdf` to the exported file once a report is ready; null shows "Coming soon".
// `sha256`: hardcoded checksum of that exact pdf file, computed with `sha256sum reports/<file>.pdf`.
// Recompute and update it by hand whenever a report's pdf is regenerated/replaced.
// icon: file name in resources/icons (png unless `ext` says otherwise)
// group: machines (12 easy boxes) | labs (5 large labs) | guides (2 study guides)
const REPORTS = [
    { group: 'machines', name: 'Editorial',   icon: 'editorial',   meta: 'Hack The Box · Linux · Easy',   tags: ['SSRF', 'Git secrets', 'Sudo abuse'],            pdf: 'reports/editorial.pdf', sha256: 'cd6f05fddad325f0a2722cd6833b2dcbc0221bf7a4fb5e6d7626758c860f0dd6' },
    { group: 'machines', name: 'MonitorsTwo', icon: 'monitorstwo', meta: 'Hack The Box · Linux · Easy',   tags: ['Web RCE', 'Docker', 'Cacti'],        pdf: 'reports/monitorstwo.pdf', sha256: '4814428936b46836c3d68fa200b1e467f3cdcf90a83fc053305380dd30d3fb3b' },
    { group: 'machines', name: 'TwoMillion',  icon: 'twomillion',  meta: 'Hack The Box · Linux · Easy',   tags: ['API abuse', 'RCE', 'Kernel exploit'],           pdf: 'reports/twomillion.pdf', sha256: '8b83bb2f3258849dae236f080e7e7dcff8562ecec15be8de0e5e57d24d0ea77c' },
    { group: 'machines', name: 'Sea',         icon: 'sea',         meta: 'Hack The Box · Linux · Easy',   tags: ['XSS', 'Tunneling', 'SUID'],                     pdf: 'reports/sea.pdf', sha256: '967e284fa76ee894f12a8d8010a51f3f6944388cfc724345c5bbc0c8afa56ad3' },
    { group: 'machines', name: 'Fluffy',      icon: 'fluffy',      meta: 'Hack The Box · Windows · Easy', tags: ['Active Directory', 'ADCS', 'ESC16'], pdf: 'reports/fluffy.pdf', sha256: '5a6e7775e5a21ae601822a7fbfd365a089c098ea01afd6e5b62cb58a360f78d0' },
    { group: 'machines', name: 'Support',     icon: 'support',     meta: 'Hack The Box · Windows · Easy', tags: ['Active Directory', 'LDAP', 'RBCD'],             pdf: 'reports/support.pdf', sha256: '37bb54ba7573b523485d32da0cf93c2183c4652305a82767fa4c15c377e4ef60' },
    { group: 'machines', name: 'Pilgrimage',  icon: 'pilgrimage',  meta: 'Hack The Box · Linux · Easy',   tags: ['Git secrets', 'File read', 'Cron'],             pdf: 'reports/pilgrimage.pdf', sha256: 'c6cf36e881fcd62e6aff8c09ff3a6e2bc2ed9d23138884066c104047528c9b00' },
    { group: 'machines', name: 'Keeper',      icon: 'keeper',      meta: 'Hack The Box · Linux · Easy',   tags: ['Default creds', 'KeePass', 'SSH keys'],         pdf: 'reports/keeper.pdf', sha256: '214a5362ac0823d1d159aea8b6758e0b2f442eda3af24a9247863a4cb91acd49' },
    { group: 'machines', name: 'Analytics',   icon: 'analytics',   meta: 'Hack The Box · Linux · Easy',   tags: ['Web RCE', 'Docker', 'Kernel exploit'],          pdf: 'reports/analytics.pdf', sha256: 'b562649c5c554fbd1f66c311676e160bebcb4b73afed55eec677b28dc7f37a03' },
    { group: 'machines', name: 'Valentine',   icon: 'valentine',   meta: 'Hack The Box · Linux · Easy',   tags: ['Heartbleed', 'SSH keys', 'tmux'],               pdf: 'reports/valentine.pdf', sha256: 'e2f334fbdf95af62e5bcfb1df36df58a5b9f8957fc4def77a1c2b6750b03f775' },
    { group: 'machines', name: 'Cicada',      icon: 'cicada',      meta: 'Hack The Box · Windows · Easy', tags: ['Active Directory', 'SMB', 'SeBackup'],          pdf: 'reports/cicada.pdf', sha256: '693d95be72ff8691c3adb9c7e87641c00e2da7e255908dc6171021a749309dff' },
    { group: 'machines', name: 'SteamCloud',  icon: 'steamcloud',  meta: 'Hack The Box · Linux · Easy',   tags: ['Kubernetes', 'Kubelet', 'Pod escape'],    pdf: 'reports/steamcloud.pdf', sha256: '26788425db12d0276891baa5b6a471cefce658e5413e7890bf923d9030e23b12' },
    { group: 'machines', name: 'Paper',       icon: 'paper',       meta: 'Hack The Box · Linux · Easy',   tags: ['WordPress', 'Info leak', 'Rocket.Chat'],  pdf: 'reports/paper.pdf', sha256: 'e34deb5c864c476f94fcd1fc24e309221e7071356ed2490f88c402ce61e25aff' },
    { group: 'machines', name: 'Usage',       icon: 'usage',       meta: 'Hack The Box · Linux · Easy',   tags: ['SQL injection', 'Laravel', '7-Zip abuse'], pdf: 'reports/usage.pdf', sha256: 'ec43651bffd6b3a379b32c69ce869d470455abc26defd7d01a9cd0127d36bbe0' },
    { group: 'machines', name: 'Artificial',  icon: 'artificial',  meta: 'Hack The Box · Linux · Easy',   tags: ['Keras RCE', 'SQLite creds', 'Backrest'],  pdf: 'reports/artificial.pdf', sha256: '3f1436b8f90bed01923f40c75a718c86338e92934f96268dcdeb3a57abdd5f02' },

    { group: 'labs', name: 'Wreath',         icon: 'wreath',         meta: 'TryHackMe · 3 hosts',        tags: ['Pivoting', 'Multi-host'],                  pdf: 'reports/wreath.pdf', sha256: '89cf60bd1da92b736580e57848e547b6988109d571a3fa7dd3f351408af351ae' },
    { group: 'labs', name: 'BigPivoting',    icon: 'bigpivoting',    meta: 'Dockerlabs · 5 hosts',       tags: ['Pivoting', 'Chisel & Socat', 'Path Traversal'], pdf: 'reports/bigpivoting.pdf', sha256: '914d521e346ae88a931181f4ac4a94718fdedf6672ec6daa10f300dcf10bbb44' },
    { group: 'labs', name: 'LittlePivoting', icon: 'littlepivoting', meta: 'Dockerlabs · 3 hosts',       tags: ['Pivoting', 'Chisel & Socat', 'LFI'],       pdf: 'reports/littlepivoting.pdf', sha256: '45706ed4cad555a20690aabe6b0af62327ebe99778360d33bb767a82904e83d9' },
    { group: 'labs', name: 'Blackfield',     icon: 'blackfield',     meta: 'Hack The Box · Windows',     tags: ['Active Directory', 'AS-REP Roasting', 'Pass-the-Hash'], pdf: 'reports/blackfield.pdf', sha256: 'b2e7edbd1292d7be23df9762d6f3bc141e675df39eb48a9f1c42cbcdc7e0f12b' },
    { group: 'labs', name: 'Dante',          icon: 'dante', big: true, meta: 'HTB Pro Lab · Multi-host',   tags: ['Active Directory', 'Pivoting'],            pdf: null },
    { group: 'labs', name: 'Wanderer',       icon: 'wanderer', ext: 'svg', big: true, meta: 'HTB Pro Lab · Recon',        tags: ['Recon', 'Lateral movement'],               pdf: null },

    { group: 'guides', name: 'eJPTv2 Study Guide',  icon: 'ejptv2', ext: 'svg', meta: 'INE · Study guide', tags: ['eJPT', 'Core concepts', 'Methodology'], pdf: 'reports/ejptv2.pdf', sha256: '9f84cd1c82872453618cbc8de117876332376957aac1268817cbc9a61b21d58b' },
    { group: 'guides', name: 'eCPPTv3 Study Guide', icon: 'ecpptv3', ext: 'svg', meta: 'INE · Study guide', tags: ['eCPPT', 'AD & Pivoting', 'Methodology'], pdf: 'reports/ecpptv3.pdf', sha256: '574f0aacf5671ee55b9f941337bffb06d64d24d625b0a17ef5964c3c3cdb5146' }
];

const I18N = {
    en: {
        soon: 'Coming soon', ready: 'Available', view: 'View report',
        viewGuide: 'Open guide',
        checksumCopied: 'Copied!', checksumTitle: 'Click to copy the full SHA-256 hash',
        guide: {
            glance: 'At a glance', path: 'Learning path', concepts: 'Core concepts',
            resources: 'Resources that actually help', readFull: 'Read the full guide (PDF)',
            official: 'Official certification page', close: 'Close'
        },
        groups: {
            machines: ['Machines', ''],
            labs: ['Labs & Large Machines', 'Multi-host environments: Active Directory, pivoting and recon'],
            guides: ['Study Guides', 'Public syllabus, methodology and tooling only — no exam content']
        }
    },
    es: {
        soon: 'Próximamente', ready: 'Disponible', view: 'Ver informe',
        viewGuide: 'Abrir guía',
        checksumCopied: '¡Copiado!', checksumTitle: 'Clic para copiar el hash SHA-256 completo',
        guide: {
            glance: 'De un vistazo', path: 'Ruta de aprendizaje', concepts: 'Conceptos clave',
            resources: 'Recursos que de verdad ayudan', readFull: 'Leer la guía completa (PDF)',
            official: 'Página oficial de la certificación', close: 'Cerrar'
        },
        groups: {
            machines: ['Máquinas', ''],
            labs: ['Labs y máquinas grandes', 'Entornos multi-host: Active Directory, pivoting y reconocimiento'],
            guides: ['Guías de estudio', 'Solo syllabus público, metodología y herramientas — sin contenido de examen']
        }
    }
};

function shortHash(hash) {
    return `${hash.slice(0, 6)}…${hash.slice(-6)}`;
}

function updateChecksumBadge(sha256) {
    const t = I18N[reportsLanguage];
    const btn = document.getElementById('pdfChecksum');
    if (!sha256) {
        btn.hidden = true;
        return;
    }
    btn.hidden = false;
    btn.textContent = `SHA-256 ${shortHash(sha256)}`;
    btn.title = t.checksumTitle;
    btn.dataset.fullHash = sha256;
}

let reportsLanguage = 'en';

function escapeHtml(text) {
    const el = document.createElement('div');
    el.textContent = text;
    return el.innerHTML;
}

function renderCard(r, t) {
    const ready = Boolean(r.pdf);
    const guideKey = (r.group === 'guides' && typeof GUIDES_DETAIL !== 'undefined' && GUIDES_DETAIL[r.icon]) ? r.icon : null;
    const attrs = ready
        ? `class="report-card" tabindex="0" role="button" data-pdf="${escapeHtml(r.pdf)}" data-name="${escapeHtml(r.name)}" data-sha256="${escapeHtml(r.sha256 || '')}"${guideKey ? ` data-guide="${escapeHtml(guideKey)}"` : ''}`
        : 'class="report-card report-card--soon"';
    const icon = `<img src="resources/icons/${r.icon}.${r.ext || 'png'}" alt="" onerror="this.parentNode.classList.add('report-icon--missing');this.remove()">`;

    return `
    <article ${attrs}>
        <div class="report-body">
            ${ready ? '' : `<span class="report-status">${t.soon}</span>`}
            <h3>${escapeHtml(r.name)}</h3>
            <p class="report-meta">${escapeHtml(r.meta)}</p>
            <div class="report-tags">
                ${r.tags.map(tag => `<span class="report-tag">${escapeHtml(tag)}</span>`).join('')}
            </div>
            ${ready ? `<span class="report-cta">${guideKey ? t.viewGuide : t.view} &rarr;</span>` : ''}
        </div>
        <div class="report-icon${r.big ? ' report-icon--big' : ''}" data-initial="${escapeHtml(r.name.charAt(0))}">${icon}</div>
    </article>`;
}

function renderReports() {
    const t = I18N[reportsLanguage];

    document.getElementById('reportsGrid').innerHTML = ['machines', 'labs', 'guides'].map(group => {
        const items = REPORTS.filter(r => r.group === group);
        const [title, subtitle] = t.groups[group];
        return `
        <section class="report-group">
            <div class="report-group-head">
                <h2>${title} <span class="report-group-count">${items.length}</span></h2>
                ${subtitle ? `<p>${subtitle}</p>` : ''}
            </div>
            <div class="report-cards">${items.map(r => renderCard(r, t)).join('')}</div>
        </section>`;
    }).join('');
}

function applyReportsLanguage() {
    document.documentElement.lang = reportsLanguage;
    document.querySelectorAll('[data-en][data-es]').forEach(el => {
        el.innerHTML = el.dataset[reportsLanguage];
    });
    renderReports();
    // Re-render an open guide detail so its chrome follows the language switch
    const gm = document.getElementById('guideModal');
    if (gm && gm.classList.contains('active')) {
        const key = gm.dataset.openKey;
        if (key && GUIDES_DETAIL[key]) document.getElementById('guideContent').innerHTML = renderGuideDetail(key, I18N[reportsLanguage]);
    }
}

let pdfCloseTimer = null;
let pdfFallbackTimer = null;

function openPdfModal(name, pdf, sha256) {
    clearTimeout(pdfCloseTimer);
    clearTimeout(pdfFallbackTimer);
    const frame = document.getElementById('pdfFrame');
    frame.classList.remove('loaded');
    document.getElementById('pdfTitle').textContent = name;
    frame.src = pdf;
    // Some mobile browsers never fire load for an inline PDF: don't leave it invisible
    pdfFallbackTimer = setTimeout(() => frame.classList.add('loaded'), 2000);
    document.getElementById('pdfOpen').href = pdf;
    document.getElementById('pdfDownload').href = pdf;
    document.getElementById('pdfModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    updateChecksumBadge(sha256);
}

function closePdfModal() {
    document.getElementById('pdfModal').classList.remove('active');
    // Keep the page locked if the guide detail is still open behind the viewer
    if (!document.getElementById('guideModal').classList.contains('active')) document.body.style.overflow = '';
    // Blank the iframe only after the exit animation, or it would flash empty
    clearTimeout(pdfCloseTimer);
    clearTimeout(pdfFallbackTimer);
    pdfCloseTimer = setTimeout(() => {
        const frame = document.getElementById('pdfFrame');
        frame.classList.remove('loaded');
        frame.src = 'about:blank';
    }, 350);
}

function copyChecksum() {
    const btn = document.getElementById('pdfChecksum');
    const hash = btn.dataset.fullHash;
    if (!hash) return;
    navigator.clipboard.writeText(hash).catch(() => {});
    const t = I18N[reportsLanguage];
    const original = btn.textContent;
    btn.textContent = t.checksumCopied;
    btn.classList.add('pdf-checksum--copied');
    setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('pdf-checksum--copied');
    }, 1200);
}

// ---------- Study-guide detail ----------
const GUIDE_BADGE = {
    official: { en: 'Official', es: 'Oficial' },
    course:   { en: 'Course',   es: 'Curso' },
    video:    { en: 'Video',    es: 'Vídeo' },
    docs:     { en: 'Docs',     es: 'Docs' },
    lab:      { en: 'Lab',      es: 'Lab' },
    free:     { en: 'Free',     es: 'Gratis' }
};

function guideReport(key) {
    return REPORTS.find(r => r.group === 'guides' && r.icon === key) || {};
}

function renderGuideDetail(key, t) {
    const g = GUIDES_DETAIL[key];
    const rep = guideReport(key);
    const lang = reportsLanguage;
    const gl = t.guide;
    const L = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.en ?? '') : v;

    const glance = g.glance.map(x =>
        `<div class="gd-stat"><span class="gd-stat__k">${escapeHtml(x.k[lang])}</span><span class="gd-stat__v">${escapeHtml(x.v)}</span></div>`
    ).join('');

    const path = g.path.map((s, i) =>
        `<li><span class="gd-step__n">${i + 1}</span><span>${escapeHtml(L(s))}</span></li>`
    ).join('');

    const concepts = g.concepts.map(c => `<span class="gd-concept">${escapeHtml(L(c))}</span>`).join('');

    const resources = g.resources.map(grp => `
        <div class="gd-resgroup">
            <h4>${escapeHtml(grp.group[lang])}</h4>
            <div class="gd-reslist">
                ${grp.items.map(it => {
                    const badge = GUIDE_BADGE[it.b] || { en: it.b, es: it.b };
                    return `<a class="gd-res" href="${escapeHtml(it.u)}" target="_blank" rel="noopener noreferrer">
                        <span class="gd-res__badge gd-res__badge--${escapeHtml(it.b)}">${escapeHtml(badge[lang])}</span>
                        <span class="gd-res__body">
                            <span class="gd-res__t">${escapeHtml(L(it.t))} &nearr;</span>
                            <span class="gd-res__d">${escapeHtml(L(it.d))}</span>
                        </span>
                    </a>`;
                }).join('')}
            </div>
        </div>`).join('');

    return `
    <div class="gd-head">
        <img class="gd-badge" src="${escapeHtml(g.badge)}" alt="">
        <div class="gd-head__text">
            <h2>${escapeHtml(rep.name || key)}</h2>
            <p class="gd-fullname">${escapeHtml(g.fullName)}</p>
        </div>
        <button type="button" class="pdf-btn pdf-btn--close gd-close" onclick="closeGuideModal()">${escapeHtml(gl.close)}</button>
    </div>
    <div class="gd-scroll">
        <p class="gd-audience">${escapeHtml(GUIDES_AUDIENCE[lang])}</p>
        <p class="gd-summary">${escapeHtml(L(g.summary))}</p>

        <div class="gd-stats">${glance}</div>

        <figure class="gd-figure">${g.diagram}<figcaption>${escapeHtml(g.diagramCaption[lang])}</figcaption></figure>

        <h3 class="gd-h">${escapeHtml(gl.path)}</h3>
        <ol class="gd-steps">${path}</ol>

        <h3 class="gd-h">${escapeHtml(gl.concepts)}</h3>
        <div class="gd-concepts">${concepts}</div>

        <h3 class="gd-h">${escapeHtml(gl.resources)}</h3>
        ${resources}

        <div class="gd-actions">
            <button type="button" class="gd-cta" onclick="openGuidePdf('${escapeHtml(key)}')">${escapeHtml(gl.readFull)} &rarr;</button>
            <a class="gd-link" href="${escapeHtml(g.official)}" target="_blank" rel="noopener noreferrer">${escapeHtml(gl.official)} &nearr;</a>
        </div>
    </div>`;
}

function openGuideModal(key) {
    if (!GUIDES_DETAIL || !GUIDES_DETAIL[key]) return;
    const t = I18N[reportsLanguage];
    document.getElementById('guideContent').innerHTML = renderGuideDetail(key, t);
    const gm = document.getElementById('guideModal');
    gm.dataset.openKey = key;
    gm.classList.add('active');
    gm.scrollTop = 0;
    document.body.style.overflow = 'hidden';
}

function closeGuideModal() {
    document.getElementById('guideModal').classList.remove('active');
    if (!document.getElementById('pdfModal').classList.contains('active')) document.body.style.overflow = '';
}

function openGuidePdf(key) {
    const rep = guideReport(key);
    if (rep.pdf) openPdfModal(rep.name, rep.pdf, rep.sha256);
}

document.addEventListener('DOMContentLoaded', () => {
    // Language is chosen on the main page: it arrives via ?lang= (standalone) or postMessage (panel)
    const requested = new URLSearchParams(location.search).get('lang');
    if (I18N[requested]) reportsLanguage = requested;
    applyReportsLanguage();

    const grid = document.getElementById('reportsGrid');
    const openFromCard = card => {
        if (!card) return;
        if (card.dataset.guide) openGuideModal(card.dataset.guide);
        else if (card.dataset.pdf) openPdfModal(card.dataset.name, card.dataset.pdf, card.dataset.sha256);
    };
    grid.addEventListener('click', e => openFromCard(e.target.closest('.report-card')));
    grid.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openFromCard(e.target.closest('.report-card'));
        }
    });

    document.getElementById('pdfModal').addEventListener('click', e => {
        if (e.target.id === 'pdfModal') closePdfModal();
    });

    document.getElementById('guideModal').addEventListener('click', e => {
        if (e.target.id === 'guideModal') closeGuideModal();
    });

    document.getElementById('pdfChecksum').addEventListener('click', copyChecksum);

    document.getElementById('pdfFrame').addEventListener('load', e => {
        if (e.target.getAttribute('src') !== 'about:blank') e.target.classList.add('loaded');
    });

    const embedded = document.documentElement.classList.contains('embed') && window.parent !== window;
    const closeParentPanel = () => window.parent.postMessage({ type: 'close-reports' }, '*');

    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (document.getElementById('pdfModal').classList.contains('active')) closePdfModal();
        else if (document.getElementById('guideModal').classList.contains('active')) closeGuideModal();
        else if (embedded) closeParentPanel();
    });

    if (embedded) {
        // Inside the portfolio's sliding panel: slide back instead of navigating
        document.getElementById('backLink').addEventListener('click', e => {
            e.preventDefault();
            closeParentPanel();
        });
        // The portfolio pushes its language choice down to the panel
        window.addEventListener('message', e => {
            if (e.data && e.data.type === 'set-lang' && I18N[e.data.lang]) {
                reportsLanguage = e.data.lang;
                applyReportsLanguage();
            }
        });
    }
});
