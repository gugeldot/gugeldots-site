// ==========================================================================
// Search Functionality
// ==========================================================================

const searchableContent = [
    { term: 'BadUSB', section: 3, desc: 'Hardware security research project' },
    { term: 'DevSecOps', section: 3, desc: 'AI-assisted pipeline project' },
    { term: 'SLYS', section: 3, desc: 'File fragmentation tool' },
    { term: 'IRONGATE', section: 3, desc: 'Industrial protocol fuzzer' },
    { term: 'eJPTv2', section: 2, desc: 'Junior penetration tester certification (completed)' },
    { term: 'eCPPT', section: 2, desc: 'Penetration testing certification' },
    { term: 'OSCP', section: 2, desc: 'Offensive security certification' },
    { term: 'CPTS', section: 2, desc: 'HackTheBox penetration testing certification' },
    { term: 'eWPTx', section: 2, desc: 'Web application security certification' },
    { term: 'PhD', section: 2, desc: 'Doctoral studies, Years 1-5' },
    { term: 'INTA', section: 2, desc: 'Cybersecurity internship' },
    { term: 'Indra', section: 2, desc: 'Software engineering roles' },
    { term: 'Modbus', section: 3, desc: 'Industrial protocol research' },
    { term: 'S7comm', section: 3, desc: 'Siemens protocol analysis' },
    { term: 'Rust', section: 3, desc: 'Programming language used in projects' },
    { term: 'Python', section: 3, desc: 'Programming language for security tools' },
    { term: 'Penetration Testing', section: 1, desc: 'Core expertise area' },
    { term: 'OT/ICS', section: 1, desc: 'Industrial control systems security' },
    { term: 'GitHub', section: 4, desc: 'GitHub repositories' },
    { term: 'Repositories', section: 4, desc: 'Public and pinned repos' },
    { term: 'Master', section: 2, desc: 'Cybersecurity master\'s degree' },
    { term: 'UNIR', section: 2, desc: 'Universidad Internacional de La Rioja' },
    { term: 'Azure', section: 2, desc: 'Cloud certification planned' },
    { term: 'AWS', section: 2, desc: 'Cloud certification planned' },
    { term: 'ISO 27001', section: 2, desc: 'Security management certification' },
    { term: 'HackTheBox', section: 3, desc: '+120 rooted machines • Master Grade III Rank' },
    { term: 'TryHackMe', section: 3, desc: 'Level Guru • Top 2% • 180+ rooms' },
    { term: 'Reports', section: 3, desc: 'HTB pentest writeups and reports, made with SysReptor', openReports: true },
    { term: 'SysReptor', section: 3, desc: 'Self-hosted reporting platform used to write these reports', openReports: true },
    // Career / education (roadmap)
    { term: 'Software Engineer I', section: 2, desc: 'Current role at Indra ATM (SWE I)', aliases: ['swe', 'ingeniero de software', 'promotion', 'ascenso'] },
    { term: 'Air Traffic Management', section: 2, desc: 'Indra ATM division, radar and ATM software', aliases: ['atm', 'radar', 'tráfico aéreo', 'trafico aereo'] },
    { term: 'Local Deployment Tool', section: 2, desc: 'Cuts deployment time by up to 40%', aliases: ['despliegue', 'deployment', 'emulation'] },
    { term: 'Radar Status Simulator', section: 2, desc: 'Simulates radar status over UDP, MODBUS and SNMP', aliases: ['udp', 'snmp', 'simulador', 'radares'] },
    { term: 'Bachelor\'s Degree', section: 2, desc: 'Information Systems Engineering, Universidad de Alcalá', aliases: ['grado', 'degree', 'uah', 'universidad de alcalá', 'alcala', 'systems information engineering'] },
    { term: 'Extraordinary Award', section: 2, desc: 'Premio Extraordinario de Grado (Nov 2026)', aliases: ['premio', 'award', 'milestone', 'academic'] },
    { term: 'Bachelor\'s Thesis', section: 2, desc: 'BadUSB analysis, graded 10/10', aliases: ['tfg', 'thesis', 'tesis'] },
    { term: 'Master\'s Thesis', section: 2, desc: 'AI-assisted DevSecOps system for CI/CD', aliases: ['tfm', 'tesis de máster'] },
    { term: 'Roadmap', section: 2, desc: 'Career timeline: work, education and certifications', aliases: ['timeline', 'hoja de ruta', 'career', 'carrera'] },
    { term: 'Certifications', section: 2, desc: 'Completed and planned certifications', aliases: ['certificaciones', 'certs'] },
    { term: 'Doctorate', section: 2, desc: 'PhD in Cybersecurity, 2027-2032', aliases: ['doctorado', 'phd'] },
    { term: 'Active Directory', section: 2, desc: 'Core topic in CPTS and OSCP', aliases: ['ad'] },
    { term: 'AZ-900', section: 2, desc: 'Azure Fundamentals certification', aliases: ['cloud'] },
    // Projects / tools
    { term: 'SAST / DAST', section: 3, desc: 'Static and dynamic security testing in the DevSecOps pipeline', aliases: ['sast', 'dast', 'semgrep', 'owasp zap', 'zap', 'trivy', 'gitleaks', 'ci/cd'] },
    { term: 'LLM', section: 3, desc: 'Claude API used to triage findings and cut false positives', aliases: ['claude', 'ai', 'ia', 'false positives', 'falsos positivos'] },
    { term: 'Fuzzing', section: 3, desc: 'Protocol fuzzing research (IRONGATE)', aliases: ['fuzzer', 'plc', 'scada'] },
    { term: 'HID / USB', section: 3, desc: 'USB HID emulation devices and BadUSB detection', aliases: ['usb', 'hid', 'hardware', 'firmware'] },
    { term: 'Cybersecurity', section: 1, desc: 'Offensive security, OT/ICS and DevSecOps', aliases: ['ciberseguridad', 'security', 'seguridad', 'pentest', 'pentesting'] },
    { term: 'Contact', section: 5, desc: 'GitHub, LinkedIn and email', aliases: ['contacto', 'linkedin', 'email', 'gmail'] },
];

