const announcements = [
  "ENVÍO GRATIS EN COMPRAS SUPERIORES A S/199",
  "DESCUBRE NUESTRAS NUEVAS OFERTAS",
  "NUEVA COLECCIÓN DISPONIBLE",
  "ENVÍO GRATIS EN COMPRAS SUPERIORES A S/199",
  "DESCUBRE NUESTRAS NUEVAS OFERTAS",
  "NUEVA COLECCIÓN DISPONIBLE",
];

export default function AnnouncementBar() {
  return (
    <div className="w-full overflow-hidden bg-[rgb(23,37,84)] py-2.5 text-white" role="region" aria-label="Anuncios de la tienda">
      <div className="announcement-track">
        {[0, 1].map((group) => (
          <div key={group} className="announcement-group"  aria-hidden={group === 1}>
            {announcements.map((announcement, index) => (
              <span key={`${group}-${index}`} className="flex shrink-0 items-center gap-8 px-8 text-[0.7rem] font-semibold tracking-[0.12em]">
                {announcement}
                <span className="text-gray-400" aria-hidden="true">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
