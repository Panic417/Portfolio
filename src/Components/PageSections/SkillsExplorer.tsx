'use client';

import Text from '@/Components/UI/Text';
import { projects, roles, skillGroups } from '@/content';
import styles from '@/Styles/SkillsExplorer.module.css';
import { useMemo, useState } from 'react';

/**
 * Loose match so "Node.js" lines up with "NODE.JS", "node js" etc. Keeps `+`
 * and `#` so "C#" and "C++" stay distinct rather than both collapsing to "c".
 */
const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9+#]/g, '');

interface Usage {
  roles: string[];
  projects: string[];
}

export default function SkillsExplorer() {
  const [selected, setSelected] = useState<string | null>(null);

  const usage: Usage | null = useMemo(() => {
    if (!selected) return null;
    const target = normalise(selected);
    return {
      roles: roles
        .filter((role) => role.technologies.some((tech) => normalise(tech) === target))
        .map((role) => role.company),
      projects: projects
        .filter((project) => (project.tags ?? []).some((tag) => normalise(tag) === target))
        .map((project) => project.title)
    };
  }, [selected]);

  const hasMatches = usage != null && (usage.roles.length > 0 || usage.projects.length > 0);

  return (
    <div className={styles.explorer}>
      <Text variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
        Explore the toolkit
      </Text>
      <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
        Tap a skill to see where I&apos;ve actually shipped with it.
      </Text>

      <div className={styles.groups}>
        {skillGroups.map((group) => (
          <div key={group.label} className={styles.group}>
            <Text variant="Code-M" style={{ color: 'var(--brand-primary)' }}>
              {group.label}
            </Text>
            <div className={styles.chips}>
              {group.skills.map((skill) => {
                const isActive = selected === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelected(isActive ? null : skill)}
                    className={`${styles.chip} ${isActive ? styles.chipActive : ''}`}>
                    <Text
                      variant="Code-M"
                      style={{ color: isActive ? 'var(--background-primary)' : 'var(--white)' }}>
                      {skill}
                    </Text>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.result} aria-live="polite">
        {!selected && (
          <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
            Nothing selected. Pick a skill above.
          </Text>
        )}
        {selected && hasMatches && (
          <Text variant="Code-M" style={{ color: 'var(--white)' }}>
            {`${selected} → shipped in: `}
            {[...new Set([...usage!.roles, ...usage!.projects])].join(', ')}
          </Text>
        )}
        {selected && !hasMatches && (
          <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
            {`${selected} → used across personal projects and coursework rather than the roles listed here.`}
          </Text>
        )}
      </div>
    </div>
  );
}
