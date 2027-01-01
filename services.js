/* The text of the page. The YouTube links are in youtube-links.js, not here.
   pkt: the Packet Tracer file in this repository. Capital and small letters count on GitHub Pages.
   The page also tries DHCP.pkt and Dhcp.pkt for dhcp.pkt. */
const SERVICES = [
  {
    id: "dhcp", name: "DHCP", full: "Dynamic Host Configuration Protocol",
    pkt: "pkt/dhcp.pkt",
    ports: "UDP 67 (server) and UDP 68 (client)",
    purpose: "DHCP gives every device its network settings automatically: IP address, subnet mask, default gateway and DNS server. Without it, someone must type these settings on every PC, and two PCs can easily get the same address.",
    check: ["On a PC, open Desktop, then IP Configuration, and choose DHCP. An address appears.", "In the Command Prompt, type <code>ipconfig /all</code>. It shows the address and the DHCP server that gave it."],
    server: "DHCP-SRV", ip: "10.10.100.2", inSetu: true, step: "Steps 5 and 8",
    setu: ["DHCP-SRV holds ten address pools, eight for the departments and other areas, one for the Data Centre and one for guests.", "The core switch SETU-CORE passes each request on to the server with <code>ip helper-address 10.10.100.2</code>, because a broadcast cannot leave its own VLAN.", "In Step 8, the guest access list still permits DHCP, so visitors can get an address."],
    tasks: "Tasks 5.2, 5.3, 5.5 and 8.4", manuals: [5, 8]
  },
  {
    id: "ntp", name: "NTP", full: "Network Time Protocol",
    pkt: "pkt/ntp.pkt",
    ports: "UDP 123",
    purpose: "NTP keeps the clocks of all switches, routers and servers the same. With correct time, you can put log messages from different devices in order when you look for a fault or an attack.",
    check: ["On a switch or router, type <code>show ntp status</code>. Look for “Clock is synchronized”. This can take a few minutes.", "Type <code>show clock</code> and compare it with the time on the NTP server."],
    server: "NTP-SRV", ip: "10.10.100.20", inSetu: true, step: "Steps 5 and 6",
    setu: ["NTP-SRV is the time source for the campus.", "SETU-CORE and the four building switches use it through the command <code>ntp server 10.10.100.20</code>.", "In Step 6, the edge router R1 takes its time from the same server."],
    tasks: "Tasks 5.6 and 6.6", manuals: [5, 6]
  },
  {
    id: "http", name: "HTTP", full: "Hypertext Transfer Protocol",
    pkt: "pkt/http.pkt",
    ports: "TCP 80 (HTTP) and TCP 443 (HTTPS)",
    purpose: "HTTP carries web pages. The browser sends a request for a page, and the web server sends the page back. HTTPS is the same conversation, but encrypted.",
    check: ["On a PC, open Desktop, then Web Browser, and type the address of the web server. Its page opens.", "In Simulation mode, filter for HTTP to see the request and the reply."],
    server: "LMS-SRV", ip: "10.10.100.11", inSetu: true, step: "Steps 5 and 7",
    setu: ["LMS-SRV runs the learning site. Students open <code>http://lms.setu.ac.in</code> from the campus.", "DNS-SRV also runs the campus portal, <code>portal.setu.ac.in</code>.", "In Step 7, a campus PC opens the web page of the Internet server through NAT."],
    tasks: "Step 5 checkpoint and Task 7.4", manuals: [5, 7]
  },
  {
    id: "dns", name: "DNS", full: "Domain Name System",
    pkt: "pkt/dns.pkt",
    ports: "UDP 53, and TCP 53 for large answers",
    purpose: "DNS changes a name that people remember, such as lms.setu.ac.in, into the IP address that the network needs. Without it, users must remember the address of every server.",
    check: ["In the Command Prompt of a PC, type <code>nslookup</code> and a name from the DNS server. The address appears.", "If you can ping the address but not the name, the fault is in DNS and not in the network."],
    server: "DNS-SRV", ip: "10.10.100.10", inSetu: true, step: "Steps 5, 7 and 8",
    setu: ["DNS-SRV holds four A records: portal, lms and library at setu.ac.in, and google.com for the Internet test.", "Every DHCP pool gives 10.10.100.10 to the PCs as their DNS server.", "Step 7 uses a name to reach the Internet server. In Step 8, the guest access list still permits DNS."],
    tasks: "Tasks 5.4, 7.4 and 8.4", manuals: [5, 7, 8]
  },
  {
    id: "email", name: "Email", full: "SMTP and POP3",
    pkt: "pkt/email.pkt",
    ports: "TCP 25 (SMTP, send) and TCP 110 (POP3, receive)",
    purpose: "An email service moves messages between users. SMTP sends a message to the mail server and from one mail server to another. POP3 lets the receiver collect it from the mailbox.",
    check: ["On the first PC, open Desktop, then Email, and send a message to the second user.", "On the second PC, choose Receive. The message appears."],
    server: "", ip: "", inSetu: false, step: "Not in the nine steps",
    setu: ["The SETU project has no mail server. Learn this service from the video and the Packet Tracer file.", "<b>Optional addition:</b> after Step 5, add a server in the Data Centre VLAN, for example 10.10.100.30. Switch on SMTP and POP3, and add a DNS record such as <code>mail.setu.ac.in</code>."],
    tasks: "", manuals: []
  },
  {
    id: "ftp", name: "FTP", full: "File Transfer Protocol",
    pkt: "pkt/ftp.pkt",
    ports: "TCP 21 (commands) and TCP 20 (data, active mode)",
    purpose: "FTP copies files between a computer and a server. Users log in, see the list of files, and upload or download them. It sends the password without encryption, so real networks prefer SFTP.",
    check: ["In the Command Prompt of a PC, type <code>ftp</code> and the server address, then log in.", "Use <code>dir</code> to list the files, <code>put</code> to upload one and <code>get</code> to download one."],
    server: "", ip: "", inSetu: false, step: "Not in the nine steps",
    setu: ["The SETU project has no FTP server. Learn this service from the video and the Packet Tracer file.", "<b>Optional addition:</b> after Step 5, add a server in the Data Centre VLAN, for example 10.10.100.40. Switch on FTP, and use it to store copies of the switch and router configurations."],
    tasks: "", manuals: []
  }
];
const MANUALS = {
  5: ["manuals/SETU-Step5-DHCP-DNS-NTP.pdf", "Step 5 manual"],
  6: ["manuals/SETU-Step6-Static-OSPF-Routing.pdf", "Step 6 manual"],
  7: ["manuals/SETU-Step7-NAT-PAT-Internet.pdf", "Step 7 manual"],
  8: ["manuals/SETU-Step8-ACL-Guest-Wireless.pdf", "Step 8 manual"]
};
