import { avatarColor } from "@/lib/avatar";
import { initial } from "@/lib/format";
import { cn } from "@/lib/utils";

interface AvatarProps {
  readonly id: string;
  readonly name: string;
  readonly size?: number;
  readonly className?: string;
}

/** Initial on a pastel disc. Decorative: the name is always printed next to it. */
export function Avatar({ id, name, size = 30, className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold text-[#2A1F1A]",
        className,
      )}
      style={{ width: size, height: size, background: avatarColor(id), fontSize: Math.round(size * 0.42) }}
    >
      {initial(name)}
    </span>
  );
}
