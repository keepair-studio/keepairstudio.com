<script setup lang="ts">
const NSITE = "https://0315xd83d2iqn068rfgrrsosdeb245yxwquywtaubr7r4o5l3q";

const projects = [
  {
    name: "Auth App",
    icon: "/auth-app.svg",
    kind: "iPhone app",
    href: `${NSITE}auth-app.nsite.lol`,
    about:
      "Holds your Nostr key on your iPhone. Other apps and websites ask it to sign, and never get the key.",
    status: "Early, with no independent audit. Not on the App Store yet.",
  },
  {
    name: "Keepsake",
    icon: "/keepsake.svg",
    kind: "Self-hosted server",
    href: `${NSITE}keepsake.nsite.lol`,
    about:
      "Your own Nostr relay. Keep your notes, chats, media and git repos on hardware you control.",
    status: "v0.x, under active development.",
  },
];
</script>

<template>
  <div class="landing">
    <section class="hero">
      <h1>Software that leaves you holding the keys.</h1>
      <p class="lead">
        Keepair Studio makes free, open-source apps for owning your identity and your data online.
      </p>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <p>Both are built for <a href="https://nostr.com">Nostr</a>, an open protocol for social apps that no company runs.</p>
      <ul class="projects">
        <li v-for="p in projects" :key="p.name">
          <img :src="p.icon" alt="" width="56" height="56" />
          <div>
            <h3>{{ p.name }}</h3>
            <p class="kind">{{ p.kind }}</p>
          </div>
          <p class="about">{{ p.about }}</p>
          <p class="status">{{ p.status }}</p>
          <a :href="p.href">Visit {{ p.name }}</a>
        </li>
      </ul>
    </section>

    <section class="columns">
      <h2>How we work</h2>
      <dl>
        <dt>Free</dt>
        <dd>No price, no ads and no subscriptions.</dd>
        <dt>Open source</dt>
        <dd>
          Both projects are MIT licensed. They build on
          <a href="https://github.com/DocNR/clave">Clave</a> by DocNR and
          <a href="https://github.com/bitvora/haven">Haven</a> by Bitvora.
        </dd>
        <dt>Yours to run</dt>
        <dd>Your keys stay on your device, and your data on your own hardware.</dd>
      </dl>
    </section>

    <section id="contact" class="columns">
      <h2>Contact</h2>
      <div>
        <p>Questions, bug reports and business enquiries are all welcome.</p>
        <a href="mailto:hello@keepairstudio.com" class="email">hello@keepairstudio.com</a>
      </div>
    </section>

    <footer>
      <p>© 2026 Keepair Studio LLC, a New Jersey limited liability company</p>
      <a href="/privacy.html">Privacy</a>
    </footer>
  </div>
</template>

<style scoped>
.landing {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 40px);
  font-size: 17px;
  line-height: 1.55;
}
section { padding: 64px 0; scroll-margin-top: var(--vp-nav-height); }
section + section, footer { border-top: 1px solid var(--vp-c-divider); }
.hero { display: grid; gap: 28px; padding: 80px 0 96px; }
h1, h2 { font-family: var(--kp-heading); font-weight: 600; text-wrap: balance; }
h1 { max-width: 13em; font-size: clamp(38px, 6.4vw, 76px); line-height: 1.04; letter-spacing: -0.025em; }
h2 { margin-bottom: 12px; font-size: 34px; line-height: 1.15; letter-spacing: -0.015em; }
h3 { font-size: 24px; font-weight: 600; line-height: 1.25; }
p, dd { max-width: 34em; color: var(--vp-c-text-2); }
.lead { font-size: 20px; }
.columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr));
  gap: 24px 64px;
}
.projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(400px, 100%), 1fr));
  gap: 24px;
  margin-top: 32px;
}
.projects li {
  display: grid;
  grid-template-columns: 56px 1fr;
  align-content: start;
  gap: 16px;
  padding: 32px;
  border-radius: 24px;
  background: var(--vp-c-bg-alt);
}
.about, .status, .projects li > a { grid-column: 1 / -1; }
.about { font-size: 18px; color: var(--vp-c-text-1); }
.kind, .status { font-size: 15px; }
.landing a { color: var(--vp-c-brand-1); text-decoration: underline; text-underline-offset: 3px; }
.projects li > a, .email { display: inline-flex; align-items: center; justify-self: start; min-height: 44px; font-weight: 600; }
.email { font-size: 20px; overflow-wrap: anywhere; }
dl, dd { margin: 0; }
dt { font-weight: 600; }
dd + dt { margin-top: 22px; }
a:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 48px; padding: 32px 0 48px; font-size: 15px; }
</style>
