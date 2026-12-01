import { Link } from 'react-router'

const FEATURES = [
  {
    title: 'Identify a cheese',
    text: 'Take a photo and our own model names the cheese. We train it on photos we collect, and retrain it whenever the collection grows.',
    to: '/chat?model=llm-cnn',
  },
  {
    title: 'Ask an expert',
    text: 'Chat with Gemini about origins, pairings, recipes and history, at any hour.',
    to: '/chat?model=llm',
  },
  {
    title: 'Read the cheese books',
    text: 'Answers grounded in a library of books on cheese-making and tasting.',
    to: '/chat?model=llm-rag',
  },
  {
    title: 'Listen and read',
    text: 'Cheese Voices, our podcast, and the Cheese Chronicles newsletter.',
    to: '/podcasts',
  },
]

const MILKS = [
  {
    animal: 'cow',
    title: "Cow's milk",
    text: 'Mild and creamy, and most of the cheese in the world.',
    cheeses: 'Cheddar, Brie, Comté, Gouda',
  },
  {
    animal: 'goat',
    title: "Goat's milk",
    text: 'Bright, tangy and fresh, often with a soft, white rind.',
    cheeses: 'Chèvre, Bûcheron, Garrotxa',
  },
  {
    animal: 'sheep',
    title: "Sheep's milk",
    text: "Rich and nutty, with twice the fat of cow's milk.",
    cheeses: 'Roquefort, Pecorino Romano, Manchego',
  },
]

export default function About() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <p className="font-bold text-cheese">About us</p>
      <h1 className="mt-1 text-5xl font-bold">Formaggio.me</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        Formaggio is Italian for cheese. Formaggio.me is your companion for the world of cheese: it
        tells you what is on your board, where it comes from, and what to pour with it.
      </p>

      <section className="mt-12">
        <h2 className="text-3xl font-bold">What you can do here</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {FEATURES.map(({ title, text, to }) => (
            <Link
              key={title}
              to={to}
              className="rounded-2xl border border-line bg-panel p-5 hover:border-line-strong"
            >
              <div className="mb-3 h-1 w-8 rounded-full bg-cheese" />
              <h3 className="mb-1 text-xl font-bold">{title}</h3>
              <p className="text-muted">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold">Every cheese starts with milk</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {MILKS.map(({ animal, title, text, cheeses }) => (
            <div key={animal} className="rounded-2xl border border-line bg-panel p-5">
              <img
                src={`/images/animals/${animal}.svg`}
                alt=""
                className="mx-auto h-32 w-auto rounded-xl bg-card px-4"
              />
              <h3 className="mt-4 mb-1 text-xl font-bold">{title}</h3>
              <p className="text-muted">{text}</p>
              <p className="mt-2 text-sm font-bold text-cheese">{cheeses}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 max-w-2xl">
        <h2 className="text-3xl font-bold">How it is built</h2>
        <p className="mt-3 text-muted">
          Formaggio.me is a demonstration app from AC215 at Harvard University. A React frontend
          talks to a FastAPI service, which asks Gemini on Vertex AI, looks up the cheese books in a
          Chroma vector database, and names cheeses with a model trained by a Vertex AI pipeline. It
          all runs on Google Kubernetes Engine.
        </p>
        <p className="mt-3 text-muted">
          Every change, this page included, arrives as a pull request: checks and tests run on
          GitHub, and merging it deploys the new version, one pod at a time.
        </p>
      </section>
    </div>
  )
}
