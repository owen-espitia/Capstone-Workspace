import Image from "next/image";
import Link from "next/link";
import SideBanners from "./components/SideBanners";

const PIPELINE = [
  {
    step: "01",
    title: "Detect",
    body: "A zero-shot object detector (GroundingDINO) finds each garment in your photo (shirt, jacket, pants) from a plain-language prompt, so no per-item labeling is needed.",
  },
  {
    step: "02",
    title: "Segment",
    body: "A lightweight student UNet, distilled from Meta's Segment Anything Model (SAM), cuts the garment away from the background and agrees with SAM on roughly 98% of pixels (mIoU) at a fraction of the cost. SAM itself is available when maximum precision matters.",
  },
  {
    step: "03",
    title: "Embed",
    body: "The isolated garment is passed through FashionCLIP, which turns it into a 512-number vector describing its color, cut, texture and style the way a stylist would see it.",
  },
  {
    step: "04",
    title: "Match",
    body: "That vector is compared against the catalog in PostgreSQL with pgvector using cosine similarity, and the closest items come back ranked, so similar clothing is found by look rather than by keyword.",
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col bg-paper">
      <SideBanners />
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col gap-16 px-8 py-16">
        <Image
          className="border border-ink"
          src="/weg.jpg"
          alt="SockCheck.ai"
          width={1000}
          height={100}
          priority
        />

        <section className="flex max-w-2xl flex-col gap-6">
          <p className="eyebrow text-brand">Outfit inspiration, on demand</p>
          <h1 className="text-6xl">
            Welcome to <span className="bg-accent px-2">SockCheck.ai</span>
          </h1>
          <p className="text-lg leading-8">
            SockCheck.ai turns a single photo of something you own, or
            something you saw and liked, into a ranked list of clothing that
            looks like it. Upload a picture, and the system finds the
            garments in it and searches a large catalog for the closest
            visual matches.
          </p>
          <div>
            <Link href="/upload" className="btn btn-primary">
              Upload an image
            </Link>
          </div>
        </section>

        <section className="flex max-w-2xl flex-col gap-5">
          <p className="eyebrow text-brand">Purpose</p>
          <h2 className="text-4xl">Why this exists</h2>
          <p className="text-lg leading-8">
            Finding clothes that go with what you already have is harder than
            it should be. Online stores are organized by category, size and
            keyword, but style does not live in keywords. &ldquo;Navy
            blazer&rdquo; covers thousands of items that look nothing alike,
            and the thing you actually want to say, &ldquo;something like
            this, but for me,&rdquo; has no search box.
          </p>
          <p className="text-lg leading-8">
            The purpose of this project is to make that sentence searchable.
            Instead of asking people to describe a garment in words, SockCheck
            lets them show it. Visual similarity does the work that tags and
            filters cannot, which helps in three everyday situations:
          </p>
          <ul className="flex flex-col gap-3 text-lg leading-8">
            <li className="border-l-2 border-brand pl-4">
              <strong>Building outfits.</strong> Start from one piece in your
              wardrobe and discover items that pair with it, drawing on a
              library of real clothing combinations.
            </li>
            <li className="border-l-2 border-brand pl-4">
              <strong>Recreating a look.</strong> Photograph an outfit you
              admire and find comparable pieces without needing to know brand
              names or product terms.
            </li>
            <li className="border-l-2 border-brand pl-4">
              <strong>Shopping with intent.</strong> Reduce scrolling and
              impulse buying by searching from something you already know you
              like.
            </li>
          </ul>
          <p className="text-lg leading-8">
            It is also a working demonstration of a modern computer-vision
            stack end to end: detection, segmentation, learned embeddings and
            vector search, assembled into one product that a non-technical
            person can use in a few seconds.
          </p>
        </section>

        <section className="flex flex-col gap-6">
          <p className="eyebrow text-brand">How it works</p>
          <h2 className="text-4xl">From photo to matches in four steps</h2>
          <p className="max-w-2xl text-lg leading-8">
            Real photos are messy: cluttered rooms, odd lighting, people
            standing in front of furniture. Each stage of the pipeline exists
            to remove that noise so that the final comparison is about the
            clothing and nothing else.
          </p>
          <ol className="grid gap-px border border-ink bg-ink sm:grid-cols-2">
            {PIPELINE.map((s) => (
              <li key={s.step} className="flex flex-col gap-3 bg-paper p-6">
                <span className="eyebrow text-brand">Step {s.step}</span>
                <h3 className="text-2xl">{s.title}</h3>
                <p className="leading-7">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex max-w-2xl flex-col gap-5">
          <p className="eyebrow text-brand">Design goals</p>
          <h2 className="text-4xl">What we optimized for</h2>
          <p className="text-lg leading-8">
            <strong>Accuracy where it counts.</strong> Cropping to the garment
            before embedding keeps backgrounds, furniture and skin from
            polluting the search, which is the difference between matching a
            jacket and matching a bedroom.
          </p>
          <p className="text-lg leading-8">
            <strong>Speed you can use.</strong> Distilling SAM into a small
            student network keeps segmentation fast enough for an interactive
            demo, while vector search in Postgres keeps retrieval quick as the
            catalog grows.
          </p>
          <p className="text-lg leading-8">
            <strong>Simplicity for the person using it.</strong> No sizing
            charts, no category menus, no tagging. One photo in, ranked
            results out.
          </p>
        </section>

        <section className="flex max-w-2xl flex-col gap-5 border-t border-ink pt-10">
          <h2 className="text-4xl">Try it</h2>
          <p className="text-lg leading-8">
            Navigate to <i>Upload Image</i> to demo the project. Create an
            account to keep your searches in <i>My Wardrobe</i>.
          </p>
          <div className="flex gap-3">
            <Link href="/upload" className="btn btn-primary">
              Upload an image
            </Link>
            <Link href="/register" className="btn btn-ghost">
              Create account
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
