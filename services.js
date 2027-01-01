/* The text of the page. The YouTube links are in youtube-links.js, not here.
   pkt: the Packet Tracer file in this repository. Capital and small letters count on GitHub Pages.
   The page also tries DHCP.pkt and Dhcp.pkt for dhcp.pkt. */
const SERVICES = [
  {
    id: "dhcp", short: "Gives out IP addresses", name: "DHCP", full: "Dynamic Host Configuration Protocol",
    pkt: "pkt/dhcp.pkt",
    ports: "UDP 67 (server) and UDP 68 (client)",
    purpose: "DHCP gives every device its network settings automatically: IP address, subnet mask, default gateway and DNS server. Without it, someone must type these settings on every PC, and two PCs can easily get the same address.",
    check: ["On a PC, open Desktop, then IP Configuration, and choose DHCP. An address appears.", "In the Command Prompt, type <code>ipconfig /all</code>. It shows the address and the DHCP server that gave it."]
  },
  {
    id: "dns", short: "Turns names into addresses", name: "DNS", full: "Domain Name System",
    pkt: "pkt/dns.pkt",
    ports: "UDP 53, and TCP 53 for large answers",
    purpose: "DNS changes a name that people remember, such as www.example.com, into the IP address that the network needs. Without it, users must remember the address of every server.",
    check: ["In the Command Prompt of a PC, type <code>nslookup</code> and a name from the DNS server. The address appears.", "If you can ping the address but not the name, the fault is in DNS and not in the network."]
  },
  {
    id: "ntp", short: "Keeps clocks the same", name: "NTP", full: "Network Time Protocol",
    pkt: "pkt/ntp.pkt",
    ports: "UDP 123",
    purpose: "NTP keeps the clocks of all switches, routers and servers the same. With correct time, you can put log messages from different devices in order when you look for a fault or an attack.",
    check: ["On a switch or router, type <code>show ntp status</code>. Look for “Clock is synchronized”. This can take a few minutes.", "Type <code>show clock</code> and compare it with the time on the NTP server."]
  },
  {
    id: "http", short: "Carries web pages", name: "HTTP", full: "Hypertext Transfer Protocol",
    pkt: "pkt/http.pkt",
    ports: "TCP 80 (HTTP) and TCP 443 (HTTPS)",
    purpose: "HTTP carries web pages. The browser sends a request for a page, and the web server sends the page back. HTTPS is the same conversation, but encrypted.",
    check: ["On a PC, open Desktop, then Web Browser, and type the address of the web server. Its page opens.", "In Simulation mode, filter for HTTP to see the request and the reply."]
  },
  {
    id: "email", short: "Sends and receives messages", name: "Email", full: "SMTP and POP3",
    pkt: "pkt/email.pkt",
    ports: "TCP 25 (SMTP, send) and TCP 110 (POP3, receive)",
    purpose: "An email service moves messages between users. SMTP sends a message to the mail server and from one mail server to another. POP3 lets the receiver collect it from the mailbox.",
    check: ["On the first PC, open Desktop, then Email, and send a message to the second user.", "On the second PC, choose Receive. The message appears."]
  },
  {
    id: "ftp", short: "Copies files", name: "FTP", full: "File Transfer Protocol",
    pkt: "pkt/ftp.pkt",
    ports: "TCP 21 (commands) and TCP 20 (data, active mode)",
    purpose: "FTP copies files between a computer and a server. Users log in, see the list of files, and upload or download them. It sends the password without encryption, so real networks prefer SFTP.",
    check: ["In the Command Prompt of a PC, type <code>ftp</code> and the server address, then log in.", "Use <code>dir</code> to list the files, <code>put</code> to upload one and <code>get</code> to download one."]
  }
];
