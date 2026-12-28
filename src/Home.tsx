import destinations from "../destinations.json";
import "./home.css";

type FanficGroup = {
  id: keyof typeof destinations.fanficGroups;
  title: string;
  sub: string;
};

type FanficSection = {
  title: string;
  groups: FanficGroup[];
};

const FANFIC_SECTIONS: FanficSection[] = [
  {
    title: "Rak Fanfic Caitlyn/Vi (AO3)",
    groups: [
      {
        id: "caivi",
        title: "Caitlyn/Vi",
        sub: "439 fanfic populer · minimal 5 chapter · 4 rak",
      },
    ],
  },
  {
    title: "Rak Fanfic HomuMado (FanFiction.net)",
    groups: [
      {
        id: "homumado",
        title: "HomuMado",
        sub: "48 fanfic populer · Madoka Magica",
      },
    ],
  },
  {
    title: "Rak Fanfic ShizNat (FanFiction.net)",
    groups: [
      {
        id: "shiznat",
        title: "ShizNat",
        sub: "68 fanfic · Mai-HiME",
      },
    ],
  },
  {
    title: "Rak Fanfic Saki (FanFiction.net)",
    groups: [
      {
        id: "saki",
        title: "Saki",
        sub: "37 fanfic yuri/GL · 14 pairing",
      },
    ],
  },
  {
    title: "Rak Fanfic Keqing × Ganyu (AO3)",
    groups: [
      {
        id: "keqing-ganyu",
        title: "Keqing × Ganyu",
        sub: "53 fanfic populer · minimal 3 chapter",
      },
    ],
  },
  {
    title: "Rak Fanfic Ei × Yae Miko (AO3)",
    groups: [
      {
        id: "ei-yae-miko",
        title: "Ei × Yae Miko",
        sub: "71 fanfic populer · pairing GL/yuri",
      },
    ],
  },
  {
    title: "Pairing GL",
    groups: [
      { id: "nanoha-fate", title: "Nanoha × Fate", sub: "126 fanfic yuri/GL" },
      { id: "kotori-umi", title: "Kotori × Umi", sub: "78 fanfic yuri/GL" },
      { id: "maki-nico", title: "Maki × Nico", sub: "86 fanfic yuri/GL" },
      { id: "yang-blake", title: "Yang × Blake", sub: "39 fanfic yuri/GL" },
      { id: "catra-adora", title: "Catra × Adora", sub: "90 fanfic yuri/GL" },
      { id: "korra-asami", title: "Korra × Asami", sub: "103 fanfic yuri/GL" },
      {
        id: "bubblegum-marceline",
        title: "Bubblegum × Marceline",
        sub: "56 fanfic yuri/GL",
      },
    ],
  },
];

const FANFIC_GROUPS = FANFIC_SECTIONS.flatMap((section) => section.groups);
const FANFIC_GROUP_COUNT = FANFIC_GROUPS.length;

function fmtNum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function ShelfLink({
  href,
  label,
  sub,
  tone,
}: {
  href: string;
  label: string;
  sub: string;
  tone: "teal" | "coral";
}) {
  return (
    <a className="bk-toc-item" href={href}>
      <span className={`bk-tocn ${tone}`}>{label}</span>
      <small>{sub}</small>
    </a>
  );
}

export default function Home() {
  return (
    <div className="bk-page">
      <div className="bk-root">
        <header className="bk-banner">
          <span className="bk-kicker">PUSTAKA PRIBADI</span>
          <h1 className="bk-title">Arsip Saya</h1>
          <p className="bk-sub">
            Dua koleksi: katalog novel 52shuku GL dan kelompok fanfic GL. Pilih
            rak berwarna di bawah untuk membuka daftar lengkapnya.
          </p>
        </header>

        <div className="bk-stats">
          <div className="bk-stat">
            <b>2</b>
            <small>koleksi</small>
          </div>
          <div className="bk-stat">
            <b>{fmtNum(10225)}</b>
            <small>novel GL</small>
          </div>
          <div className="bk-stat">
            <b>23</b>
            <small>rak 52shuku</small>
          </div>
          <div className="bk-stat">
            <b>{FANFIC_GROUP_COUNT}</b>
            <small>rak fanfic</small>
          </div>
        </div>

        <p className="bk-range">
          Katalog novel 22 Okt 2015 – 22 Des 2026 · fanfic dari AO3 dan
          FanFiction.net
        </p>

        <section aria-labelledby="sec-52shuku">
          <div className="bk-sect">
            <span id="sec-52shuku">52shuku GL</span>
            <i />
          </div>
          <p className="bk-lead">
            Katalog novel GL 52shuku · 10.225 novel · 23 rak
          </p>
          <div className="bk-toc">
            <ShelfLink
              href={destinations.collections["52shuku"]}
              label="Rak Novel GL"
              sub="Beranda katalog · 10.225 novel · 23 rak"
              tone="teal"
            />
          </div>
        </section>

        <section aria-labelledby="sec-fanfic">
          <div className="bk-sect">
            <span id="sec-fanfic">Fanfic GL</span>
            <i />
          </div>
          <p className="bk-lead">
            Kelompok fanfic GL. Setiap rak membuka halaman dalam yang berwarna.
          </p>

          {FANFIC_SECTIONS.map((section) => (
            <div key={section.title} className="bk-group">
              <h2 className="bk-group-title">{section.title}</h2>
              <div className="bk-toc">
                {section.groups.map((group) => {
                  const tone =
                    FANFIC_GROUPS.findIndex((item) => item.id === group.id) % 2 === 0
                      ? "teal"
                      : "coral";
                  return (
                    <ShelfLink
                      key={group.id}
                      href={destinations.fanficGroups[group.id]}
                      label={group.title}
                      sub={group.sub}
                      tone={tone}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        <div className="bk-help">
          <b>Cara pakai:</b> buka salah satu koleksi. Katalog 52shuku masuk ke
          beranda novel, lalu pilih rak. Kelompok fanfic masuk langsung ke
          halaman rak pairing yang dipilih.
        </div>

        <footer className="bk-credit">
          <div>Daftar pustaka utama · dua koleksi terpisah</div>
          <div className="bk-note">
            Tautan koleksi diatur di <code>destinations.json</code>. Katalog
            52shuku GL membuka baihe-book. Kelompok fanfic membuka halaman dalam
            di fanfic-book.
          </div>
        </footer>

        <footer className="library-footer">
          <div className="library-footer-kicker">Daftar pustaka kita</div>
          <nav className="library-footer-nav" aria-label="Tautan daftar pustaka">
            <span className="library-footer-current" aria-current="page">
              Daftar pustaka
            </span>
            <span className="library-footer-sep" aria-hidden="true">
              ·
            </span>
            <a href={destinations.collections.fanfic}>Fanfic book</a>
            <span className="library-footer-sep" aria-hidden="true">
              ·
            </span>
            <a href={destinations.collections["52shuku"]}>Baihe book</a>
          </nav>
        </footer>
      </div>
    </div>
  );
}
