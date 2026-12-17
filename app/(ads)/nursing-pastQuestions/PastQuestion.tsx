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

  const [showPdf, setShowPdf] = useState(0);

  const handleExit = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("course", "");
    router.replace(`/nursing-pastQuestions?${params}`);
  };

  const handleRead = (title: string, url: string) => {
    if (!title && url) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("title", title);
    params.set("url", url);

    router.push(`/read-pdf?${params}`);
  };

  useEffect(() => {
    document.body.style.overflow = showPdf ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showPdf]);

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
                    handleRead(pastQuestion.title, pastQuestion.pdf);
                  }}
                >
                  {pastQuestion.title}
                </li>
              </div>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
