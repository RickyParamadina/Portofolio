import Section, { Reveal } from '../components/Section';
import Img from '../components/Img';
import { useStore } from '../context/StoreContext';

export default function About() {
  const { data } = useStore();
  const { about, profile, skills } = data;
  const interests = skills.filter((s) => s.group === 'interests');
  const paragraphs = about.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <Section id="about" title="About me" description="Where I started, where I am, and where I'm heading.">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="space-y-5">
          {about.photoId && (
            <div className="aspect-[4/5] max-w-sm overflow-hidden rounded-3xl border border-line/10 bg-raised">
              <Img id={about.photoId} alt={`${profile.name} — additional photo`} className="h-full w-full object-cover"
                fallback={null} />
            </div>
          )}
          {interests.length > 0 && (
            <div className="card max-w-sm p-5">
              <h3 className="font-display text-sm font-semibold">Interests</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {interests.map((i) => <li key={i.id} className="chip">{i.name}</li>)}
              </ul>
            </div>
          )}
        </Reveal>
        <Reveal delay={0.08} className="space-y-5 text-base leading-[1.8] text-ink/85 sm:text-lg sm:leading-[1.8]">
          {paragraphs.map((p, i) => <p key={i} className="max-w-prose">{p}</p>)}
        </Reveal>
      </div>
    </Section>
  );
}
