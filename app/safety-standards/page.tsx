'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ShieldCheck, Flag, EyeOff, Scale, Mail, ClipboardList, Users } from 'lucide-react'

const SECTIONS = [
  {
    title: 'Our commitment to child safety',
    body: [
      'SociaLens has a zero-tolerance policy towards Child Sexual Abuse and Exploitation (CSAE) and Child Sexual Abuse Material (CSAM). This policy applies across all areas of the platform, including profiles, posts, Reels, Stories, comments, and messages.',
      'Users must not create, upload, request, share, store, promote, or distribute content or engage in conduct that sexually exploits or endangers a child. This includes grooming, sexual exploitation, sexualization of minors, sextortion, trafficking, and attempts to arrange abusive contact with a child.',
      'These rules apply to all users and all forms of content or communication on SociaLens.',
    ],
  },
  {
    title: 'Child Safety Reporting and Response Procedure',
    body: [
      'SociaLens takes child safety seriously and maintains a zero-tolerance policy towards Child Sexual Abuse and Exploitation (CSAE).',
      '1. Users can report child safety concerns directly through the in-app reporting feature on supported content or accounts.',
      '2. Reports are reviewed by the designated Child Safety Point of Contact.',
      '3. Content that violates our child safety standards may be removed or disabled, and accounts may be suspended or terminated.',
      '4. Confirmed Child Sexual Abuse Material (CSAM) cases will be handled in accordance with applicable laws and reported to the relevant regional or national authorities, including the appropriate child protection reporting body, where required by law.',
      '5. SociaLens maintains appropriate records of reports and actions taken for safety, accountability, and legal compliance. Such information is handled with care and in accordance with our Privacy Policy and applicable law.',
    ],
  },
  {
    title: 'How to report a child safety concern',
    body: [
      'Use the in-app Report option on the relevant content or account, select the reason that best describes the concern, and submit the report. Reports should be made in good faith.',
      'You can also contact our Child Safety Point of Contact at socialens159@gmail.com. Include a username, a link or description that helps us locate the concern, and relevant context. Do not download, attach, forward, or redistribute suspected illegal imagery or videos.',
    ],
  },
  {
    title: 'Review and enforcement',
    body: [
      'Reports and safety concerns brought to our attention are reviewed. Appropriate action may include removing or disabling access to violating content, restricting features, suspending an account, or permanently terminating an account.',
      'SociaLens does not allow users to evade enforcement by reposting prohibited material, creating replacement accounts, or directing others to the same material.',
    ],
  },
  {
    title: 'Legal compliance and cooperation',
    body: [
      'SociaLens is committed to complying with applicable child-safety laws and regulations. Where required by applicable law, we will report confirmed CSAM or exploitation to the appropriate competent authority and cooperate with lawful investigations.',
      'We may take protective action while a concern is being assessed. Nothing in these standards limits our ability to act to protect children, users, or the public.',
    ],
  },
  {
    title: 'Scope and updates',
    body: [
      'These standards apply to all people who use SociaLens and all areas of the platform. They operate alongside our Terms & Conditions, Privacy Policy, and other platform policies. Violations may result in content removal and account restrictions or termination.',
      'We may update these standards as our services, safety practices, or legal obligations change. The current version will be published on this page.',
    ],
  },
]

export default function SafetyStandardsPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto flex items-center gap-3 px-4 h-14">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <span className="font-semibold">Child Safety Standards</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 flex items-center justify-center shrink-0">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Child Safety Standards</h1>
            <p className="text-xs text-muted-foreground">SociaLens · Trust & Safety</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mt-6 mb-8 leading-relaxed">
          SociaLens is committed to helping protect children from sexual abuse and exploitation.
          We maintain a zero-tolerance policy towards CSAE and CSAM across our platform.
        </p>

        <div className="space-y-3">
          {SECTIONS.map((section, i) => (
            <section key={section.title} className="rounded-2xl border p-5" aria-labelledby={`safety-section-${i}`}>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-xs font-semibold text-pink-500">{String(i + 1).padStart(2, '0')}</span>
                <h2 id={`safety-section-${i}`} className="font-semibold text-sm">{section.title}</h2>
              </div>
              <div className="text-sm text-muted-foreground leading-relaxed space-y-3">
                {section.body.map((paragraph, pi) => <p key={pi}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-5 rounded-2xl border border-pink-500/25 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-cyan-500/10 p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500/20 to-cyan-500/20 flex items-center justify-center shrink-0">
              <Mail className="h-5 w-5 text-pink-500" />
            </div>
            <div>
              <h2 className="font-semibold">Child Safety Point of Contact</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                For child-safety concerns, CSAE/CSAM reports, or questions about these standards,
                contact our designated Child Safety Point of Contact:
              </p>
              <a
                href="mailto:socialens159@gmail.com?subject=Child%20Safety%20Report%20%E2%80%93%20SociaLens"
                className="inline-block mt-3 text-sm font-semibold text-pink-500 hover:underline break-all"
              >
                socialens159@gmail.com
              </a>
              <p className="text-xs text-muted-foreground leading-relaxed mt-3">
                Do not email, attach, or forward suspected illegal imagery or videos. Share only the
                minimum information needed to identify and review the concern.
              </p>
            </div>
          </div>
        </section>

        <p className="text-xs text-muted-foreground mt-8 pt-6 border-t leading-relaxed">
          These standards should be read together with our{' '}
          <Link href="/privacy-policy" className="text-pink-500 hover:underline">Privacy Policy</Link>
          {' '}and{' '}
          <Link href="/terms" className="text-pink-500 hover:underline">Terms &amp; Conditions</Link>.
          SociaLens — Connect With The World.
        </p>
      </main>
    </div>
  )
}
