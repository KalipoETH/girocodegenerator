import { APP_NAME, buildInfo } from '../lib/appInfo';

/**
 * Hello-world shell for the GiroCode generator.
 *
 * This is intentionally minimal: it exists to prove the build/deploy pipeline
 * end to end. The real EPC069-12 generator UI lands in a follow-up issue.
 */
export function App() {
  const info = buildInfo();
  return (
    <main class="page">
      <header class="page__header">
        <h1>{APP_NAME}</h1>
        <p class="tagline">
          Free SEPA payment QR codes (GiroCode / EPC QR), generated in your browser.
        </p>
      </header>

      <section class="card" aria-labelledby="status-heading">
        <h2 id="status-heading">Foundation online ✅</h2>
        <p>
          The technical foundation is live. Payment-code generation (EPC069-12) is coming next — and
          by design it will run entirely client-side, so your IBAN, name, amount, and remittance
          information never leave this device.
        </p>
        <dl class="meta">
          <dt>Build</dt>
          <dd>{info.version}</dd>
          <dt>Spec target</dt>
          <dd>EPC069-12 (GiroCode / EPC QR)</dd>
        </dl>
      </section>

      <footer class="page__footer">
        <p>Client-side only. No payment data is sent to any server.</p>
      </footer>
    </main>
  );
}
