import { getPastQuestions } from "@/app/lib/pastQuestions";
import { PastQuestion } from "./PastQuestion";
import { PastQuestionType } from "../../types/types";
import styles from "./pastQuestions.module.css";

type Type = {
  pastQuestions?: PastQuestionType[];
  error?: string;
};

export default async function PastQuestions({
  searchParams,
}: {
  searchParams: Promise<{
    instituition?: string;
    course?: string;
    level?: string;
  }>;
}) {
  const { instituition, course, level } = await searchParams;
  const res: Type = await getPastQuestions(instituition, course, level);

  return (
    <div className={styles.pastQuestions}>
      {res.error && res.pastQuestions?.length === 0 ? (
        <div className="retry">
          <p>{res.error}</p>
        </div>
      ) : null}
      {res.pastQuestions && (
        <>
          {res.pastQuestions.length > 0 && (
            <PastQuestion pastQuestions={res.pastQuestions} course={course} />
          )}
        </>
      )}
    </div>
  );
}
