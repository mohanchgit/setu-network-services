# Network services: videos and Packet Tracer files

One page for DHCP, NTP, HTTP, DNS, email and FTP. For each service, students see its purpose, watch a video, download the Packet Tracer file, and see where the SETU campus project uses it.

| Service | Part of the SETU project |
|---|---|
| DHCP | Steps 5 and 8: DHCP-SRV, ten pools, relay on the core switch, guest access |
| NTP | Steps 5 and 6: NTP-SRV, all switches and R1 |
| HTTP | Steps 5 and 7: LMS-SRV, campus portal, web page through NAT |
| DNS | Steps 5, 7 and 8: DNS-SRV, four A records |
| Email | Not in the nine steps. The page suggests an optional addition |
| FTP | Not in the nine steps. The page suggests an optional addition |

## Change a video or file

- **Videos:** the six YouTube links are in `youtube-links.js`. Press the pencil button, change a link and commit. Videos must be **Public** or **Unlisted** on YouTube.
- **Packet Tracer files:** upload a new file to the `pkt` folder with the same name, for example `dhcp.pkt`.

## Publish with GitHub Pages

1. Create a **Public** repository on GitHub.
2. Choose **Add file**, then **Upload files**. Drag in everything from inside this folder. `index.html` must be at the top level.
3. Open **Settings**, then **Pages**. Set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and press **Save**.
4. After a few minutes the address of the page appears at the top of the Pages settings.

Test the videos on the published address. YouTube videos can show an error when `index.html` is opened directly from a computer.

## Files

| File | Purpose |
|---|---|
| `index.html` | The page |
| `youtube-links.js` | The six YouTube links |
| `services.js` | The text of each service and the names of the .pkt files |
| `pkt/` | The Packet Tracer files |
| `manuals/` | SETU student manuals for Steps 5 to 8 |
| `rubik.woff2` | The font |
