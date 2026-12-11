import { ArrowDownIcon, ArrowUpIcon, ArrowUpRightIcon, MapPinIcon } from "@heroicons/react/24/outline";
import type { NextPage } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

import schedule from "./schedule.json";
import styles from "./ICPC-NEF-2026.module.scss";

const eventPath = "/ICPC-NEF-2026";
const languages = {
    en: { code: "en", label: "EN", name: "English", href: eventPath, siteLocale: "kz" },
    kz: { code: "kk", label: "ҚАЗ", name: "Қазақша", href: `${eventPath}/kz`, siteLocale: "kz" },
    ru: { code: "ru", label: "РУС", name: "Русский", href: eventPath, siteLocale: "ru" },
};
const locales = ["en", "kz", "ru"] as const;
type Locale = typeof locales[number];
type Venue = keyof typeof schedule.venues;
type ScheduleItem = Record<Locale, string> & {
    start: string;
    end: string;
    venue: Venue;
    required?: boolean;
    isFinal?: boolean;
};
type ScheduleDay = Record<Locale, { label: string; weekday: string }> & {
    date: string;
    items: ScheduleItem[];
};

const days = schedule.days as ScheduleDay[];
const artwork = "/images/events/ICPC-NEF-2026";
const partners = [
    { file: "icpc-foundation", name: "ICPC Foundation", width: 320 },
    { file: "jetbrains", name: "JetBrains", width: 388 },
    { file: "huawei", name: "Huawei", width: 320 },
    { file: "yandex", name: "Yandex", width: 320 },
    { file: "kaspi", name: "Kaspi.kz", width: 388 },
    { file: "revolut", name: "Revolut", width: 320 },
    { file: "astana-hub", name: "Astana Hub", width: 350 },
    { file: "higgsfield", name: "Higgsfield", width: 321 },
    { file: "cpfed", name: "CPFED", width: 320 },
    { file: "kaznu", name: "Al-Farabi Kazakh National University", width: 320 },
];

