import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export default function EventCard({ event, active, onSelect }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: event.id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 'auto',
    position: 'relative'
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="w-full cursor-grab active:cursor-grabbing">
      <button
        onClick={() => onSelect(event.id)}
        className={`w-full text-left p-3 rounded-lg border transition ${
          active
            ? "bg-navy text-ivory border-navy shadow"
            : "bg-white text-charcoal border-charcoal/15 hover:border-gold"
        } ${isDragging ? "opacity-50 ring-2 ring-gold shadow-xl" : ""}`}
      >
        <div className="text-[11px] uppercase tracking-wider opacity-70 font-sans pointer-events-none">
          {event.date}
        </div>
        <div className="font-marathi font-semibold text-sm leading-snug mt-1 line-clamp-2 pointer-events-none">
          {event.title.replace(/^"|"$/g, "")}
        </div>
        <div className={`text-[11px] mt-1 pointer-events-none ${active ? "text-ivory/70" : "text-charcoal/60"}`}>
          {event.images.length} image{event.images.length !== 1 ? "s" : ""}
        </div>
      </button>
    </div>
  );
}