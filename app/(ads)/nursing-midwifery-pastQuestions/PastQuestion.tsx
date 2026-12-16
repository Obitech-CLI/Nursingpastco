"use client";

import { useState } from "react";
import { ChevronDown, RotateCcw, X } from "lucide-react";
import {
  MidwiferyCoursesType,
  MidwiferyPastQuestionType,
} from "../../types/types";
import { getMidwiferyPastQuestions } from "../../lib/midwifery";
import { ClipLoader } from "react-spinners";
import PdfViewerWrapper from "@/app/components/PdfViewerWrapper";

type Props = {
  course: MidwiferyCoursesType;
};

export function PastQuestion({ course }: Props) {
  const [pastQuestions, setPastQuestions] = useState<
    MidwiferyPastQuestionType[]
  >([]);
  const [showPdf, setShowPdf] = useState(false);
  const [openPdf, setOpenPdf] = useState(false);
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const [error, setError] = useState("");

  const fetchPdfs = async () => {
    try {
      setLoading(true);
      const res = await getMidwiferyPastQuestions(
        course.instituition,
        course.course,
      );
      if (!res) return;
      if (res.pastQuestions?.length) {
        setPastQuestions(res.pastQuestions);
        setError("");
      }
      if (res.error) {
        setError(res.error);
      }
    } catch (err) {
      console.error(err);
      setError("something went wrong. try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          fetchPdfs();
          setShowPdf(true);
        }}
      >
        {course.course}
        <ChevronDown />
      </button>
      {showPdf && (
        <div className="select">
          <button
            type="button"
            className="cancel"
            onClick={() => {
              setShowPdf(false);
            }}
          >
            <X />
          </button>
          {!loading && pastQuestions.length > 0 ? (
            <>
              <h2>select midwifery pastQuestions</h2>
              <h3>{course.course}</h3>
              <ul>
                {pastQuestions.map((p) => (
                  <li
                    key={p.id}
                    onClick={() => {
                      setTitle(p.title);
                      setUrl(p.pdf);
                      setOpenPdf(true);
                    }}
                  >
                    {p.title}
                  </li>
                ))}
              </ul>
            </>
          ) : null}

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

          {error && pastQuestions.length === 0 ? (
            <div className="retry">
              <p>{error}</p>
              <button type="button" onClick={fetchPdfs}>
                retry
                <RotateCcw />
              </button>
            </div>
          ) : null}

          {loading && (
            <div className="loading">
              <p>loading pastQuestions...</p>
              <ClipLoader size={50} color="var(--bg-txt)" />
            </div>
          )}
        </div>
      )}
    </>
  );
}
