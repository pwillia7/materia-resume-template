import Image from "next/image";
import { Suspense } from "react";
import {
  Badge,
  CharacterCard,
  Skeleton,
  StatTable,
  Window,
} from "@/components/mako";
import { TypedDialog } from "@/components/typed-dialog";
import { Orb } from "@/components/orb";
import { PageTitle } from "@/components/page-title";
import { getJournal, getRepoStats } from "@/lib/data";
import {
  character,
  featuredProjectId,
  jobs,
  journal,
  profile,
  projectCategories,
  projects,
  stats,
  summary,
} from "@/content/resume";

const featured = projects.find((p) => p.id === featuredProjectId);
const hasSide = Boolean(featured || journal);

export default function StatusPage() {
  return (
    <>
      <PageTitle title="Status" />

      <Window className="status-hero">
        <div className="status-left">
          <CharacterCard
            name={profile.name}
            level={profile.yearsExperience}
            hp={character.hp}
            maxHp={character.maxHp}
            mp={character.mp}
            maxMp={character.maxMp}
            expPercent={character.expPercent}
            limitPercent={character.limitPercent}
            limitLevel={character.limitLevel}
            portrait={
              <Image
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                width={96}
                height={96}
                preload
                className="portrait"
              />
            }
          />
          <StatTable rows={stats} className="hero-stats" style={{ columnGap: 48 }} />
        </div>
        <div className="status-role">
          <p className="mako-label">Job</p>
          <h1 className="status-title">{profile.title}</h1>
          <p className="mako-muted">
            {jobs[0].role} at {jobs[0].company}
          </p>
        </div>
      </Window>

      <TypedDialog speaker={profile.shortName} text={profile.tagline} />

      <div className={hasSide ? "status-grid" : undefined}>
        <Window className="status-summary">
          <h2 className="mako-label section-label">Summary</h2>
          <ul className="bullets">
            {summary.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Window>

        {hasSide ? (
          <div className="status-side">
            <Suspense fallback={<LatestSkeleton />}>
              <Latest />
            </Suspense>
          </div>
        ) : null}
      </div>
    </>
  );
}

const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

async function Latest() {
  const [{ posts }, { repos }] = await Promise.all([
    getJournal(),
    getRepoStats(),
  ]);
  const post = posts[0];
  const repo = featured?.repo
    ? repos.find((r) => r.name.toLowerCase() === featured.repo!.toLowerCase())
    : undefined;
  const featuredHref = featured
    ? (featured.url ?? repo?.homepage ?? repo?.url ?? featured.writeup)
    : undefined;
  const featuredOrb =
    projectCategories.find((c) => c.id === featured?.category)?.orb ?? "summon";

  return (
    <>
      {featured ? (
        <Window className="status-latest">
          <h2 className="latest-head">
            <Orb kind={featuredOrb} />
            <span className="mako-label">Rare item</span>
          </h2>
          <p className="latest-title">
            {featuredHref ? (
              <a href={featuredHref} target="_blank" rel="noreferrer">
                {featured.name}
              </a>
            ) : (
              featured.name
            )}
            {repo && repo.stars > 0 ? (
              <Badge variant="yellow">★ {repo.stars}</Badge>
            ) : null}
          </p>
          <p className="latest-desc">{featured.description}</p>
        </Window>
      ) : null}

      {journal ? (
        <Window className="status-latest">
          <h2 className="latest-head">
            <Orb kind="magic" />
            <span className="mako-label">Latest post</span>
          </h2>
          {post ? (
            <>
              <p className="latest-title">
                <a href={post.url} target="_blank" rel="noreferrer">
                  {post.title}
                </a>
              </p>
              <time dateTime={post.date} className="mako-num latest-date">
                {shortDate.format(new Date(post.date))}
              </time>
            </>
          ) : (
            <p className="latest-desc">
              <a href={journal.home}>Read the journal at {journal.name}</a>
            </p>
          )}
        </Window>
      ) : null}
    </>
  );
}

function LatestSkeleton() {
  return (
    <>
      {featured ? (
        <Window className="status-latest">
          <Skeleton height={20} width="50%" />
          <Skeleton height={28} />
        </Window>
      ) : null}
      {journal ? (
        <Window className="status-latest">
          <Skeleton height={20} width="50%" />
          <Skeleton height={28} />
        </Window>
      ) : null}
    </>
  );
}
