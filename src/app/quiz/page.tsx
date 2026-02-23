import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { getAdaptiveQuestion } from "@/app/actions/quizActions";
import QuizCard from "@/components/QuizCard";
import { redirect } from "next/navigation";

export default async function QuizPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  const question = await getAdaptiveQuestion(session.user.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">AlgoDeck Quiz</h1>
        <QuizCard initialQuestion={question} userId={session.user.id} />
      </div>
    </div>
  );
}
