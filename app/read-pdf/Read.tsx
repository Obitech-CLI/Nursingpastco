"use client";

type Props = {
  url: string;
  title: string;
};

export default function ReadPDF({ url, title }: Props) {
  const pdfUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`;
  return (
    <div
      className="pdf-overlay"
      style={{ height: "100dvh", minHeight: "700px" }}
    >
      <h4 style={{ textAlign: "center" }}>{title}</h4>
      <iframe src={pdfUrl} width="100%" height="100%" />
    </div>
  );
}
