# Nexora Systems — Portfolio Cybersécurité SOC

🌐 **[Voir le portfolio en ligne](https://stevbra-debug.github.io/nexora-soc-portfolio/)**

Portfolio technique construit autour d'une entreprise fictive, **Nexora Systems**, couvrant la mise en place et la défense d'une infrastructure d'entreprise : annuaire Active Directory, réseau segmenté avec pare-feu, SOC bout-en-bout, réponse à incident, détection d'attaques web, et réseau d'entreprise sous Cisco Packet Tracer.

Chaque lab est documenté par un rapport technique complet (captures d'écran, configuration détaillée, analyse des résultats).

## Labs

| # | Lab | Thème | Statut |
|---|-----|-------|--------|
| 1 | [Infrastructure AD d'entreprise](./lab1-ad-entreprise) | Active Directory multi-OU, GPO, délégation, serveur de fichiers | ✅ Terminé |
| 2 | [Réseau segmenté FortiGate](./lab2-fortigate-reseau-segmente) | VLANs, DMZ, LAN, pare-feu FortiGate | ✅ Terminé |
| 3 | [SOC bout-en-bout](./lab3-soc-wazuh) | SIEM Wazuh, EDR natif, SOAR léger, Suricata | ✅ Terminé |
| 4 | [Triage phishing & malware](./lab4-triage-phishing-malware) | Analyse d'e-mail malveillant, analyse de malware | ✅ Terminé |
| 5 | [WAF & détection d'attaques web](./lab5-waf-dvwa) | DVWA, SQLi/XSS, ModSecurity + OWASP CRS, intégration SOC | ✅ Terminé |
| 6 | [Réseau d'entreprise Packet Tracer](./lab6-reseau-packet-tracer) | VLAN, OSPF, HSRP, ACL, NAT, DHCP snooping, VoIP, Wi-Fi | 🔄 En cours |

## Autres projets

| Projet | Thème | Statut |
|--------|-------|--------|
| [Hacking d'un serveur VoIP](./projet-voip-hacking) | Intrusion et exploitation d'un service VoIP (offensif, hors labs SOC) | ✅ Terminé |
| [Messagerie interne Zimbra](./projet-messagerie-zimbra) | Déploiement d'un service de messagerie interne sécurisé (ZCS, DNS local, SSL, antivirus/antispam) | ✅ Terminé |

## Compétences & certifications

- **Certifications** : CCNA, CEH (Certified Ethical Hacker), CompTIA Security+, Fortinet NSE 4
- **SIEM / détection** : Wazuh, Suricata
- **Sécurité réseau** : FortiGate (segmentation, politiques, NAT/VIP), ACL, VPN
- **Infrastructure** : Active Directory (GPO, délégation, multi-OU), Zimbra, DNS/DHCP
- **Sécurité applicative** : OWASP Top 10 (SQLi, XSS), ModSecurity/OWASP CRS
- **Réponse à incident** : triage phishing, analyse de malware
- **Réseau d'entreprise** : VLAN, OSPF, HSRP, EtherChannel, Cisco Packet Tracer

## À propos

Ce portfolio est maintenu par [stevbra-debug](https://github.com/stevbra-debug) dans le cadre d'une spécialisation SOC / cybersécurité défensive.
