import AssessmentForm from '../components/AssessmentForm'
export default function Assessment({ onSubmit }) {
  return (
    <section className="mx-auto max-w-3xl py-10">
      <h1 className="text-3xl font-bold">Career assessment</h1>
      <p className="mb-8 mt-2 text-muted">All five questions are required.</p>
      <AssessmentForm onSubmit={onSubmit} />
    </section>
  )
}
