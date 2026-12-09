// ==========================================================================
// Study-guide detail data: rich preview shown before the PDF.
// Generated from the SysReptor guide fields + the author's own cert notes.
// Preview content is bilingual (en/es); the downloadable PDF is English.
// ==========================================================================

const GUIDES_AUDIENCE = {
  "en": "Built from Spanish-language study notes and aimed at Spanish-speaking learners. This preview is bilingual, while the downloadable guide is in English so it travels further. Linked videos carry auto subtitles and dubbing, so language is no barrier either way.",
  "es": "Elaboradas a partir de apuntes en español y orientadas a estudiantes hispanohablantes. Esta vista previa es bilingüe, mientras que la guía descargable está en inglés para que llegue a más gente. Los vídeos enlazados tienen subtítulos y doblaje automático, así que el idioma no es barrera."
};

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
    "summary": {
      "en": "INE's entry-level practical certification. Unsupervised, open-book, in a browser Kali box. The defining trait is breadth over depth: run a complete if simple engagement from first scan to captured flag without getting lost.",
      "es": "La certificación práctica de nivel inicial de INE. Sin supervisión, con libro abierto y en una Kali dentro del navegador. Su rasgo definitorio es la amplitud sobre la profundidad: completar un ejercicio sencillo de principio a fin, del primer escaneo a la flag, sin perderse."
    },
    "path": [
      {
        "en": "Reconnaissance: find live hosts and open services",
        "es": "Reconocimiento: encontrar hosts vivos y servicios abiertos"
      },
      {
        "en": "Enumeration: fingerprint every service into concrete leads",
        "es": "Enumeración: perfilar cada servicio hasta sacar pistas concretas"
      },
      {
        "en": "Vulnerability analysis: match versions and misconfigurations",
        "es": "Análisis de vulnerabilidades: cruzar versiones y malas configuraciones"
      },
      {
        "en": "Exploitation: turn a lead into a shell, simplest path first",
        "es": "Explotación: convertir una pista en una shell, primero el camino más simple"
      },
      {
        "en": "Post-exploitation and privilege escalation",
        "es": "Post-explotación y escalada de privilegios"
      },
      {
        "en": "Lateral movement: use creds or a second interface to pivot",
        "es": "Movimiento lateral: usar credenciales o una segunda interfaz para pivotar"
      }
    ],
    "concepts": [
      {
        "en": "Enumeration: turning ports into facts",
        "es": "Enumeración: convertir puertos en hechos"
      },
      {
        "en": "Web application basics",
        "es": "Fundamentos de aplicaciones web"
      },
      {
        "en": "Metasploit, demystified",
        "es": "Metasploit, sin misterios"
      },
      {
        "en": "Privilege escalation, Linux and Windows",
        "es": "Escalada de privilegios, Linux y Windows"
      },
      {
        "en": "Active Directory, the five-minute version",
        "es": "Active Directory, la versión de cinco minutos"
      },
      {
        "en": "Pivoting: reaching what you cannot route to",
        "es": "Pivoting: llegar a lo que no puedes enrutar"
      }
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
            "t": {
              "en": "INE Penetration Testing Student path",
              "es": "Ruta INE Penetration Testing Student"
            },
            "d": {
              "en": "The official training the voucher includes: 150+ hours of video and 90+ labs, mapped one-to-one to the exam.",
              "es": "La formación oficial que incluye el voucher: más de 150 horas de vídeo y más de 90 labs, alineados uno a uno con el examen."
            },
            "u": "https://security.ine.com/certifications/ejpt-certification/",
            "b": "official"
          },
          {
            "t": {
              "en": "HTB Academy, Penetration Tester path",
              "es": "HTB Academy, ruta Penetration Tester"
            },
            "d": {
              "en": "The structured course I worked through module by module alongside the INE path.",
              "es": "El curso estructurado que trabajé módulo a módulo junto con la ruta de INE."
            },
            "u": "https://academy.hackthebox.com/",
            "b": "course"
          },
          {
            "t": {
              "en": "IppSec",
              "es": "IppSec"
            },
            "d": {
              "en": "HTB walkthroughs on video: the discover, fingerprint, exploit loop applied live.",
              "es": "Walkthroughs de HTB en vídeo: el bucle de descubrir, perfilar y explotar aplicado en directo."
            },
            "u": "https://www.youtube.com/@ippsec",
            "b": "video"
          },
          {
            "t": {
              "en": "HackTricks",
              "es": "HackTricks"
            },
            "d": {
              "en": "The reference you keep open in a tab: per-service enumeration and exploitation notes.",
              "es": "La referencia que tienes siempre abierta: notas de enumeración y explotación por servicio."
            },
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
            "t": {
              "en": "DockerLabs",
              "es": "DockerLabs"
            },
            "d": {
              "en": "Short single-host boxes you spin up locally. Fast enumeration-to-root reps in under an hour.",
              "es": "Máquinas cortas de un solo host que levantas en local. Repeticiones rápidas de enumeración a root en menos de una hora."
            },
            "u": "https://dockerlabs.es",
            "b": "lab"
          },
          {
            "t": {
              "en": "TryHackMe, Jr Penetration Tester path",
              "es": "TryHackMe, ruta Jr Penetration Tester"
            },
            "d": {
              "en": "Guided rooms that pair theory with practice, strong on the AD and pivoting basics the eJPT touches.",
              "es": "Salas guiadas que combinan teoría y práctica, fuertes en los fundamentos de AD y pivoting que toca el eJPT."
            },
            "u": "https://tryhackme.com/",
            "b": "lab"
          },
          {
            "t": {
              "en": "Hack The Box, Starting Point",
              "es": "Hack The Box, Starting Point"
            },
            "d": {
              "en": "Broader service variety. Use it to build a mental checklist per service type.",
              "es": "Mayor variedad de servicios. Úsalo para construir una checklist mental por tipo de servicio."
            },
            "u": "https://www.hackthebox.com/",
            "b": "lab"
          },
          {
            "t": {
              "en": "VulnHub",
              "es": "VulnHub"
            },
            "d": {
              "en": "Classic boot-to-root VMs (Symfonos and friends) for extra reps, completely free.",
              "es": "VMs clásicas de boot-to-root (Symfonos y compañía) para repeticiones extra, totalmente gratis."
            },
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
    "summary": {
      "en": "A fully practical, single-sitting exam against a corporate-style network: segmented subnets, a Windows AD domain and Linux hosts. The difference from the eJPT is not harder exploits, it is scale and chaining: whole-domain compromise and multi-hop pivoting.",
      "es": "Un examen totalmente práctico, de una sola sesión, contra una red de estilo corporativo: subredes segmentadas, un dominio Windows AD y hosts Linux. La diferencia con el eJPT no son exploits más difíciles, es la escala y el encadenamiento: compromiso de todo el dominio y pivoting de varios saltos."
    },
    "path": [
      {
        "en": "AD-aware reconnaissance: domain, DCs and reachable segments",
        "es": "Reconocimiento con foco en AD: dominio, DCs y segmentos alcanzables"
      },
      {
        "en": "Domain enumeration: BloodHound, kerbrute, AS-REP checks",
        "es": "Enumeración del dominio: BloodHound, kerbrute y chequeos AS-REP"
      },
      {
        "en": "Initial foothold per segment, treated as its own engagement",
        "es": "Punto de entrada inicial por segmento, tratado como un ejercicio propio"
      },
      {
        "en": "Privilege escalation on every host gained",
        "es": "Escalada de privilegios en cada host conseguido"
      },
      {
        "en": "Pivoting: chain chisel and proxychains hop by hop",
        "es": "Pivoting: encadenar chisel y proxychains salto a salto"
      },
      {
        "en": "Lateral movement and credential reuse across the domain",
        "es": "Movimiento lateral y reutilización de credenciales por el dominio"
      },
      {
        "en": "Domain compromise validation (Domain Admin or equivalent)",
        "es": "Validación del compromiso del dominio (Domain Admin o equivalente)"
      }
    ],
    "concepts": [
      {
        "en": "How Kerberos authentication works",
        "es": "Cómo funciona la autenticación Kerberos"
      },
      {
        "en": "The two roasting attacks (AS-REP vs Kerberoast)",
        "es": "Los dos ataques de roasting (AS-REP frente a Kerberoast)"
      },
      {
        "en": "Reading a BloodHound graph",
        "es": "Leer un grafo de BloodHound"
      },
      {
        "en": "Lateral movement without the password (PtH, PtT)",
        "es": "Movimiento lateral sin la contraseña (PtH, PtT)"
      },
      {
        "en": "Pivoting across many hops",
        "es": "Pivoting a través de muchos saltos"
      },
      {
        "en": "Buffer overflow, the fixed slice",
        "es": "Buffer overflow, la parte fija"
      }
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
            "t": {
              "en": "INE Penetration Testing Professional path",
              "es": "Ruta INE Penetration Testing Professional"
            },
            "d": {
              "en": "The official training the voucher is built around. The primary source for this syllabus.",
              "es": "La formación oficial sobre la que se construye el voucher. La fuente principal de este temario."
            },
            "u": "https://ine.com/security/certifications/ecppt-certification",
            "b": "official"
          },
          {
            "t": {
              "en": "The Hacker Recipes",
              "es": "The Hacker Recipes"
            },
            "d": {
              "en": "Clear, attack-oriented explanations of Kerberos abuse, ACL edges and lateral movement.",
              "es": "Explicaciones claras y orientadas al ataque sobre abuso de Kerberos, aristas de ACL y movimiento lateral."
            },
            "u": "https://www.thehacker.recipes/",
            "b": "docs"
          },
          {
            "t": {
              "en": "HackTricks, tunneling and port forwarding",
              "es": "HackTricks, tunneling y port forwarding"
            },
            "d": {
              "en": "The reference for every pivoting tool and flag: chisel, socat, proxychains and more.",
              "es": "La referencia de cada herramienta y flag de pivoting: chisel, socat, proxychains y más."
            },
            "u": "https://book.hacktricks.wiki",
            "b": "docs"
          },
          {
            "t": {
              "en": "HTB Academy, Pivoting Tunneling and Port Forwarding",
              "es": "HTB Academy, Pivoting Tunneling and Port Forwarding"
            },
            "d": {
              "en": "The module that drilled proxychains, SSH tunnels and multi-layer pivoting for me.",
              "es": "El módulo que me hizo machacar proxychains, túneles SSH y pivoting de varias capas."
            },
            "u": "https://academy.hackthebox.com/course/preview/pivoting-tunneling-and-port-forwarding",
            "b": "course"
          },
          {
            "t": {
              "en": "The Cyber Mentor, Buffer Overflows Made Easy",
              "es": "The Cyber Mentor, Buffer Overflows Made Easy"
            },
            "d": {
              "en": "An eight-part series that walks a full stack overflow from fuzzing to shell.",
              "es": "Una serie de ocho partes que recorre un stack overflow completo, del fuzzing a la shell."
            },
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
            "t": {
              "en": "TryHackMe, Wreath",
              "es": "TryHackMe, Wreath"
            },
            "d": {
              "en": "A three-machine network built around pivoting through a compromised host. The closest single room to the exam. Essential.",
              "es": "Una red de tres máquinas construida en torno al pivoting a través de un host comprometido. La sala más parecida al examen. Imprescindible."
            },
            "u": "https://tryhackme.com/room/wreath",
            "b": "lab"
          },
          {
            "t": {
              "en": "TryHackMe, Attacktive Directory",
              "es": "TryHackMe, Attacktive Directory"
            },
            "d": {
              "en": "Enumeration, Kerberos abuse and privesc against a vulnerable domain controller, end to end.",
              "es": "Enumeración, abuso de Kerberos y privesc contra un controlador de dominio vulnerable, de principio a fin."
            },
            "u": "https://tryhackme.com/room/attacktivedirectory",
            "b": "lab"
          },
          {
            "t": {
              "en": "TryHackMe, Buffer Overflow Prep",
              "es": "TryHackMe, Buffer Overflow Prep"
            },
            "d": {
              "en": "The Tib3rius room with six overflow binaries. Run every one until the workflow is muscle memory.",
              "es": "La sala de Tib3rius con seis binarios de overflow. Hazlos todos hasta que el flujo te salga de memoria."
            },
            "u": "https://tryhackme.com/room/bufferoverflowprep",
            "b": "free"
          },
          {
            "t": {
              "en": "VulnHub, Brainpan",
              "es": "VulnHub, Brainpan"
            },
            "d": {
              "en": "The classic stack overflow box to keep BOF warm without a dedicated study block.",
              "es": "La máquina clásica de stack overflow para mantener el BOF fresco sin un bloque de estudio dedicado."
            },
            "u": "https://vulnhub.com/entry/brainpan-1,51",
            "b": "free"
          },
          {
            "t": {
              "en": "DockerLabs, LittlePivoting and BigPivoting",
              "es": "DockerLabs, LittlePivoting y BigPivoting"
            },
            "d": {
              "en": "Pivoting reps you can run locally. My own writeups for both are in the Labs section above.",
              "es": "Repeticiones de pivoting que puedes hacer en local. Mis propios writeups de ambas están en la sección Labs de arriba."
            },
            "u": "https://dockerlabs.es",
            "b": "lab"
          }
        ]
      }
    ]
  }
};
