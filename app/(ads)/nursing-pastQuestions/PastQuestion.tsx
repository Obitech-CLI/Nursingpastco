"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { PastQuestionType } from "../../types/types";
import PdfViewerWrapper from "@/app/components/PdfViewerWrapper";

type Props = {
  pastQuestions: PastQuestionType[];
  course?: string;
};

export function PastQuestion({ pastQuestions, course }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const [showPdf, setShowPdf] = useState(0);
  const [openPdf, setOpenPdf] = useState(false);

  const handleExit = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("course", "");
    router.replace(`/nursing-pastQuestions?${params}`);
  };

  useEffect(() => {
    document.body.style.overflow = showPdf || openPdf ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showPdf, openPdf]);

  return (
    <div className="select">
      {pastQuestions.length > 0 && (
        <>
          {!showPdf && (
            <button type="button" onClick={handleExit} className="cancel">
              <X />
            </button>
          )}
          <ul>
            {pastQuestions.map((pastQuestion) => (
              <div
                key={pastQuestion.id}
                className={showPdf === pastQuestion.id ? "selected" : ""}
              >
                <li
                  onClick={() => {
                    setTitle(pastQuestion.title);
                    setUrl(pastQuestion.pdf);
                    setOpenPdf(true);
                  }}
                >
                  {pastQuestion.title}
                </li>
              </div>
            ))}
          </ul>
          {openPdf && title && url ? (
            <div className="overlay-new">
              <button
                type="button"
                className="cancel"
                onClick={() => {
                  setOpenPdf(false);
                  setTitle("");
                  setUrl("");
                }}
              >
                <X />
              </button>
              <h4 style={{ textAlign: "center" }}>{title}</h4>
              <PdfViewerWrapper url={url} />
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
