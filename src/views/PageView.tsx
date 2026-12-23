import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { AfterNext } from "@/components/AfterNext";
import { CopyButton } from "@/components/CopyButton";
import { ExternalLink } from "@/components/ExternalLink";
import { FaqBlock } from "@/components/FaqBlock";
import { GuideFigure } from "@/components/GuideFigure";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PassValueCalculator } from "@/components/PassValueCalculator";
import { Section } from "@/components/Section";
import { TitleBand } from "@/components/TitleBand";
import {
  codeDisplayStatus,
  formatCount,
  formatCstDate,
  formatDayShort,
  formatLongDate,
  formatStamp,
  getBadges,
  getBadgesPayload,
  getCommunityFacts,
  getCodes,
  getCodesPayload,
  getGamesPayload,
  getPasses,
  getPassesPayload,
} from "@/lib/data";
import type { Locale } from "@/lib/i18n/config";
import { buildVars } from "@/lib/i18n/content";
import { fillVars, getMessages } from "@/lib/i18n/messages";
import type {
  Block,
  Checked,
  Dictionary,
  MediaKey,
  Part,
} from "@/lib/i18n/messages/types";
import { localePath } from "@/lib/i18n/paths";
import { Rich } from "@/lib/i18n/rich";
import {
  faqPageJsonLd,
  GAME_ICON_MEDIA,
  itemListJsonLd,
  videoGameJsonLd,
  VISIBLE_PAGE_MEDIA,
} from "@/lib/seo";
import { PRIMARY_GAME } from "@/lib/site";

type Ctx = {
  locale: Locale;
  vars: Record<string, string | number>;
  times: Record<string, string>;
  dict: Dictionary;
};

const TIME_TOKEN = /\{(gamesDate|codesDate|badgesDate|passesDate|factsDate)\}/g;

const VIDEO_GAME_PAGES = new Set(["/", "/how-to-play"]);

const MEDIA_SRC: Record<MediaKey, { path: string; width: number; height: number }> = {
  homeHero: VISIBLE_PAGE_MEDIA["/"]!,
  gameIcon: GAME_ICON_MEDIA,
};

const isExternal = (href: string) => /^https?:\/\//i.test(href);

function cx(...names: Array<string | false | undefined>): string | undefined {
  return names.filter(Boolean).join(" ") || undefined;
}

function R({ text, ctx }: { text: string; ctx: Ctx }): ReactNode {
  TIME_TOKEN.lastIndex = 0;
  if (!TIME_TOKEN.test(text)) {
    return <Rich text={text} locale={ctx.locale} vars={ctx.vars} />;
  }
  TIME_TOKEN.lastIndex = 0;
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = TIME_TOKEN.exec(text)) !== null) {
    if (match.index > last) {
      nodes.push(
        <Rich
          key={`t-${match.index}`}
          text={text.slice(last, match.index)}
          locale={ctx.locale}
          vars={ctx.vars}
        />,
      );
    }
    const iso = ctx.times[match[1]];
    nodes.push(
      <time key={`time-${match.index}`} dateTime={iso}>
        {formatCstDate(iso)}
      </time>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    nodes.push(
      <Rich key="tail" text={text.slice(last)} locale={ctx.locale} vars={ctx.vars} />,
    );
  }
  return <>{nodes}</>;
}

