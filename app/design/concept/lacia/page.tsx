import type { Metadata, Route } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Lacia",
};

export default function LaciaPage() {
	return (
		<article className="flex flex-col gap-8 py-12">
			<header className="flex flex-col gap-3 border-b-2 border-foreground pb-4">
				<div className="flex items-baseline justify-between gap-4">
					<Link
						href={
							"/design/concept" as Route
						}
						className="text-sm font-semibold text-accent hover:underline"
					>
						&larr; /concept
					</Link>
					<time className="text-xs text-foreground">
						29 November 2026
					</time>
				</div>
				<h1 className="text-2xl font-semibold">
					Yy&apos;s Lightweight System Skeleton
				</h1>
			</header>

			<p>
				The value of an object is determined by the form
				and function that humans give to it.
			</p>

			<section className="flex flex-col gap-3">
				<h2 className="border-b-2 border-foreground pb-1 text-lg font-semibold">
					Introduction
				</h2>
				<p>
					<strong className="text-accent">
						Lacia
					</strong>{" "}
					is a personal, documented recreation of
					Yy&apos;s old design of the same name,
					which originally served as the skeleton
					for his other creation.
				</p>
				<p>
					The old Lacia was written in{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						Go
					</code>
					, and I will try to rewrite it in{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						Rust
					</code>
					.
				</p>{" "}
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="border-b-2 border-foreground pb-1 text-lg font-semibold">
					Origin
				</h2>
				<p>
					I was a C developer, and working as a
					web developer forced me to interact with
					the browser through{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						JavaScript
					</code>
					. The problem was that I was a bit
					old-school, and the idea of{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						throw err
					</code>{" "}
					propagating an error up the call stack
					felt strange to me. Given my experience
					with other languages at the time,{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						Go
					</code>{" "}
					felt a bit like home. The idea of
					returning errors as values just made
					more sense to me. And let&apos;s just
					say that, to me, Go felt much faster
					than JavaScript while being less
					complicated than{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						Rust
					</code>
					.
				</p>
				<p>
					Frameworks are also a no-go for me,
					since they tend to be quite opinionated
					and can sometimes be hard to mix and
					match with other libraries without
					ending up with weird bindings.
				</p>
				<p>
					So, after the constraints and
					requirements were clear, I began
					researching and designing the skeleton
					of my project and ended up with{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						net/http
					</code>
					,{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						chi
					</code>
					, and{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						pgx
					</code>
					.
				</p>
				<p>
					<strong>Q?:</strong> Yes, I used a
					library for routing because, if I&apos;m
					not mistaken, the standard{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						net/http
					</code>{" "}
					library didn&apos;t have a built-in
					router back then. Some time later, Go
					added one, so I removed{" "}
					<code className="rounded bg-canvas px-1 py-0.5 font-mono text-sm">
						chi
					</code>{" "}
					altogether.
				</p>
				<p>
					I used this architecture for several
					years, and it felt fantastic. The
					performance satisfied my needs, with low
					resource usage while maintaining high
					throughput. Since this architecture is
					basically just the language&apos;s
					standard library and a database driver,
					it gave me much more control and allowed
					me to mix and match whatever tools I
					needed.
				</p>
				<p>
					The drawback is that it&apos;s kind of
					tiring to write, since you&apos;re
					basically building everything from
					scratch. But hey, for me, it was a price
					worth paying to have more control over
					what I was doing, so I didn&apos;t care.
				</p>{" "}
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="border-b-2 border-foreground pb-1 text-lg font-semibold">
					Mechanism
				</h2>
				<p>
					<strong>DISCLAIMER</strong>: Like I said
					in the beginning, this is just personal
					documentation, and web development
					wasn&apos;t exactly my strong suit. So,
					if you have a better perspective on it
					or ideas that could help improve it,
					simply reach out to me. I&apos;m happy
					to learn from you.
				</p>
				<h3 className="mt-2 font-mono font-semibold text-accent">
					&lt;BLACK MONOLITH&gt;
				</h3>
				<p>
					Ever heard that a monolith is bad and
					that you need to design a microservices
					architecture so your system can scale?
				</p>
				<p>
					In my opinion, most of the time, a
					monolith is more than enough. Rather
					than running multiple services built
					with resource-hungry languages or
					frameworks, why not just build one that
					achieves the same thing while consuming
					far fewer resources?
				</p>
				<p>
					I designed Lacia primarily as a
					monolith, but I kept it decoupled and
					stateless. So, if you want to deploy it
					as a cluster and distribute the load
					across multiple nodes, you can. But in
					many cases, that doesn&apos;t really
					matter. You may end up hitting the
					limits of your load balancer or other
					infrastructure before you actually need
					to scale Lacia itself.
				</p>
				<h3 className="mt-2 font-mono font-semibold text-accent">
					&lt;STANDALONE&gt;
				</h3>
				<p>
					Lacia has no external service
					dependencies other than the database
					itself. It is designed to keep running
					even if the database becomes temporarily
					unavailable. Instead of exiting, it will
					continue serving requests and attempt to
					re-establish database connections as
					needed. This avoids the annoyance of
					manually restarting a container just
					because Postgres was in a bad mood for a
					couple of seconds.
				</p>
				<h3 className="mt-2 font-mono font-semibold text-accent">
					&lt;MINIMALISTIC&gt;
				</h3>
				<p>
					At its core, Lacia uses Postgres as its
					sole source of truth. Additional
					components are avoided unless absolutely
					necessary, since they add operational
					complexity and can introduce data
					desynchronization or distributed race
					conditions.
				</p>
			</section>

			<section className="flex flex-col gap-3">
				<h2 className="border-b-2 border-foreground pb-1 text-lg font-semibold">
					Resources
				</h2>
				<ul className="list-inside list-disc space-y-1">
					<li>
						<a
							href="#"
							download
							className="font-semibold text-accent hover:underline"
						></a>
					</li>
				</ul>
			</section>
		</article>
	);
}
