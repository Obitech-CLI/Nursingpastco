"use client";

import PdfViewerWrapper from "../components/PdfViewerWrapper";

type Props = {
  url: string;
  title: string;
};

export default function ReadPDF({ url, title }: Props) {
  return (
    <div className="pdf-overlay">
      <h4 style={{ textAlign: "center" }}>{title}</h4>
      <PdfViewerWrapper url={url} />
    </div>
  );
}
