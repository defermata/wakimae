import Image from "next/image";
import Link from "next/link";

type Service = {
	label: string;
	color: string;
};

const services: Service[] = [
	{ label: "3D Design", color: "#e8d9c0" },
	{ label: "Electrical & Electronic", color: "#d9e2c8" },
	{ label: "Programming", color: "#d6dbe8" },
	{ label: "Networking", color: "#e2d5e8" },
];

const serviceBox = "block border-2 border-foreground px-6 py-4 text-center";

export default function Home() {
	return (
		<div className="flex flex-col gap-8 py-12">
			<div className="flex justify-center">
				<Image
					src="/kanae.webp"
					alt="Illustration of Kanae"
					width={1440}
					height={669}
					preload
					sizes="(min-width: 768px) 71vw, 95vw"
					style={{ width: "95%", height: "auto" }}
					className="border-2 border-foreground"
				/>
			</div>

			<div className="text-center">
				<h1 className="text-2xl font-semibold">
					Need Something From{" "}
					<span className="text-accent">
						Wakimae
					</span>
					{"?"}
				</h1>
			</div>

			<ul className="flex flex-wrap items-center justify-center gap-4">
				{services.map(({ label, color }) => (
					<li key={label}>
						<div
							style={{
								backgroundColor:
									color,
							}}
							className={`${serviceBox} transition hover:brightness-90`}
						>
							{label}
						</div>
					</li>
				))}
			</ul>

			<div className="text-center text-sm">
				<span className="text-warning">*</span>for
				contact details, see{" "}
				<Link
					href="/profile"
					className="text-accent hover:underline"
				>
					/profile
				</Link>
			</div>

			<div>
				<h2 className="text-xl font-semibold">Guide</h2>
				<ul className="mt-2 list-disc space-y-1 pl-5">
					<li>
						This site is text-based: kept as
						light as possible.
					</li>
					<li>
						Responsiveness is poor, since
						it&apos;s optimized for portrait
						tablets (even then, it still
						breaks).
					</li>
					<li>
						Any clickable path will always
						look like this{" "}
						<span className="text-accent">
							/click-me
						</span>
						.
					</li>
				</ul>
			</div>

			<div>
				<h2 className="text-xl font-semibold">
					What does{" "}
					<span className="text-accent">
						Wakimae
					</span>{" "}
					do?
				</h2>
				<p className="mt-2">
					I&apos;m open to custom requests. Most
					days, I work with low-voltage
					electronics, from phones and computers
					to microcontrollers like Arduino, ESP32,
					and the Raspberry Pi Pico series.
				</p>
				<p className="mt-4">
					In my spare time, I write code, mainly
					in Rust and C. If you need a website
					built or want help with a technical
					problem in another language, just hit me
					up.
				</p>
				<p className="mt-4">
					Recently, I took an interest in CAD and
					started creating a few functional 3D
					models. Feel free to visit{" "}
					<Link
						href="/design"
						className="text-accent hover:underline"
					>
						/design
					</Link>
					{"."}
				</p>
			</div>

			<div>
				<h2 className="text-xl font-semibold">
					So what&apos;s the limitation?
				</h2>
				<p className="mt-2">
					There are no strict limits on what you
					can ask for. Just tell me your problem,
					and I&apos;ll adjust based on scale and
					budget. My only rule is simple: if the
					end product will be used to{" "}
					<span className="text-warning">
						HURT OTHERS
					</span>
					, even in the slightest, you can throw
					that idea in the bin.
				</p>{" "}
			</div>
		</div>
	);
}
