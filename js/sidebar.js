// ==========================================================================
// Sidebar Modal Content & Controls
// ==========================================================================

const sidebarData = {
    ejptv2: {
        title: 'eJPTv2 Certification',
        content: `
            <h3>eLearnSecurity Junior Penetration Tester v2</h3>
            <p><strong>Completed:</strong> 2025<br><strong>Status:</strong> Certified</p>
            <p>Entry-level practical certification and <span class="kw">my first one in offensive security</span>. The exam is done in a lab, scanning networks, exploiting hosts and testing web applications.</p>
            <h3>Coverage</h3>
            <p>• Assessment methodologies<br>• Host and network auditing<br>• Web application testing basics<br>• Exploitation fundamentals<br>• Reporting essentials</p>
            <p>It was the base for moving on to eCPPT.</p>
        `
    },
    penetration: {
        title: 'Penetration Testing',
        content: `
            <h3>Offensive Security Learning Path</h3>
            <p>Developing skills in identifying and exploiting vulnerabilities through hands-on practice and structured learning.</p>
            <h3>Areas of Study</h3>
            <p>• Network security assessment<br>• Web application security (OWASP Top 10)<br>• Basic exploitation techniques<br>• Vulnerability analysis<br>• Security reporting</p>
            <h3>Certifications in Progress</h3>
            <p>eCPPT completed, with plans for eWPTx and OSCP.</p>
        `
    },
    hardware: {
        title: 'Hardware Security',
        content: `
            <h3>Embedded Systems & Hardware Research</h3>
            <p>Exploring hardware-level security through academic research, focusing on USB-based attack vectors and HID emulation devices.</p>
            <h3>Research Areas</h3>
            <p>• BadUSB attack vectors<br>• Basic firmware analysis<br>• USB protocol understanding<br>• Hardware security fundamentals<br>• Detection mechanisms</p>
            <h3>Academic Work</h3>
            <p>Bachelor's thesis investigating BadUSB analysis and proposing detection approaches.</p>
        `
    },
    ot: {
        title: 'OT/ICS Security',
        content: `
            <h3>Industrial Control Systems Research</h3>
            <p>Learning about industrial security through hands-on research projects and academic study of critical infrastructure protection.</p>
            <h3>Study Areas</h3>
            <p>• Modbus TCP protocol basics<br>• S7comm protocol fundamentals<br>• PLC architecture understanding<br>• SCADA system concepts<br>• Industrial network security<br>• Protocol fuzzing research</p>
            <h3>Research Project</h3>
            <p>PROJECT IRONGATE: Developing an industrial protocol fuzzer as a learning project and research contribution.</p>
        `
    },
    devsecops: {
        title: 'DevSecOps',
        content: `
            <h3>Security in Development Pipelines</h3>
            <p>Learning to integrate security into development workflows through academic projects and practical experimentation.</p>
            <h3>Learning Focus</h3>
            <p>• CI/CD security concepts<br>• SAST/DAST tool integration<br>• Container security basics<br>• Infrastructure security<br>• Automated security testing</p>
            <h3>Master's Project</h3>
            <p>Developing an AI-assisted DevSecOps system as part of master's thesis to explore automation in security analysis.</p>
        `
    },
    ecppt: {
        title: 'eCPPT Certification',
        content: `
            <h3>eLearnSecurity Certified Professional Penetration Tester</h3>
            <p><strong>Completed:</strong> Summer 2026<br><strong>Status:</strong> Certified</p>
            <p>Practical certification centered on real exploitation. It follows eJPTv2 and covers a <span class="kw">full penetration test</span>, from enumeration to the final report.</p>
            <h3>Coverage</h3>
            <p>• Penetration testing methodologies<br>• Network security assessment<br>• Web application testing<br>• Exploitation<br>• Post-exploitation<br>• Professional reporting</p>
        `
    },
    inta: {
        title: 'Cybersecurity Intern - INTA',
        content: `
            <h3>Instituto Nacional de Técnica Aeroespacial «Esteban Terradas»</h3>
            <p><strong>Type:</strong> Internship<br><strong>Duration:</strong> Sep 2025 - Nov 2025 (3 months)</p>
            <p>First <span class="kw">hands-on cybersecurity</span> experience within Spain's national aerospace research institute, gaining exposure to security practices in a critical, high-assurance environment.</p>
        `
    },
    indraIntern: {
        title: 'Software Engineer Intern - Indra ATM',
        content: `
            <h3>Indra Group</h3>
            <p><strong>Type:</strong> Internship (Indra ATM)<br><strong>Duration:</strong> Nov 2025 - Apr 2026 (6 months)</p>
            <p>Transitioned into software engineering within Indra's Air Traffic Management division, contributing to real production systems and development workflows.</p>
        `
    },
    indraJunior: {
        title: 'Junior Software Engineer - Indra ATM',
        content: `
            <h3>Indra ATM</h3>
            <p><strong>Type:</strong> Full-time<br><strong>Duration:</strong> May 2026 - Nov 2026 (6 months)</p>
            <p>Promoted to <span class="kw">Junior Software Engineer</span> within Indra's Air Traffic Management division, continuing to build professional software development experience while pursuing cybersecurity specialization in parallel.</p>
        `
    },
    indraSwe1: {
        title: 'Software Engineer I - Indra ATM',
        content: `
            <h3>Indra ATM</h3>
            <p><strong>Type:</strong> Full-time<br><strong>Duration:</strong> Nov 2026 - Present</p>
            <p>Promoted to <span class="kw">Software Engineer I</span> within Indra's Air Traffic Management division.</p>
            <h3>Milestones</h3>
            <p><strong>Local deployment tool.</strong> Built a tool that automates deploying our changes locally, <span class="kw">cutting deployment time by up to 40%</span>. It replaced manual, outdated emulation processes. Presented to management and <span class="kw">adopted quickly and systematically</span>.</p>
            <p><strong>Radar status simulator.</strong> Built a tool that simulates the status messages of different radars over <span class="kw">UDP</span>, <span class="kw">MODBUS</span> and <span class="kw">SNMP</span>. Used internally and for <span class="kw">external validation</span>; <span class="kw">UK air traffic management companies</span> will also use it.</p>
        `
    },
    master: {
        title: "Master's Degree in Cybersecurity",
        content: `
            <h3>Universidad Internacional de La Rioja (UNIR)</h3>
            <p><strong>Completion:</strong> 2027<br><strong>Status:</strong> In progress</p>
            <p>Master's in Cybersecurity with a focus on OT/ICS security.</p>
            <h3>Thesis</h3>
            <p>An AI-assisted DevSecOps system for security analysis in CI/CD. The pipeline integrates SAST, DAST and container security, and uses an LLM to <span class="kw">cut false positives</span> and add context to each finding.</p>
            <h3>Technologies</h3>
            <p>Semgrep, OWASP ZAP, Trivy, GitHub Actions, Claude API, Python</p>
        `
    },
    cloud: {
        title: 'Cloud Fundamentals',
        content: `
            <h3>Azure and AWS fundamentals</h3>
            <p><strong>Timeline:</strong> 2027<br><strong>Status:</strong> Planned</p>
            <p>Two entry-level certifications: Microsoft Azure Fundamentals (AZ-900) and AWS Certified Cloud Practitioner.</p>
            <p>The goal is to understand cloud architectures, identity and access management, network security and compliance on the main platforms.</p>
        `
    },
    iso: {
        title: 'ISO 27001 Internal Auditor',
        content: `
            <h3>Information security management systems</h3>
            <p><strong>Timeline:</strong> 2027<br><strong>Status:</strong> Planned</p>
            <p>Training to audit an ISO 27001 management system from the inside.</p>
            <h3>Covers</h3>
            <p>• ISO 27001 requirements<br>• Risk assessment methodologies<br>• Internal audit planning<br>• Non-conformity identification<br>• Audit reporting</p>
            <p>It connects the technical side of security with compliance and governance.</p>
        `
    },
    ewptx: {
        title: 'eWPTx Certification',
        content: `
            <h3>Web Application Penetration Tester eXtreme</h3>
            <p><strong>Timeline:</strong> Summer 2028, after PhD Year 1<br><strong>Status:</strong> Planned</p>
            <p>Advanced web application testing, with complex vulnerabilities and more elaborate exploitation.</p>
            <h3>Coverage</h3>
            <p>• Advanced OWASP Top 10<br>• Authentication bypasses<br>• Client-side attacks<br>• Advanced SQL injection<br>• API security<br>• Modern framework exploitation</p>
        `
    },
    cpts: {
        title: 'CPTS Certification',
        content: `
            <h3>HackTheBox Certified Penetration Testing Specialist</h3>
            <p><strong>Timeline:</strong> Summer 2029<br><strong>Status:</strong> Planned</p>
            <p>Practical exam that covers a full penetration test: enumeration, exploitation, privilege escalation, Active Directory attacks and a professional report.</p>
            <p>It complements OSCP with HackTheBox's own methodology and puts a lot of weight on <span class="kw">Active Directory</span>.</p>
        `
    },
    oscp: {
        title: 'OSCP Certification',
        content: `
            <h3>Offensive Security Certified Professional</h3>
            <p><strong>Timeline:</strong> No date yet<br><strong>Status:</strong> Planned</p>
            <p>The date depends on the workload of PhD Year 3.</p>
            <p>Offensive Security's <span class="kw">flagship certification</span>. The exam lasts <span class="kw">24 hours</span> and requires compromising several machines.</p>
            <p>It is often asked for in penetration testing roles.</p>
        `
    },
    phd1: {
        title: 'PhD - Year 1',
        content: `
            <h3>Doctoral Studies - First Year</h3>
            <p><strong>Timeline:</strong> 2027-2028<br><strong>Status:</strong> Planned</p>
            <p>Full focus on coursework and research onboarding for the PhD program. No new certifications are scheduled during this year.</p>
        `
    },
    phd2: {
        title: 'PhD - Year 2',
        content: `
            <h3>Doctoral Studies - Second Year</h3>
            <p><strong>Timeline:</strong> 2028-2029<br><strong>Status:</strong> Planned</p>
            <p>Deepening research focus, publishing initial findings, and continuing coursework requirements.</p>
        `
    },
    phd3: {
        title: 'PhD - Year 3',
        content: `
            <h3>Doctoral Studies - Third Year</h3>
            <p><strong>Timeline:</strong> 2029-2030<br><strong>Status:</strong> Planned</p>
            <p>Core research phase - experiments, data collection, and conference publications.</p>
        `
    },
    phd4: {
        title: 'PhD - Year 4',
        content: `
            <h3>Doctoral Studies - Fourth Year</h3>
            <p><strong>Timeline:</strong> 2030-2031<br><strong>Status:</strong> Planned</p>
            <p>Consolidating research results and drafting dissertation chapters.</p>
        `
    },
    phd5: {
        title: 'PhD - Year 5',
        content: `
            <h3>Doctoral Studies - Fifth Year</h3>
            <p><strong>Timeline:</strong> 2031-2032<br><strong>Status:</strong> Planned</p>
            <p>Dissertation writing and defense, wrapping up the doctoral program.</p>
        `
    },
    awardGrado: {
        title: 'Extraordinary Degree Award',
        content: `
            <h3>Escuela Politécnica Superior - Universidad de Alcalá</h3>
            <p><strong>Granted:</strong> Nov 2026<br><strong>Ceremony:</strong> March 11, 2027, EPS Salón de Actos</p>
            <p>After the meeting of the Teaching Commission for the 25/26 academic year, I was awarded the <span class="kw">Extraordinary Award</span> for the Bachelor's in Information Systems Engineering, as a result of my <span class="kw">excellent academic record</span>.</p>
        `
    },
    tfg: {
        title: "Bachelor's Degree in Information Systems Engineering",
        content: `
            <h3>Escuela Politécnica Superior - Universidad de Alcalá</h3>
            <p><strong>Completed:</strong> 2026<br><strong>Status:</strong> Graduated</p>
            <p>Degree in <span class="kw">Information Systems Engineering</span> at the Universidad de Alcalá, finished with an <span class="kw">Extraordinary Award</span> for the academic record.</p>
            <h3>Bachelor's Thesis: BadUSB Analysis</h3>
            <p><strong>Grade:</strong> <span class="kw">10/10</span></p>
            <p>Analysis of BadUSB attacks, where USB devices pose as keyboards (HID), and how to detect and mitigate them.</p>
            <p>• Firmware analysis<br>• Protocol-level USB traffic analysis<br>• OS behavior monitoring<br>• Mitigation effectiveness testing</p>
            <p>Result: a detection approach based on behavioral analysis of USB device activity.</p>
        `
    },
    tfm: {
        title: "Master's Thesis: AI-Assisted DevSecOps",
        content: `
            <h3>AI-Assisted DevSecOps System for Security Analysis Optimization in CI/CD</h3>
            <p><strong>Institution:</strong> UNIR<br><strong>Status:</strong> In Development (Expected 2027)<br><strong>Director:</strong> Dr. Manuel Sánchez Rubio</p>
            <h3>Problem Statement</h3>
            <p>Modern CI/CD pipelines generate high volumes of findings with significant false positive rates, overwhelming security teams.</p>
            <h3>Proposed Solution</h3>
            <p>Intelligent analysis layer using LLMs (Claude API) to filter/prioritize findings, provide contextual analysis, and generate remediation guidance.</p>
            <h3>Architecture</h3>
            <p>GitHub Actions orchestrates Semgrep (SAST), Trivy (container), OWASP ZAP (DAST), and Gitleaks (secrets). LLM-powered module enriches findings.</p>
            <h3>Current Status</h3>
            <p>Pipeline architecture <span class="kw">completed</span>, implementing LLM analysis layer and testing with real-world applications.</p>
        `
    },
    slys: {
        title: 'SLYS: File Fragmentator',
        content: `
            <h3>Privacy-Focused File Fragmentation & Encryption Tool</h3>
            <p><strong>Status:</strong> In Development<br><strong>License:</strong> Open Source<br><strong>Language:</strong> Rust</p>
            <h3>Motivation</h3>
            <p>Response to unauthorized file access by organizations. SLYS provides complete data control through fragmentation and encryption.</p>
            <h3>Core Capabilities</h3>
            <p><strong>1. File Fragmentation & Encryption</strong><br>Splits files into individually encrypted fragments requiring proper credentials.</p>
            <p><strong>2. Seed Generation</strong><br>Generates unique encrypted seed required for reconstruction.</p>
            <p><strong>3. Secure Self-Erasure</strong><br>Auto-delete with zero-overwriting after inactivity.</p>
            <p><strong>4. Recoverability</strong><br>Reinstall tool and reintroduce seed to reconstruct files.</p>
        `
    },
    irongate: {
        title: 'PROJECT IRONGATE',
        content: `
            <h3>Industrial Protocol Fuzzer for OT/ICS Security Research</h3>
            <p><strong>Status:</strong> Research Phase<br><strong>Language:</strong> Rust<br><strong>Target:</strong> Conference Publication</p>
            <h3>Project Vision</h3>
            <p>Specialized fuzzer for industrial protocols (Modbus TCP, S7comm) to discover PLC vulnerabilities and advance OT/ICS security research.</p>
            <h3>Technical Scope</h3>
            <p><strong>Protocols:</strong> Modbus TCP (502), S7comm (102)<br><strong>Capabilities:</strong> Mutation engine, PLC response parsing, anomaly detection, structured logging, seed corpus</p>
            <h3>Architecture</h3>
            <p>Modular Rust implementation with nom parsers, tokio async I/O, and tracing logging.</p>
            <h3>Research Goals</h3>
            <p>• Identify ICS vulnerabilities<br>• Contribute to OT/ICS knowledge<br>• Conference publication (S4x, ICS-CERT)<br>• Build specialized technical portfolio</p>
        `
    }
};

