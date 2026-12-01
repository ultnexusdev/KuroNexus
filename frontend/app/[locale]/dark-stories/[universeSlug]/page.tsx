import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/lib/i18n/navigation";
import { apiUrl, ApiError } from "@/lib/api/client";
import { fetchUniverseBySlug } from "@/lib/api/universes";
import { fetchWikiEntries } from "@/lib/api/wiki";
import { getBookSeries } from "@/lib/api/books";
import { bookSeriesSlugFor } from "@/lib/universes/book-series";
import { WHEEL_OF_TIME_ATLAS_PATH } from "@/lib/universes/wheel-of-time-atlas";
import type { WikiEntrySummary, WikiUniverse } from "@/lib/api/types";
import { ContentCard } from "@/components/ContentCard";
import { WikiSection } from "@/components/wiki/WikiSection";
import { CodexCard } from "@/components/kadim/CodexCard";
import {
  CornerFiligree,
  RunicMargin,
} from "@/components/kadim/CodexOrnaments";
import { WheelOfTimeAtlas } from "@/components/universes/WheelOfTimeAtlas";
import wheelStyles from "@/components/universes/WheelOfTime.module.css";
import { shareCard } from "@/lib/seo";
import styles from "./page.module.css";

async function getUniverse(slug: string): Promise<WikiUniverse | null> {
  try {
    return await fetchUniverseBySlug(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

async function getWikiEntries(slug: string): Promise<WikiEntrySummary[]> {
  try {
    return await fetchWikiEntries(slug);
  } catch {
    // Wiki listesi alınamazsa evren sayfası çökmez (kural 4 ruhu)
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; universeSlug: string }>;
}): Promise<Metadata> {
  const { locale, universeSlug } = await params;
  const universe = await getUniverse(universeSlug);
  const title = universe?.name ?? "KuroNexus";
  return {
    title,
    // Evren yoksa jenerik başlık kalır, kart üretilmez
    ...(universe
      ? shareCard({
          title,
          locale,
          path: `/dark-stories/${universeSlug}`,
          image: universeSlug === "zaman-carki"
            ? "/zaman-carki-atlasi/assets/westlands-hero.webp"
            : universe.coverImage ? apiUrl(universe.coverImage) : undefined,
        })
      : {}),
  };
}

export default async function UniverseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; universeSlug: string }>;
}) {
  const { locale, universeSlug } = await params;
  /*
   * Kitap serisi üçüncü çağrı olarak buraya girdi: "Kadim Dünyalar"daki
   * Zaman Çarkı ile kitap arşivindeki Zaman Çarkı aynı şey ve serinin bu
   * sayfada da görünmesi istendi. Eşleşme kuralı `lib/universes/book-series`
   * içinde (veri modelinde iki taraf arasında bağ yok, gerekçesi orada).
   * `getBookSeries` hata durumunda `null` döndüğü için ek try/catch gerekmiyor.
   */
  const [universe, wikiEntries, bookSeries] = await Promise.all([
    getUniverse(universeSlug),
    getWikiEntries(universeSlug),
    getBookSeries(bookSeriesSlugFor(universeSlug)),
  ]);
  if (!universe) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "stories" });
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
  });

  const title = universe.name.toLocaleUpperCase(locale);
  const hasAtlas = universeSlug === "zaman-carki";
  const hasBooks = bookSeries && bookSeries.books.length > 0;

  return (
    <div data-category="kadim-dunyalar" className={hasAtlas ? `${styles.wing} ${wheelStyles.world}` : styles.wing}>
      {hasAtlas ? (
        <header className={wheelStyles.hero}>
          <div className={wheelStyles.heroArtwork}>
            <Image
              src="/zaman-carki-atlasi/assets/westlands-hero.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className={wheelStyles.heroImage}
            />
          </div>
          <div className={wheelStyles.heroContent}>
            <Link href="/dark-stories" className={wheelStyles.back}>{t("backToList")}</Link>
            <h1 className={wheelStyles.title}>{universe.name}</h1>
            {universe.description && <p className={wheelStyles.description}>{universe.description}</p>}
            <nav className={wheelStyles.actions} aria-label={t("wheelOfTimeAtlas.pageNavigation")}>
              <a className={wheelStyles.primary} href="#wheel-of-time-atlas">{t("wheelOfTimeAtlas.explore")}</a>
              {hasBooks && <a className={wheelStyles.secondary} href="#wheel-of-time-books">{t("bookSeries")}</a>}
            </nav>
          </div>
        </header>
      ) : universe.coverImage ? (
        <header className={styles.hero}>
          <Image
            src={apiUrl(universe.coverImage)}
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.heroImg}
          />
          <div className={styles.heroOverlay} />
          <div className={styles.heroInner}>
            <Link href="/dark-stories" className={styles.back}>
              {t("backToList")}
            </Link>
            <span className={styles.eyebrow}>{t("wingAncient")}</span>
            <h1 className={styles.title}>{title}</h1>
            <span className={styles.rule}>
              <span className={styles.diamond}>❖</span>
            </span>
          </div>
        </header>
      ) : (
        <header className={`${styles.hero} ${styles.heroPlain}`}>
          <div className={styles.heroInner}>
            <Link href="/dark-stories" className={styles.back}>
              {t("backToList")}
            </Link>
            <span className={styles.eyebrow}>{t("wingAncient")}</span>
            <h1 className={styles.title}>{title}</h1>
            <span className={styles.rule}>
              <span className={styles.diamond}>❖</span>
            </span>
          </div>
        </header>
      )}

      {hasAtlas && (
        <section className={wheelStyles.atlas} aria-labelledby="wheel-of-time-atlas">
          <div className={wheelStyles.atlasHeading}>
            <div>
              <h2 id="wheel-of-time-atlas">{t("wheelOfTimeAtlas.title")}</h2>
              <p>{t("wheelOfTimeAtlas.guide")}</p>
            </div>
            <a className={wheelStyles.secondary} href={WHEEL_OF_TIME_ATLAS_PATH}
              target="_blank" rel="noopener noreferrer">
              {t("wheelOfTimeAtlas.openInNewTab")}
            </a>
          </div>
          <WheelOfTimeAtlas loading={t("wheelOfTimeAtlas.loading")} unavailable={t("wheelOfTimeAtlas.unavailable")} />
        </section>
      )}

      <section className={hasAtlas ? `${styles.codex} ${wheelStyles.library}` : styles.codex}>
        <RunicMargin side="left" />
        <RunicMargin side="right" />
        <CornerFiligree corner="tl" />
        <CornerFiligree corner="tr" />
        <CornerFiligree corner="bl" />
        <CornerFiligree corner="br" />

        {!hasAtlas && universe.description ? (
          <p className={styles.description}>{universe.description}</p>
        ) : null}

        {universe.stories.length === 0 ? (
          <p className={styles.empty}>{t("empty")}</p>
        ) : (
          <>
            <h2 className={styles.sectionLabel}>{t("volumes")}</h2>
            <ul className={styles.list}>
              {universe.stories.map((story) => (
                <li key={story.id}>
                  <ContentCard
                    href={`/dark-stories/${universeSlug}/${story.slug}`}
                    coverImage={story.coverImage}
                    title={story.title}
                    subtitle={story.excerpt}
                    dateTime={story.publishedAt}
                    dateLabel={
                      story.publishedAt
                        ? dateFormatter.format(new Date(story.publishedAt))
                        : null
                    }
                    variant="vertical"
                  />
                </li>
              ))}
            </ul>
          </>
        )}

        {/* Kitap serisi — kanadın kendi dokusuyla: CodexCard, altın ❖ işareti,
            Cinzel başlık. Kart kitap sayfasına açılıyor, yani tıklanan cildin
            mevcut künyesi görünüyor. */}
        {hasBooks ? (
          <>
            <h2 className={styles.sectionLabel} id={hasAtlas ? "wheel-of-time-books" : undefined}>{t("bookSeries")}</h2>
            <p className={styles.sectionNote}>
              {t("bookSeriesNote", { count: bookSeries.count })}{" "}
              <Link
                href={`/dark-stories/category/kitap/seri/${bookSeries.slug}`}
                className={styles.sectionLink}
              >
                {t("bookSeriesAll")}
              </Link>
            </p>
            <ul className={styles.list}>
              {bookSeries.books.map((book) => (
                <li key={book.id}>
                  <CodexCard
                    href={`/dark-stories/category/kitap/${book.slug}`}
                    coverImage={book.coverImage}
                    title={book.title}
                    subtitle={[
                      book.seriesIndex
                        ? t("bookVolume", { index: book.seriesIndex })
                        : null,
                      book.authors.join(", ") || null,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                    portrait
                  />
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <WikiSection universeSlug={universeSlug} entries={wikiEntries} />
      </section>
    </div>
  );
}
