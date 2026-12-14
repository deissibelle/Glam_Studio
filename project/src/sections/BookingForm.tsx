import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import FadeUp from '@/components/FadeUp';
import { services, salon } from '@/data/salon';
import { waLink } from '@/lib/booking';

const timeSlots = ['9h00', '10h00', '11h00', '12h00', '13h00', '14h00', '15h00', '16h00', '17h00', '18h00'];

function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

interface FormState {
  name: string;
  service: string;
  date: string;
  slot: string;
}

interface FormErrors {
  name?: string;
  service?: string;
  date?: string;
  slot?: string;
}

export default function BookingForm() {
  const [form, setForm] = useState<FormState>({ name: '', service: '', date: '', slot: '' });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Veuillez indiquer votre nom.';
    if (!form.service) next.service = 'Veuillez choisir un soin.';
    if (!form.date) {
      next.date = 'Veuillez choisir une date.';
    } else if (form.date < todayStr()) {
      next.date = 'La date doit être aujourd’hui ou plus tard.';
    } else if (new Date(`${form.date}T12:00:00`).getDay() === 0) {
      next.date = 'Le salon est fermé le dimanche.';
    }
    if (!form.slot) next.slot = 'Veuillez choisir un horaire.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const dateLabel = new Date(`${form.date}T12:00:00`).toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    const message = [
      `Bonjour ${salon.name},`,
      `Je souhaite réserver un rendez-vous.`,
      `• Nom : ${form.name.trim()}`,
      `• Soin souhaité : ${form.service}`,
      `• Date : ${dateLabel}`,
      `• Horaire : ${form.slot}`,
      `Merci de me confirmer la disponibilité.`,
    ].join('\n');
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
  };

  const inputClass = (hasError: boolean) =>
    `min-h-[44px] w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 focus:outline-none focus:ring-2 focus:ring-blue-brand ${
      hasError ? 'border-red-500' : 'border-navy/20'
    }`;

  return (
    <section id="reservation" className="bg-cream py-20 sm:py-28">
      <div className="container-site max-w-2xl">
        <FadeUp className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Formulaire</p>
          <h2 className="section-title mt-3">Réservez votre moment</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
            Remplissez ce formulaire : votre demande s’ouvrira automatiquement dans WhatsApp, prête
            à nous être envoyée.
          </p>
          <div className="gold-divider mt-5" />
        </FadeUp>

        <FadeUp delay={0.1}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-10 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="bk-name" className="mb-1.5 block text-sm font-medium text-navy">
                  Votre nom
                </label>
                <input
                  id="bk-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ex. : Marie N."
                  className={inputClass(!!errors.name)}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="bk-service" className="mb-1.5 block text-sm font-medium text-navy">
                  Soin souhaité
                </label>
                <select
                  id="bk-service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className={inputClass(!!errors.service)}
                  aria-invalid={!!errors.service}
                >
                  <option value="">Choisir un soin…</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
                {errors.service && <p className="mt-1.5 text-sm text-red-600">{errors.service}</p>}
              </div>

              <div>
                <label htmlFor="bk-date" className="mb-1.5 block text-sm font-medium text-navy">
                  Date souhaitée
                </label>
                <input
                  id="bk-date"
                  type="date"
                  value={form.date}
                  min={todayStr()}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={inputClass(!!errors.date)}
                  aria-invalid={!!errors.date}
                />
                {errors.date && <p className="mt-1.5 text-sm text-red-600">{errors.date}</p>}
              </div>

              <div>
                <label htmlFor="bk-slot" className="mb-1.5 block text-sm font-medium text-navy">
                  Horaire souhaité
                </label>
                <select
                  id="bk-slot"
                  value={form.slot}
                  onChange={(e) => setForm({ ...form, slot: e.target.value })}
                  className={inputClass(!!errors.slot)}
                  aria-invalid={!!errors.slot}
                >
                  <option value="">Choisir un horaire…</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.slot && <p className="mt-1.5 text-sm text-red-600">{errors.slot}</p>}
              </div>
            </div>

            <button type="submit" className="btn-whatsapp mt-7 w-full">
              <Send className="h-5 w-5" aria-hidden="true" />
              Envoyer ma réservation sur WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-ink-soft">
              Aucune donnée n’est stockée : le message s’ouvre dans WhatsApp, vous gardez le
              contrôle avant l’envoi.
            </p>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}
