import { Calendar, MapPin } from "lucide-react"

const upcomingEvents = [
  {
    id: 1,
    title: "Accra Hawks vs Tema Titans",
    date: "2025-10-30",
    time: "19:00",
    venue: "Accra Sports Complex",
    type: "Match",
    image: "/hockey-match-accra.jpg",
  },
  {
    id: 2,
    title: "Kumasi Kings vs Takoradi Tigers",
    date: "2025-11-01",
    time: "18:30",
    venue: "Kumasi Ice Arena",
    type: "Match",
    image: "/hockey-match-kumasi.jpg",
  },
  {
    id: 3,
    title: "League Awards Ceremony",
    date: "2025-11-15",
    time: "20:00",
    venue: "Accra Convention Center",
    type: "Event",
    image: "/awards-ceremony.jpg",
  },
  {
    id: 4,
    title: "Cape Coast Comets vs Sekondi Strikers",
    date: "2025-11-05",
    time: "17:00",
    venue: "Cape Coast Sports Arena",
    type: "Match",
    image: "/hockey-match-cape-coast.jpg",
  },
]

export default function UpcomingEvents() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-4xl font-bold text-foreground mb-8">Upcoming Events</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {upcomingEvents.map((event) => (
          <div
            key={event.id}
            className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
            style={{
              backgroundImage: `url('${event.image}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition" />

            {/* Content overlaid on image */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded">
                  {event.type}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-white">{event.title}</h3>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/90">
                    <Calendar size={16} />
                    <span className="text-sm">
                      {event.date} at {event.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <MapPin size={16} />
                    <span className="text-sm">{event.venue}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
