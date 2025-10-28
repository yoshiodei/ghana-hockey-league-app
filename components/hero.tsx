export default function Hero() {
  return (
    <section className="relative h-96 bg-gradient-to-b from-card to-background overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 right-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-primary rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">Ghana Hockey League</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Experience the fastest sport on ice. Follow your favorite teams and players throughout the season.
        </p>
      </div>
    </section>
  )
}
