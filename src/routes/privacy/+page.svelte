<script lang="ts">
  import LegalPageWrapper from "#lib/components/LegalPageWrapper.svelte"
  import PageHeadMeta from "#lib/components/PageHeadMeta.svelte"
  import { LEGAL_LAST_UPDATED } from "#lib/legal-last-updated"
</script>

<PageHeadMeta
  title="Privacy Policy | Tiles"
  description="What stays on your devices, what Tiles processes, how long we keep it and how to exercise your rights."
  imageTitle="Privacy Policy"
/>

<LegalPageWrapper>
  <div class="space-y-4">
    <h1>Privacy Policy</h1>
    <p class="last-updated">Last updated: {LEGAL_LAST_UPDATED.privacy}</p>
  </div>

  <div class="space-y-4">
    <p>
      Tiles is built so that your conversations stay on your devices. We cannot read your chats, files or prompts, we keep no logs of how you use Tiles, and we never sell your data, show you ads or train models on what you do in Tiles. Tiles Privacy Technologies Private Limited, WeWork Prestige Atlanta, 80 Feet Road, Koramangala, Bengaluru 560034, India, is responsible for this policy.
    </p>
  </div>

  <div class="space-y-4">
    <h2>1. What stays on your device</h2>
    <p>
      Models run on your own hardware. Your chats, files, prompts, model outputs and crash reports stay on your devices. Tiles has no telemetry, and crash reports are never sent to us. You do not need an account to use Tiles.
    </p>
  </div>

  <div class="space-y-4">
    <h2>2. Sync and remote inference</h2>
    <p>
      With Plus, your devices connect to each other directly. Remote inference runs only on devices you have linked or trusted, never on our servers.
    </p>
    <p>
      Our relays, hosted on DigitalOcean in Singapore, the EU and the US, help your devices find each other, and carry traffic only when a direct connection fails. Everything passing through them is end-to-end encrypted, and neither we nor DigitalOcean hold the keys to decrypt it. Relays see the IP addresses of connecting devices while routing traffic, but we do not store IP addresses, device identifiers, connection times or content.
    </p>
  </div>

  <div class="space-y-4">
    <h2>3. What we do process</h2>
    <table class="legal-table" aria-label="Personal data, purpose and retention">
      <thead>
        <tr>
          <th scope="col">Data</th>
          <th scope="col">When</th>
          <th scope="col">Why</th>
          <th scope="col">How long</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Purchase and licence details (email, country, plan, licence key), held by Polar</th>
          <td data-label="When">You buy a paid plan</td>
          <td data-label="Why">Polar takes payment and issues your licence key. Tiles only checks that a key is valid. The only buyer detail we use is the email address you gave at checkout, for refunds and support</td>
          <td data-label="How long">As long as tax and accounting law requires</td>
        </tr>
        <tr>
          <th scope="row">Email address</th>
          <td data-label="When">You join a waitlist or write to us</td>
          <td data-label="Why">To tell you when a plan opens (sent through Resend), and to answer you</td>
          <td data-label="How long">Waitlist: until you unsubscribe, then deleted. Support emails: 24 months after the matter is closed</td>
        </tr>
        <tr>
          <th scope="row">Aggregate traffic and performance metrics</th>
          <td data-label="When">You visit tiles.run</td>
          <td data-label="Why">To see how the website is used, through Cloudflare’s privacy-preserving analytics, with no analytics cookies, no fingerprinting and no stored IP addresses</td>
          <td data-label="How long">Kept only as aggregate counts</td>
        </tr>
        <tr>
          <th scope="row">Visitor IP addresses</th>
          <td data-label="When">You visit tiles.run</td>
          <td data-label="Why">Cloudflare delivers the website and blocks attacks; not used for analytics</td>
          <td data-label="How long">Not stored by Tiles</td>
        </tr>
        <tr>
          <th scope="row">Issues you file on GitHub or Tangled</th>
          <td data-label="When">You report a bug or ask for help on our public issue tracker</td>
          <td data-label="Why">To fix problems in the open, as open-source projects do</td>
          <td data-label="How long">Public, and kept after the issue is closed. We will remove personal details from an issue if you ask</td>
        </tr>
      </tbody>
    </table>
    <p>
      We never receive your card or bank details.
    </p>
  </div>

  <div class="space-y-4">
    <h2>4. Shared chats</h2>
    <p>
      When you share a chat, Tiles publishes it as a record on your own AT Protocol personal data server (PDS), the same kind of account used by Bluesky. We do not host it, and sharing is free on every plan.
    </p>
    <ul class="list-disc space-y-2 pl-6">
      <li>A public share can be seen by anyone, and other services on the network can copy and index it.</li>
      <li>A private share is encrypted on your device before it is published, and the keys stay on your device. Only people you share the key with can read it, and neither we nor your PDS provider can.</li>
    </ul>
    <p>
      You can delete a shared chat from your PDS at any time, but copies others have already made of a public share may remain. Deleting shared chats from inside Tiles is not supported yet.
    </p>
  </div>

  <div class="space-y-4">
    <h2>5. Pro, once it launches</h2>
    <p>
      Prompts sent to cloud models are processed inside confidential compute, which keeps them encrypted even while in use. Web searches are sent without identifying you. Backups are encrypted before they leave your device.
    </p>
  </div>

  <div class="space-y-4">
    <h2>6. Why we may use it</h2>
    <p>
      We process personal data with your consent, or where you have given it to us for a specific purpose such as buying a plan or asking for help, and where the law requires us to. You can withdraw consent at any time.
    </p>
  </div>

  <div class="space-y-4">
    <h2>7. Who we share it with</h2>
    <ul class="list-disc space-y-2 pl-6">
      <li><strong>Polar</strong> sells paid plans as merchant of record, under its own <a class="underline" href="https://polar.sh/legal/privacy" target="_blank" rel="noopener noreferrer nofollow">privacy policy</a>.</li>
      <li><strong>Service providers</strong> that help us run Tiles, listed on our <a class="underline" href="/sub-processors">Subprocessors page</a>. They may use data only to provide their service to us.</li>
      <li><strong>Authorities</strong>, when the law requires it. We push back on requests that are not legally valid.</li>
    </ul>
    <p>
      We do not sell or rent personal data to anyone.
    </p>
  </div>

  <div class="space-y-4">
    <h2>8. Where data is processed</h2>
    <p>
      Our relays run in Singapore, the EU and the US, and Polar and some of our providers are in the United States. When data leaves India, we use providers that protect it to the standard this policy describes.
    </p>
  </div>

  <div class="space-y-4">
    <h2>9. Security</h2>
    <p>
      Traffic between your devices is end-to-end encrypted, everything else is encrypted in transit, and we keep no usage logs. Access to our systems is limited to the people who need it. If a breach affects your personal data, we will tell you and the relevant authorities as the law requires.
    </p>
  </div>

  <div class="space-y-4">
    <h2>10. Your rights</h2>
    <p>
      You can ask us to:
    </p>
    <ul class="list-disc space-y-2 pl-6">
      <li>give you a summary of the personal data we hold about you;</li>
      <li>correct, complete or update it;</li>
      <li>delete it, unless we must keep it by law;</li>
      <li>stop processing it, by withdrawing your consent;</li>
      <li>let someone you nominate exercise these rights if you die or become unable to.</li>
    </ul>
    <p>
      Write to <a class="underline" href="mailto:privacy@tiles.run">privacy@tiles.run</a>. Purchase records are held by Polar, and we will help you reach them. If you are not satisfied with our answer, you can complain to the Data Protection Board of India. If you live in the EU or UK, you also have rights under the GDPR, including to object, restrict processing and complain to your local data protection authority.
    </p>
  </div>

  <div class="space-y-4">
    <h2>11. Children</h2>
    <p>
      Paid plans are for people aged 18 and over. We do not knowingly collect personal data from children. Pilots with schools and education partners run under separate agreements and notices, with consent from parents or guardians.
    </p>
  </div>

  <div class="space-y-4">
    <h2>12. Grievance Officer</h2>
    <p>
      Ankesh Bharti, Grievance Officer, Tiles Privacy Technologies Private Limited, <a class="underline" href="mailto:grievance@tiles.run">grievance@tiles.run</a>, at the address above. We acknowledge complaints within 24 hours and aim to resolve them within 15 days.
    </p>
  </div>

  <div class="space-y-4">
    <h2>13. Changes</h2>
    <p>
      If we change this policy in a way that matters, we will post the change on this page and in the app's release notes before it takes effect.
    </p>
  </div>
</LegalPageWrapper>
