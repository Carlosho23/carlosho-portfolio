interface Props {
  title: string;
}

export default function SectionHeader({ title }: Props) {
  return (
    <>
      <h2
        className="reveal"
        style={{ fontSize: "clamp(1.7rem,3vw,2.4rem)", fontWeight: 900, marginBottom: ".8rem" }}
      >
        {title}
      </h2>
      <div
        className="reveal"
        style={{ height: "1px", background: "linear-gradient(to right, var(--accent), transparent)", margin: ".8rem 0 3rem", width: "80px" }}
      />
    </>
  );
}
