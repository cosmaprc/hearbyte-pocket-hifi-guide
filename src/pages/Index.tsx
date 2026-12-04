import Hero from "@/components/hearbyte/Hero";
import Footer from "@/components/hearbyte/Footer";
import ExtLink from "@/components/hearbyte/ExtLink";
import Section from "@/components/hearbyte/Section";
import Card from "@/components/hearbyte/Card";
import Bullets from "@/components/hearbyte/Bullets";
import Divider from "@/components/hearbyte/Divider";
import SubHeading from "@/components/hearbyte/SubHeading";
import TableOfContents from "@/components/hearbyte/TableOfContents";
import { Smartphone, Sliders, Headphones, Volume2, BookOpen, Link, FolderInput, Zap, Gauge, Calculator } from "lucide-react";
import AmpCalculator from "@/components/hearbyte/AmpCalculator";
import hd560sQudelixHeadband from "@/assets/hd560s-qudelix-headband.jpg";
import hd560sQudelixFront from "@/assets/hd560s-qudelix-front.jpg";
import sundaraQudelixBack from "@/assets/sundara-qudelix-back.jpg";
import sundaraQudelixSide from "@/assets/sundara-qudelix-side.jpg";
import sundaraFrontStand from "@/assets/sundara-front-stand.jpg";
import sundaraBackStand from "@/assets/sundara-back-stand.jpg";

const GlossaryLink = ({ term, children }: { term: string; children: React.ReactNode }) => (
  <a href={`#g-${term}`} className="text-neon-cyan underline decoration-dotted underline-offset-4">
    {children}
  </a>
);

