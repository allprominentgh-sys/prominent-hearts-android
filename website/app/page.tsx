
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Menu,
  X,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Compass,
  UserRound,
  Bookmark,
  MapPin,
  Gift,
} from "lucide-react";

const navigation = [
  { label: "Discover", href: "/dashboard?tab=discover", icon: Compass },
  { label: "Likes", href: "/dashboard?tab=likes", icon: Heart },
  { label: "Messages", href: "/dashboard?tab=messages", icon: MessageCircle },
  { label: "My Profile", href: "/dashboard?tab=profile", icon: UserRound },
];

const intentions = [
  {
    number: "01",
    title: "Marriage",
    description: "Find someone ready for a committed marriage.",
  },
  {
    number: "02",
    title: "Contextual Marriage",
    description: "Explore marriage with clear, mutually agreed terms.",
  },
  {
    number: "03",
    title: "Long-term Relationship",
    description: "Build a meaningful long-term connection.",
  },
  {
    number: "04",
    title: "Get to Know Someone Intentionally",
    description: "Start with friendship and grow with purpose.",
  },
];

const profiles = [
  {
    name: "Abena",
    age: 28,
    occupation: "Entrepreneur",
    gender: "Woman",
    location: "Accra",
    intention: "Marriage-minded",
    bio: "Kindness, honesty, family and growing together matter to me. I hope to meet a thoughtful partner ready to build a lasting home.",
    interests: ["Family", "Faith", "Travel"],
    initials: "A",
    match: "96%",
    color: "from-rose-200 to-orange-100",
  },
  {
    name: "Daniel",
    age: 30,
    occupation: "Business Owner",
    gender: "Man",
    location: "Kumasi",
    intention: "Long-term relationship",
    bio: "I value honesty, laughter and meaningful conversations. Looking for someone with shared values and a positive outlook.",
    interests: ["Business", "Travel", "Family"],
    initials: "D",
    match: "92%",
    color: "from-sky-100 to-indigo-100",
  },
  {
    name: "Akosua",
    age: 26,
    occupation: "Teacher",
    gender: "Woman",
    location: "Tema",
    intention: "Marriage-minded",
    bio: "I appreciate kindness, mutual respect and a peaceful home. Hoping to meet someone intentional about the future.",
    interests: ["Reading", "Faith", "Music"],
    initials: "A",
    match: "94%",
    color: "from-purple-100 to-pink-100",
  },
  {
    name: "Michael",
    age: 32,
    occupation: "Engineer",
    gender: "Man",
    location: "Accra",
    intention: "Marriage-minded",
    bio: "Family-oriented, thoughtful and ambitious. I believe strong relationships grow through friendship and understanding.",
    interests: ["Technology", "Fitness", "Travel"],
    initials: "M",
    match: "90%",
    color: "from-amber-100 to-rose-100",
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [likedProfiles, setLikedProfiles] = useState<string[]>([]);
  const [savedProfiles, setSavedProfiles] = useState<string[]>([]);

  function toggleLike(name: string) {
    setLikedProfiles((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  }

  function toggleSave(name: string) {
    setSavedProfiles((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fff8fa] pb-28 text-[#30202a]">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-rose-100 bg-white">
        <div className="mx-auto flex h-[60px] w-full max-w-7xl items-center justify-between gap-1 px-1.5 min-[360px]:h-[68px] min-[360px]:gap-2 min-[360px]:px-3 sm:h-[88px] sm:px-6">

          <Link href="/" className="flex min-w-0 flex-1 items-center gap-1.5 min-[360px]:gap-2 sm:flex-initial sm:gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl min-[360px]:h-10 min-[360px]:w-10 bg-gradient-to-br from-rose-600 to-pink-500 text-white sm:h-12 sm:w-12">
              <Heart size={27} fill="currentColor" />
            </div>

            <div className="min-w-0">
              <div className="whitespace-nowrap font-serif text-[13px] font-bold leading-tight tracking-tight min-[360px]:text-[17px] sm:text-2xl">
                Prominent Hearts
              </div>
              <div className="mt-1 hidden whitespace-nowrap text-[8px] font-bold tracking-[2px] text-rose-500 min-[360px]:block sm:text-xs sm:tracking-[3px]">
                MEET WITH PURPOSE
              </div>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-0.5 min-[360px]:gap-1 sm:gap-3">
            <Link
              href="/login"
              className="flex min-h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-rose-600 px-2 py-1.5 text-[10px] font-bold leading-none text-white transition hover:bg-rose-700 min-[360px]:min-h-10 min-[360px]:px-3 min-[360px]:py-2 min-[360px]:text-xs sm:min-h-11 sm:px-7 sm:text-sm"
            >
              Join free
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg p-0 text-slate-800 hover:bg-rose-50 min-[360px]:h-10 min-[360px]:w-10"
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* HAMBURGER DROPDOWN */}
        {menuOpen && (
          <>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/20"
            />

            <div className="absolute right-3 top-[70px] z-50 w-72 overflow-hidden rounded-2xl border border-rose-100 bg-white p-3 shadow-2xl sm:right-5 sm:top-[82px]">
              <div className="border-b border-rose-100 px-4 py-3">
                <p className="font-bold">Prominent Hearts</p>
                <p className="text-xs text-gray-500">
                  Meaningful connections begin here
                </p>
              </div>

              {navigation.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-4 rounded-xl px-4 py-4 font-semibold text-slate-800 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Icon size={21} />
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-2 border-t border-rose-100 pt-2">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 font-bold text-rose-600 hover:bg-rose-50"
                >
                  Sign in / Join free
                </Link>
              </div>
            </div>
          </>
        )}
      </header>

      {/* HERO */}
      <section className="px-3 pt-6 sm:px-6 sm:pt-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-[#651c3c] via-[#923456] to-[#c65377] px-6 py-8 text-white shadow-xl shadow-rose-200/50 sm:rounded-[2.5rem] sm:px-12 sm:py-14 lg:px-16 lg:py-16">

          <div className="pointer-events-none absolute -right-16 -top-24 h-96 w-96 rounded-full border-[70px] border-white/5" />

          <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-white/5 blur-2xl" />

          <div className="relative max-w-3xl">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-3 text-xs font-semibold sm:gap-3 sm:px-4 sm:text-sm">
              <Sparkles size={18} className="shrink-0" />
              <span>A better way to find your person</span>
            </div>

            <h1 className="mt-7 max-w-full font-serif text-[clamp(2rem,8.2vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.035em] sm:mt-10 sm:text-6xl sm:leading-[1.12] sm:tracking-tight lg:text-7xl">
              Love with intention.
              <span className="mt-2 block text-rose-200">
                Build a lifetime.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-rose-50 sm:mt-8 sm:text-xl sm:leading-9">
              A community for adults who value meaningful connection,
              shared values and the possibility of marriage. Less noise.
              More purpose.
            </p>

            {/* CREATE PROFILE BUTTON */}
            <Link
              href="/login"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                minHeight: "62px",
                width: "min(100%, 260px)",
                maxWidth: "100%",
                minWidth: 0,
                padding: "17px 28px",
                marginTop: "28px",
                borderRadius: "9999px",
                backgroundColor: "#ffffff",
                color: "#9f1239",
                fontSize: "17px",
                fontWeight: 800,
                lineHeight: 1.4,
                textDecoration: "none",
                position: "relative",
                zIndex: 5,
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ color: "#9f1239", display: "inline-block" }}>
                Create your profile
              </span>
              <ArrowRight size={22} color="#9f1239" />
            </Link>
          </div>

          {/* THREE HERO VALUES */}
          <div className="relative mt-9 grid grid-cols-3 gap-2 border-t border-white/20 pt-7 sm:mt-14 sm:gap-5 sm:pt-10">
            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur sm:rounded-3xl sm:p-6">
              <p className="text-xs text-rose-100 sm:text-base">Purpose</p>
              <p className="mt-2 text-sm font-bold sm:text-xl">
                Marriage first
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur sm:rounded-3xl sm:p-6">
              <p className="text-xs text-rose-100 sm:text-base">People</p>
              <p className="mt-2 text-sm font-bold sm:text-xl">
                Values-led
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-3 backdrop-blur sm:rounded-3xl sm:p-6">
              <p className="text-xs text-rose-100 sm:text-base">Safety</p>
              <p className="mt-2 text-sm font-bold sm:text-xl">
                Respect always
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THOUGHTFUL CONNECTIONS */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 sm:pt-16">
        <p className="text-xs font-bold tracking-[3px] text-rose-500 sm:text-sm sm:tracking-[4px]">
          THOUGHTFUL CONNECTIONS
        </p>

        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
          Meet people with purpose
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-gray-500">
          Discover people who share your relationship intentions,
          values and hopes for the future.
        </p>
      </section>

      {/* RELATIONSHIP INTENTIONS */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {intentions.map((item) => (
            <Link
              key={item.number}
              href="/login"
              className="rounded-3xl border border-rose-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-sm font-bold text-rose-400">
                {item.number}
              </span>

              <h3 className="mt-4 font-serif text-xl font-bold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                {item.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-rose-600">
                Explore
                <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SUGGESTED PROFILES */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-sm font-bold tracking-[3px] text-rose-500">
              DISCOVER
            </p>

            <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
              Suggested profiles
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {profiles.map((profile) => {
              const liked = likedProfiles.includes(profile.name);
              const saved = savedProfiles.includes(profile.name);

              return (
                <article
                  key={profile.name}
                  className="overflow-hidden rounded-[2rem] border border-rose-100 bg-white shadow-sm"
                >
                  <div className={`relative flex h-64 items-center justify-center bg-gradient-to-br ${profile.color}`}>
                    <div className="flex h-36 w-36 items-center justify-center rounded-full border-[7px] border-white/80 bg-white/70 font-serif text-6xl text-slate-700">
                      {profile.initials}
                    </div>

                    <div className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-bold text-rose-600 shadow-sm">
                      <Sparkles size={14} className="mr-1 inline" />
                      {profile.match} match
                    </div>

                    <div className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
                      ● Online
                    </div>

                    <button
                      type="button"
                      aria-label="Save profile"
                      onClick={() => toggleSave(profile.name)}
                      className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-600 shadow-md"
                    >
                      <Bookmark
                        size={21}
                        fill={saved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-serif text-3xl font-bold">
                        {profile.name}, {profile.age}
                      </h3>

                      <span className="rounded-full bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600">
                        {profile.intention}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-gray-500">
                      {profile.occupation} · {profile.gender}
                    </p>

                    <p className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                      <MapPin size={17} />
                      {profile.location}
                    </p>

                    <p className="mt-5 leading-7 text-slate-600">
                      {profile.bio}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {profile.interests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-full bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 grid grid-cols-3 gap-2 border-t border-gray-100 pt-5">
                      <button
                        type="button"
                        onClick={() => toggleLike(profile.name)}
                        className={`flex flex-col items-center gap-2 rounded-xl py-3 text-sm font-semibold ${
                          liked
                            ? "bg-rose-50 text-rose-600"
                            : "text-slate-500 hover:bg-rose-50"
                        }`}
                      >
                        <Heart
                          size={22}
                          fill={liked ? "currentColor" : "none"}
                        />
                        {liked ? "Liked" : "Like"}
                      </button>

                      <Link
                        href="/login"
                        className="flex flex-col items-center gap-2 rounded-xl py-3 text-sm font-semibold text-slate-500 hover:bg-rose-50"
                      >
                        <Gift size={22} />
                        Gift
                      </Link>

                      <Link
                        href="/login"
                        className="flex flex-col items-center gap-2 rounded-xl py-3 text-sm font-semibold text-slate-500 hover:bg-rose-50"
                      >
                        <MessageCircle size={22} />
                        Chat
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-gray-400">
            These are demonstration profiles and sample data, not registered members.
          </p>
        </div>
      </section>

      {/* SAFETY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-[2rem] border border-rose-100 bg-[#fff0f4] px-7 py-12 text-center sm:px-14">
          <ShieldCheck className="mx-auto text-rose-500" size={38} />

          <h2 className="mt-5 font-serif text-3xl font-bold sm:text-4xl">
            Meaningful connections begin with respect.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
            Prominent Hearts is a community for adults aged 18 and above
            who want honest conversations, shared values and purposeful
            relationships.
          </p>

          <Link
            href="/login"
            aria-label="Join Prominent Hearts and create your account"
            className="mt-8 flex min-h-14 w-full max-w-md items-center justify-center gap-3 self-center rounded-full bg-rose-600 px-6 py-4 text-center font-bold text-white shadow-sm transition hover:bg-rose-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600 sm:mx-auto sm:w-auto sm:px-8"
            style={{ color: "#ffffff", WebkitTextFillColor: "#ffffff" }}
          >
            <span>Join Prominent Hearts</span>
            <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-rose-100 bg-white px-4 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <Link href="/" className="flex items-center gap-2 font-serif text-xl font-bold">
            <Heart size={22} fill="currentColor" className="text-rose-500" />
            Prominent Hearts
          </Link>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-500">
            <Link href="/terms">Terms of Use</Link>
            <Link href="/marriage-agreement">Marriage Agreement</Link>
            <Link href="/login">Login</Link>
          </div>

          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} All Prominent Ghana Limited.
          </p>
        </div>
      </footer>

      {/* FLOATING BOTTOM NAVIGATION */}
      <nav
        aria-label="Main member navigation"
        className="mobile-bottom-nav fixed bottom-0 left-0 right-0 z-[100] border-t border-rose-100 bg-white/95 shadow-[0_-5px_25px_rgba(80,20,40,0.08)] backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-xl grid-cols-4 px-1 py-1 sm:px-2 sm:py-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-slate-500 sm:min-h-14 sm:gap-1 sm:py-2 transition hover:bg-rose-50 hover:text-rose-600"
              >
                <Icon size={21} strokeWidth={2} className="sm:h-6 sm:w-6" />
                <span className="text-[10px] font-semibold leading-tight sm:text-xs">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </main>
  );
}
