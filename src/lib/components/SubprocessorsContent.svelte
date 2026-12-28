<script lang="ts">
  import LegalPageWrapper from "#lib/components/LegalPageWrapper.svelte"
  import PageHeadMeta from "#lib/components/PageHeadMeta.svelte"
  import { LEGAL_LAST_UPDATED } from "#lib/legal-last-updated"
</script>

<PageHeadMeta
  title="Subprocessors | Tiles"
  description="The providers that help run Tiles, the services they provide and where they operate."
  imageTitle="Subprocessors"
/>

<LegalPageWrapper>
  <div class="space-y-4">
    <h1>Subprocessors</h1>
    <p class="last-updated">Last updated: {LEGAL_LAST_UPDATED.subprocessors}</p>
  </div>

  <div class="space-y-4">
    <p>
      These providers help us run Tiles. None of them can read your chats, which stay on your devices or travel end-to-end encrypted.
    </p>
    <table class="legal-table" aria-label="Providers, services and locations">
      <thead>
        <tr>
          <th scope="col">Provider</th>
          <th scope="col">What it does for Tiles</th>
          <th scope="col">Where</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">DigitalOcean</th>
          <td data-label="What it does for Tiles">Hosts our encrypted relays</td>
          <td data-label="Where">Singapore, EU, US</td>
        </tr>
        <tr>
          <th scope="row">Cloudflare</th>
          <td data-label="What it does for Tiles">Hosts tiles.run, protects it from attacks, and provides privacy-preserving traffic analytics</td>
          <td data-label="Where">Global network</td>
        </tr>
        <tr>
          <th scope="row">Polar</th>
          <td data-label="What it does for Tiles">Sells paid plans as merchant of record and manages licence keys</td>
          <td data-label="Where">United States</td>
        </tr>
        <tr>
          <th scope="row">Resend</th>
          <td data-label="What it does for Tiles">Sends our emails</td>
          <td data-label="Where">United States</td>
        </tr>
        <tr>
          <th scope="row">Better Stack</th>
          <td data-label="What it does for Tiles">Monitors our infrastructure and manages incidents</td>
          <td data-label="Where">EU</td>
        </tr>
        <tr>
          <th scope="row">n0 (Iroh)</th>
          <td data-label="What it does for Tiles">Open-source networking software we run on our own relays (no user data goes to n0)</td>
          <td data-label="Where">Not applicable</td>
        </tr>
        <tr>
          <th scope="row">GitHub and Tangled</th>
          <td data-label="What it does for Tiles">Host our open-source code (no user data)</td>
          <td data-label="Where">GitHub: United States. Tangled: EU and United States</td>
        </tr>
        <tr>
          <th scope="row">Blacksmith</th>
          <td data-label="What it does for Tiles">Runs our code builds (no user data)</td>
          <td data-label="Where">EU and United States</td>
        </tr>
      </tbody>
    </table>
    <p>
      We will update this page before adding a provider that processes personal data.
    </p>
  </div>
</LegalPageWrapper>