// Must match the .sidebar-modal slide transition in css/styles.css (0.4s)
const SIDEBAR_SLIDE_MS = 400;
let currentSidebarKey = null;
let sidebarSwapTimer = null;

function showSidebar(key, data) {
    const sidebar = document.getElementById('sidebarModal');
    const content = document.getElementById('sidebarContent');

    content.innerHTML = `<h2>${data.title}</h2>${data.content}`;
    sidebar.scrollTop = 0;
    sidebar.classList.add('active');
    currentSidebarKey = key;

    // Prevent body scroll on mobile when sidebar is open
    if (window.isMobileDevice && window.isMobileDevice()) {
        document.body.style.overflow = 'hidden';
    }
}

// Clicking the item that is already open closes the panel. Clicking a
// different one slides the current panel out, then slides the new one in.
function openSidebar(key) {
    const sidebar = document.getElementById('sidebarModal');

    // Try to get translated content first, fallback to original
    const data = (window.getSidebarContent && window.getSidebarContent(key)) || sidebarData[key];
    if (!data || !data.content) return;

    clearTimeout(sidebarSwapTimer);
    sidebarSwapTimer = null;

    const isOpen = sidebar.classList.contains('active');

    if (isOpen && currentSidebarKey === key) {
        closeSidebar();
    } else if (isOpen) {
        sidebar.classList.remove('active');
        currentSidebarKey = null;
        sidebarSwapTimer = setTimeout(() => {
            sidebarSwapTimer = null;
            showSidebar(key, data);
        }, SIDEBAR_SLIDE_MS);
    } else {
        showSidebar(key, data);
    }
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebarModal');
    clearTimeout(sidebarSwapTimer);
    sidebarSwapTimer = null;
    currentSidebarKey = null;
    sidebar.classList.remove('active');

    // Restore body scroll
    document.body.style.overflow = '';
}

// Close sidebar on outside click
function initSidebarClickOutside() {
    document.addEventListener('click', (e) => {
        const sidebar = document.getElementById('sidebarModal');
        if (sidebar.classList.contains('active') &&
            !sidebar.contains(e.target) &&
            !e.target.closest('.skill-card, .timeline-item, .project-card, .roadmap-checkpoint')) {
            closeSidebar();
        }
    });
}
