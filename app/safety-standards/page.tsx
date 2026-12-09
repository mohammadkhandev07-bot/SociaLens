import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ShieldCheck, Mail, Flag, EyeOff, Scale, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Child Safety Standards',
  description:
    'SociaLens Child Safety Standards: our zero-tolerance policy against child sexual abuse and exploitation, reporting options, enforcement approach, and child safety contact.',
  alternates: {
    canonical: 'https://social-lens-one.vercel.app/safety-standards',
  },
}

const sections = [
  {
    icon: ShieldCheck,
    title: 'Zero tolerance for child sexual abuse and exploitation',
    body: [
      'SociaLens strictly prohibits child sexual abuse and exploitation (CSAE) and child sexual abuse material (CSAM). This prohibition applies to every user, account, post, Reel, Story, comment, message, profile, and any other feature of the platform.',
      'Users must not create, upload, request, share, store, promote, or distribute material or conduct that sexually exploits or endangers a child. This includes grooming, sexual exploitation, sexualization of minors, sextortion, trafficking, and attempts to arrange abusive contact with a child.',
      'This rule applies regardless of whether the conduct is presented as a joke, fiction, private communication, or shared through an external link.',
    ],
  },
  {
    icon: Flag,
    title: 'How to report a safety concern',
    body: [
      'Users can report content or accounts from within SociaLens. Open the relevant post, Reel, Story, comment, message, or profile, use its available Report option, choose the reason that best describes the concern, and submit the report.',
      'You can also contact our Child Safety Point of Contact directly at socialens159@gmail.com. Please include the relevant username, a link or description that helps us locate the concern, and any necessary context. Do not download, attach, forward, or redistribute suspected illegal material.',
      'Reports should be made in good faith. Do not submit knowingly false or malicious reports.',
    ],
  },
  {
    icon: EyeOff,
    title: 'Review and enforcement',
    body: [
      'SociaLens reviews reports and safety concerns brought to our attention. When we become aware of content that violates this standard, we will take appropriate action, which may include promptly removing or disabling access to the content, restricting relevant features, suspending an account, or permanently terminating an account.',
      'Content involving the sexual abuse or exploitation of a child is prohibited and will be removed upon discovery. We may preserve relevant information where lawful and necessary for safety or legal purposes.',
      'We do not permit users to evade enforcement by reposting prohibited material, creating replacement accounts, or directing others to the same material.',
    ],
  },
  {
    icon: Scale,
    title: 'Legal compliance and cooperation',
    body: [
      'SociaLens is committed to complying with applicable child-safety laws and regulations. Where required by applicable law, we will report confirmed child sexual abuse material or exploitation to the appropriate competent authority, and cooperate with lawful investigations.',
      'We may take protective action while a concern is being assessed. Nothing in these standards limits our ability to act to protect children, users, or the public.',
    ],
  },
  {
    icon: Users,
    title: 'Scope and updates',
    body: [
      'These standards apply to all people who use SociaLens and all areas of the platform. They operate alongside our Terms & Conditions and other platform policies. Violations may result in content removal and account restrictions or termination.',
      'We may update these standards as our services, safety practices, or legal obligations change. The current version will be published on this page.',
    ],
  },
]

export default function SafetyStandardsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to SociaLens
        </Link>

        <header className="mb-8 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500/15 via-purple-500/15 to-cyan-400/15 text-pink-500">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
            SociaLens · Trust & Safety
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Child Safety Standards
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            SociaLens is committed to helping protect children from sexual abuse and exploitation.
            We maintain a zero-tolerance policy for CSAE and CSAM across our platform.
          </p>
          <p className="mt-5 text-sm text-muted-foreground">
            Effective date: December 9, 2026
          </p>
        </header>

        <div className="space-y-4">
          {sections.map(({ icon: Icon, title, body }, index) => (
            <section
              key={title}
              className="rounded-2xl border border-border bg-card p-5 sm:p-7"
              aria-labelledby={`safety-section-${index}`}
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-pink-500">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 id={`safety-section-${index}`} className="text-lg font-semibold sm:text-xl">
                  {title}
                </h2>
              </div>
              <div className="space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">
                {body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-5 rounded-2xl border border-pink-500/25 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-cyan-400/10 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-500/15 text-pink-500">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Child Safety Point of Contact</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
                For child-safety concerns, CSAE/CSAM reports, or communication about SociaLens'
                child-safety standards and enforcement practices, contact our designated point of contact:
              </p>
              <a
                href="mailto:socialens159@gmail.com?subject=Child%20Safety%20Report%20%E2%80%93%20SociaLens"
                className="mt-4 inline-flex items-center gap-2 break-all font-semibold text-pink-500 underline decoration-pink-500/40 underline-offset-4 hover:text-pink-400"
              >
                socialens159@gmail.com
              </a>
              <p className="mt-4 text-xs leading-5 text-muted-foreground">
                Please do not email, attach, or forward suspected illegal imagery or videos. Share
                only the minimum information needed to identify and review the concern.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
          <Link href="/terms" className="hover:text-foreground hover:underline">Terms & Conditions</Link>
          <Link href="/privacy-policy" className="hover:text-foreground hover:underline">Privacy Policy</Link>
          <span>SociaLens — Connect With The World</span>
        </footer>
      </div>
    </main>
  )
}
