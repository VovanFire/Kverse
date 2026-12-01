import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { companies } from '@/data/companies';
import { groups } from '@/data/groups';

interface Node {
  id: string;
  label: string;
  kind: 'company' | 'group';
  x: number;
  y: number;
  parentId?: string;
}

const WIDTH = 1000;
const HEIGHT = 520;

function buildNodes(): Node[] {
  const nodes: Node[] = [];
  const cx = WIDTH / 2;
  const cy = HEIGHT / 2;
  const companyRadius = 170;

  companies.forEach((company, i) => {
    const angle = (i / companies.length) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(angle) * companyRadius;
    const y = cy + Math.sin(angle) * companyRadius;
    nodes.push({ id: company.id, label: company.name, kind: 'company', x, y });

    const relatedGroups = groups.filter((g) => g.companyId === company.id);
    const groupRadius = companyRadius + 140;
    relatedGroups.forEach((group, j) => {
      const spread = 0.55;
      const gAngle =
        angle + (j - (relatedGroups.length - 1) / 2) * (spread / Math.max(relatedGroups.length, 1));
      const gx = cx + Math.cos(gAngle) * groupRadius;
      const gy = cy + Math.sin(gAngle) * groupRadius;
      nodes.push({
        id: group.id,
        label: group.name,
        kind: 'group',
        x: gx,
        y: gy,
        parentId: company.id,
      });
    });
  });

  return nodes;
}

/**
 * «Карта индустрии» — сигнатурный интерактивный элемент главной страницы.
 * Компании — узловые звёзды в центре, их группы — спутники на орбите.
 * При наведении подсвечивается связанная ветка, клик ведёт на профиль.
 */
export function IndustryMap() {
  const nodes = useMemo(buildNodes, []);
  const [active, setActive] = useState<string | null>(null);

  const isDimmed = (node: Node) => {
    if (!active) return false;
    if (node.id === active) return false;
    if (node.kind === 'company') return false; // companies rarely dim, keep structure legible
    return node.parentId !== active && node.id !== active;
  };

  return (
    <section className="container-kv py-24">
      <SectionHeading
        eyebrow="Signature"
        title="Интерактивная карта индустрии"
        description="Компании и их группы — единая созвездие. Наведите курсор, чтобы увидеть связи, кликните, чтобы открыть профиль."
      />
      <div className="glass rounded-3xl p-4 md:p-8 overflow-hidden">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full h-auto"
          role="img"
          aria-label="Карта индустрии K-pop: связи компаний и групп"
        >
          <defs>
            <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          {nodes
            .filter((n) => n.kind === 'group')
            .map((n) => {
              const parent = nodes.find((p) => p.id === n.parentId);
              if (!parent) return null;
              const dimmed = isDimmed(n);
              return (
                <line
                  key={`line-${n.id}`}
                  x1={parent.x}
                  y1={parent.y}
                  x2={n.x}
                  y2={n.y}
                  stroke="url(#line-grad)"
                  strokeWidth={active === n.id || active === parent.id ? 2 : 1}
                  opacity={dimmed ? 0.08 : 0.4}
                  style={{ transition: 'opacity 0.3s ease' }}
                />
              );
            })}

          {nodes.map((n) => {
            const dimmed = isDimmed(n);
            const isCompany = n.kind === 'company';
            const r = isCompany ? 34 : 20;
            return (
              <g
                key={n.id}
                onMouseEnter={() => setActive(n.id)}
                onMouseLeave={() => setActive(null)}
                style={{ cursor: 'pointer', transition: 'opacity 0.3s ease' }}
                opacity={dimmed ? 0.25 : 1}
              >
                <Link to={isCompany ? `/companies/${n.id}` : `/groups/${n.id}`}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={r}
                    fill={isCompany ? 'rgba(139,92,246,0.18)' : 'rgba(56,189,248,0.15)'}
                    stroke={isCompany ? '#8B5CF6' : '#38BDF8'}
                    strokeWidth={1.5}
                  />
                  <text
                    x={n.x}
                    y={n.y + r + 16}
                    textAnchor="middle"
                    fontSize={isCompany ? 13 : 11}
                    fill="white"
                    fillOpacity={isCompany ? 0.85 : 0.6}
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {n.label}
                  </text>
                </Link>
              </g>
            );
          })}
        </svg>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 1 : 0 }}
          className="text-center text-sm text-white/50 mt-2"
        >
          {active ? 'Кликните, чтобы открыть профиль' : ' '}
        </motion.p>
      </div>
    </section>
  );
}
