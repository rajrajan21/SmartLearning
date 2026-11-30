import { Link, useParams } from "wouter";
import { Model3Lesson } from "@studysmart/shared";
import { TextbookPlayer } from "../components/Model3Player";
import { NotFound } from "../components/bits";
import { useSettings } from "../lib/settings";
import reviews from "./textbook-review-data.json";

export function TextbookReviewPage() {
  const { slug } = useParams<{ slug?: string }>();
  const settings = useSettings();
  if (settings.get("feature.classroom") !== true) return <NotFound />;
  if (!slug) return <section className="paper">
    <h1>Class 7 Textbook pilots</h1>
    <p>Tamil Nadu Samacheer Kalvi · Term 1</p>
    <ul>{reviews.map(item => <li key={item.slug}>
      <Link href={"/classroom/review/" + item.slug}>{item.chapterTitle}</Link> · pp. {item.first}–{item.last}
    </li>)}</ul>
  </section>;
  const review = reviews.find(item => item.slug === slug);
  if (!review) return <NotFound />;
  const lesson = Model3Lesson.parse(review.lesson);
  return <TextbookPlayer key={slug} lesson={lesson} back="/classroom/review" review={{
    tamil: lesson.subject === "tamil",
    questions: <section className="paper" aria-label="Pilot practice">
      <h2>Pilot practice</h2>
      <ol>{review.questions.map((question, index) => <li key={index}>
        <p><strong>{question.question}</strong> <small>· {question.tier}</small></p>
        {question.options && <ul>{question.options.map(option => <li key={option}>{option}</li>)}</ul>}
        {question.hint && <details><summary>Hint</summary><p>{question.hint}</p></details>}
        <details><summary>Answer and explanation</summary>
          {typeof question.answer === "number" && <p>{question.options?.[question.answer]}</p>}
          {"accept" in question && question.accept && <p>{question.accept.join(" / ")}</p>}
          <ol>{question.solutionSteps.map(line => <li key={line}>{line}</li>)}</ol>
        </details>
      </li>)}</ol>
    </section>,
  }} />;
}