const ICPCNEF2026: NextPage & { noLayout?: boolean } = () => {
    const router = useRouter();
    const locale: Locale = router.pathname === languages.kz.href
        ? "kz"
        : router.locale === "ru" ? "ru" : "en";
    const copy = schedule.copy[locale];

    return (
        <>
            <Head>
                <title>{copy.metaTitle}</title>
                <meta name="description" content={copy.metaDescription} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="theme-color" content="#ffffff" />
            </Head>
            <main id="top" className={styles.page} lang={languages[locale].code}>
                <a className={styles.skipLink} href="#schedule">{copy.skipLink}</a>

                <header className={styles.hero}>
                    <div className={styles.container}>
                        <div className={styles.topbar}>
                            <p className={styles.city}>{copy.city}</p>
                            <nav className={styles.languageSwitch} aria-label={copy.language}>
                                {locales.map((language) => (
                                    <Link
                                        key={language}
                                        href={languages[language].href}
                                        locale={languages[language].siteLocale}
                                        hrefLang={languages[language].code}
                                        lang={languages[language].code}
                                        aria-label={languages[language].name}
                                        aria-current={language === locale ? "page" : undefined}
                                    >
                                        {languages[language].label}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                        <div className={styles.brand}>
                            <h1 lang="en">
                                <Image
                                    src={`${artwork}/icpc-lockup.svg`}
                                    alt="The 2026 ICPC Northern Eurasia Finals"
                                    width={1104}
                                    height={168}
                                    className={styles.lockup}
                                    priority
                                />
                            </h1>
                            <div className={styles.siteLine} lang="en">
                                <span className={styles.rule} aria-hidden="true" />
                                <p><strong>Almaty Site</strong> <span>{"//"}</span> 2026–2027</p>
                                <span className={styles.skyline} aria-hidden="true">
                                    <span className={styles.rule} />
                                    <Image src={`${artwork}/almaty-skyline.svg`} alt="" width={591} height={331} />
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.backdrop} aria-hidden="true" />
                </header>

                <section id="schedule" tabIndex={-1} className={`${styles.container} ${styles.schedule}`} aria-labelledby="schedule-title">
                    <div className={styles.sectionHeader}>
                        <div>
                            <h2 id="schedule-title">{copy.schedule}</h2>
                            <p className={styles.timeZone}>{copy.timeZone}</p>
                        </div>
                        <nav className={styles.dayLinks} aria-label={copy.dayNavigation}>
                            {days.map((day) => (
                                <a key={day.date} href={`#day-${day.date}`}>
                                    {day[locale].label}<ArrowDownIcon aria-hidden="true" />
                                </a>
                            ))}
                        </nav>
                    </div>

                    <aside className={styles.checkIn}>
                        <p>{copy.checkIn}</p>
                        <p id="attendance-note"><span className={styles.requiredMark} aria-hidden="true">*</span> {copy.required}</p>
                    </aside>

                    <div className={styles.days}>
                        {days.map((day) => {
                            const dayId = `day-${day.date}`;
                            return (
                                <article key={day.date} id={dayId} className={styles.day} aria-labelledby={`${dayId}-title`}>
                                    <header className={styles.dayHeader}>
                                        <h3 id={`${dayId}-title`}>
                                            <time dateTime={day.date}>{day[locale].label}</time>
                                        </h3>
                                        <p>{day[locale].weekday}</p>
                                    </header>
                                    <ol className={styles.timeline} role="list">
                                        {day.items.map((item) => (
                                            <li key={`${item.start}-${item.end}`} className={styles.timelineItem} data-final={item.isFinal}>
                                                <span className={styles.time}>
                                                    <time dateTime={`${day.date}T${item.start}:00+05:00`}>{item.start}</time>
                                                    {"–"}
                                                    <time dateTime={`${day.date}T${item.end}:00+05:00`}>{item.end}</time>
                                                </span>
                                                <div className={styles.itemBody}>
                                                    <h4 aria-describedby={item.required ? "attendance-note" : undefined}>
                                                        {item[locale]}
                                                        {item.required && <span className={styles.requiredMark} aria-hidden="true"> *</span>}
                                                    </h4>
                                                    <a href={`#venue-${item.venue}`} className={styles.location}>
                                                        {schedule.venues[item.venue][locale].name}
                                                    </a>
                                                </div>
                                            </li>
                                        ))}
                                    </ol>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section className={`${styles.container} ${styles.venues}`} aria-labelledby="venues-title">
                    <h2 id="venues-title">{copy.venues}</h2>
                    <ul className={styles.venueList} role="list">
                        {Object.entries(schedule.venues).map(([venueId, venue]) => (
                            <li key={venueId} id={`venue-${venueId}`}>
                                <MapPinIcon aria-hidden="true" />
                                <div>
                                    <h3>{venue[locale].name}</h3>
                                    <p>{venue[locale].address}</p>
                                    <a href={venue.url} aria-label={`${copy.map} — ${venue[locale].name}`}>
                                        {copy.map}<ArrowUpRightIcon aria-hidden="true" />
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className={styles.partnerSection} aria-labelledby="partners-title">
                    <div className={styles.container}>
                        <h2 id="partners-title">{copy.partners}</h2>
                        <ul className={styles.partners} role="list">
                            {partners.map(({ file, name, width }) => (
                                <li key={file}>
                                    <Image src={`${artwork}/partners/${file}.svg`} alt={name} width={width} height={320} />
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <footer className={`${styles.container} ${styles.footer}`}>
                    <a href={schedule.source}>{copy.source}<ArrowUpRightIcon aria-hidden="true" /></a>
                    <a href="#top">{copy.backToTop}<ArrowUpIcon aria-hidden="true" /></a>
                </footer>
            </main>
        </>
    );
};

ICPCNEF2026.noLayout = true;

export default ICPCNEF2026;
