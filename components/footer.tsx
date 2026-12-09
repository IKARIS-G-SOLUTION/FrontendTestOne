export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--line)]">
      <div className="mx-auto flex min-h-[86px] w-[calc(100%_-_48px)] max-w-[1120px] items-center justify-between gap-4 text-[0.86rem]  max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px] max-[460px]:items-start max-[460px]:py-5 max-[460px]:flex-col">
        <p>© Tienda. Todos los derechos reservados.</p>
        <p>Tu mensaje o redes sociales pueden ir aquí.</p>
      </div>
    </footer>
  );
}