const dongleOutputs = [
  {
    name: "FiiO JIEZI",
    output: "3.5 mm single-ended",
    published: "Published: L+R ≥ 49 mW + 49 mW (16 Ω), L+R ≥ 34 mW + 34 mW (32 Ω), both at THD+N < 1%.",
    rows: [
      { z: "16 Ω", power: "49.00 mW", voltage: "0.885 Vrms", current: "55.34 mArms", limit: "Current limit" },
      { z: "32 Ω", power: "34.00 mW", voltage: "1.043 Vrms", current: "32.60 mArms", limit: "Voltage rail" },
      { z: "120 Ω", power: "9.07 mW", voltage: "1.043 Vrms", current: "8.69 mArms", limit: "Voltage rail" },
    ],
  },
  {
    name: "Qudelix 5K",
    output: "2.5 mm balanced",
    published: "Published: max 4 Vrms output, 240 mW per channel.",
    rows: [
      { z: "32 Ω", power: "240.0 mW", voltage: "2.77 Vrms", current: "86.6 mArms", limit: "Official power ceiling" },
      { z: "120 Ω", power: "133.3 mW", voltage: "4.00 Vrms", current: "33.3 mArms", limit: "Official voltage ceiling" },
    ],
  },
  {
    name: "FiiO QX13",
    output: "4.4 mm balanced, USB decoding, desktop mode, high gain",
    published: "Published: L+R ≥ 480 mW + 480 mW (16 Ω), ≥ 900 mW + 900 mW (32 Ω), ≥ 125 mW + 125 mW (300 Ω), all at THD+N < 1%.",
    rows: [
      { z: "16 Ω", power: "480.0 mW", voltage: "2.77 Vrms", current: "173.2 mArms", limit: "Current / thermal" },
      { z: "32 Ω", power: "900.0 mW", voltage: "5.37 Vrms", current: "167.7 mArms", limit: "Current limited" },
      { z: "120 Ω", power: "312.5 mW", voltage: "6.12 Vrms", current: "51.0 mArms", limit: "Voltage limited" },
      { z: "300 Ω", power: "125.0 mW", voltage: "6.12 Vrms", current: "20.4 mArms", limit: "Voltage limited" },
    ],
  },
];

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <TableOfContents />

      <Divider />

      <Section id="chain" icon={Zap} title="My preferred audio chains" tone="magenta">
        <SubHeading spaced={false}>Shared base</SubHeading>
        <div className="grid gap-5 md:grid-cols-2">
          <Card title="Source &amp; app">
            <Bullets
              items={[
                <><span className="text-neon-magenta">Source:</span> <span className="text-neon-cyan">iPhone</span>.</>,
                <><span className="text-neon-magenta">App:</span> <ExtLink href="https://music.apple.com/" className="text-neon-cyan">Apple Music</ExtLink> — <span className="text-neon-cyan">Lossless 24-bit / 48 kHz</span>, <GlossaryLink term="soundcheck">Sound Check</GlossaryLink> on.</>,
                <><span className="text-neon-magenta">EQ:</span> when a chain below uses one, it's the <ExtLink href="https://www.rtings.com/headphones/learn/eq-repository" className="text-neon-cyan">rtings.com</ExtLink> target preference curve <span className="text-neon-cyan">PEQ</span> profile — or one of <ExtLink href="https://reddit.com/r/oratory1990/wiki/index/list_of_presets" className="text-neon-cyan">oratory1990's profiles</ExtLink>.</>,
              ]}
            />
          </Card>
          <Card title="Optional iPhone DSP">
            <Bullets
              items={[
                <><ExtLink href="https://effectdeck.nemut.ai/" className="text-neon-cyan">EffectDeck</ExtLink> runs <span className="text-neon-magenta">system-wide PEQ</span> and <GlossaryLink term="auv3">AUv3</GlossaryLink> plugins on iPhone, on top of streaming apps like Apple Music and Tidal — so streaming no longer means giving up EQ.</>,
                <>The chains below don't use it unless they say so; their EQ lives on the <span className="text-neon-cyan">DAC</span> or headphone app. See <a href="#software" className="text-neon-cyan underline-offset-4 hover:underline">Software</a> for how I set it up.</>,
              ]}
            />
          </Card>
        </div>

        <SubHeading>Chains</SubHeading>
        <p className="mb-5 max-w-3xl text-sm leading-relaxed text-foreground/80">
          Every <span className="text-neon-magenta">Can it drive it?</span> panel below is worked out for an <span className="text-neon-cyan">85 dB SPL</span> average listening level, the reference the <a href="#calculator" className="text-neon-cyan underline-offset-4 hover:underline">calculator on this page</a> uses.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <Card title="1 · Sennheiser HD 560S — untethered">
            <Bullets
              items={[
                <><span className="text-neon-magenta">Headphones:</span> <ExtLink href="https://en-uk.sennheiser.com/hd-560s" className="text-neon-cyan">Sennheiser HD 560S</ExtLink>.</>,
                <><span className="text-neon-magenta">DAC:</span> <ExtLink href="https://www.qudelix.com/products/qudelix-5k" className="text-neon-cyan">Qudelix 5K</ExtLink>.</>,
                <>
                  <span className="text-neon-magenta">No EQ:</span>
                  <div className="mt-2 rounded-md border border-neon-magenta/25 bg-neon-magenta/5 p-3 text-sm">
                    <div className="flex items-baseline gap-2"><span className="text-neon-magenta">Can it drive it?</span> <a href="#demands" title="Why these numbers — do you have enough power?" className="text-xs text-neon-cyan underline-offset-4 hover:underline">why?</a></div>
                    <ul className="mt-1 space-y-0.5">
                      <li>Sensitivity: <span className="text-neon-cyan">100.8 dB SPL/mW</span></li>
                      <li>Impedance: <span className="text-neon-cyan">120 Ω</span></li>
                      <li>Target average loudness: <span className="text-neon-cyan">85 dB SPL</span></li>
                      <li>Sound Check headroom: <span className="text-neon-cyan">7 dB</span></li>
                      <li><span className="text-neon-cyan">PEQ</span> preamp headroom: <span className="text-neon-cyan">0 dB</span> (no PEQ)</li>
                      <li><GlossaryLink term="crestfactor">Crest factor</GlossaryLink>, jazz/acoustic: <span className="text-neon-cyan">14 dB</span></li>
                      <li>Peak needed: 85 + 7 + 0 + 14 = <span className="text-neon-cyan">106 dB SPL</span></li>
                      <li>Power needed: <span className="text-neon-cyan">3.31 mW</span></li>
                      <li>Voltage needed: <span className="text-neon-cyan">~0.63 V</span></li>
                      <li>Current needed: <span className="text-neon-cyan">5.25 mA</span></li>
                      <li>Qudelix 5K on <span className="text-neon-cyan">2.5 mm balanced</span>: <span className="text-neon-cyan">133.3 mW / 4.00 V / 33.3 mA</span></li>
                      <li>Saturation ceiling: <span className="text-neon-cyan">122.05 dB SPL</span></li>
                      <li>Headroom left: <span className="text-neon-cyan">+16.05 dB</span></li>
                      <li>Verdict: <span className="text-neon-cyan">yes</span></li>
                    </ul>
                    <div className="mt-1">
                      Run the numbers yourself: <a href="#calculator?mode=B&vRail=4&z=120&sens=100.8&avg=85&crest=14&gain=7" className="text-neon-cyan underline-offset-4 hover:underline">the calculator on this page</a> opens pre-filled and already worked out, <ExtLink href="https://theaudiostuff.com/tools/headphone-power-calculator/#sens=100.8&u=dbmw&z=120&v=4&spl=92&hr=14" className="text-neon-cyan">theaudiostuff.com</ExtLink> also opens pre-filled but doesn't report current, and <ExtLink href="https://headphones.com/pages/headphones-power-calculator" className="text-neon-cyan">headphones.com</ExtLink> gives you the <span className="text-neon-cyan">mA</span> figure but has to be filled in by hand.
                    </div>
                  </div>
                </>,
                <>
                  <span className="text-neon-magenta">With EQ:</span> the <span className="text-neon-cyan">PEQ</span> profile above.
                  <div className="mt-2 rounded-md border border-neon-magenta/25 bg-neon-magenta/5 p-3 text-sm">
                    <div className="flex items-baseline gap-2"><span className="text-neon-magenta">Can it drive it?</span> <a href="#demands" title="Why these numbers — do you have enough power?" className="text-xs text-neon-cyan underline-offset-4 hover:underline">why?</a></div>
                    <ul className="mt-1 space-y-0.5">
                      <li>Sensitivity: <span className="text-neon-cyan">100.8 dB SPL/mW</span></li>
                      <li>Impedance: <span className="text-neon-cyan">120 Ω</span></li>
                      <li>Target average loudness: <span className="text-neon-cyan">85 dB SPL</span></li>
                      <li>Sound Check headroom: <span className="text-neon-cyan">7 dB</span></li>
                      <li><span className="text-neon-cyan">PEQ</span> preamp headroom: <span className="text-neon-cyan">~10 dB</span></li>
                      <li>Crest factor, jazz/acoustic: <span className="text-neon-cyan">14 dB</span></li>
                      <li>Peak needed: 85 + 7 + 10 + 14 = <span className="text-neon-cyan">116 dB SPL</span></li>
                      <li>Power needed: <span className="text-neon-cyan">33.11 mW</span></li>
                      <li>Voltage needed: <span className="text-neon-cyan">~1.99 V</span></li>
                      <li>Current needed: <span className="text-neon-cyan">16.61 mA</span></li>
                      <li>Qudelix 5K on <span className="text-neon-cyan">2.5 mm balanced</span>: <span className="text-neon-cyan">133.3 mW / 4.00 V / 33.3 mA</span></li>
                      <li>Saturation ceiling: <span className="text-neon-cyan">122.05 dB SPL</span></li>
                      <li>Headroom left: <span className="text-neon-cyan">+6.05 dB</span></li>
                      <li>Verdict: <span className="text-neon-cyan">yes</span></li>
                    </ul>
                    <div className="mt-1">
                      Run the numbers yourself: <a href="#calculator?mode=B&vRail=4&z=120&sens=100.8&avg=85&crest=14&gain=17" className="text-neon-cyan underline-offset-4 hover:underline">the calculator on this page</a> opens pre-filled and already worked out, <ExtLink href="https://theaudiostuff.com/tools/headphone-power-calculator/#sens=100.8&u=dbmw&z=120&v=4&spl=102&hr=14" className="text-neon-cyan">theaudiostuff.com</ExtLink> also opens pre-filled but doesn't report current, and <ExtLink href="https://headphones.com/pages/headphones-power-calculator" className="text-neon-cyan">headphones.com</ExtLink> gives you the <span className="text-neon-cyan">mA</span> figure but has to be filled in by hand.
                    </div>
                  </div>
                </>,
                <><span className="text-neon-magenta">Untethered:</span> the <ExtLink href="https://www.qudelix.com/products/qudelix-5k" className="text-neon-cyan">Qudelix 5K</ExtLink> acts as a <GlossaryLink term="ldac">LDAC</GlossaryLink> Bluetooth receiver, fed by a <ExtLink href="https://www.fiio.com/airlink" className="text-neon-cyan">FiiO Air Link</ExtLink> adapter and powered by a <ExtLink href="https://www.fiio.com/productinfo/1507720.html" className="text-neon-cyan">FiiO Estick</ExtLink> battery instead of its internal battery.</>,
              ]}
            />
            <div className="mt-4 rounded-lg border border-neon-magenta/40 bg-neon-magenta/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-neon-cyan">How I run it</p>
              <p className="mt-2 text-sm text-foreground/85">
                The 5K velcros to the headband. I run <span className="text-neon-cyan">LDAC 990 kbps</span>.
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <img
                src={hd560sQudelixHeadband}
                alt="Sennheiser HD 560S with a Qudelix 5K and its cable velcro-strapped to the headband"
                loading="lazy"
                className="h-40 w-full rounded-lg border border-border object-cover object-top md:h-48"
              />
              <img
                src={hd560sQudelixFront}
                alt="Sennheiser HD 560S held up front-on with the Qudelix 5K mounted on the headband"
                loading="lazy"
                className="h-40 w-full rounded-lg border border-border object-cover object-top md:h-48"
              />
            </div>
          </Card>
          <Card title="2 · HiFiMAN Sundara (2022) — untethered">
            <Bullets
              items={[
                <><span className="text-neon-magenta">Headphones:</span> <ExtLink href="https://hifiman.com/products/detail/305" className="text-neon-cyan">HiFiMAN Sundara (2022)</ExtLink>.</>,
                <><span className="text-neon-magenta">DAC:</span> <ExtLink href="https://www.qudelix.com/products/qudelix-5k" className="text-neon-cyan">Qudelix 5K</ExtLink>.</>,
                <>
                  <span className="text-neon-magenta">No EQ:</span>
                  <div className="mt-2 rounded-md border border-neon-magenta/25 bg-neon-magenta/5 p-3 text-sm">
                    <div className="flex items-baseline gap-2"><span className="text-neon-magenta">Can it drive it?</span> <a href="#demands" title="Why these numbers — do you have enough power?" className="text-xs text-neon-cyan underline-offset-4 hover:underline">why?</a></div>
                    <ul className="mt-1 space-y-0.5">
                      <li>Sensitivity: <span className="text-neon-cyan">92 dB SPL/mW</span></li>
                      <li>Impedance: <span className="text-neon-cyan">32 Ω</span></li>
                      <li>Target average loudness: <span className="text-neon-cyan">85 dB SPL</span></li>
                      <li>Sound Check headroom: <span className="text-neon-cyan">7 dB</span></li>
                      <li><span className="text-neon-cyan">PEQ</span> preamp headroom: <span className="text-neon-cyan">0 dB</span> (no PEQ)</li>
                      <li>Crest factor, jazz/acoustic: <span className="text-neon-cyan">14 dB</span></li>
                      <li>Peak needed: 85 + 7 + 0 + 14 = <span className="text-neon-cyan">106 dB SPL</span></li>
                      <li>Power needed: <span className="text-neon-cyan">25.12 mW</span></li>
                      <li>Voltage needed: <span className="text-neon-cyan">~0.90 V</span></li>
                      <li>Current needed: <span className="text-neon-cyan">28.02 mA</span></li>
                      <li>Qudelix 5K on <span className="text-neon-cyan">2.5 mm balanced</span>: <span className="text-neon-cyan">4.00 V rail / 81.08 mA</span></li>
                      <li>Saturation ceiling: <span className="text-neon-cyan">115.23 dB SPL</span></li>
                      <li>Headroom left: <span className="text-neon-cyan">+9.23 dB</span></li>
                      <li>Verdict: <span className="text-neon-cyan">yes</span></li>
                    </ul>
                    <div className="mt-1">
                      Run the numbers yourself: <a href="#calculator?mode=B&vRail=4&z=32&sens=92&avg=85&crest=14&gain=7" className="text-neon-cyan underline-offset-4 hover:underline">the calculator on this page</a> opens pre-filled and already worked out, <ExtLink href="https://theaudiostuff.com/tools/headphone-power-calculator/#sens=92&u=dbmw&z=32&v=2.77&spl=92&hr=14" className="text-neon-cyan">theaudiostuff.com</ExtLink> also opens pre-filled but doesn't report current, and <ExtLink href="https://headphones.com/pages/headphones-power-calculator" className="text-neon-cyan">headphones.com</ExtLink> gives you the <span className="text-neon-cyan">mA</span> figure but has to be filled in by hand.
                    </div>
                  </div>
                </>,
                <>
                  <span className="text-neon-magenta">With EQ:</span> the <span className="text-neon-cyan">PEQ</span> profile above.
                  <div className="mt-2 rounded-md border border-neon-magenta/25 bg-neon-magenta/5 p-3 text-sm">
                    <div className="flex items-baseline gap-2"><span className="text-neon-magenta">Can it drive it?</span> <a href="#demands" title="Why these numbers — do you have enough power?" className="text-xs text-neon-cyan underline-offset-4 hover:underline">why?</a></div>
                    <ul className="mt-1 space-y-0.5">
                      <li>Sensitivity: <span className="text-neon-cyan">92 dB SPL/mW</span></li>
                      <li>Impedance: <span className="text-neon-cyan">32 Ω</span></li>
                      <li>Target average loudness: <span className="text-neon-cyan">85 dB SPL</span></li>
                      <li>Sound Check headroom: <span className="text-neon-cyan">7 dB</span></li>
                      <li><span className="text-neon-cyan">PEQ</span> preamp headroom: <span className="text-neon-cyan">~9 dB</span></li>
                      <li>Crest factor, jazz/acoustic: <span className="text-neon-cyan">14 dB</span></li>
                      <li>Peak needed: 85 + 7 + 9 + 14 = <span className="text-neon-cyan">115 dB SPL</span></li>
                      <li>Power needed: <span className="text-neon-cyan">199.53 mW</span></li>
                      <li>Voltage needed: <span className="text-neon-cyan">~2.53 V</span></li>
                      <li>Current needed: <span className="text-neon-cyan">78.96 mA</span></li>
                      <li>Qudelix 5K on <span className="text-neon-cyan">2.5 mm balanced</span>: <span className="text-neon-cyan">4.00 V rail / 81.08 mA</span></li>
                      <li>Saturation ceiling: <span className="text-neon-cyan">115.23 dB SPL</span></li>
                      <li>Headroom left: <span className="text-neon-cyan">+0.23 dB</span></li>
                      <li>Verdict: <span className="text-neon-cyan">yes</span></li>
                    </ul>
                    <div className="mt-1">
                      Run the numbers yourself: <a href="#calculator?mode=B&vRail=4&z=32&sens=92&avg=85&crest=14&gain=16" className="text-neon-cyan underline-offset-4 hover:underline">the calculator on this page</a> opens pre-filled and already worked out, <ExtLink href="https://theaudiostuff.com/tools/headphone-power-calculator/#sens=92&u=dbmw&z=32&v=2.59&spl=101&hr=14" className="text-neon-cyan">theaudiostuff.com</ExtLink> also opens pre-filled but doesn't report current, and <ExtLink href="https://headphones.com/pages/headphones-power-calculator" className="text-neon-cyan">headphones.com</ExtLink> gives you the <span className="text-neon-cyan">mA</span> figure but has to be filled in by hand.
                    </div>
                  </div>
                </>,
                <><span className="text-neon-magenta">Untethered:</span> the <ExtLink href="https://www.qudelix.com/products/qudelix-5k" className="text-neon-cyan">Qudelix 5K</ExtLink> acts as a <GlossaryLink term="ldac">LDAC</GlossaryLink> Bluetooth receiver, fed by a <ExtLink href="https://www.fiio.com/airlink" className="text-neon-cyan">FiiO Air Link</ExtLink> adapter and powered by a <ExtLink href="https://www.fiio.com/productinfo/1507720.html" className="text-neon-cyan">FiiO Estick</ExtLink> battery instead of its internal battery.</>,
              ]}
            />
            <div className="mt-4 rounded-lg border border-neon-magenta/40 bg-neon-magenta/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-neon-cyan">How I run it</p>
              <p className="mt-2 text-sm text-foreground/85">
                The 5K velcros to the headband. I run <span className="text-neon-cyan">LDAC 990 kbps</span>.
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <img
                src={sundaraQudelixBack}
                alt="HiFiMAN Sundara with the Qudelix 5K and cable velcro-strapped to the headband, back view"
                loading="lazy"
                className="h-40 w-full rounded-lg border border-border object-cover object-top md:h-48"
              />
              <img
                src={sundaraQudelixSide}
                alt="HiFiMAN Sundara with the Qudelix 5K mounted on the headband, side view"
                loading="lazy"
                className="h-40 w-full rounded-lg border border-border object-cover object-top md:h-48"
              />
              <img
                src={sundaraFrontStand}
                alt="HiFiMAN Sundara held up front-on, showing the SUNDARA branding"
                loading="lazy"
                className="h-40 w-full rounded-lg border border-border object-cover object-top md:h-48"
              />
              <img
                src={sundaraBackStand}
                alt="HiFiMAN Sundara on its stand, back view with the HIFIMAN logo"
                loading="lazy"
                className="h-40 w-full rounded-lg border border-border object-cover object-top md:h-48"
              />
            </div>
          </Card>
          <Card title="3 · AKG K371 — wired">
            <Bullets
              items={[
                <><span className="text-neon-magenta">Headphones:</span> <ExtLink href="https://www.akg.com/Headphones/Professional%20Headphones/K371.html" className="text-neon-cyan">AKG K371</ExtLink>.</>,
                <><span className="text-neon-magenta">EQ:</span> the <span className="text-neon-cyan">PEQ</span> profile above, always on.</>,
                <>
                  <span className="text-neon-magenta">DAC (with PEQ):</span> <ExtLink href="https://fiio.com/newsinfo/1065510.html" className="text-neon-cyan">FiiO JIEZI</ExtLink>.
                  <div className="mt-2 rounded-md border border-neon-magenta/25 bg-neon-magenta/5 p-3 text-sm">
                    <div className="flex items-baseline gap-2"><span className="text-neon-magenta">Can it drive it?</span> <a href="#demands" title="Why these numbers — do you have enough power?" className="text-xs text-neon-cyan underline-offset-4 hover:underline">why?</a></div>
                    <ul className="mt-1 space-y-0.5">
                      <li>Sensitivity: <span className="text-neon-cyan">99 dB SPL/mW</span></li>
                      <li>Impedance: <span className="text-neon-cyan">32 Ω</span></li>
                      <li>Target average loudness: <span className="text-neon-cyan">85 dB SPL</span></li>
                      <li>Sound Check headroom: <span className="text-neon-cyan">7 dB</span></li>
                      <li><span className="text-neon-cyan">PEQ</span> preamp headroom: <span className="text-neon-cyan">~3 dB</span></li>
                      <li>Crest factor, jazz/acoustic: <span className="text-neon-cyan">14 dB</span></li>
                      <li>Peak needed: 85 + 7 + 3 + 14 = <span className="text-neon-cyan">109 dB SPL</span></li>
                      <li>Power needed: <span className="text-neon-cyan">10.00 mW</span></li>
                      <li>Voltage needed: <span className="text-neon-cyan">~0.57 V</span></li>
                      <li>Current needed: <span className="text-neon-cyan">17.68 mA</span></li>
                      <li>FiiO JIEZI on <span className="text-neon-cyan">3.5 mm single-ended</span>: <span className="text-neon-cyan">34 mW / 1.04 V / 32.60 mA</span></li>
                      <li>Saturation ceiling: <span className="text-neon-cyan">114.31 dB SPL</span></li>
                      <li>Headroom left: <span className="text-neon-cyan">+5.31 dB</span></li>
                      <li>Verdict: <span className="text-neon-cyan">yes</span></li>
                    </ul>
                    <div className="mt-1">
                      Run the numbers yourself: <a href="#calculator?mode=A&pLow=49&zLow=16&pHigh=34&zHigh=32&z=32&sens=99&avg=85&crest=14&gain=10" className="text-neon-cyan underline-offset-4 hover:underline">the calculator on this page</a> opens pre-filled and already worked out, <ExtLink href="https://theaudiostuff.com/tools/headphone-power-calculator/#sens=99&u=dbmw&z=32&v=1.04&spl=95&hr=14" className="text-neon-cyan">theaudiostuff.com</ExtLink> also opens pre-filled but doesn't report current, and <ExtLink href="https://headphones.com/pages/headphones-power-calculator" className="text-neon-cyan">headphones.com</ExtLink> gives you the <span className="text-neon-cyan">mA</span> figure but has to be filled in by hand.
                    </div>

                  </div>
                </>,
              ]}
            />
          </Card>
          <Card title="4 · EarFun Wave Pro X — wireless/wired" href="https://www.myearfun.com/eu/headphones/earfun-wave-pro-x-hi-res-hybrid-anc-true-wireless-headphones-black">
            <Bullets
              items={[
                <><span className="text-neon-magenta">Headphones:</span> <span className="text-neon-cyan">EarFun Wave Pro X</span>.</>,
                <><span className="text-neon-magenta">Wireless:</span> Bluetooth with <GlossaryLink term="ldac">LDAC</GlossaryLink> and <span className="text-neon-cyan">aptX Lossless</span>.</>,
                <><span className="text-neon-magenta">On iPhone:</span> I use a <ExtLink href="https://www.fiio.com/airlink" className="text-neon-cyan">FiiO Air Link</ExtLink> adapter to get <span className="text-neon-cyan">aptX Lossless</span> from the iPhone's USB-C port.</>,
                <><span className="text-neon-magenta">App:</span> the <span className="text-neon-cyan">EarFun Audio App</span> is responsive and useful — 10-band <span className="text-neon-cyan">GEQ</span>, 10-band <span className="text-neon-cyan">PEQ</span>, EQ profiles, plus <span className="text-neon-cyan">Personalised Sound</span> and <span className="text-neon-cyan">My Sound Profile</span> features.</>,
                <>
                  <span className="text-neon-magenta">Best GEQ profile to date:</span> use these 10-band values in the EarFun app.
                  <div className="overflow-x-auto">
                    <table className="mt-2 w-full min-w-[12rem] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-border">
                          <th scope="col" className="py-1.5 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Freq</th>
                          <th scope="col" className="py-1.5 font-semibold uppercase tracking-widest text-neon-cyan">Gain</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">31.5 Hz</td><td className="py-1.5 text-neon-cyan">0 dB</td></tr>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">63 Hz</td><td className="py-1.5 text-neon-cyan">-1 dB</td></tr>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">125 Hz</td><td className="py-1.5 text-neon-cyan">-1 dB</td></tr>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">250 Hz</td><td className="py-1.5 text-neon-cyan">-1 dB</td></tr>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">500 Hz</td><td className="py-1.5 text-neon-cyan">0 dB</td></tr>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">1 kHz</td><td className="py-1.5 text-neon-cyan">+1 dB</td></tr>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">2 kHz</td><td className="py-1.5 text-neon-cyan">+1 dB</td></tr>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">4 kHz</td><td className="py-1.5 text-neon-cyan">+3 dB</td></tr>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">8 kHz</td><td className="py-1.5 text-neon-cyan">-3 dB</td></tr>
                        <tr className="border-b border-border/60 last:border-b-0"><td className="py-1.5 pr-3 text-foreground/90">16 kHz</td><td className="py-1.5 text-neon-cyan">+1 dB</td></tr>
                      </tbody>
                    </table>
                  </div>
                </>,
                <><span className="text-neon-magenta">ANC:</span> hybrid active noise cancellation.</>,
                <><span className="text-neon-magenta">Controls:</span> physical buttons.</>,
                <><span className="text-neon-magenta">Wear &amp; carry:</span> comfortable, foldable, and ships with a hard case.</>,
                <><span className="text-neon-magenta">Wired fallback:</span> works over <span className="text-neon-cyan">USB-C</span> digital audio or a <span className="text-neon-cyan">3.5 mm</span> cable.</>,
                <><span className="text-neon-magenta">Price:</span> well under <span className="text-neon-cyan">£150</span> (~€150).</>,
              ]}
            />
          </Card>
          <Card title="5 · Moondrop × Wuthering Waves U.C.T.S. — wireless">
            <Bullets
              items={[
                <><span className="text-neon-magenta">Earphones:</span> <ExtLink href="https://moondroplab.com/en/products/ucts" className="text-neon-cyan">Moondrop × Wuthering Waves U.C.T.S.</ExtLink> open-ear (<GlossaryLink term="ows">OWS</GlossaryLink>) clip-ons.</>,
                <><span className="text-neon-magenta">Connection:</span> <ExtLink href="https://www.tempotec.net/" className="text-neon-cyan">Tempotec LHDC One</ExtLink> Bluetooth adapter.</>,
              ]}
            />
            <div className="mt-4 rounded-lg border border-neon-magenta/40 bg-neon-magenta/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-neon-cyan">Tips & tricks</p>
              <div className="mt-3 space-y-3 text-sm text-foreground/85">
                <p>
                  <span className="font-semibold text-neon-magenta">HiRes on iPhone:</span> To get hi-res on an iPhone, try the <ExtLink href="https://www.tempotec.net/" className="text-neon-cyan">Tempotec LHDC One</ExtLink> USB-C Bluetooth dongle. Select <em>Other device</em> when first plugging in and raise the iPhone volume to max. Then open the Moondrop app and set a touch control for volume up and one for volume down. You now have hi-res with upsampling to <span className="text-neon-cyan">192 kHz</span> and independent earphone hardware volume control on iPhone.
                </p>
                <p>
                  <span className="font-semibold text-neon-magenta">Not enough volume?</span> Try setting the standard tuning profile, then set all the default PEQ bands to the max <span className="text-neon-cyan">+3 dB</span> while using the minimum <span className="text-neon-cyan">Q value 0.20</span>. You should see the same frequency-response shape move up the graph, so you have now increased its overall volume/loudness — though I can't say for sure if or how much distortion this may introduce.
                </p>
                <div>
                  <p className="mb-1">
                    <span className="font-semibold text-neon-magenta">Want more bass?</span> Try this manual, easy-to-set-up PEQ:
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[16rem] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-border">
                          <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Freq</th>
                          <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Gain</th>
                          <th scope="col" className="py-2 font-semibold uppercase tracking-widest text-neon-cyan">Q</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-border/60 last:border-b-0">
                          <td className="py-2 pr-3 text-foreground/90">20 Hz</td>
                          <td className="py-2 pr-3 text-neon-cyan">-12 dB</td>
                          <td className="py-2 text-foreground/90">0.71</td>
                        </tr>
                        <tr className="border-b border-border/60 last:border-b-0">
                          <td className="py-2 pr-3 text-foreground/90">30 Hz</td>
                          <td className="py-2 pr-3 text-neon-cyan">+3 dB</td>
                          <td className="py-2 text-foreground/90">0.71</td>
                        </tr>
                        <tr className="border-b border-border/60 last:border-b-0">
                          <td className="py-2 pr-3 text-foreground/90">50 Hz</td>
                          <td className="py-2 pr-3 text-neon-cyan">+3 dB</td>
                          <td className="py-2 text-foreground/90">0.71</td>
                        </tr>
                        <tr className="border-b border-border/60 last:border-b-0">
                          <td className="py-2 pr-3 text-foreground/90">60 Hz</td>
                          <td className="py-2 pr-3 text-neon-cyan">+3 dB</td>
                          <td className="py-2 text-foreground/90">0.71</td>
                        </tr>
                        <tr className="border-b border-border/60 last:border-b-0">
                          <td className="py-2 pr-3 text-foreground/90">70 Hz</td>
                          <td className="py-2 pr-3 text-neon-cyan">+3 dB</td>
                          <td className="py-2 text-foreground/90">0.71</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          <Card title="6 · Moondrop Pill — wireless">
            <Bullets
              items={[
                <><span className="text-neon-magenta">Earbuds:</span> <ExtLink href="https://moondroplab.com/en/products/pill" className="text-neon-cyan">Moondrop Pill</ExtLink>.</>,
                <><span className="text-neon-magenta">EQ:</span> in the <span className="text-neon-cyan">Moondrop app</span> I keep the default bands, drop every Q to the minimum (<span className="text-neon-cyan">0.20</span>), then push all bands to max. That works out as a flat <span className="text-neon-cyan">+3 dB</span> lift across the board — on iPhone it buys about one volume step, so <span className="text-neon-cyan">85%</span> gets me where 100% used to.</>,
                <><span className="text-neon-magenta">Connection:</span> Bluetooth <span className="text-neon-cyan">AAC</span> straight from the phone.</>,
              ]}
            />
          </Card>
        </div>
      </Section>

      <Divider />

      <Section id="demands" icon={Gauge} title="Do you have enough power?" tone="purple">
        <p className="mb-6 max-w-2xl text-base text-foreground/90">
          Two numbers decide how fussy a headphone is about its source: <span className="text-neon-cyan">impedance</span> (Ω) and <GlossaryLink term="sensitivity">sensitivity</GlossaryLink> (dB/mW or dB/V). Mismatch them and you get hiss, clipping, or not enough volume.
        </p>
        <p className="mb-6 max-w-2xl text-sm text-foreground/80">
          Watch the units: <span className="text-neon-magenta">dB/mW</span> and <span className="text-neon-magenta">dB/V</span> are not interchangeable, and vendors quote whichever number flatters the product (<GlossaryLink term="sensitivity">how they convert</GlossaryLink>).
        </p>


        <SubHeading>Headphone Power &amp; Signal Demand Comparison</SubHeading>
        <p className="mb-4 max-w-2xl text-sm text-foreground/80">
          Target volume: <span className="text-neon-cyan">110 dB SPL peak</span>.
        </p>
        <div className="overflow-x-auto rounded-xl border border-border bg-card-gradient p-4">
          <table className="w-full min-w-[56rem] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Headphone type</th>
                <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Impedance</th>
                <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Sensitivity</th>
                <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Target current</th>
                <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Required voltage</th>
                <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Resulting power</th>
                <th scope="col" className="min-w-[13rem] py-2 font-semibold uppercase tracking-widest text-neon-cyan">The electrical demand</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  type: <><span className="text-neon-cyan">Low Ω</span> / high sensitivity (typical <GlossaryLink term="iem">IEMs</GlossaryLink>).</>,
                  z: "16 Ω",
                  sens: "110 dB/mW (very high)",
                  i: "7.9 mA (tiny flow)",
                  v: "0.13 V (tiny push)",
                  power: "1.00 mW",
                  demand: "Ultra easy demand — barely draws voltage or current.",
                },
                {
                  type: "Low Ω / low sensitivity (planar magnetic)",
                  z: "32 Ω",
                  sens: "90 dB/mW (very low)",
                  i: "55.9 mA (massive)",
                  v: "1.79 V (moderate)",
                  power: "100.00 mW",
                  demand: "Current-heavy demand — requires significant current flow, which can bottleneck compact dongle amps.",
                },
                {
                  type: "High Ω / mid sensitivity (studio open-back)",
                  z: "300 Ω",
                  sens: "97 dB/mW (moderate)",
                  i: "8.2 mA (tiny flow)",
                  v: "2.45 V (high push)",
                  power: "20.00 mW",
                  demand: "Voltage-dominant demand — needs a high voltage push to squeeze past the high resistance.",
                },
              ].map((r) => (
                <tr key={r.z} className="border-b border-border/60 last:border-b-0">
                  <th scope="row" className="py-2 pr-3 font-semibold text-neon-magenta">{r.type}</th>
                  <td className="py-2 pr-3 text-foreground/90">{r.z}</td>
                  <td className="py-2 pr-3 text-foreground/90">{r.sens}</td>
                  <td className="py-2 pr-3 text-foreground/90">{r.i}</td>
                  <td className="py-2 pr-3 text-foreground/90">{r.v}</td>
                  <td className="py-2 pr-3 text-foreground/90">{r.power}</td>
                  <td className="min-w-[13rem] py-2 text-foreground/90">{r.demand}</td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>

        <SubHeading>Amplification Calculation Tools</SubHeading>
        <p className="mb-4 max-w-2xl text-sm text-foreground/80">
          These calculators turn the numbers above into a straight yes/no answer for any headphone/source pairing.
        </p>
        <div className="overflow-x-auto rounded-xl border border-border bg-card-gradient p-4">
          <table className="w-full min-w-[36rem] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Step</th>
                <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Objective</th>
                <th scope="col" className="py-2 font-semibold uppercase tracking-widest text-neon-cyan">Recommended online tool &amp; link</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/60 last:border-b-0">
                <th scope="row" className="py-2 pr-3 font-semibold text-neon-magenta">Step 1</th>
                <td className="py-2 pr-3 text-foreground/90">Target peak loudness (dB SPL calculation)</td>
                <td className="py-2 text-foreground/90">
                  Use the <a href="#calculator" className="text-neon-cyan underline-offset-4 hover:underline">calculator on this page</a> for the full formula, crest-factor guide, and worked example.
                </td>
              </tr>
              <tr className="border-b border-border/60 last:border-b-0">
                <th scope="row" className="py-2 pr-3 font-semibold text-neon-magenta">Step 2</th>
                <td className="py-2 pr-3 text-foreground/90">Calculate required current (mA)</td>
                <td className="py-2 text-foreground/90"><ExtLink href="https://headphones.com/pages/headphones-power-calculator" className="text-neon-cyan">Headphones.com Power Calculator</ExtLink><br /><ExtLink href="https://www.headphonesty.com/headphone-power-calculator/" className="text-neon-cyan">Headphonesty Power Calculator</ExtLink></td>
              </tr>
              <tr className="border-b border-border/60 last:border-b-0">
                <th scope="row" className="py-2 pr-3 font-semibold text-neon-magenta">Step 3</th>
                <td className="py-2 pr-3 text-foreground/90">Check amp capabilities (voltage &amp; power caps)</td>
                <td className="py-2 text-foreground/90"><ExtLink href="https://www.omnicalculator.com/physics/ohms-law" className="text-neon-cyan">Omni Ohm's Law Calculator</ExtLink></td>
              </tr>
            </tbody>
          </table>
        </div>


        <div className="mt-10 max-w-2xl rounded-md border border-neon-magenta/25 bg-neon-magenta/5 p-4 text-sm text-foreground/90">
          <div className="font-display text-neon-magenta">Intersample Clipping: What It Is &amp; Do You Need to Fix It?</div>
          <p className="mt-2">
            <span className="text-neon-magenta">Intersample clipping</span> happens during digital-to-analog conversion. When a <span className="text-neon-cyan">DAC</span> reconstructs a continuous analog wave from digital samples, the peak of that smooth curve can mathematically overshoot the maximum digital limit (<span className="text-neon-cyan">0 dBFS</span>) between two samples — even if neither individual sample exceeds <span className="text-neon-cyan">0 dBFS</span>. This causes the DAC's internal digital filter to clip the tops off those reconstructed peaks.
          </p>
          <div className="font-display mt-4 text-neon-cyan">How to Protect Against It</div>
          <p className="mt-2">
            <span className="text-neon-magenta">Lower Digital Preamp Gain:</span> Reduce your software volume or global EQ preamp by <span className="text-neon-cyan">-1 dB</span> to <span className="text-neon-cyan">-3 dB</span>. This gives the DAC's reconstruction filter the math room it needs to calculate overshoots without clipping.
          </p>
          <p className="mt-2">
            <span className="text-neon-magenta">Enable True Peak Normalization:</span> If you use streaming services like <ExtLink href="https://open.spotify.com/" className="text-neon-cyan">Spotify</ExtLink> or <ExtLink href="https://music.apple.com/" className="text-neon-cyan">Apple Music</ExtLink>, keep loudness normalization turned on. Their processing automatically lowers the track's volume to prevent True Peak intersample clipping.
          </p>
          <div className="font-display mt-4 text-neon-cyan">Do You Actually Need to Do Anything?</div>
          <p className="mt-2">
            For most listeners, no. Intersample peaks usually last for microsecond bursts, making the resulting distortion practically inaudible during normal music playback. Additionally, many modern DACs are engineered with internal headroom (<span className="text-neon-cyan">+2 to +3 dBFS</span>) specifically to handle these peaks without clipping.
          </p>
          <p className="mt-2">
            However, if you apply software EQ (such as a bass boost), you must lower your preamp gain by at least the amount of your boost to prevent standard digital clipping — which will resolve intersample clipping at the same time.
          </p>
        </div>

        <SubHeading>What the dongles actually output</SubHeading>
        <p className="mb-4 max-w-2xl text-sm text-foreground/80">
          These are the figures the <span className="text-neon-magenta">Can it drive it?</span> panels in the <a href="#chain" className="text-neon-cyan underline-offset-4 hover:underline">chains section</a> compare against. The <span className="text-neon-cyan">32 Ω</span> and <span className="text-neon-cyan">120 Ω</span> rows are there because they are the loads I actually use: <span className="text-neon-magenta">AKG K371</span> / <span className="text-neon-magenta">HiFiMAN Sundara</span> and <span className="text-neon-magenta">Sennheiser HD 560S</span>.
        </p>
        <div className="grid gap-5 lg:grid-cols-3">
          {dongleOutputs.map((d) => (
            <article
              key={d.name}
              className="rounded-xl border border-border bg-card-gradient p-4"
            >
              <h3 className="font-display text-base font-bold text-neon-magenta">{d.name}</h3>
              <p className="mt-1 text-xs text-foreground/70">{d.output}</p>
              <p className="mt-2 text-sm text-foreground/90">{d.published}</p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[20rem] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Ω</th>
                      <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Power</th>
                      <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Voltage</th>
                      <th scope="col" className="py-2 pr-3 font-semibold uppercase tracking-widest text-neon-cyan">Current</th>
                      <th scope="col" className="py-2 font-semibold uppercase tracking-widest text-neon-cyan">Limited by</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.rows.map((r) => (
                      <tr key={r.z} className="border-b border-border/60 last:border-b-0">
                        <th scope="row" className="py-2 pr-3 font-semibold text-neon-magenta">{r.z}</th>
                        <td className="py-2 pr-3 text-foreground/90">{r.power}</td>
                        <td className="py-2 pr-3 text-foreground/90">{r.voltage}</td>
                        <td className="py-2 pr-3 text-foreground/90">{r.current}</td>
                        <td className="py-2 text-foreground/80">{r.limit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          ))}
        </div>

      </Section>

      <Divider />

      <Section id="calculator" icon={Calculator} title="Universal amplifier & saturation calculator" tone="cyan">
        <p className="mb-6 max-w-2xl text-base text-foreground/90">
          This turns the <a href="#demands" className="text-neon-cyan underline-offset-4 hover:underline">power theory above</a> into a yes/no answer for any amp and headphone pairing. Enter the amplifier's specs, the headphone's <span className="text-neon-cyan">impedance</span> and <span className="text-neon-cyan">sensitivity</span>, and it works out the <span className="text-neon-magenta">saturation ceiling</span> — the loudest clean volume the pairing can reach — and how much <span className="text-neon-magenta">headroom</span> is left over your listening target.
        </p>
        <AmpCalculator />
      </Section>

      <Divider />

      <Section id="phones" icon={Smartphone} title="Phones & Accessories" tone="cyan">
        <p className="mb-6 max-w-2xl text-base text-foreground/90">
          Any modern <span className="text-neon-cyan">iPhone</span> or <span className="text-neon-cyan">Android</span> phone is a fine starting point. Find out what yours already does first; a <span className="text-neon-magenta">DAC</span> or a <span className="text-neon-magenta">Bluetooth transmitter</span> is only worth buying to fill a gap.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <Card title="Android phones">
            <Bullets
              items={[
                <>Plenty of mid-range Androids (<span className="text-neon-cyan">Motorola</span>, for one) ship with <span className="text-neon-magenta">Dolby Atmos</span>, <span className="text-neon-cyan">aptX HD</span> or better, and sometimes a <span className="text-neon-cyan">3.5 mm</span> jack that handles <span className="text-neon-cyan">24-bit / 192 kHz</span>.</>,
                <>The spec sheet often lists whatever a dongle would have added.</>,
                <>Volume control is the catch: most Androids give you a coarse slider of roughly <span className="text-neon-cyan">15 steps</span>, so the right listening level often sits between two of them. You get finer control only if the headphones or the dongle have their own <span className="text-neon-magenta">independent volume</span>. <span className="text-neon-cyan">Samsung</span> phones sometimes ship extra volume tools of their own; failing that, an app like <ExtLink href="https://play.google.com/store/apps/details?id=com.phascinate.precisevolume" className="text-neon-cyan">Precise Volume 2.0</ExtLink> can split the steps up.</>,
              ]}
            />
          </Card>
          <Card title="iPhones">
            <Bullets
              items={[
                <>Get a <span className="text-neon-cyan">USB-C iPhone</span> (15 and later) if you can — it can feed a USB DAC <span className="text-neon-magenta">directly</span> for hi-res playback.</>,
                <>Older <span className="text-neon-cyan">Lightning</span> iPhones need a <span className="text-neon-cyan">Camera Connection Kit</span> or a Lightning DAC, which is clunkier and pricier.</>,
                <>iOS has the same problem — the system slider moves in coarse steps, so with sensitive headphones the level you want falls between two of them. <span className="text-neon-magenta">Independent volume</span> on the headphones or dongle fixes it, and the <ExtLink href="https://apps.apple.com/us/app/volume-control/id6608975062" className="text-neon-cyan">Volume Control</ExtLink> app may give you finer steps on the phone itself.</>,
              ]}
            />
          </Card>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Card title="Bluetooth codecs">
            <Bullets
              items={[
                <>The common <GlossaryLink term="ldac">codecs</GlossaryLink>, from lossy to effectively lossless: <span className="text-neon-cyan">AAC</span>, <span className="text-neon-cyan">aptX HD</span>, <span className="text-neon-cyan">aptX Lossless</span>, <span className="text-neon-cyan">LDAC</span> and <span className="text-neon-cyan">LHDC</span>.</>,
                <>In honest blind listening, most people (and most headphones) <span className="text-neon-magenta">can't reliably tell them apart</span>, or tell any of them from a <span className="text-neon-cyan">wired</span> connection.</>,
                <><span className="text-neon-cyan">LHDC</span> has two modes worth knowing about: <span className="text-neon-magenta">LHDC High Resolution</span> up to 24-bit / 192 kHz, and <span className="text-neon-magenta">LHDC Lossless</span> at bit-exact 16-bit / 44.1 kHz CD quality.</>,
                <>Use whatever both ends already support.</>,
              ]}
            />
          </Card>
          <Card title="Dolby Atmos on phones">
            <Bullets
              items={[
                <>Many <span className="text-neon-cyan">Android</span> phones include a system-level <span className="text-neon-magenta">Dolby Atmos</span> or spatial processor.</>,
                <>It widens the stage, and stock-tuned headphones often sound more <span className="text-neon-magenta">open</span> with it on.</>,
              ]}
            />
          </Card>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Card title="USB-C DAC dongles">
            <Bullets
              items={[
                <>For phones without a headphone jack, or when you want bit-perfect hi-res out to wired headphones. Paired with <ExtLink href="https://www.extreamsd.com/index.php/products/usb-audio-player-pro" className="text-neon-cyan">USB Audio Player Pro</ExtLink> or <ExtLink href="https://neutronmp.com/" className="text-neon-cyan">Neutron</ExtLink>, a USB DAC receives audio <span className="text-neon-magenta">directly and bit-perfect</span> at full resolution (e.g. <span className="text-neon-cyan">24-bit / 192 kHz</span>), bypassing Android's system mixer and <GlossaryLink term="src">SRC resampling</GlossaryLink>.</>,
                <>USB DAC behaviour is not consistent across handsets, so check <span className="text-neon-magenta">compatibility and known issues for your exact phone model</span> before buying.</>,
                <>Two of mine: the <span className="text-neon-cyan">FiiO KA11</span> is fine on Android and a Lightning iPhone 14, but goes <span className="text-neon-magenta">monophonic</span> on an iPhone 17 Pro Max in a way that looks potentially unsafe. The <span className="text-neon-cyan">Hidizs S9 Pro Plus</span> on firmware 1.0 broke on first use on that same iPhone 17 Pro Max, after working fine on Android and the Lightning 14.</>,
              ]}
            />
          </Card>
          <Card title="Bluetooth transmitters">
            <Bullets
              items={[
                <>Plug into the phone's USB-C port to add a codec it doesn't natively support — typically <span className="text-neon-cyan">LDAC</span> or <span className="text-neon-cyan">aptX Lossless</span>. That said, even budget Androids ship with LDAC these days.</>,
                <>Small USB-C dongles like <ExtLink href="https://www.fiio.com/airlink" className="text-neon-cyan">FiiO Air Link style adapters</ExtLink> can transmit high-quality Bluetooth codecs from any phone or laptop to your wireless headphones.</>,
              ]}
            />
          </Card>
        </div>

        <SubHeading>Recommended</SubHeading>
        <div className="grid gap-5 md:grid-cols-2">
          <Card title="Qudelix 5K" href="https://www.qudelix.com/products/qudelix-5k">
            <p className="text-sm text-foreground/85">
              A <span className="text-neon-cyan">USB DAC</span> and a <span className="text-neon-cyan">Bluetooth receiver</span> in the same small box, which is why it's the one thing I'd buy first.
            </p>

            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-neon-cyan">As a wired USB DAC</dt>
                <dd className="mt-1 text-foreground/85">
                  <span className="text-neon-cyan">3.5 mm</span> and <span className="text-neon-cyan">2.5 mm balanced</span> outputs with <GlossaryLink term="outputz">independent hardware volume control</GlossaryLink>. The balanced port has real headroom for demanding loads.
                </dd>

              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-neon-cyan">As a Bluetooth receiver</dt>
                <dd className="mt-1 text-foreground/85">
                  <GlossaryLink term="ldac">LDAC</GlossaryLink>, <span className="text-neon-cyan">aptX Adaptive</span> and every mainstream codec. Its on-device EQ applies to whatever is streaming to it, which turns any wired headphone into a well-tuned wireless one.
                </dd>

              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-neon-cyan">Either way</dt>
                <dd className="mt-1 text-foreground/85">
                  A <span className="text-neon-magenta">20-band</span> <GlossaryLink term="eq">parametric EQ</GlossaryLink> stored on the device itself, <span className="text-neon-cyan">AutoEQ</span> profiles out of the box, and a companion app that responds instantly.
                </dd>

              </div>
            </dl>
          </Card>
        </div>

        <div>
          <SubHeading>Other DACs</SubHeading>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <Card title="FiiO JIEZI" href="https://fiio.com/newsinfo/1065510.html">
              <p>A tiny, cheap <span className="text-neon-cyan">USB-C</span> dongle DAC. The easiest way to get clean sound out of a phone with no headphone jack.</p>
            </Card>
            <Card title="FiiO QX13" href="https://www.fiio.com/qx13">
              <Bullets
                items={[
                  <>A compact <span className="text-neon-cyan">USB-C</span> dongle DAC with <span className="text-neon-cyan">3.5 mm</span> and <span className="text-neon-cyan">4.4 mm balanced</span> outputs.</>,
                  <>You can attach a dedicated <span className="text-neon-magenta">Estick battery</span> to power it, so it draws no charge from your phone.</>,
                ]}
              />
            </Card>
            <Card title="Neutron HiFi DAC V1" href="https://neutronhifi.com/devices/dac/v1/details">
              <p>One of the first dongles to put real <span className="text-neon-cyan">DSP</span> on the device: almost everything from the Neutron Player, plus extras like <span className="text-neon-cyan">THD Compensation</span>. Read the manual; it documents all of it.</p>
            </Card>
            <Card title="Fosi Audio MD3" href="https://fosiaudio.com/pages/fosi-audio-md3-magnetic-dac-headphone-amp">
              <Bullets
                items={[
                  <><span className="text-neon-magenta">MagSafe</span> magnets snap it flat to the back of the phone, so there's no dongle dangling off the port.</>,
                  <><span className="text-neon-cyan">ES9039Q2M</span> DAC with a <span className="text-neon-cyan">balanced</span> output rated up to <span className="text-neon-cyan">180 mW × 2</span>.</>,
                  <>Dual <span className="text-neon-cyan">USB-C</span> ports with <span className="text-neon-magenta">pass-through charging</span>, so you can listen and charge at the same time.</>,
                ]}
              />
            </Card>
          </div>
          <p className="mt-4 text-sm text-foreground/85">
            <span className="font-semibold text-neon-magenta">A warning on FiiO's PEQ software:</span> it is buggy. At the time of writing, on both the JIEZI and the QX13, <span className="text-neon-cyan">Q</span> values on some bands shifted their decimals on their own, and the <span className="text-neon-cyan">preamp</span> field would only accept whole numbers.
          </p>
        </div>

      </Section>

      <Divider />

      <Section id="software" icon={Sliders} title="Software" tone="magenta">
        <p className="mb-6 max-w-2xl text-base text-foreground/90">
          This is where most of the sound gets decided: the <span className="text-neon-cyan">streaming service</span>, the <span className="text-neon-cyan">player</span> and whatever <GlossaryLink term="dsp">DSP</GlossaryLink> sits between them.
        </p>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Card title="Apple Music" href="https://www.apple.com/apple-music/">
            <Bullets
              items={[
                <>Streaming service on both <ExtLink href="https://apps.apple.com/us/app/apple-music/id1108187390" className="text-neon-cyan">iOS</ExtLink> and <ExtLink href="https://play.google.com/store/apps/details?id=com.apple.android.music" className="text-neon-cyan">Android</ExtLink>.</>,
                <><span className="text-neon-cyan">Lossless</span> enabled at <span className="text-neon-magenta">24-bit / 48 kHz</span> — plenty for headphones, and easier on battery and bandwidth than higher rates.</>,
                <><GlossaryLink term="soundcheck">Sound Check</GlossaryLink> on, so track-to-track loudness stays consistent — the streaming equivalent of <GlossaryLink term="replaygain">ReplayGain</GlossaryLink>.</>,
                <>No DSP inside the app itself — <span className="text-neon-cyan">EQ</span> and DSP happen on the <span className="text-neon-cyan">DAC</span>, or system-wide through <a href="#effectdeck" className="text-neon-cyan underline-offset-4 hover:underline">EffectDeck</a> on iPhone.</>,
              ]}
            />
          </Card>
          <Card title="jetAudio" href="https://www.jetaudio.com/">
            <Bullets
              items={[
                <>
                  Available on both{" "}
                  <ExtLink href="https://apps.apple.com/us/app/jetaudio-hi-res-music-player/id894888135" className="text-neon-cyan">iOS</ExtLink>
                  {" "}and{" "}
                  <ExtLink href="https://play.google.com/store/apps/details?id=com.jetappfactory.jetaudioplus" className="text-neon-cyan">Android</ExtLink>.
                </>,
                <><span className="text-neon-cyan">ReplayGain</span> support with manual <span className="text-neon-cyan">preamp</span> adjustment.</>,
                <>Bundled DSPs include a <span className="text-neon-cyan">graphic EQ</span>, <ExtLink href="https://www.am3d.com/" className="text-neon-magenta">AM3D</ExtLink> and <ExtLink href="https://www.bongioviacoustics.com/" className="text-neon-magenta">Bongiovi DPS</ExtLink>. The last two change the sound dramatically, for better or worse depending on the track.</>,
                <>Note: within jetAudio, AM3D, Bongiovi DPS and Crystalizer are <span className="text-neon-magenta">paid in-app purchases</span>, not free with the app.</>,
              ]}
            />
          </Card>
          <Card title="Neutron" href="https://neutronmp.com/">
            <Bullets
              items={[
                <>
                  Available on both{" "}
                  <ExtLink href="https://apps.apple.com/us/app/neutron-music-player/id978831442" className="text-neon-cyan">iOS</ExtLink>
                  {" "}and{" "}
                  <ExtLink href="https://play.google.com/store/apps/details?id=com.neutroncode.mp" className="text-neon-cyan">Android</ExtLink>.
                </>,
                <><span className="text-neon-cyan">ReplayGain</span> support with manual <span className="text-neon-cyan">preamp</span> adjustment.</>,
                <>The widest DSP set of the three: <span className="text-neon-magenta">Parametric EQ</span>, <span className="text-neon-magenta">Frequency Response Correction</span> (AutoEQ), <GlossaryLink term="crossfeed">Crossfeed</GlossaryLink> and <GlossaryLink term="alc">Adaptive Loudness Compensation</GlossaryLink>.</>,
              ]}
            />
          </Card>
          <Card title="USB Audio Player Pro" href="https://www.extreamsd.com/index.php/products/usb-audio-player-pro">
            <Bullets
              items={[
                <><ExtLink href="https://play.google.com/store/apps/details?id=com.extreamsd.usbaudioplayerpro" className="text-neon-cyan">Android</ExtLink> only.</>,
                <><span className="text-neon-cyan">ReplayGain</span> support with manual <span className="text-neon-cyan">preamp</span> adjustment.</>,
                <>Includes <span className="text-neon-magenta">Parametric EQ</span> and <ExtLink href="https://www.toneboosters.com/tb_morphit_v1.html" className="text-neon-magenta">ToneBoosters MorphIt</ExtLink> — apply <GlossaryLink term="target">target curves</GlossaryLink> like <span className="text-neon-cyan">Harman</span> or <span className="text-neon-cyan">HiFi</span> to supported headphones, or make one headphone sound like another.</>,
              ]}
            />
          </Card>
        </div>

        <SubHeading>System-wide DSP on iPhone</SubHeading>
        <div className="grid gap-5 md:grid-cols-2">
          <div id="effectdeck" className="scroll-mt-24">
            <Card title="EffectDeck" href="https://effectdeck.nemut.ai/">
              <Bullets
                items={[
                  <>An <span className="text-neon-cyan">iPhone</span> and <span className="text-neon-cyan">iPad</span> app that adds audio effects to every other app: <span className="text-neon-magenta">system-wide PEQ</span> plus hosting for <GlossaryLink term="auv3">AUv3</GlossaryLink> plugins. It works with Apple Music and Tidal, which used to be the gap on iOS.</>,
                  <>Build a chain of effects in order. I start with a <span className="text-neon-cyan">Volume</span> effect as a negative-gain <span className="text-neon-magenta">preamp</span> and end with a <span className="text-neon-cyan">Level Meter</span>, so I can see if anything clips.</>,
                  <>What I run through it: <span className="text-neon-cyan">PEQ</span> (including the <span className="text-neon-magenta">Dance EQ</span> preset taken from the Qudelix 5K), headphone correction profiles, tube amp simulations and tube-style oversampling filters, and <GlossaryLink term="crossfeed">crossfeed</GlossaryLink> or <GlossaryLink term="brir">BRIR</GlossaryLink> spatial effects.</>,
                  <><ExtLink href="https://effetune.frieve.com/docs/plugins/analyzer.html" className="text-neon-cyan">EffeTune's Analog Meter Analyzer</ExtLink> has a <span className="text-neon-cyan">Loudness</span> mode, which makes it easy to <a href="#shootout" className="text-neon-cyan underline-offset-4 hover:underline">level-match EQ profiles</a>.</>,
                ]}
              />
            </Card>
          </div>
          <div id="virtual-speakers" className="scroll-mt-24">
            <Card title="Virtual speakers in your headphones">
              <p>
                A <GlossaryLink term="brir">BRIR</GlossaryLink> makes headphones sound like a pair of speakers in front of you in a real room. Combined with a headphone correction filter (<GlossaryLink term="hpcf">HpCF</GlossaryLink>), it moves the music out of your head. Based on EffectDeck's guide, <ExtLink href="https://effectdeck.nemut.ai/guide/brir" className="text-neon-cyan">Put a pair of speakers inside your headphones</ExtLink>, using files from Shanon Pearce's <ExtLink href="https://github.com/ShanonPearce/ASH-Listening-Set" className="text-neon-cyan">ASH Listening Set</ExtLink>.
              </p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 marker:text-neon-cyan">
                <li><span className="text-neon-magenta">Volume</span> — negative-gain preamp for headroom. I start at <span className="text-neon-cyan">-15 dB</span>; with Sound Check on, <span className="text-neon-cyan">-18 dB</span> is enough to stop clipping, and with it off I've had to go as low as <span className="text-neon-cyan">-26 dB</span>.</li>
                <li><span className="text-neon-magenta">IR Reverb (Mono)</span> — your headphone's <ExtLink href="https://github.com/ShanonPearce/ASH-Listening-Set/tree/main/HpCFs/FIRs" className="text-neon-cyan">HpCF</ExtLink> file ending in <span className="font-mono text-xs text-neon-cyan">Average.wav</span>, e.g. <span className="font-mono text-xs text-neon-cyan">HpCF_Sennheiser_HD560S__Average.wav</span>. It must come <span className="text-neon-magenta">before</span> the room.</li>
                <li><span className="text-neon-magenta">IR Reverb (True Stereo)</span> — a room <ExtLink href="https://github.com/ShanonPearce/ASH-Listening-Set/tree/main/BRIRs" className="text-neon-cyan">BRIR</ExtLink> file ending in <span className="font-mono text-xs text-neon-cyan">True_Stereo.wav</span>. I use <span className="text-neon-cyan">Room 01, Calypso</span>.</li>
                <li><span className="text-neon-magenta">Level Meter</span> — if the output clips, lower the preamp further.</li>
              </ol>
              <p className="mt-3">
                Both IR Reverb stages: <span className="text-neon-cyan">Latency 1024 samples</span>, <span className="text-neon-cyan">Convolution Rate Full</span>, <span className="text-neon-cyan">Wet Level 0 dB</span>, <span className="text-neon-cyan">Dry off</span>, <span className="text-neon-cyan">Direct Cut off</span>.
              </p>
              <p className="mt-3 text-foreground/75">
                The preamp values come from my setup (Apple Music, Sound Check on). Yours depend on your source, normalization, headphone correction and room file.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      <Divider />

      <Section id="preferences" icon={Headphones} title="Finding your own preferences" tone="magenta">
        <div className="grid gap-5 md:grid-cols-2">
          <Card title="Start with two reference tunings">
            <p>
              If you don't know what you like yet, get two headphones that disagree with each other. The <ExtLink href="https://www.akg.com/Headphones/Professional%20Headphones/K371.html" className="text-neon-cyan">AKG K371</ExtLink> is <span className="text-neon-magenta">closed-back</span> and tuned to the <span className="text-neon-cyan">Harman</span> target; the <ExtLink href="https://en-uk.sennheiser.com/hd-560s" className="text-neon-cyan">Sennheiser HD 560S</ExtLink> is <span className="text-neon-magenta">open-back</span> and closer to <span className="text-neon-cyan">diffuse-field</span>. Load both into <ExtLink href="https://www.extreamsd.com/index.php/products/usb-audio-player-pro" className="text-neon-cyan">USB Audio Player Pro</ExtLink> with <ExtLink href="https://www.toneboosters.com/tb_morphit_v1.html" className="text-neon-cyan">ToneBoosters MorphIt</ExtLink> and swap between <GlossaryLink term="target">target curves</GlossaryLink> until you can tell which side you're on.
            </p>

          </Card>
          <Card title="How I choose headphones">
            <p>Before buying a wired headphone or IEM, I check four sources for measurements, comparisons and EQ options:</p>
            <Bullets
              items={[
                <>Has <ExtLink href="https://www.rtings.com/headphones" className="text-neon-cyan">RTINGS</ExtLink> reviewed it? Their <ExtLink href="https://www.rtings.com/headphones/learn/eq-repository" className="text-neon-cyan">EQ repository</ExtLink> has settings for several target curves, so you can try more than one.</>,
                <>Has Amir reviewed it on <ExtLink href="https://www.audiosciencereview.com/forum/index.php" className="text-neon-cyan">Audio Science Review</ExtLink>? That's another set of measurements, often with an EQ profile.</>,
                <>Does <ExtLink href="https://reddit.com/r/oratory1990/wiki/index/list_of_presets" className="text-neon-cyan">oratory1990</ExtLink> have a profile for it?</>,
                <>Does <ExtLink href="https://www.toneboosters.com/tb_morphit_v1.html" className="text-neon-cyan">ToneBoosters Morphit</ExtLink> support it? Its simulation mode lets you hear roughly how other headphones might sound.</>,
              ]}
            />
            <p>Picked this way: <span className="text-neon-magenta">Sennheiser HD 560S</span>, <span className="text-neon-magenta">HiFiMAN Sundara</span>, <span className="text-neon-magenta">AKG K371</span>, <span className="text-neon-magenta">Truthear Zero</span> and <ExtLink href="https://crinear.com/daybreak" className="text-neon-magenta">CrinEar Daybreak</ExtLink>.</p>
          </Card>
          <div id="shootout" className="scroll-mt-24 md:col-span-2">
            <Card title="Level-matched target curve shootout">
              <p>
                A louder EQ profile almost always sounds "better" at first, so comparing <GlossaryLink term="target">target curves</GlossaryLink> only means something once they play at the same loudness. I did this entirely on an iPhone with <a href="#effectdeck" className="text-neon-cyan underline-offset-4 hover:underline">EffectDeck</a>, using the <span className="text-neon-cyan">HD 560S</span>, a <span className="text-neon-cyan">Neutron HiFi DAC V1</span> and Tidal.
              </p>
              <ol className="mt-3 list-decimal space-y-2 pl-5 marker:text-neon-cyan">
                <li>Chain per profile: <span className="text-neon-cyan">Volume</span> (preamp) → <span className="text-neon-cyan">EQ</span> → <span className="text-neon-cyan">Volume</span> (post-EQ level trim) → <span className="text-neon-cyan">Analog Meter</span>.</li>
                <li>Play the same <ExtLink href="https://youtu.be/OwdPQj3JFdI" className="text-neon-cyan">pink-noise signal</ExtLink> for about 30 seconds per profile and read the <span className="text-neon-magenta">Integrated</span> loudness in the meter's Loudness mode.</li>
                <li>Take the quietest profile as the baseline and lower the post-EQ volume of the others until their readings match.</li>
              </ol>
              <p className="mt-3">
                Ten profiles, nine targets: oratory1990 Harman, RTINGS Diffuse Field, RTINGS, SenseLab Aizu, SoundGuys Consumer, SoundGuys Studio, and Morphit Studio, Harman, HiFi and Commute.
              </p>
              <p className="mt-3">
                <span className="text-neon-magenta">SenseLab Aizu</span> was my favourite, for its tonal balance and sense of depth. oratory1990 Harman pushed vocals forward, RTINGS sounded balanced, RTINGS Diffuse Field was too bright and thin for me, and SoundGuys Consumer was bassier and muddier. This was sighted listening, so treat it as my preference, not a ranking. <ExtLink href="https://www.audiosciencereview.com/forum/index.php?threads/level-matched-headphone-target-curve-shootout-on-an-iphone-using-effectdeck.74150/" className="text-neon-cyan">Full write-up on ASR</ExtLink>.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      <Divider />

      <Section id="replaygain" icon={Volume2} title="Using ReplayGain" tone="orange">
        <p className="mb-6 max-w-2xl text-base text-foreground/90">
          <GlossaryLink term="replaygain">ReplayGain</GlossaryLink> is <span className="text-neon-magenta">volume normalization</span> done properly: applied correctly it leaves the <GlossaryLink term="dynamicrange">dynamic range</GlossaryLink> of your music alone. Scan your files once to write <span className="text-neon-cyan">track</span> and <span className="text-neon-cyan">album</span> tags and the players above will level everything for you. If you mostly shuffle across artists, use <span className="text-neon-magenta">track</span> mode. If you listen album-first, use <span className="text-neon-magenta">album</span> mode so the relative loudness within a record survives.
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          <Card title="foobar2000 on Windows" href="https://www.foobar2000.org/">
            <Bullets
              items={[
                <>Free, powerful audio player and toolkit — primarily for <span className="text-neon-cyan">Windows</span>, with official <span className="text-neon-cyan">macOS</span> and beta <span className="text-neon-cyan">iOS</span> / <span className="text-neon-cyan">Android</span> builds.</>,
                <>Right-click your music library or playlist → <span className="text-neon-cyan">Utilities</span> → <span className="text-neon-magenta">ReplayGain Scanner</span>.</>,
                <>Choose <span className="text-neon-cyan">Track</span> or <span className="text-neon-cyan">Album</span> scanning mode, then apply tags to the files.</>,
              ]}
            />
          </Card>
          <Card title="rsgain on Android (via Termux)" href="https://github.com/complexlogic/rsgain">
            <Bullets
              items={[
                <>A fast, <span className="text-neon-magenta">open-source</span> command-line ReplayGain 2.0 scanner (no standalone Android app).</>,
                <>On Android, install <ExtLink href="https://f-droid.org/packages/com.termux/" className="text-neon-magenta">Termux</ExtLink> from F-Droid, then run <span className="text-neon-cyan">pkg install rsgain</span>.</>,
                <>Point it at your music folder and let it write <span className="text-neon-cyan">track</span> and <span className="text-neon-cyan">album</span> gain tags directly on the device.</>,
                <>Great for tagging files <span className="text-neon-cyan">on-device</span> before loading them into your player of choice.</>,
              ]}
            />
          </Card>
          <Card title="Neutron Volume Normalization" href="https://neutroncode.com/feature_normalization">
            <Bullets
              items={[
                <>Built into <span className="text-neon-cyan">Neutron</span>: scans your library and writes <span className="text-neon-cyan">ReplayGain</span>-compatible tags <span className="text-neon-magenta">on-device</span>, no PC required.</>,
                <>Configurable target loudness — set <GlossaryLink term="lufs">-16 LUFS</GlossaryLink> for <span className="text-neon-magenta">Apple Music</span>, <span className="text-neon-cyan">-14 LUFS</span> to match <span className="text-neon-magenta">Spotify</span>, <span className="text-neon-magenta">YouTube</span> and <span className="text-neon-magenta">Tidal</span>, or the classic <span className="text-neon-cyan">-18 LUFS</span> ReplayGain default.</>,
                <>The simplest path if you only listen in Neutron and don't want a separate scanner. See the <ExtLink href="https://neutroncode.com/feature_normalization" className="text-neon-magenta">official guide</ExtLink> for the full options.</>,
              ]}
            />
          </Card>
        </div>
      </Section>

      <Divider />

      <Section id="transfer" icon={FolderInput} title="Getting music onto your phone" tone="purple">
        <p className="mb-6 max-w-2xl text-base text-foreground/90">
          Once your files are tagged and gain-scanned, you need them on the device. The Android story is boring — drag and drop to internal storage or an SD card with any file manager. iPhone takes one extra step.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <Card title="iPhone via iTunes on Windows" href="https://www.apple.com/itunes/">
            <Bullets
              items={[
                <>Plug the iPhone in and open <span className="text-neon-cyan">iTunes</span> (still the supported path on Windows; macOS uses Finder's device view).</>,
                <>Select the device, open the <span className="text-neon-cyan">Files</span> tab, then <span className="text-neon-magenta">drag a folder of music straight onto one of the player apps</span> — <span className="text-neon-cyan">jetAudio</span> or <span className="text-neon-cyan">Neutron</span>.</>,
                <>The files land inside that app's sandboxed Documents folder, where it can scan and play them directly — no library import, no conversion.</>,
                <>You can later move or copy files between apps from the iOS <span className="text-neon-cyan">Files</span> app — handy for trying the same album in a different player.</>,
              ]}
            />
          </Card>
          <Card title="Android">
            <Bullets
              items={[
                <>Connect over USB in <GlossaryLink term="mtp">MTP</GlossaryLink> mode and copy folders to internal storage or an <span className="text-neon-cyan">SD card</span> with any file manager.</>,
                <>All three players will find the files anywhere they have read access. No per-app folders to worry about.</>,
              ]}
            />
          </Card>
        </div>
      </Section>

      <Divider />

      <Section id="glossary" icon={BookOpen} title="Glossary" tone="cyan">
        <p className="mb-6 max-w-2xl text-base text-foreground/90">
          Definitions for the terms used above, in alphabetical order.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <div id="g-alc" className="scroll-mt-24">
            <Card title="ALC">
              <p><span className="text-neon-cyan">Adaptive Loudness Compensation</span> (Neutron) — adjusts tonal balance for how loudly you are listening, so quiet listening keeps its bass and treble instead of thinning out.</p>
            </Card>
          </div>
          <div id="g-auv3" className="scroll-mt-24">
            <Card title="AUv3">
              <p><span className="text-neon-cyan">Audio Unit v3</span> — Apple's plugin format for audio effects on iPhone, iPad and Mac. Host apps like EffectDeck load AUv3 plugins into a chain.</p>
            </Card>
          </div>
          <div id="g-ldac" className="scroll-mt-24">
            <Card title="Bluetooth codecs (AAC, aptX, LDAC, LHDC)">
              <p>The rules used to compress audio for the Bluetooth link. <span className="text-neon-cyan">AAC</span> is the lossy baseline, <span className="text-neon-cyan">aptX HD</span> and <span className="text-neon-cyan">LDAC</span> carry more data (LDAC up to 990 kbps), and <span className="text-neon-cyan">aptX Lossless</span> is bit-exact CD quality. <span className="text-neon-cyan">LHDC High Resolution</span> goes up to 24-bit / 192 kHz, while <span className="text-neon-cyan">LHDC Lossless</span> is bit-exact 16-bit / 44.1 kHz. Both ends must support the same codec.</p>
            </Card>
          </div>
          <div id="g-brir" className="scroll-mt-24">
            <Card title="BRIR">
              <p><span className="text-neon-cyan">Binaural Room Impulse Response</span> — a recording of how a pair of speakers in a real room reaches your ears, including direct sound, interaural cues and reflections. Convolving music with it makes headphones sound like those speakers.</p>
            </Card>
          </div>
          <div id="g-crossfeed" className="scroll-mt-24">
            <Card title="Crossfeed">
              <p>Mixes a small amount of each stereo channel into the other to make headphone listening sound less "in-head" and closer to speakers.</p>
            </Card>
          </div>
          <div id="g-sensitivity" className="scroll-mt-24">
            <Card title="dB/mW vs dB/V">
              <p>Two ways to publish <span className="text-neon-cyan">sensitivity</span>. dB/mW is loudness per milliwatt of power; dB/V is loudness per volt. They are not interchangeable — a 32 Ω headphone rated 114 dB/V is only about 99 dB/mW — and manufacturers quote whichever flatters the product.</p>
            </Card>
          </div>
          <div id="g-crestfactor" className="scroll-mt-24">
            <Card title="Crest factor">
              <p><span className="text-neon-cyan">Peak SPL − Avg (RMS) SPL</span>. It measures how much short-term transient punch sits above the average level — roughly <span className="text-neon-cyan">6 dB</span> for heavily compressed EDM/hip-hop, <span className="text-neon-cyan">12 dB</span> for pop/rock, and <span className="text-neon-cyan">14–18 dB</span> for acoustic/jazz/classical.</p>
            </Card>
          </div>
          <div id="g-dynamicrange" className="scroll-mt-24">
            <Card title="Dynamic range">
              <p>The span between the loudest peak a track reaches and its quietest audible detail down to the noise floor. It describes the long-term contrast of loud versus soft passages in a recording.</p>
            </Card>
          </div>
          <div id="g-dsp" className="scroll-mt-24">
            <Card title="DSP">
              <p><span className="text-neon-cyan">Digital Signal Processing</span> — software that reshapes audio in real time (<span className="text-neon-cyan">EQ</span>, <span className="text-neon-cyan">reverb</span>, <span className="text-neon-cyan">crossfeed</span>, <span className="text-neon-cyan">dynamics</span>).</p>
            </Card>
          </div>
          <div id="g-eq" className="scroll-mt-24">
            <Card title="EQ / PEQ">
              <p><span className="text-neon-cyan">EQ</span> is an equalizer that boosts or cuts frequency bands. <span className="text-neon-cyan">PEQ</span> (Parametric EQ) lets you control center frequency, gain and bandwidth (Q) per band — far more precise than a fixed graphic EQ.</p>
            </Card>
          </div>
          <div id="g-frc" className="scroll-mt-24">
            <Card title="FRC / AutoEQ">
              <p><span className="text-neon-cyan">Frequency Response Correction</span> (Neutron's term) and <span className="text-neon-cyan">AutoEQ</span> both apply measured headphone-correction filters so a given headphone matches a chosen <span className="text-neon-cyan">target curve</span>.</p>
            </Card>
          </div>
          <div id="g-hpcf" className="scroll-mt-24">
            <Card title="HpCF">
              <p><span className="text-neon-cyan">Headphone Correction Filter</span> — a per-model filter that brings a headphone's response towards a diffuse-field reference, so a BRIR sounds the way it was designed to.</p>
            </Card>
          </div>
          <div id="g-iem" className="scroll-mt-24">
            <Card title="IEM">
              <p><span className="text-neon-cyan">In-Ear Monitor</span> — a sealed in-ear headphone with silicone or foam tips that sits inside the ear canal, giving strong passive isolation and a consistent low-end response.</p>
            </Card>
          </div>
          <div id="g-lufs" className="scroll-mt-24">
            <Card title="LUFS">
              <p><span className="text-neon-cyan">Loudness Units Full Scale</span> — a perceptual loudness measurement (ITU&nbsp;BS.1770) used by streaming services and ReplayGain to normalize tracks to a common target (e.g. <span className="text-neon-cyan">-14&nbsp;LUFS</span> on Spotify/Tidal).</p>
            </Card>
          </div>
          <div id="g-mtp" className="scroll-mt-24">
            <Card title="MTP">
              <p><span className="text-neon-cyan">Media Transfer Protocol</span> — the USB mode Android phones use to expose their storage to a computer so you can drag and drop files without special drivers.</p>
            </Card>
          </div>
          <div id="g-outputz" className="scroll-mt-24">
            <Card title="Output impedance & damping factor">
              <p>The source's own internal resistance. Divide the headphone's impedance by it to get the <span className="text-neon-cyan">damping factor</span> — aim for 8 or more. A high output impedance changes the tone of loads whose impedance varies with frequency (dynamic drivers, multi-driver balanced armatures); <span className="text-neon-magenta">planar magnetics are flat and resistive</span>, so it only wastes power on them.</p>
            </Card>
          </div>
          <div id="g-ows" className="scroll-mt-24">
            <Card title="OWS">
              <p><span className="text-neon-cyan">Open Wearable Stereo</span> — an open-fit earbud that clips to or rests on the ear without sealing the canal, leaving you aware of your surroundings (e.g. the Moondrop × Wuthering Waves U.C.T.S.).</p>
            </Card>
          </div>
          <div id="g-replaygain" className="scroll-mt-24">
            <Card title="ReplayGain">
              <p>A metadata-based <span className="text-neon-magenta">volume normalization</span> standard. Tracks are scanned for perceived loudness, and players use the resulting tags to play everything at a consistent level — without re-encoding or compressing the audio.</p>
            </Card>
          </div>
          <div id="g-soundcheck" className="scroll-mt-24">
            <Card title="Sound Check">
              <p>Apple Music's built-in volume normalization — the streaming equivalent of ReplayGain, levelling tracks to roughly <span className="text-neon-cyan">-16&nbsp;LUFS</span>.</p>
            </Card>
          </div>
          <div id="g-src" className="scroll-mt-24">
            <Card title="SRC resampling">
              <p><span className="text-neon-cyan">Sample Rate Conversion</span> — Android's system mixer resampling everything to one fixed rate. Feeding a USB DAC directly from a player that supports it bypasses the mixer, so hi-res files reach the DAC untouched.</p>
            </Card>
          </div>
          <div id="g-target" className="scroll-mt-24">
            <Card title="Target curve">
              <p>The frequency response a headphone is tuned (or EQ'd) to match — e.g. the <span className="text-neon-cyan">Harman</span> curve or B&amp;K-style in-ear targets.</p>
            </Card>
          </div>
        </div>
      </Section>

      <Divider />

      <Section id="links" icon={Link} title="Links" tone="magenta">
        <p className="mb-6 max-w-2xl text-base text-foreground/90">
          The sites I keep going back to for measurements, arguments and music worth buying.
        </p>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Card title="Reviews">
            <Bullets
              items={[
                <><ExtLink href="https://www.pragmaticaudio.com/" className="text-neon-cyan">Pragmatic Audio</ExtLink> — long headphone and IEM reviews, always with the measurements.</>,
                <><ExtLink href="https://www.headphoneer.com/" className="text-neon-cyan">Headphoneer</ExtLink> covers headphones, IEMs, amps and DACs in writing rather than video.</>,
                <>Twenty-odd years of enthusiast impressions sit on <ExtLink href="https://www.head-fi.org/" className="text-neon-cyan">Head-Fi</ExtLink>.</>,
                <><ExtLink href="https://www.audiosciencereview.com/forum/index.php" className="text-neon-cyan">Audio Science Review</ExtLink> starts from the measurements and argues from there.</>,
                <><ExtLink href="https://www.rtings.com/headphones" className="text-neon-cyan">RTINGS</ExtLink> runs the same tests on everything, so their comparisons hold up.</>,
              ]}
            />
          </Card>
          <Card title="Measurements & EQ tools">
            <Bullets
              items={[
                <><ExtLink href="https://squig.link/" className="text-neon-cyan">Squig.link</ExtLink> — overlay frequency-response graphs from a huge database.</>,
                <><ExtLink href="https://autoeq.app/" className="text-neon-cyan">AutoEQ</ExtLink> builds a parametric EQ preset from measurement data to hit a target curve.</>,
                <>Someone has often already built the preset you want; <ExtLink href="https://peqdb.com/" className="text-neon-cyan">PEQdb</ExtLink> is searchable by headphone and IEM.</>,
                <><ExtLink href="https://opra.roon.app/" className="text-neon-cyan">OPRA</ExtLink> — Roon's headphone preference rating explorer.</>,
                <><ExtLink href="https://www.toneboosters.com/tb_morphit_v1.html" className="text-neon-cyan">ToneBoosters Morphit</ExtLink> — headphone correction, target curves and headphone simulation.</>,
                <><ExtLink href="https://effectdeck.nemut.ai/" className="text-neon-cyan">EffectDeck</ExtLink> for system-wide EQ and plugins on iPhone, and <ExtLink href="https://effetune.frieve.com/docs/plugins/analyzer.html" className="text-neon-cyan">EffeTune's analyzers</ExtLink> for loudness metering.</>,
                <><ExtLink href="https://github.com/ShanonPearce/ASH-Listening-Set" className="text-neon-cyan">ASH Listening Set</ExtLink> — free BRIRs and headphone correction filters.</>,
                <>The preference-curve profiles I use come from the <ExtLink href="https://www.rtings.com/headphones/learn/eq-repository" className="text-neon-cyan">RTINGS EQ Repository</ExtLink>, or from <ExtLink href="https://reddit.com/r/oratory1990/wiki/index/list_of_presets" className="text-neon-cyan">oratory1990's preset list</ExtLink>.</>,
              ]}
            />
          </Card>
          <Card title="Online tools">
            <Bullets
              items={[
                <>On this page: <a href="#calculator" className="text-neon-cyan underline-offset-4 hover:underline">Universal Amplifier & Saturation Calculator</a> — checks whether a dongle can cleanly drive a headphone and shows the <span className="text-neon-magenta">saturation ceiling</span> in dB SPL.</>,
                <>Power calculators tell you whether a dongle has the <span className="text-neon-cyan">voltage</span> and <span className="text-neon-magenta">headroom</span> for a given headphone — see <a href="#demands" className="text-neon-cyan underline-offset-4 hover:underline">Do you have enough power?</a></>,
                <><ExtLink href="https://theaudiostuff.com/tools/headphone-power-calculator/#sens=97&u=dbv&z=300&v=1.0&spl=85&hr=10" className="text-neon-cyan">theaudiostuff.com headphone power calculator</ExtLink> — the one the <span className="text-neon-magenta">Can it drive it?</span> panels use, pre-filled with a 300 Ω, 97 dB/V example.</>,
                <><ExtLink href="https://www.headphonesty.com/headphone-power-calculator/" className="text-neon-cyan">Headphonesty headphone power calculator</ExtLink>.</>,
                <><ExtLink href="https://headphones.com/pages/headphones-power-calculator" className="text-neon-cyan">Headphones.com power calculator</ExtLink>.</>,
              ]}
            />
          </Card>

          <Card title="Community">
            <Bullets
              items={[
                <><ExtLink href="https://www.head-fi.org/" className="text-neon-cyan">Head-Fi</ExtLink> — the biggest headphone forum there is.</>,
                <><ExtLink href="https://www.audiosciencereview.com/forum/index.php" className="text-neon-cyan">Audio Science Review</ExtLink>'s forum, where the measurements get picked apart.</>,
                <><ExtLink href="https://www.reddit.com/r/headphones/s/N2EtgyodPs" className="text-neon-cyan">r/headphones</ExtLink> for general discussion and news.</>,
                <><ExtLink href="https://www.reddit.com/r/oratory1990/s/U4gCItaBjU" className="text-neon-cyan">r/oratory1990</ExtLink> — EQ presets, and straight answers about how any of this works.</>,
                <>Budget recommendations get answered on <ExtLink href="https://www.reddit.com/r/HeadphoneAdvice/s/sYWZKVYEjL" className="text-neon-cyan">r/HeadphoneAdvice</ExtLink>.</>,
              ]}
            />
          </Card>
          <Card title="Music Stores">
            <Bullets
              items={[
                <><ExtLink href="https://www.qobuz.com/gb-en/shop" className="text-neon-cyan">Qobuz</ExtLink> — hi-res downloads as well as streaming, all lossless.</>,
                <><ExtLink href="https://bandcamp.com/" className="text-neon-cyan">Bandcamp</ExtLink> gives the artist a much bigger cut, and usually offers FLAC.</>,
                <><ExtLink href="https://uk.7digital.com/" className="text-neon-cyan">7digital</ExtLink> — big catalogue of hi-res and lossless downloads.</>,
              ]}
            />
          </Card>
          <Card title="Streaming & Playlists">
            <Bullets
              items={[
                <><ExtLink href="https://music.apple.com/" className="text-neon-cyan">Apple Music</ExtLink> is what I stream on, mostly because its suggestions are good. My best playlists came out of them.</>,
                <>Big <span className="text-neon-cyan">hi-res</span> / <span className="text-neon-cyan">lossless</span> catalogue, some <span className="text-neon-magenta">Spatial Audio</span> tracks, and normalization built in at roughly <span className="text-neon-cyan">-16 LUFS</span>.</>,
              ]}
            />
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-neon-cyan mb-2">Playlists</p>
              <Bullets
                items={[
                  <><ExtLink href="https://music.apple.com/gb/playlist/deze-beats-is-twistin-me-brainz/pl.u-kv9lbpjC7GxrejK" className="text-neon-cyan">Deze Beats Is Twistin Me Brainz</ExtLink></>,
                  <><ExtLink href="https://music.apple.com/gb/playlist/face-meltin-synths/pl.u-jV890p9Cd6ExlpN" className="text-neon-cyan">Face Meltin Synths</ExtLink></>,
                ]}
              />
            </div>
          </Card>
          <Card title="My write-ups">
            <Bullets
              items={[
                <><ExtLink href="https://www.audiosciencereview.com/forum/index.php?threads/after-years-in-the-hobby-this-is-how-i-approach-building-a-wired-portable-headphone-setup-measurements-headroom-dsp.74716/" className="text-neon-cyan">How I build a wired portable headphone setup</ExtLink> — measurements, headroom and DSP.</>,
                <><ExtLink href="https://www.audiosciencereview.com/forum/index.php?threads/level-matched-headphone-target-curve-shootout-on-an-iphone-using-effectdeck.74150/" className="text-neon-cyan">Level-matched target curve shootout</ExtLink> on an iPhone with EffectDeck.</>,
                <><ExtLink href="https://www.audiosciencereview.com/forum/index.php?threads/putting-a-pair-of-speakers-inside-your-headphones-with-effectdeck-ir-reverb-and-brir.74754/" className="text-neon-cyan">Putting speakers inside your headphones</ExtLink> with EffectDeck, IR Reverb and BRIR.</>,
              ]}
            />
          </Card>
          <Card title="Learning">
            <Bullets
              items={[
                <><ExtLink href="https://www.rtings.com/headphones/learn/research/eq-remeasurements" className="text-neon-cyan">RTINGS EQ Remeasurements</ExtLink> — how they re-measure headphones after applying EQ.</>,
                <><ExtLink href="https://www.rtings.com/headphones/tools/table" className="text-neon-cyan">RTINGS Headphones Table</ExtLink> — sortable comparison table of reviewed headphones.</>,
                <><ExtLink href="https://www.rtings.com/headphones/tools/compare" className="text-neon-cyan">RTINGS Compare Tool</ExtLink> — side-by-side comparison of measurement data.</>,
              ]}
            />
          </Card>
        </div>
      </Section>

      <Footer />
    </main>
  );
};

export default Index;
