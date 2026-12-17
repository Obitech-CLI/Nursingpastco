"use client";

type Props = {
  url: string;
  title: string;
};

export default function ReadPDF({ url, title }: Props) {
  const pdfUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`;
  return (
    <div className="pdf-overlay">
      <div
        style={{
          position: "fixed",
          inset: "0",
          padding: "8rem 0 3.5rem",
          backgroundColor: "var(--bg)",
        }}
      >
        <h4 style={{ textAlign: "center" }}>{title}</h4>
        <iframe src={pdfUrl} width="100%" height="100%" />
      </div>
    </div>
  );
}
