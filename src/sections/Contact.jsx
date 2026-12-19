import { Mail, Pencil } from 'lucide-react';
import Section, { Reveal } from '../components/Section';
import { useStore } from '../context/StoreContext';
import { contactChannels } from '../utils/links';

export default function Contact() {
  const { data, editMode, setManageTab, toast } = useStore();
  const channels = contactChannels(data.contacts);
  const primary = channels.find((c) => c.href);
  const ext = (key) => (key === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' });

  return (
    <Section id="contact" title="Let's connect"
      description="Open to conversations about projects, internships, and learning opportunities in tech."
      action={editMode && <button type="button" className="btn-ghost btn-sm" onClick={() => setManageTab('contact')}><Pencil size={14} /> Edit contacts</button>}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map(({ key, label, Icon, href, text }, i) => (
          <Reveal key={key} delay={i * 0.04}>
            {href ? (
              <a href={href} {...ext(key)} className="card group flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:border-accent/40">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"><Icon size={20} /></span>
                <span className="min-w-0"><span className="block text-sm font-medium">{label}</span><span className="block truncate text-sm text-muted">{text}</span></span>
              </a>
            ) : (
              <button type="button" disabled={!editMode} onClick={() => setManageTab('contact')}
                className="card flex w-full items-center gap-4 border-dashed p-5 text-left opacity-70 disabled:cursor-default">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-line/5 text-muted"><Icon size={20} /></span>
                <span><span className="block text-sm font-medium">{label}</span><span className="block text-sm text-muted">{editMode ? 'Click to add' : 'Not added yet'}</span></span>
              </button>
            )}
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10">
        {primary ? (
          <a href={primary.href} {...ext(primary.key)} className="btn-primary"><Mail size={16} /> Contact Me</a>
        ) : (
          <button type="button" className="btn-primary" onClick={() => (editMode ? setManageTab('contact') : toast('Contact details have not been added yet.'))}><Mail size={16} /> Contact Me</button>
        )}
      </Reveal>
    </Section>
  );
}
