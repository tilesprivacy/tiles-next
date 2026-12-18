<script lang="ts">
  import LegalPageWrapper from "#lib/components/LegalPageWrapper.svelte"
  import PageHeadMeta from "#lib/components/PageHeadMeta.svelte"
  import { LEGAL_LAST_UPDATED } from "#lib/legal-last-updated"
</script>

<PageHeadMeta
  title="Terms of Service | Tiles"
  description="The terms for downloading Tiles, using our services and subscribing to a paid plan."
  imageTitle="Terms of Service"
/>

<LegalPageWrapper>
  <div class="space-y-4">
    <h1>Terms of Service</h1>
    <p class="last-updated">Last updated: {LEGAL_LAST_UPDATED.terms}</p>
  </div>

  <div class="space-y-4">
    <p>
      These terms apply when you download Tiles, use our relays or other online services, or buy a paid plan. They are an agreement between you and Tiles Privacy Technologies Private Limited (CIN U58200KA2026PTC226312), WeWork Prestige Atlanta, 80 Feet Road, Koramangala, Bengaluru, Karnataka 560034, India ("Tiles", "we", "us"). By downloading Tiles or subscribing, you agree to these terms, our <a class="underline" href="/privacy">Privacy Policy</a> and our <a class="underline" href="/refund-policy">Refund Policy</a>.
    </p>
  </div>

  <div class="space-y-4">
    <h2>1. What Tiles is</h2>
    <p>
      Tiles is a private AI app that runs open models on your own hardware. We offer three plans.
    </p>
    <ul class="list-disc space-y-2 pl-6">
      <li><strong>Free</strong> covers everything that runs on your devices and local networks, plus sharing chats on the web and plugins.</li>
      <li><strong>Plus</strong> adds sync across networks through end-to-end encrypted relays, and remote inference between your own devices.</li>
      <li><strong>Pro</strong> adds cloud models running in confidential compute, PII and secret detection, private web search, and backup and key recovery. Pro is currently waitlist-only.</li>
    </ul>
    <p>
      Tiles is in early access. Features may change, and some may not work as expected.
    </p>
  </div>

  <div class="space-y-4">
    <h2>2. Open-source software</h2>
    <p>
      The Tiles app is open source and licensed under the MIT License or the Apache License 2.0, at your option. That licence governs your use of the source code. These terms govern our services: the relays, remote inference, shared chat pages, paid plans and anything else we run for you.
    </p>
  </div>

  <div class="space-y-4">
    <h2>3. Eligibility and licence keys</h2>
    <p>
      You must be 18 or older to buy a paid plan. If you buy for an organisation, you confirm you are allowed to accept these terms for it. Tiles does not need an account. Paid plans are unlocked with a licence key issued through Polar. Keep your key private, and do not share, sell or publish it.
    </p>
  </div>

  <div class="space-y-4">
    <h2>4. Payments and subscriptions</h2>
    <p>
      Paid plans are sold through Polar Software, Inc., which acts as merchant of record and authorised reseller. Polar processes your payment, charges any applicable taxes and issues your receipt, under its own buyer terms and privacy policy.
    </p>
    <ul class="list-disc space-y-2 pl-6">
      <li>Prices are in US dollars. Early supporter prices apply for as long as your subscription stays active.</li>
      <li>Subscriptions renew monthly until you cancel. You can cancel at any time from the customer portal link in your Polar receipt, and you keep access until the end of the period you paid for.</li>
      <li>We will give at least 30 days' notice by email before changing the price of an active subscription.</li>
    </ul>
    <p>
      Refunds are covered by our <a class="underline" href="/refund-policy">Refund Policy</a>.
    </p>
  </div>

  <div class="space-y-4">
    <h2>5. Your content</h2>
    <p>
      Your chats, files and models belong to you. Content that stays on your devices never reaches us. Content that passes through our relays is end-to-end encrypted, and we cannot read it.
    </p>
    <p>
      When you share a chat, Tiles publishes it as a record on your own AT Protocol personal data server (PDS). We do not host shared chats. A public share can be seen, copied and indexed by others on the network, and deleting it from your PDS may not remove copies others have already made. A private share is encrypted on your device before it is published, and only people you share the key with can read it. You choose what to share and are responsible for it, so only share content you have the right to share.
    </p>
  </div>

  <div class="space-y-4">
    <h2>6. Acceptable use</h2>
    <p>
      Do not use Tiles or our services to:
    </p>
    <ul class="list-disc space-y-2 pl-6">
      <li>break any law, or infringe anyone's intellectual property or privacy rights;</li>
      <li>create, store or share child sexual abuse material, or any content that sexually exploits or endangers children;</li>
      <li>harass, threaten or defraud anyone, or share content that is obscene, defamatory or promotes violence;</li>
      <li>spread malware, attack or probe our systems, or try to get around our security or usage limits;</li>
      <li>resell or overload our relays or other services.</li>
    </ul>
    <p>
      We may suspend your licence key or your access to our relays if you break these rules. Where the law requires, we will report illegal content to the authorities.
    </p>
  </div>

  <div class="space-y-4">
    <h2>7. Models, AI output and plugins</h2>
    <p>
      Open models are made by third parties and come with their own licences, which you must follow. AI output can be wrong, incomplete or offensive. Check anything important before you rely on it, and do not use it as a substitute for medical, legal or financial advice.
    </p>
    <p>
      Plugins may be written by third parties. We do not control or endorse them, and you install them at your own risk.
    </p>
  </div>

  <div class="space-y-4">
    <h2>8. Reporting content and grievances</h2>
    <p>
      To report content shared through Tiles, or to raise a complaint about our services, write to our Grievance Officer, Ankesh Bharti, at <a class="underline" href="mailto:grievance@tiles.run">grievance@tiles.run</a>. We will acknowledge your complaint within 24 hours and aim to resolve it within 15 days. Shared chats live on the sharer's own PDS, so for those we will also point you to their PDS provider.
    </p>
  </div>

  <div class="space-y-4">
    <h2>9. Changes and availability</h2>
    <p>
      We may change, add or remove features. We aim to keep our services available, but we do not guarantee they will always be available or error-free. Planned work and outages will be posted on our <a class="underline" href="https://status.tiles.run">status page</a>.
    </p>
    <p>
      If we change these terms in a way that matters, we will post the change on this page and in the app's release notes before it takes effect. If you keep using Tiles afterwards, the new terms apply.
    </p>
  </div>

  <div class="space-y-4">
    <h2>10. Ending your use</h2>
    <p>
      You can stop using Tiles at any time and cancel a paid plan as described in section 4. We may suspend or end your access to our services if you seriously or repeatedly break these terms. Sections 5, 7, 11 and 12 continue after your use ends.
    </p>
  </div>

  <div class="space-y-4">
    <h2>11. Liability</h2>
    <p>
      We provide Tiles "as is" and "as available". To the extent the law allows, we disclaim implied warranties, such as fitness for a particular purpose. We are not liable for indirect or consequential losses, or for loss of data stored only on your devices. Our total liability to you is limited to the greater of the amount you paid us in the 12 months before the claim, or USD 50.
    </p>
    <p>
      Nothing in these terms limits liability that cannot legally be limited, or takes away consumer rights you have under the law where you live.
    </p>
  </div>

  <div class="space-y-4">
    <h2>12. Governing law</h2>
    <p>
      These terms are governed by the laws of India. The courts at Bengaluru have exclusive jurisdiction, subject to any non-waivable right you have as a consumer to bring a claim where you live.
    </p>
  </div>

  <div class="space-y-4">
    <h2>13. Contact</h2>
    <p>
      For anything about these terms, write to <a class="underline" href="mailto:support@tiles.run">support@tiles.run</a>.
    </p>
  </div>
</LegalPageWrapper>
