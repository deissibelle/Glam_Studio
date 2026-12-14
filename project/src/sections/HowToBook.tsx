import FadeUp from '@/components/FadeUp';
import { bookingSteps } from '@/data/salon';

export default function HowToBook() {
  return (
    <section id="comment-reserver" className="bg-white py-20 sm:py-28">
      <div className="container-site">
        <FadeUp className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Réservation</p>
          <h2 className="section-title mt-3">Comment réserver ?</h2>
          <div className="gold-divider mt-5" />
        </FadeUp>

        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {bookingSteps.map((step, i) => (
            <FadeUp key={step.title} delay={i * 0.12}>
              <li className="flex flex-col items-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold font-display text-xl text-navy">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-lg text-navy">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-soft">
                  {step.description}
                </p>
              </li>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}
