// Données des projets — basées sur les rapports techniques réels du dépôt GitHub.
// Rien n'est inventé ici : chaque entrée reprend le contenu déjà rédigé dans le README
// du dossier correspondant.
const REPO = "https://github.com/stevbra-debug/nexora-soc-portfolio";

const projects = [
  {
    id: "LAB-01",
    status: "done",
    title: "Annuaire d'entreprise (Active Directory)",
    domain: "Infrastructure / Identité",
    summary: "Déploiement AD DS multi-OU, stratégies de groupe (GPO), délégation d'administration et serveur de fichiers.",
    tags: ["Windows Server", "AD DS / DNS / DHCP", "GPMC"],
    env: "Windows Server, environnement Nexora Systems (entreprise fictive) virtualisé.",
    built: "Mise en place d'une arborescence d'unités d'organisation (OU) multi-services, application de stratégies de groupe (GPO) ciblées, délégation de droits d'administration à des comptes dédiés, et configuration d'un serveur de fichiers partagé.",
    concepts: "Principe du moindre privilège via la délégation, cohérence des politiques via les GPO, séparation des rôles d'administration.",
    learned: "Structurer un annuaire d'entreprise réaliste et faire la différence entre une administration \"tout admin\" et une délégation fine des droits.",
    link: `${REPO}/tree/main/lab1-ad-entreprise`
  },
  {
    id: "LAB-02",
    status: "done",
    title: "Réseau segmenté (FortiGate)",
    domain: "Sécurité réseau",
    summary: "Segmentation réseau par VLAN, politiques de pare-feu et sécurisation d'un périmètre d'entreprise avec FortiGate.",
    tags: ["FortiOS", "VLAN", "Firewall policy"],
    env: "FortiGate (FortiOS) virtualisé, hyperviseur, switches et VLANs simulant plusieurs zones réseau.",
    built: "Segmentation du réseau en VLANs isolés par fonction, définition de politiques de pare-feu entre zones, et durcissement du périmètre réseau d'entreprise.",
    concepts: "Défense en profondeur, cloisonnement réseau, filtrage par politique plutôt que par confiance implicite.",
    learned: "Traduire une architecture réseau en zones de confiance distinctes et justifier chaque règle de pare-feu plutôt que de tout autoriser par défaut.",
    link: `${REPO}/tree/main/lab2-fortigate-reseau-segmente`
  },
  {
    id: "LAB-03",
    status: "done",
    title: "SOC & détection (Wazuh)",
    domain: "SOC / SIEM",
    summary: "Déploiement d'un SIEM Wazuh (manager, agents, dashboard) couplé à Suricata pour la détection d'activité suspecte.",
    tags: ["Wazuh", "Suricata", "SIEM"],
    env: "Manager Wazuh, agents déployés sur des machines Linux/Windows instrumentées, Suricata en IDS/IPS.",
    built: "Centralisation des journaux via les agents Wazuh, configuration de règles de détection, et mise en place de Suricata pour l'inspection du trafic réseau.",
    concepts: "Détection basée sur les règles et les signatures, corrélation d'événements, visibilité centralisée (SOC).",
    learned: "Passer d'un journal isolé par machine à une vision centralisée des alertes, et ajuster des règles de détection pour réduire le bruit.",
    link: `${REPO}/tree/main/lab3-soc-wazuh`
  },
  {
    id: "LAB-04",
    status: "done",
    title: "Triage phishing & malware",
    domain: "Réponse à incident",
    summary: "Analyse d'en-têtes SMTP, recherche d'IOC et triage d'un cas de phishing avec pièce jointe malveillante.",
    tags: ["Analyse e-mail", "Sandbox malware", "IOC"],
    env: "Cas de phishing simulé avec pièce jointe, analyse en environnement isolé (sandbox).",
    built: "Analyse des en-têtes SMTP pour remonter à l'origine du message, extraction d'indicateurs de compromission (hash, domaines, IP), et détonation de la pièce jointe en sandbox.",
    concepts: "Triage d'incident, recherche d'IOC, analyse statique/dynamique de malware de base.",
    learned: "Construire une méthodologie de triage reproductible, de la réception de l'alerte jusqu'à la conclusion documentée.",
    link: `${REPO}/tree/main/lab4-triage-phishing-malware`
  },
  {
    id: "LAB-05",
    status: "done",
    title: "Détection d'attaques web (WAF / DVWA)",
    domain: "Sécurité applicative",
    summary: "Attaques OWASP Top 10 sur DVWA, détection via Wazuh/Suricata et mise en place d'un WAF ModSecurity + OWASP CRS.",
    tags: ["DVWA", "ModSecurity", "Kali Linux"],
    env: "DVWA (Damn Vulnerable Web Application) ciblée depuis Kali Linux, détection via Wazuh/Suricata, Apache en frontal.",
    built: "Exécution d'attaques OWASP Top 10 (injection SQL, XSS, etc.), observation des alertes générées avant/après ajout d'un WAF ModSecurity avec le jeu de règles OWASP CRS.",
    concepts: "Défense applicative en couche, comparaison avant/après contre-mesure, détection vs prévention.",
    learned: "Mesurer concrètement l'effet d'un WAF sur un trafic d'attaque réel plutôt que de se fier à sa seule présence.",
    link: `${REPO}/tree/main/lab5-waf-dvwa`
  },
  {
    id: "LAB-06",
    status: "wip",
    title: "Réseau d'entreprise (Packet Tracer)",
    domain: "Réseau d'entreprise",
    summary: "Réseau multi-sites : VLAN, routage inter-VLAN, OSPF, HSRP, EtherChannel, DHCP snooping, port security, ACL, NAT, VoIP et Wi-Fi.",
    tags: ["Cisco Packet Tracer", "OSPF / HSRP", "VoIP"],
    env: "Topologie multi-sites sous Cisco Packet Tracer : routeurs de cœur, switches de distribution/accès, téléphonie IP, point d'accès Wi-Fi.",
    built: "Conception en cours d'un réseau d'entreprise complet : VLANs, routage OSPF, redondance HSRP, agrégation EtherChannel, sécurisation des ports (DHCP snooping, port security), ACL et NAT.",
    concepts: "Haute disponibilité (HSRP), routage dynamique, sécurisation de la couche 2.",
    learned: "Lab en cours de finalisation — rapport technique à venir.",
    link: `${REPO}/tree/main/lab6-reseau-packet-tracer`
  },
  {
    id: "PROJ-VOIP",
    status: "done",
    title: "Audit de sécurité d'un serveur VoIP (Asterisk)",
    domain: "Sécurité offensive",
    summary: "Test d'intrusion éthique sur un serveur Asterisk en environnement virtualisé isolé.",
    tags: ["Asterisk", "Nmap / Wireshark", "SIPVicious"],
    env: "Serveur Asterisk en réseau isolé virtualisé, softphones Linphone/Zoiper pour les tests.",
    built: "Reconnaissance et scan du service SIP exposé, capture et analyse du trafic SIP/RTP non chiffré, tentative d'authentification par force brute (SIPVicious svmap/sipcrack), test de déni de service applicatif, puis rédaction des contre-mesures associées.",
    concepts: "Exposition de service, absence de chiffrement (SIP/RTP en clair), authentification faible, déni de service applicatif.",
    learned: "Comprendre les vulnérabilités propres à la VoIP, au-delà des failles réseau \"classiques\", et formuler des remédiations concrètes.",
    link: `${REPO}/tree/main/projet-voip-hacking`
  },
  {
    id: "PROJ-MAIL",
    status: "done",
    title: "Messagerie interne sécurisée (Zimbra)",
    domain: "Infrastructure",
    summary: "Déploiement d'un service de messagerie interne avec Zimbra Collaboration Suite.",
    tags: ["Zimbra ZCS", "dnsmasq", "ClamAV / SpamAssassin"],
    env: "Zimbra Collaboration Suite 8.8.11 (Open Source), Ubuntu, résolution DNS locale via dnsmasq.",
    built: "Installation et configuration de Zimbra, mise en place de la résolution DNS locale, création de comptes, sécurisation du service (SSL, antivirus ClamAV, antispam SpamAssassin), puis validation par des échanges de mails réels entre comptes.",
    concepts: "Durcissement d'un service de messagerie, filtrage antivirus/antispam, validation fonctionnelle par les journaux.",
    learned: "Déployer un service de messagerie d'entreprise de bout en bout et diagnostiquer les pannes courantes (conflits de ports, DNS, services non démarrés).",
    link: `${REPO}/tree/main/projet-messagerie-zimbra`
  }
];

