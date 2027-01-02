import { useState } from "react";

function initialsFromName(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function PersonPortrait({
  name,
  title,
  photo,
  fallback,
}: {
  name: string;
  title: string;
  photo: string;
  fallback?: string;
}) {
  const [failed, setFailed] = useState(false);
  const monogram = fallback ?? initialsFromName(name);

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/10 bg-admiral">
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center font-terminal text-3xl tracking-[0.08em] text-gold"
      >
        {monogram}
      </div>
      {!failed && (
        <img
          src={photo}
          alt={`${name} - ${title}, Brahmaputra Capital`}
          className="absolute inset-0 h-full w-full object-cover object-top"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
