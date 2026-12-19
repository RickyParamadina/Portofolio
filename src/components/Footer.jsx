import { useStore } from '../context/StoreContext';
import { contactChannels } from '../utils/links';
import { NAV_LINKS } from './Navbar';

export default function Footer() {
  const { data } = useStore();
  const { profile, contacts } = data;
  const socials = contactChannels(contacts).filter((c) => c.href);
  return (
    <footer className="border-t border-line/10 pb-28 pt-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-xl font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">Learning in public, building one project at a time.</p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-muted">
            {[...NAV_LINKS.slice(0, 5), ['certifications', 'Achievements'], ['gallery', 'Gallery'], NAV_LINKS[5]].map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="transition hover:text-ink">{label}</a></li>
            ))}
          </ul>
        </nav>
        {socials.length > 0 && (
          <ul className="flex gap-2">
            {socials.map(({ key, label, Icon, href }) => (
              <li key={key}>
                <a href={href} aria-label={label} {...(key === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line/15 text-muted transition hover:border-accent hover:text-ink"><Icon size={18} /></a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mx-auto mt-10 w-full max-w-6xl px-5 text-xs text-muted sm:px-8">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
