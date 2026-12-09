// ==========================================================================
// Study-guide detail data: rich preview shown before the PDF.
// Generated from the SysReptor guide fields + the author's own cert notes.
// Substantive content is English (matches the PDF); UI chrome is bilingual.
// ==========================================================================

const GUIDES_AUDIENCE = {"en": "Built from Spanish-language study notes and aimed at Spanish-speaking learners. The guide itself is in English so it travels further; linked videos carry auto subtitles and dubbing, so language is no barrier either way.", "es": "Elaboradas a partir de apuntes en español y orientadas a estudiantes hispanohablantes. La guía está en inglés para que llegue a más gente; los vídeos enlazados tienen subtítulos y doblaje automático, así que el idioma no es barrera."};

const GUIDES_DETAIL = {
  "ejptv2": {
    "fullName": "Junior Penetration Tester",
    "badge": "resources/icons/ejptv2.svg",
    "official": "https://security.ine.com/certifications/ejpt-certification/",
    "glance": [
      {
        "k": {
          "en": "Level",
          "es": "Nivel"
        },
        "v": "Entry-level"
      },
      {
        "k": {
          "en": "Format",
          "es": "Formato"
        },
        "v": "Open-book, 35 questions"
      },
      {
        "k": {
          "en": "Duration",
          "es": "Duración"
        },
        "v": "48-hour window"
      },
      {
        "k": {
          "en": "Pass mark",
          "es": "Aprobado"
        },
        "v": "70% (~25/35)"
      }
    ],
    "summary": "INE's entry-level practical certification. Unsupervised, open-book, in a browser Kali box. The defining trait is breadth over depth: run a complete if simple engagement from first scan to captured flag without getting lost.",
    "path": [
      "Reconnaissance: find live hosts and open services",
      "Enumeration: fingerprint every service into concrete leads",
      "Vulnerability analysis: match versions and misconfigurations",
      "Exploitation: turn a lead into a shell, simplest path first",
      "Post-exploitation and privilege escalation",
      "Lateral movement: use creds or a second interface to pivot"
    ],
    "concepts": [
      "Enumeration: turning ports into facts",
      "Web application basics",
      "Metasploit, demystified",
      "Privilege escalation, Linux and Windows",
      "Active Directory, the five-minute version",
      "Pivoting: reaching what you cannot route to"
    ],
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"560\" height=\"170\" viewBox=\"0 0 560 170\" font-family=\"Noto Sans\">\n  <defs><marker id=\"ejloop\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#ef7d22\"/></marker></defs>\n  <rect x=\"8\" y=\"30\" width=\"120\" height=\"50\" rx=\"9\" fill=\"#2b211a\" stroke=\"#ef7d22\" stroke-width=\"1.6\"/>\n  <text x=\"68\" y=\"52\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#f2ece6\">Discover</text>\n  <text x=\"68\" y=\"68\" text-anchor=\"middle\" font-size=\"9\" fill=\"#b5a89f\">hosts and ports</text>\n  <line x1=\"128\" y1=\"55\" x2=\"200\" y2=\"55\" stroke=\"#ef7d22\" stroke-width=\"1.8\" marker-end=\"url(#ejloop)\"/>\n  <rect x=\"204\" y=\"30\" width=\"120\" height=\"50\" rx=\"9\" fill=\"#2b211a\" stroke=\"#ef7d22\" stroke-width=\"1.6\"/>\n  <text x=\"264\" y=\"52\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#f2ece6\">Fingerprint</text>\n  <text x=\"264\" y=\"68\" text-anchor=\"middle\" font-size=\"9\" fill=\"#b5a89f\">versions and config</text>\n  <line x1=\"324\" y1=\"55\" x2=\"396\" y2=\"55\" stroke=\"#ef7d22\" stroke-width=\"1.8\" marker-end=\"url(#ejloop)\"/>\n  <rect x=\"400\" y=\"30\" width=\"150\" height=\"50\" rx=\"9\" fill=\"#241f30\" stroke=\"#a86be0\" stroke-width=\"1.6\"/>\n  <text x=\"475\" y=\"52\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#f2ece6\">Exploit or abuse</text>\n  <text x=\"475\" y=\"68\" text-anchor=\"middle\" font-size=\"9\" fill=\"#b5a89f\">shell or credentials</text>\n  <!-- feedback loop -->\n  <line x1=\"475\" y1=\"80\" x2=\"475\" y2=\"128\" stroke=\"#cabfb6\" stroke-width=\"1.4\"/>\n  <line x1=\"475\" y1=\"128\" x2=\"68\" y2=\"128\" stroke=\"#cabfb6\" stroke-width=\"1.4\"/>\n  <line x1=\"68\" y1=\"128\" x2=\"68\" y2=\"82\" stroke=\"#cabfb6\" stroke-width=\"1.4\" marker-end=\"url(#ejloop)\"/>\n  <text x=\"270\" y=\"124\" text-anchor=\"middle\" font-size=\"9.5\" font-style=\"italic\" fill=\"#b5a89f\">nothing solid? widen enumeration before trying again</text>\n</svg>",
    "diagramCaption": {
      "en": "The core loop, repeated per host until something gives.",
      "es": "El bucle central, repetido por host hasta que algo cede."
    },
    "resources": [
      {
        "group": {
          "en": "Learn the concepts",
          "es": "Aprende los conceptos"
        },
        "items": [
          {
            "t": "INE Penetration Testing Student path",
            "d": "The official training the voucher includes: 150+ hours of video and 90+ labs, mapped one-to-one to the exam.",
            "u": "https://security.ine.com/certifications/ejpt-certification/",
            "b": "official"
          },
          {
            "t": "HTB Academy, Penetration Tester path",
            "d": "The structured course I worked through module by module alongside the INE path.",
            "u": "https://academy.hackthebox.com/",
            "b": "course"
          },
          {
            "t": "IppSec",
            "d": "HTB walkthroughs on video: the discover, fingerprint, exploit loop applied live.",
            "u": "https://www.youtube.com/@ippsec",
            "b": "video"
          },
          {
            "t": "HackTricks",
            "d": "The reference you keep open in a tab: per-service enumeration and exploitation notes.",
            "u": "https://book.hacktricks.wiki",
            "b": "docs"
          }
        ]
      },
      {
        "group": {
          "en": "Practice, by skill",
          "es": "Practica, por habilidad"
        },
        "items": [
          {
            "t": "DockerLabs",
            "d": "Short single-host boxes you spin up locally. Fast enumeration-to-root reps in under an hour.",
            "u": "https://dockerlabs.es",
            "b": "lab"
          },
          {
            "t": "TryHackMe, Jr Penetration Tester path",
            "d": "Guided rooms that pair theory with practice, strong on the AD and pivoting basics the eJPT touches.",
            "u": "https://tryhackme.com/",
            "b": "lab"
          },
          {
            "t": "Hack The Box, Starting Point",
            "d": "Broader service variety. Use it to build a mental checklist per service type.",
            "u": "https://www.hackthebox.com/",
            "b": "lab"
          },
          {
            "t": "VulnHub",
            "d": "Classic boot-to-root VMs (Symfonos and friends) for extra reps, completely free.",
            "u": "https://www.vulnhub.com/",
            "b": "free"
          }
        ]
      }
    ]
  },
  "ecpptv3": {
    "fullName": "Certified Professional Penetration Tester",
    "badge": "resources/icons/ecpptv3.svg",
    "official": "https://ine.com/security/certifications/ecppt-certification",
    "glance": [
      {
        "k": {
          "en": "Level",
          "es": "Nivel"
        },
        "v": "Intermediate / advanced"
      },
      {
        "k": {
          "en": "Format",
          "es": "Formato"
        },
        "v": "100% practical, 45 dynamic questions"
      },
      {
        "k": {
          "en": "Duration",
          "es": "Duración"
        },
        "v": "24-hour single sitting"
      },
      {
        "k": {
          "en": "Report",
          "es": "Informe"
        },
        "v": "None, auto-graded on findings"
      }
    ],
    "summary": "A fully practical, single-sitting exam against a corporate-style network: segmented subnets, a Windows AD domain and Linux hosts. The difference from the eJPT is not harder exploits, it is scale and chaining: whole-domain compromise and multi-hop pivoting.",
    "path": [
      "AD-aware reconnaissance: domain, DCs and reachable segments",
      "Domain enumeration: BloodHound, kerbrute, AS-REP checks",
      "Initial foothold per segment, treated as its own engagement",
      "Privilege escalation on every host gained",
      "Pivoting: chain chisel and proxychains hop by hop",
      "Lateral movement and credential reuse across the domain",
      "Domain compromise validation (Domain Admin or equivalent)"
    ],
    "concepts": [
      "How Kerberos authentication works",
      "The two roasting attacks (AS-REP vs Kerberoast)",
      "Reading a BloodHound graph",
      "Lateral movement without the password (PtH, PtT)",
      "Pivoting across many hops",
      "Buffer overflow, the fixed slice"
    ],
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"560\" height=\"160\" viewBox=\"0 0 560 160\" font-family=\"Noto Sans\">\n  <defs><marker id=\"ecfw\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6.5\" markerHeight=\"6.5\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#ef7d22\"/></marker></defs>\n  <rect x=\"10\" y=\"48\" width=\"104\" height=\"52\" rx=\"9\" fill=\"#2b211a\" stroke=\"#ef7d22\" stroke-width=\"1.6\"/>\n  <text x=\"62\" y=\"70\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#f2ece6\">Foothold</text>\n  <text x=\"62\" y=\"86\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#b5a89f\">in a segment</text>\n  <line x1=\"114\" y1=\"74\" x2=\"156\" y2=\"74\" stroke=\"#ef7d22\" stroke-width=\"1.8\" marker-end=\"url(#241f30w)\"/>\n  <rect x=\"160\" y=\"48\" width=\"104\" height=\"52\" rx=\"9\" fill=\"#2b211a\" stroke=\"#ef7d22\" stroke-width=\"1.6\"/>\n  <text x=\"212\" y=\"70\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#f2ece6\">Escalate</text>\n  <text x=\"212\" y=\"86\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#b5a89f\">to admin</text>\n  <line x1=\"264\" y1=\"74\" x2=\"306\" y2=\"74\" stroke=\"#ef7d22\" stroke-width=\"1.8\" marker-end=\"url(#241f30w)\"/>\n  <rect x=\"310\" y=\"48\" width=\"104\" height=\"52\" rx=\"9\" fill=\"#2b211a\" stroke=\"#ef7d22\" stroke-width=\"1.6\"/>\n  <text x=\"362\" y=\"70\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#f2ece6\">Loot creds</text>\n  <text x=\"362\" y=\"86\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#b5a89f\">hashes, tickets</text>\n  <line x1=\"414\" y1=\"74\" x2=\"456\" y2=\"74\" stroke=\"#ef7d22\" stroke-width=\"1.8\" marker-end=\"url(#241f30w)\"/>\n  <rect x=\"456\" y=\"48\" width=\"94\" height=\"52\" rx=\"9\" fill=\"#241f30\" stroke=\"#a86be0\" stroke-width=\"1.6\"/>\n  <text x=\"503\" y=\"70\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#f2ece6\">Pivot</text>\n  <text x=\"503\" y=\"86\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#b5a89f\">to next host</text>\n  <!-- loop back -->\n  <line x1=\"503\" y1=\"100\" x2=\"503\" y2=\"130\" stroke=\"#cabfb6\" stroke-width=\"1.4\"/>\n  <line x1=\"503\" y1=\"130\" x2=\"62\" y2=\"130\" stroke=\"#cabfb6\" stroke-width=\"1.4\"/>\n  <line x1=\"62\" y1=\"130\" x2=\"62\" y2=\"102\" stroke=\"#cabfb6\" stroke-width=\"1.4\" marker-end=\"url(#241f30w)\"/>\n  <text x=\"282\" y=\"126\" text-anchor=\"middle\" font-size=\"9\" font-style=\"italic\" fill=\"#b5a89f\">repeat per host until the domain controller falls</text>\n</svg>",
    "diagramCaption": {
      "en": "The eJPT loop run per host, tightening toward the domain controller.",
      "es": "El bucle del eJPT por host, cerrándose hacia el controlador de dominio."
    },
    "resources": [
      {
        "group": {
          "en": "Learn the concepts",
          "es": "Aprende los conceptos"
        },
        "items": [
          {
            "t": "INE Penetration Testing Professional path",
            "d": "The official training the voucher is built around. The primary source for this syllabus.",
            "u": "https://ine.com/security/certifications/ecppt-certification",
            "b": "official"
          },
          {
            "t": "The Hacker Recipes",
            "d": "Clear, attack-oriented explanations of Kerberos abuse, ACL edges and lateral movement.",
            "u": "https://www.thehacker.recipes/",
            "b": "docs"
          },
          {
            "t": "HackTricks, tunneling and port forwarding",
            "d": "The reference for every pivoting tool and flag: chisel, socat, proxychains and more.",
            "u": "https://book.hacktricks.wiki",
            "b": "docs"
          },
          {
            "t": "HTB Academy, Pivoting Tunneling and Port Forwarding",
            "d": "The module that drilled proxychains, SSH tunnels and multi-layer pivoting for me.",
            "u": "https://academy.hackthebox.com/course/preview/pivoting-tunneling-and-port-forwarding",
            "b": "course"
          },
          {
            "t": "The Cyber Mentor, Buffer Overflows Made Easy",
            "d": "An eight-part series that walks a full stack overflow from fuzzing to shell.",
            "u": "https://www.youtube.com/@TCMSecurityAcademy",
            "b": "video"
          }
        ]
      },
      {
        "group": {
          "en": "Practice the exact skills",
          "es": "Practica las habilidades exactas"
        },
        "items": [
          {
            "t": "TryHackMe, Wreath",
            "d": "A three-machine network built around pivoting through a compromised host. The closest single room to the exam. Essential.",
            "u": "https://tryhackme.com/room/wreath",
            "b": "lab"
          },
          {
            "t": "TryHackMe, Attacktive Directory",
            "d": "Enumeration, Kerberos abuse and privesc against a vulnerable domain controller, end to end.",
            "u": "https://tryhackme.com/room/attacktivedirectory",
            "b": "lab"
          },
          {
            "t": "TryHackMe, Buffer Overflow Prep",
            "d": "The Tib3rius room with six overflow binaries. Run every one until the workflow is muscle memory.",
            "u": "https://tryhackme.com/room/bufferoverflowprep",
            "b": "free"
          },
          {
            "t": "VulnHub, Brainpan",
            "d": "The classic stack overflow box to keep BOF warm without a dedicated study block.",
            "u": "https://vulnhub.com/entry/brainpan-1,51",
            "b": "free"
          },
          {
            "t": "DockerLabs, LittlePivoting and BigPivoting",
            "d": "Pivoting reps you can run locally. My own writeups for both are in the Labs section above.",
            "u": "https://dockerlabs.es",
            "b": "lab"
          }
        ]
      }
    ]
  }
};