function MediaFigure({
  media,
  caption,
  ctx,
  className,
  sizes,
  priority,
}: {
  media: MediaKey;
  caption: string;
  ctx: Ctx;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const asset = MEDIA_SRC[media];
  return (
    <GuideFigure
      className={className ?? ""}
      src={asset.path}
      alt={ctx.dict.data.media[media].alt}
      width={asset.width}
      height={asset.height}
      caption={fillVars(caption, ctx.vars)}
      officialHref={PRIMARY_GAME.officialPlayUrl}
      creditLabel={ctx.dict.data.labels.mediaCredit}
      sizes={sizes}
      priority={priority}
    />
  );
}

function CheckedLine({ part, ctx }: { part: Checked; ctx: Ctx }) {
  const links = part.links ?? [];
  return (
    <p className="scoped-check mt-3">
      <R text={part.text} ctx={ctx} />
      {links.length ? (
        <>
          {" · "}
          {links.map((link, index) => {
            const href = fillVars(link.href, ctx.vars);
            const label = fillVars(link.label, ctx.vars);
            return (
              <Fragment key={`${href}-${index}`}>
                {index > 0 ? " · " : ""}
                {isExternal(href) ? (
                  <ExternalLink
                    href={href}
                    className="underline underline-offset-2 hover:text-foam"
                  >
                    {label}
                  </ExternalLink>
                ) : (
                  <Link href={localePath(ctx.locale, href)} className="inline-link">
                    {label}
                  </Link>
                )}
              </Fragment>
            );
          })}
        </>
      ) : null}
    </p>
  );
}

function HeaderRow({ headers }: { headers: string[] }) {
  return (
    <thead>
      <tr>
        {headers.map((header, index) => (
          <th key={index} scope="col">
            {header}
          </th>
        ))}
      </tr>
    </thead>
  );
}

function Table({
  caption,
  headers,
  spacing,
  id,
  children,
}: {
  caption?: string;
  headers: string[];
  spacing: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx("table-scroll", spacing)}>
      <table className="data-table" id={id}>
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <HeaderRow headers={headers} />
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function Pill({ tone, label }: { tone: "active" | "reported" | "expired"; label: string }) {
  return <span className={`status-pill status-pill--${tone}`}>{label}</span>;
}

function EvidencePill({ status, ctx }: { status: string; ctx: Ctx }) {
  const labels = ctx.dict.data.labels;
  const label = labels.status[status] ?? labels.status.community;
  const tone = status === "official" ? "active" : "reported";
  return <Pill tone={tone} label={label} />;
}

function DataPart({
  part,
  ctx,
}: {
  part: Extract<Part, { t: "data" }>;
  ctx: Ctx;
}): ReactNode {
  const labels = ctx.dict.data.labels;
  const headers = part.headers ?? [];
  const spacing = part.spacing ?? "mt-4";
  const caption = part.caption ? fillVars(part.caption, ctx.vars) : undefined;

  switch (part.kind) {
    case "codes":
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          {getCodes().map((row) => {
            const status = codeDisplayStatus(row);
            return (
              <tr key={row.string}>
                <th scope="row">
                  <code className="code-cell">{row.string}</code>{" "}
                  <CopyButton value={row.string} label={labels.copy} copiedLabel={labels.copied} />
                </th>
                <td>
                  {row.reward}
                  {row.reward_note ? (
                    <p className="mt-1 text-sm text-ink-muted">{row.reward_note}</p>
                  ) : null}
                </td>
                <td>
                  <Pill tone={status === "active" ? "active" : "reported"} label={labels[status] ?? status} />
                  {row.publication_verdict === "confirmed_string" ? (
                    <p className="mt-1 text-sm text-ink-muted">{labels.status["single-report"]}</p>
                  ) : null}
                </td>
                <td>{formatDayShort(row.first_reported)}</td>
              </tr>
            );
          })}
        </Table>
      );

    case "redemptionSteps":
      return (
        <ol className={cx("step-list", spacing)}>
          {getCodesPayload().redemption.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      );

    case "failureCases":
      return (
        <ul className={cx("feature-list", spacing)}>
          {getCodesPayload().failure_cases.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      );

    case "passes": {
      const rows = getPasses().filter(
        (pass) => !part.include || part.include.includes(pass.name),
      );
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          {rows.map((pass) => (
            <tr key={pass.id}>
              <th scope="row">{pass.name}</th>
              <td className="num">
                {pass.isForSale && pass.price_robux != null ? formatCount(pass.price_robux) : labels.notForSale}
              </td>
              <td>
                {pass.displayDescription || labels.noValue}
                <p className="mt-1 text-sm text-ink-muted">
                  {labels.recordCreated}{" "}
                  <time dateTime={pass.created}>{formatStamp(pass.created)}</time>
                </p>
              </td>
              <td>{pass.isForSale ? labels.forSale : labels.notForSale}</td>
            </tr>
          ))}
        </Table>
      );
    }

    case "badges": {
      const rows = [...getBadges()].sort(
        (a, b) => b.awardedCount - a.awardedCount,
      );
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          {rows.map((badge) => (
            <tr key={badge.id}>
              <td>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/${badge.iconFile}`}
                  alt={badge.name}
                  width={150}
                  height={150}
                  style={{ width: 44, height: 44 }}
                  loading="lazy"
                  decoding="async"
                  className="badge-icon"
                />
              </td>
              <th scope="row">{badge.name}</th>
              <td>{badge.displayDescription}</td>
              <td className="num">{formatCount(badge.awardedCount)}</td>
              <td className="num">{badge.winRatePercentage}</td>
              <td className="num">{formatCount(badge.pastDayAwardedCount)}</td>
              <td>
                <time dateTime={badge.created}>{formatStamp(badge.created)}</time>
              </td>
            </tr>
          ))}
        </Table>
      );
    }

    case "namedAnimals": {
      const facts = getCommunityFacts();
      // The community-facts.json for this site does not publish an animal list;
      // badge records prove catches rarer than 1-in-25,000 and 1-in-1,000,000 exist.
      // Direct readers to verify in-game.
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          <tbody>
            <tr>
              <td colSpan={4} className="text-center text-ink-muted">
                No community-reported named animal list published; verify each entry in-game.
              </td>
            </tr>
          </tbody>
        </Table>
      );
    }

    case "namedZones": {
      const facts = getCommunityFacts();
      // This site uses `areas` (not `zones`) from community-facts.json.
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          {facts.areas.map((row) => {
            const status = row.status === "community" ? "community" : row.status;
            return (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td className="num">{labels.noValue}</td>
                <td>{status}</td>
                <td>{labels.notPublished}</td>
                <td>{labels.noValue}</td>
              </tr>
            );
          })}
        </Table>
      );
    }

    case "recordInventory": {
      const facts = getCommunityFacts();
      const inv = ctx.dict.data.inventory;
      const rows = [
        {
          name: inv.badges,
          role: inv.badgesRole,
          count: getBadges().length,
          read: getBadgesPayload().checked_at,
          status: "official",
        },
        {
          name: inv.passes,
          role: inv.passesRole,
          count: getPasses().length,
          read: getPassesPayload().checked_at,
          status: "official",
        },
        {
          name: inv.codes,
          role: inv.codesRole,
          count: getCodes().length,
          read: getCodesPayload().checked_at,
          status: "community",
        },
        {
          name: inv.gates,
          role: inv.gatesRole,
          count: facts.range_gates.length,
          read: facts.checked_at,
          status: "community",
        },
        {
          name: inv.dummies,
          role: inv.dummiesRole,
          count: facts.dummy_stands.length,
          read: facts.checked_at,
          status: "single-report",
        },
        {
          name: inv.guns,
          role: inv.gunsRole,
          count: facts.guns.length,
          read: facts.checked_at,
          status: "single-report",
        },
      ];
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          {rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">
                {row.name}
                <p className="mt-1 text-sm font-normal text-ink-muted">{row.role}</p>
              </th>
              <td className="num">{row.count}</td>
              <td>
                <time dateTime={row.read}>{formatLongDate(row.read)}</time>
              </td>
              <td>{labels.status[row.status] ?? labels.status.community}</td>
            </tr>
          ))}
        </Table>
      );
    }

    case "badgeFunnel": {
      const rows = [...getBadges()].sort((a, b) => b.awardedCount - a.awardedCount);
      const top = rows[0]?.awardedCount ?? 1;
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          {rows.map((row, index) => {
            const share = (row.awardedCount / top) * 100;
            const prev = index > 0 ? rows[index - 1] : null;
            const step = prev ? (row.awardedCount / prev.awardedCount) * 100 : null;
            return (
              <tr key={row.id}>
                <th scope="row">{row.name}</th>
                <td className="num">{formatCount(row.awardedCount)}</td>
                <td className="num">
                  {share < 1 ? share.toFixed(2) : share.toFixed(0)}%
                </td>
                <td className="num">
                  {step === null
                    ? labels.noValue
                    : `${step < 10 ? step.toFixed(1) : step.toFixed(0)}%`}
                </td>
              </tr>
            );
          })}
        </Table>
      );
    }

    case "gateLadder": {
      const gates = [...getCommunityFacts().range_gates].sort(
        (a, b) => a.range - b.range,
      );
      const times = (value: number) => `${Math.round(value * 10) / 10}\u00d7`;
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          {gates.map((gate, index) => {
            const prev = index > 0 ? gates[index - 1] : null;
            return (
              <tr key={gate.area}>
                <th scope="row">{gate.area}</th>
                <td className="num">{formatCount(gate.range)}</td>
                <td className="num">
                  {prev ? times(gate.range / prev.range) : labels.noValue}
                </td>
              </tr>
            );
          })}
        </Table>
      );
    }

    case "passOptions": {
      const po = ctx.dict.data.passOptions;
      const passes = getPasses().filter((pass) => pass.isForSale && pass.price_robux != null);
      const total = passes.reduce((sum, pass) => sum + (pass.price_robux ?? 0), 0);
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          {passes.map((pass) => (
            <tr key={pass.id}>
              <th scope="row">{pass.name}</th>
              <td className="num">{formatCount(pass.price_robux ?? 0)}</td>
              <td>{po.effect[pass.name] ?? labels.noValue}</td>
              <td>{po.alternative[pass.name] ?? labels.noValue}</td>
            </tr>
          ))}
          <tr>
            <th scope="row">{po.bothName}</th>
            <td className="num">{formatCount(total)}</td>
            <td>{po.bothEffect}</td>
            <td>{po.bothAlternative}</td>
          </tr>
        </Table>
      );
    }

    case "passCalculator":
      return (
        <PassValueCalculator
          passes={getPasses()
            .filter((pass) => pass.isForSale && pass.price_robux != null)
            .map((pass) => ({ name: pass.name, price: pass.price_robux ?? 0 }))}
          gates={getCommunityFacts().range_gates.map((gate) => ({
            area: gate.area,
            range: gate.range,
          }))}
          labels={ctx.dict.data.calculator}
        />
      );

    case "timeline": {
      const facts = getCommunityFacts();
      const tl = ctx.dict.data.timeline;
      const firstBadge = [...getBadges()].sort((a, b) =>
        a.created.localeCompare(b.created),
      )[0];
      const winterCode = getCodes().find((row) => row.string === "WINTERISCOMING");
      const report = facts.update_reports[0]?.report ?? "";
      const reportDate =
        /on (\d{1,2} [A-Z][a-z]+ \d{4})/.exec(report)?.[1] ??
        formatLongDate(facts.checked_at);
      const rows = [
        {
          date: firstBadge ? formatLongDate(firstBadge.created) : labels.noValue,
          at: firstBadge?.created,
          text: tl.badgeSet,
          status: "official",
        },
        {
          date: winterCode
            ? formatLongDate(winterCode.first_reported)
            : labels.noValue,
          at: winterCode?.first_reported,
          text: tl.firstCode,
          status: "community",
        },
        {
          date: formatStamp(getGamesPayload().game.updated),
          at: getGamesPayload().game.updated,
          text: tl.listingUpdate,
          status: "official",
        },
        {
          date: reportDate,
          at: undefined,
          text: tl.launchReport,
          status: "community",
        },
      ];
      return (
        <Table caption={caption} headers={headers} spacing={spacing}>
          {rows.map((row) => (
            <tr key={row.text}>
              <th scope="row">
                {row.at ? <time dateTime={row.at}>{row.date}</time> : row.date}
              </th>
              <td>{row.text}</td>
              <td>{labels.status[row.status] ?? labels.status.community}</td>
            </tr>
          ))}
        </Table>
      );
    }

    default:
      return null;
  }
}

function renderPart(part: Part, ctx: Ctx): ReactNode {
  switch (part.t) {
    case "p":
      return (
        <p className={cx(part.spacing, part.muted && "text-ink-muted")}>
          <R text={part.text} ctx={ctx} />
        </p>
      );

    case "features":
      return (
        <ul className={cx("feature-list", part.spacing)}>
          {part.items.map((item, index) => (
            <li key={index}>
              <R text={item} ctx={ctx} />
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className={cx("step-list", part.spacing ?? "mt-4")}>
          {part.items.map((item, index) => (
            <li key={index}>
              <R text={item} ctx={ctx} />
            </li>
          ))}
        </ol>
      );

    case "links":
      return (
        <ul className={cx(part.spacing, "grid gap-3 sm:grid-cols-2")}>
          {part.items.map((item) => (
            <li key={item.href}>
              <Link href={localePath(ctx.locale, item.href)} className="inline-link font-semibold">
                {item.label}
              </Link>
              {" — "}
              <R text={item.body} ctx={ctx} />
            </li>
          ))}
        </ul>
      );

    case "stats":
      return (
        <dl className={cx("stat-strip", part.spacing)}>
          {part.items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{fillVars(item.value, ctx.vars)}</dd>
            </div>
          ))}
        </dl>
      );

    case "data":
      return <DataPart part={part} ctx={ctx} />;

    case "checked":
      return <CheckedLine part={part} ctx={ctx} />;

    case "chip":
      return (
        <MediaFigure
          media={part.media}
          caption={part.caption}
          ctx={ctx}
          className="guide-figure--compact mt-4"
          sizes="96px"
        />
      );

    case "figure":
      return (
        <MediaFigure
          media={part.media}
          caption={part.caption}
          ctx={ctx}
          className="mt-4"
          sizes="(max-width: 768px) 100vw, 768px"
        />
      );

    case "cards":
      return (
        <ul className="card-grid mt-4">
          {part.items.map((item) => (
            <li key={item.href}>
              <Link href={localePath(ctx.locale, item.href)} className="card">
                <span className="card-kicker">{fillVars(item.kicker, ctx.vars)}</span>
                <span className="card-title">{fillVars(item.title, ctx.vars)}</span>
                <span className="card-body">
                  <R text={item.body} ctx={ctx} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      );

    default:
      return null;
  }
}

function renderParts(parts: Part[], ctx: Ctx): ReactNode {
  return parts.map((part, index) => <Fragment key={index}>{renderPart(part, ctx)}</Fragment>);
}

function renderBlock(block: Block, ctx: Ctx, h1: string): ReactNode {
  switch (block.t) {
    case "hero":
      return (
        <header className="home-hero section-pad fade-up">
          <div className="home-hero__copy">
            {block.kicker ? (
              <p className="title-kicker">
                <R text={block.kicker} ctx={ctx} />
              </p>
            ) : null}
            <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight text-foam md:text-5xl">
              {h1}
            </h1>
            <p className="mt-4 max-w-xl text-base text-ink-muted">
              <R text={block.lead} ctx={ctx} />
            </p>
            {block.actions?.length ? (
              <div className="home-hero__actions mt-6">
                {block.actions.map((action, index) => {
                  const href = fillVars(action.href, ctx.vars);
                  const className = index === 0 ? "home-hero__primary" : "home-hero__secondary";
                  return isExternal(href) ? (
                    <ExternalLink key={href} href={href} className={className}>
                      {action.label}
                    </ExternalLink>
                  ) : (
                    <Link key={href} href={localePath(ctx.locale, href)} className={className}>
                      {action.label}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
          <MediaFigure
            media={block.media}
            caption={block.caption}
            ctx={ctx}
            className="home-hero__figure"
            sizes="(max-width: 768px) 100vw, 320px"
            priority
          />
        </header>
      );

    case "title":
      return (
        <TitleBand
          kicker={block.kicker ? fillVars(block.kicker, ctx.vars) : undefined}
          h1={h1}
          lead={fillVars(block.lead, ctx.vars)}
        />
      );

    case "section": {
      const title = fillVars(block.title, ctx.vars);
      return block.bare ? (
        <section id={block.id} className="section-pad fade-up">
          <h2 className="section-title">{title}</h2>
          {renderParts(block.parts, ctx)}
        </section>
      ) : (
        <Section id={block.id} title={title}>
          {renderParts(block.parts, ctx)}
        </Section>
      );
    }

    case "stamp":
      return (
        <p className="scoped-check fade-up">
          <R text={block.text} ctx={ctx} />
        </p>
      );

    case "faq":
      return <FaqBlock heading={ctx.dict.common.faqHeading} items={faqItems(block, ctx.vars)} />;

    case "after":
      return (
        <AfterNext
          heading={ctx.dict.common.afterThis}
          links={block.links.map((link) => ({
            href: localePath(ctx.locale, link.href),
            label: link.label,
          }))}
        />
      );

    default:
      return null;
  }
}

function faqItems(block: Extract<Block, { t: "faq" }>, vars: Record<string, string | number>) {
  return block.items.map((item) => ({
    question: fillVars(item.question, vars),
    answer: fillVars(item.answer, vars),
  }));
}

/** ItemList rows mirror the visible table rows of the one list page. */
function itemListFor(basePath: string, h1: string) {
  if (basePath !== "/codes") return null;
  return itemListJsonLd(
    h1,
    getCodes().map((row, i) => ({ name: row.string, position: i + 1 })),
  );
}

/** Renders one dictionary page for one locale. */
export function PageView({ locale, basePath }: { locale: Locale; basePath: string }) {
  const dict = getMessages(locale);
  const page = dict.pages[basePath];
  if (!page) throw new Error(`Missing page copy for ${locale} ${basePath}`);
  const vars = buildVars(dict);
  const times: Record<string, string> = {
    gamesDate: getGamesPayload().checked_at,
    codesDate: getCodesPayload().checked_at,
    badgesDate: getBadgesPayload().checked_at,
    passesDate: getPassesPayload().checked_at,
    factsDate: getCommunityFacts().checked_at,
  };

  const ctx: Ctx = { locale, vars, times, dict };
  const title = fillVars(page.meta.title, vars);
  const description = fillVars(page.meta.description, vars);
  const faq = page.blocks.find(
    (block): block is Extract<Block, { t: "faq" }> => block.t === "faq",
  );
  const list = itemListFor(basePath, page.meta.h1);

  return (
    <PageShell locale={locale} basePath={basePath} title={title} description={description}>
      {VIDEO_GAME_PAGES.has(basePath) ? <JsonLd data={videoGameJsonLd()} /> : null}
      {faq ? <JsonLd data={faqPageJsonLd(faqItems(faq, vars))} /> : null}
      {list ? <JsonLd data={list} /> : null}
      {page.blocks.map((block, index) => (
        <Fragment key={index}>{renderBlock(block, ctx, page.meta.h1)}</Fragment>
      ))}
    </PageShell>
  );
}
