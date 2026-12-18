type Props = { title: string; avatar: string; alt: string };

export function Profile({ title, avatar, alt }: Props) {
  return (
    <div class="profile">
      <img
        alt={alt}
        class="avatar"
        decoding="sync"
        fetchpriority="high"
        height={256}
        loading="eager"
        src={avatar}
        width={256}
      />
      <h1>{title}</h1>
    </div>
  );
}
