import { Link } from 'react-router'

export function LandingPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-link-hover">
        Comunidade Rosalina
      </p>
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Informação organizada para cuidar melhor da comunidade.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-secondary">
        Uma plataforma para apoiar o cadastro de alunos e o levantamento
        populacional da Comunidade Rosalina.
      </p>
      <Link
        to="/login"
        className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-brand-600 px-5 py-2.5 font-semibold text-white hover:bg-brand-700"
      >
        Acessar plataforma
      </Link>
    </section>
  )
}
