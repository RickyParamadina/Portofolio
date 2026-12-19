import { Pencil } from 'lucide-react';
import Section, { Reveal } from '../components/Section';
import Img from '../components/Img';
import { useStore } from '../context/StoreContext';

export default function About() {
  const { data, editMode, setManageTab } = useStore();
  const { about, profile, skills } = data;
  const interests = skills.filter((s) => s.group === 'interests');
  const paragraphs = about.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const showPhoto = about.photoId || editMode;

  return (
    <Section id="about" title="About me" description="Where I started, where I am, and where I'm heading."
      action={editMode && <button type="button" className="btn-ghost btn-sm" onClick={() => setManageTab('about')}><Pencil size={14} /> Edit About</button>}>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="space-y-5">
          {showPhoto && (
            <div className="aspect-[4/5] max-w-sm overflow-hidden rounded-3xl border border-line/10 bg-raised">
              <Img id={about.photoId} alt={`${profile.name} — additional photo`} className="h-full w-full object-cover"
                fallback={<button type="button" onClick={() => setManageTab('about')} className="grid h-full w-full place-items-center p-6 text-center text-sm text-muted hover:text-ink">Add an extra photo for this section</button>} />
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
