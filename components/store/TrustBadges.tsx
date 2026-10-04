import { CakeSlice, HandHeart, Leaf, Truck } from "lucide-react";

const PROMISES = [
  { icon: Leaf, number: "01", title: "Fresh ingredients", text: "Selected with care for flavor, texture and dependable quality." },
  { icon: CakeSlice, number: "02", title: "Made for your moment", text: "Serving sizes, flavors and custom details planned around your occasion." },
  { icon: Truck, number: "03", title: "Careful delivery", text: "Thoughtful packaging helps every order arrive looking as lovely as it tastes." },
  { icon: HandHeart, number: "04", title: "Friendly support", text: "From first question to final slice, we are here to make ordering easy." },
];

export function TrustBadges() {
  return (
    <section className="border-y border-border/60 bg-[#f3e7dd]/55 py-14 dark:bg-white/[0.025] sm:py-16">
      <div className="luxury-container">
        <div className="mx-auto max-w-2xl text-center"><p className="section-heading">Why Heaven Bakers</p><h2 className="display-heading mt-2.5 text-3xl sm:text-4xl">A little more care in every detail.</h2></div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[1.75rem] border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map(({ icon: Icon, number, title, text }) => <div key={title} className="group relative bg-background p-6 transition-colors hover:bg-card sm:p-7"><span className="absolute right-5 top-5 font-serif text-3xl text-primary/10">{number}</span><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-primary transition-transform group-hover:-rotate-6 group-hover:scale-105"><Icon className="h-[18px] w-[18px]" /></span><h3 className="mt-6 font-serif text-lg font-semibold">{title}</h3><p className="mt-2.5 text-xs leading-6 text-muted-foreground">{text}</p></div>)}
        </div>
      </div>
    </section>
  );
}
