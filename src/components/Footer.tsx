export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--color-line)]/70 bg-[var(--color-paper)]/80">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        <section>
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink)] md:text-3xl">About Us</h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Stay Cation curates high-quality properties for quick escapes and memorable city or nature weekends.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink)] md:text-3xl">Contacts</h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">Support hotline: +63 917 555 2300</p>
          <p className="mt-2 text-base leading-relaxed text-zinc-600">Help center: help.staycation.example</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink)] md:text-3xl">Emails</h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">General: hello@staycation.example</p>
          <p className="mt-2 text-base leading-relaxed text-zinc-600">Bookings: booking@staycation.example</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-semibold text-[var(--color-ink)] md:text-3xl">Help Center</h2>
          <ul className="mt-4 space-y-2 text-base leading-relaxed text-zinc-600">
            <li>Cancellation policies</li>
            <li>Property verification</li>
            <li>Guest safety support</li>
            <li>Host guarantee details</li>
          </ul>
        </section>
      </div>
    </footer>
  );
}
