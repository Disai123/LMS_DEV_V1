import { useMemo } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import ItemLink from '../components/ItemLink'
import ProgressBar from '../components/ProgressBar'
import { useFdeProgress } from '../context/FdeProgressContext'
import { getAllItems, getProgressKey, getRoadmapData, getStage } from '../lib/stages.ts'

function CapstoneProjectCard({ project }) {
  const { doneKeys } = useFdeProgress()
  const stage = getStage(project.startStageSlug)
  const items = useMemo(() => (stage ? getAllItems(stage) : []), [stage])
  const doneCount = items.filter((item) =>
    doneKeys.includes(getProgressKey(project.startStageSlug, item.slug))
  ).length
  const percent = items.length ? Math.round((doneCount / items.length) * 100) : 0
  const startUrl = `/roadmap/fde/item/${project.startStageSlug}/${project.startItemSlug}`

  return (
    <section
      className="fde-glow-card rounded-xl border border-[var(--fde-bd)] p-6 flex flex-col h-full"
      style={{
        '--fde-accent': project.color,
        borderLeftWidth: 4,
        borderLeftColor: project.color,
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider m-0 text-[var(--fde-mut)]">
            ~{project.hours} hours · Required
          </p>
          <h2 className="text-xl font-bold tracking-tight mt-1 mb-0" style={{ color: project.color }}>
            {project.title}
          </h2>
        </div>
        <span className="text-xs tabular-nums text-[var(--fde-mut)]">
          {doneCount}/{items.length} items
        </span>
      </div>
      <p className="text-sm leading-relaxed text-[var(--fde-mut)] m-0 mb-4">{project.intro}</p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.stack.map((t) => (
          <span
            key={t}
            className="text-[10px] font-medium px-2 py-0.5 rounded bg-[var(--fde-bg)] border border-[var(--fde-bd)] text-[var(--fde-mut)]"
          >
            {t}
          </span>
        ))}
      </div>
      <ProgressBar percent={percent} className="mb-4" />
      <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[var(--fde-tx)] mb-5 flex-1">
        {project.deliverables.map((d) => (
          <li key={d} className="pl-0.5 leading-snug text-[var(--fde-mut)]">
            {d}
          </li>
        ))}
      </ol>
      <ul className="list-none p-0 m-0 space-y-1.5 mb-5 max-h-48 overflow-y-auto fde-scrollbar">
        {items.map((item) => (
          <ItemLink key={item.slug} stageSlug={project.startStageSlug} item={item} accent={project.color} />
        ))}
      </ul>
      <Link
        to={startUrl}
        className="inline-flex justify-center text-sm font-semibold px-4 py-2.5 rounded-lg border transition-colors mt-auto"
        style={{
          borderColor: `${project.color}66`,
          color: project.color,
          background: `${project.color}12`,
        }}
      >
        {doneCount === 0 ? 'Start project →' : 'Open overview →'}
      </Link>
    </section>
  )
}

export default function FdeCapstonePage() {
  const data = getRoadmapData()
  const { capstone, capstones } = data
  const projects = capstones?.length
    ? capstones
    : [
        {
          id: 'ecommerce',
          title: 'E-commerce Fullstack Agentic RAG',
          hours: 10,
          intro: capstone.intro,
          stack: ['React', 'FastAPI', 'PostgreSQL', 'LangGraph', 'ChromaDB'],
          color: '#27d3e0',
          startStageSlug: capstone.startStageSlug,
          startItemSlug: capstone.startItemSlug,
          deliverables: capstone.deliverables,
        },
      ]

  return (
    <>
      <Helmet>
        <title>Capstone projects · GNANAM AI</title>
        <meta
          name="description"
          content="Two FDE capstones: e-commerce Fullstack Agentic RAG and MCP-based full-stack trip planner with step-by-step submission requirements."
        />
      </Helmet>

      <nav aria-label="Breadcrumb" className="text-xs text-[var(--fde-mut)] mb-4 flex items-center gap-2">
        <Link to="/roadmap/fde" className="hover:text-[var(--fde-tx)]">
          Roadmap
        </Link>
        <span aria-hidden className="opacity-50">/</span>
        <span className="text-[var(--fde-tx)] font-medium">Capstones</span>
      </nav>

      <header className="mb-10">
        <p className="fde-eyebrow m-0 text-xs font-semibold uppercase tracking-wider text-[#27d3e0]">
          {capstone.title}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mt-2 mb-3">
          Two capstone projects
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[var(--fde-mut)] max-w-3xl m-0">
          {capstone.intro}
        </p>
        <div className="flex flex-wrap gap-2 mt-5">
          <span className="text-xs font-medium border border-[var(--fde-bd)] rounded-full px-3 py-1 text-[var(--fde-mut)] bg-[var(--fde-card)]">
            10 hours total (~5h each)
          </span>
          <span className="text-xs font-medium border border-[var(--fde-bd)] rounded-full px-3 py-1 text-[var(--fde-mut)] bg-[var(--fde-card)]">
            Both required for submission
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-12">
        {projects.map((project) => (
          <CapstoneProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="pt-6 border-t border-[var(--fde-bd)]">
        <Link to="/roadmap/fde" className="text-sm text-[var(--fde-mut)] hover:text-[var(--fde-tx)]">
          ← Back to full roadmap
        </Link>
      </div>
    </>
  )
}