function renderProjects() {
  const grid = document.getElementById("projectGrid");
  grid.innerHTML = projects.map((p, i) => `
    <button class="card reveal" data-index="${i}" type="button">
      <div class="card-top">
        <span class="card-id mono">${p.id}</span>
        <span class="status ${p.status}">${p.status === "done" ? "terminé" : "en cours"}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
      <span class="card-cta">voir le détail <span class="arrow">→</span></span>
    </button>
  `).join("");

  grid.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => openModal(projects[Number(card.dataset.index)]));
  });
}

function openModal(p) {
  document.getElementById("modalId").textContent = `${p.id} · ${p.domain}`;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalTags").innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join("");
  document.getElementById("modalEnv").textContent = p.env;
  document.getElementById("modalBuilt").textContent = p.built;
  document.getElementById("modalConcepts").textContent = p.concepts;
  document.getElementById("modalLearned").textContent = p.learned;
  const link = document.getElementById("modalLink");
  link.href = p.link;

  const backdrop = document.getElementById("modalBackdrop");
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function closeModal() {
  document.getElementById("modalBackdrop").hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", (e) => {
  if (e.target.id === "modalBackdrop") closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Role line — static (no terminal-style typing effect)
const roleEl = document.getElementById("roleText");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function typeLoop() {
  roleEl.textContent = "Professionnel junior en cybersécurité — orienté SOC / Blue Team";
}

// Reveal-on-scroll
function setupReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach(t => t.classList.add("in-view"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach(t => observer.observe(t));
}

renderProjects();
typeLoop();
setupReveal();
