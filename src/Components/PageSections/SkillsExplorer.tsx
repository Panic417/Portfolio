'use client';

import Text from '@/Components/UI/Text';
import { featuredWork, projects, roles, skillGroups } from '@/content';
import styles from '@/Styles/SkillsExplorer.module.css';
import { useMemo, useState } from 'react';

const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9+#]/g, '');

const allProjects = [...projects, featuredWork];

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
      projects: allProjects
        .filter((project) => (project.tags ?? []).some((tag) => normalise(tag) === target))
        .map((project) => project.title)
    };
  }, [selected]);

  const hasMatches = usage != null && (usage.roles.length > 0 || usage.projects.length > 0);

  return (
    <div className={styles.explorer}>
      <Text as="h3" variant="H2-M" style={{ color: 'var(--brand-primary)' }}>
        Explore the toolkit
      </Text>
      <Text as="p" variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
        Select a skill to see which roles and projects on this page used it.
      </Text>

      <div className={styles.groups}>
        {skillGroups.map((group) => (
          <div key={group.label} className={styles.group}>
            <Text as="h4" variant="Code-M" style={{ color: 'var(--brand-primary)' }}>
              {group.label.toUpperCase()}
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
            {`${selected} → used in: `}
            {[...new Set([...usage!.roles, ...usage!.projects])].join(', ')}
          </Text>
        )}
        {selected && !hasMatches && (
          <Text variant="Code-M" style={{ color: 'var(--brand-secondary)' }}>
            {`${selected} → part of my core skills; not tagged against a specific role or project on this page.`}
          </Text>
        )}
      </div>
    </div>
  );
}
