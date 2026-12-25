import Layout from '@/components/Layout';
import TennisSimulation from '@/components/TennisSimulation';

const storyParagraphs = [
  'I was raised in Dubai, in a household shaped by two electrical engineers. Growing up, I watched the way my parents approached the world: with curiosity, logic, and an instinct to understand how things work. Without realizing it, I began to see the world through a similar lens.',
  'I have always been drawn to the idea of making things better. I remember sitting in the car, timing traffic lights and mentally questioning their intervals, wondering how the system could be improved. It sounds like a small thing, but that instinct has followed me everywhere. I rarely look at something without wondering how it works, why it works that way, and what could make it work better.',
  "My childhood was filled with LEGO builds, math problems I genuinely enjoyed solving, and the excitement of chasing the next question. I have always loved the process of figuring things out, especially when the answer wasn't immediately obvious.",
  'Over time, another curiosity began to take shape: the human body. Its complexity, precision, and remarkable ability to function have always fascinated me. I found myself asking a different set of engineering questions: How can we better understand the human body? How can we protect it? How can we develop technologies that serve it, improve its capabilities, and do so without causing harm?',
  'That intersection of engineering and human biology is what drew me toward biomedical engineering. But the underlying motivation has always been the same: understanding complex systems and finding thoughtful ways to improve them.',
  'Outside the classroom, tennis has been another way I\'ve explored that curiosity. I have always enjoyed looking beyond the game itself and understanding the mathematics and physics behind it. For my senior high school project, I explored how probability and player statistics could be used to predict the outcome of a tennis match. In another project, I investigated how physics principles, including projectile motion and the horizontal and vertical components of a ball\'s trajectory, could help optimize my own game: from speed and spin to accuracy and placement within the court.',
];

export default function AboutPage() {
  return (
    <Layout>
      <header className="border-b border-ink-200">
        <div className="container-page max-w-[920px] pb-16 pt-16 sm:pb-20 sm:pt-20">
          <p className="eyebrow">About Me</p>
          <h1 className="mt-4 max-w-4xl text-[42px] font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-[64px]">
            A mind that has always asked, <span className="text-accent">“How could this be better?”</span>
          </h1>
          <p className="mt-7 max-w-2xl text-[19px] leading-[1.65] text-ink-600 sm:text-[21px]">
            The questions I ask have changed over time, but the instinct behind them has stayed the same: understand complex systems, then look for a thoughtful way forward.
          </p>
        </div>
      </header>

      <section className="section-rule">
        <div className="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-20 lg:py-24">
          <article className="max-w-[680px]">
            {storyParagraphs.map((paragraph: string, index: number) => (
              <p key={paragraph} className={index === 0 ? 'text-[21px] leading-[1.65] text-ink-700' : 'mt-6 text-[16px] leading-[1.8] text-ink-600'}>
                {paragraph}
              </p>
            ))}
            <p className="mt-8 border-l-2 border-accent pl-5 text-[20px] font-semibold leading-[1.5] text-ink-950 sm:text-[23px]">
              Whether I am studying the mechanics of a tennis serve, exploring the complexities of the human body, or questioning something as ordinary as the timing of a traffic light, I find myself returning to the same instinct:
            </p>
            <p className="mt-5 text-[20px] font-bold leading-[1.5] tracking-[-0.015em] text-ink-950 sm:text-[23px]">
              Understand it. Question it. Find a way to make it better.
            </p>
            <p className="mt-5 text-[16px] leading-[1.8] text-ink-600">
              I think that is what engineering has always meant to me.
            </p>
          </article>

          <aside className="space-y-6 lg:pt-2">
            <figure className="soft-card overflow-hidden border border-ink-200 p-3 shadow-card">
              <div className="flex min-h-[280px] items-center justify-center rounded-sm2 bg-[#e7dfcd] p-3">
                <img className="mx-auto block max-h-[460px] w-auto max-w-full rounded-sm2 object-contain" src="/images/IMG_3535.jpeg" alt="Dubai skyline with the Burj Khalifa at dusk" />
              </div>
              <figcaption className="px-2 pb-1 pt-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Dubai · where I grew up</figcaption>
            </figure>
            <figure className="soft-card overflow-hidden border border-ink-200 p-3 shadow-card">
              <div className="flex min-h-[280px] items-center justify-center rounded-sm2 bg-[#e7dfcd] p-3">
                <img className="mx-auto block max-h-[460px] w-auto max-w-full rounded-sm2 object-contain" src="/images/Dusk_Tennis_Court_Under_a_Sunset_Canopy.png" alt="Tennis court under a sunset canopy" />
              </div>
              <figcaption className="px-2 pb-1 pt-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-500">Tennis · curiosity in motion</figcaption>
            </figure>
          </aside>
        </div>
      </section>

      <section className="border-y border-ink-200 bg-[#f4f0e6]">
        <div className="container-page py-16 sm:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="eyebrow">Senior project · Physics &amp; tennis</p>
            <h2 className="section-heading mt-2">Modeling the flight of a tennis ball.</h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-ink-600">
              This interactive exhibit translates the physics behind a tennis shot into a visual model. Change the launch conditions, then watch the predicted trajectory, velocity vector, and live measurements respond.
            </p>
          </div>
          <TennisSimulation />
        </div>
      </section>
    </Layout>
  );
}
