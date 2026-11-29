import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { FaEnvelope, FaLocationDot, FaYoutube } from "react-icons/fa6";
import { profile, socials } from "@/lib/data";

export const metadata = { title: "Contact | Abdul Hadi" };

export default function ContactPage() {
  const youtube = socials.find((s) => s.name === "YouTube");

  const cards = [
    { icon: FaEnvelope, title: "Email", text: profile.email, href: `mailto:${profile.email}` },
    { icon: FaYoutube, title: "YouTube", text: "Watch my videos", href: youtube?.href },
    { icon: FaLocationDot, title: "Location", text: "Karachi, Pakistan" },
  ];

  return (
    <main>
      <PageHeader
        eyebrow="Contact"
        title="Let's"
        highlight="Talk"
        text="Have a project in mind? Send me a message and I will get back to you."
      />

      <section className="mx-auto max-w-6xl px-6 md:px-12 pb-16 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-5">
          {cards.map(({ icon: Icon, title, text, href }, i) => {
            const inner = (
              <div className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-5 hover:border-cyan-400/60 transition-colors duration-500">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-lg text-cyan-400">
                  <Icon />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{title}</h3>
                  <p className="text-white/70 break-all">{text}</p>
                </div>
              </div>
            );
            return (
              <Reveal key={title} delay={i * 0.1}>
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            );
          })}

          <Reveal delay={0.3}>
            <div className="flex flex-wrap gap-3 pt-2">
              {socials.map(({ name, href, icon: Icon, color }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  style={{
                    "--brand": color,
                    transition: "color 1s ease, background-color 1.5s ease, border-color 1.5s ease, transform 0.4s ease",
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-lg text-white/70 hover:-translate-y-1 hover:text-white hover:bg-[var(--brand)] hover:border-[var(--brand)]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-3">
          <ContactForm />
        </Reveal>
      </section>
    </main>
  );
}