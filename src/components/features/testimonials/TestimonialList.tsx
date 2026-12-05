import type { Testimonial } from "@/types/content";

interface TestimonialListProps {
  testimonials: Testimonial[];
}

export function TestimonialList({ testimonials }: TestimonialListProps) {
  return (
    <ul className="grid gap-px bg-line md:grid-cols-3">
      {testimonials.map((item) => (
        <li key={item.id} className="flex flex-col bg-pine p-7 sm:p-9">
          <span aria-hidden="true" className="font-display text-8xl leading-[0.6] font-black text-ember">
            “
          </span>
          <figure className="mt-4 flex flex-1 flex-col">
            <blockquote className="flex-1 text-xl leading-relaxed">{item.quote}</blockquote>
            <figcaption className="mt-8 border-t border-line pt-5">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-bone-dim">
                {item.role} · {item.event}
              </p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
