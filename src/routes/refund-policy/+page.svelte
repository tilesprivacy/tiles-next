<script lang="ts">
  import LegalPageWrapper from "#lib/components/LegalPageWrapper.svelte"
  import PageHeadMeta from "#lib/components/PageHeadMeta.svelte"
  import { LEGAL_LAST_UPDATED } from "#lib/legal-last-updated"
</script>

<PageHeadMeta
  title="Refund Policy | Tiles"
  description="Request a full refund within 30 days of any payment, cancel a subscription or learn about early supporter pricing."
  imageTitle="Refund Policy"
/>

<LegalPageWrapper>
  <div class="space-y-4">
    <h1>Refund Policy</h1>
    <p class="last-updated">Last updated: {LEGAL_LAST_UPDATED.refunds}</p>
  </div>

  <div class="space-y-4">
    <p>
      If a paid plan is not right for you, you can get a full refund within 30 days of any payment, no questions asked.
    </p>
  </div>

  <div class="space-y-4">
    <h2>How to get a refund</h2>
    <ol class="list-decimal space-y-2 pl-6">
      <li>Write to <a class="underline" href="mailto:support@tiles.run">support@tiles.run</a> within 30 days of the payment, from the email address you used at checkout, with the order number on your Polar receipt.</li>
      <li>Polar Software, Inc., our merchant of record, refunds the full amount to your original payment method. It usually reaches you within 5 to 10 business days, depending on your bank.</li>
      <li>Your licence key stops working when the refund is issued. Free features keep working.</li>
    </ol>
  </div>

  <div class="space-y-4">
    <h2>Cancelling</h2>
    <p>
      You can cancel at any time from the customer portal link in your Polar receipt. Cancelling stops future renewals, and you keep access until the end of the period you paid for. Cancelling does not refund the current period by itself; ask for a refund within 30 days if you want one.
    </p>
  </div>

  <div class="space-y-4">
    <h2>Waitlists and early supporter pricing</h2>
    <p>
      Joining a waitlist is free, and you are not charged until you choose to subscribe. Early supporter pricing stays with an active subscription. If you get a refund or cancel and subscribe again later, the price at that time applies.
    </p>
  </div>

  <div class="space-y-4">
    <h2>Your rights</h2>
    <p>
      This policy does not limit any refund or consumer rights you have under the law where you live.
    </p>
  </div>
</LegalPageWrapper>