function typewriterPlaceholder(element, text, speed = 100) {
    let i = 0;
    element.placeholder = '';

    const typing = setInterval(() => {
        if (i < text.length) {
            element.placeholder += text.charAt(i);
            i++;
        } else {
            clearInterval(typing);
            isTyping = false;
        }
    }, speed);

    return typing;
}

let typingInterval;
let isTyping = false;

function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const searchContainer = searchInput.closest('.search-container');
    const defaultPlaceholder = 'Search in Portfolio';

    searchInput.placeholder = '';
    searchInput.dataset.placeholderText = defaultPlaceholder; // Store default

    searchContainer.addEventListener('mouseenter', () => {
        searchContainer.classList.add('expanded');
        // Use translated placeholder if available
        const placeholderText = searchInput.dataset.placeholderText || defaultPlaceholder;
        if (!isTyping && searchInput.placeholder !== placeholderText) {
            isTyping = true;
            if (typingInterval) clearInterval(typingInterval);
            typingInterval = typewriterPlaceholder(searchInput, placeholderText, 80);
        }
    });

    searchContainer.addEventListener('mouseleave', () => {
        if (!searchInput.matches(':focus')) {
            if (typingInterval) clearInterval(typingInterval);
            searchContainer.classList.remove('expanded');
            searchInput.placeholder = '';
            searchInput.value = '';
            searchResults.classList.remove('active');
            isTyping = false;
        }
    });

    searchInput.addEventListener('focus', () => {
        searchContainer.classList.add('expanded');
        // Use translated placeholder if available
        const placeholderText = searchInput.dataset.placeholderText || defaultPlaceholder;
        // Si está escribiendo, completar el texto inmediatamente
        if (isTyping) {
            if (typingInterval) clearInterval(typingInterval);
            searchInput.placeholder = placeholderText;
            isTyping = false;
        } else if (searchInput.placeholder !== placeholderText) {
            searchInput.placeholder = placeholderText;
        }
    });

    searchInput.addEventListener('blur', () => {
        if (!searchContainer.matches(':hover')) {
            if (typingInterval) clearInterval(typingInterval);
            searchContainer.classList.remove('expanded');
            searchInput.placeholder = '';
            searchInput.value = '';
            isTyping = false;
        }
    });

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();

        if (query.length < 2) {
            searchResults.classList.remove('active');
            return;
        }

        const matches = searchableContent.filter(item =>
            item.term.toLowerCase().includes(query) ||
            item.desc.toLowerCase().includes(query) ||
            (item.aliases || []).some(a => a.includes(query))
        );

        if (matches.length > 0) {
            searchResults.innerHTML = matches.map(match =>
                `<div class="search-result-item" onclick="handleSearchResult(${match.section}, ${!!match.openReports})">
                    <strong>${match.term}</strong><br>
                    <small>${match.desc}</small>
                </div>`
            ).join('');
            searchResults.classList.add('active');
        } else {
            searchResults.innerHTML = '<div class="search-result-item">No results found</div>';
            searchResults.classList.add('active');
        }
    });

    searchInput.addEventListener('blur', () => {
        setTimeout(() => searchResults.classList.remove('active'), 200);
    });
}

function handleSearchResult(section, openReports) {
    scrollToSection(section);
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').classList.remove('active');

    if (openReports) {
        const isMobile = window.isMobileDevice ? window.isMobileDevice() : window.innerWidth <= 768;
        if (!isMobile && typeof openReportsPanel === 'function') {
            setTimeout(openReportsPanel, 900);
        }
    }
}
