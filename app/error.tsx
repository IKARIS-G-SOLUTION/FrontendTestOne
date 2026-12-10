"use client";

type AppErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AppError({ reset }: AppErrorProps) {
  return (
    <main className="mx-auto flex min-h-[50vh] w-[calc(100%_-_48px)] max-w-[720px] flex-col items-center justify-center text-center max-[720px]:w-[calc(100%_-_32px)]">
      <h1 className="text-3xl font-bold">No pudimos cargar la tienda</h1>
      <p className="mt-3 text-muted-foreground">
        Verifica la conexión con el servidor e inténtalo nuevamente.
      </p>
      <button
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary-hover"
        onClick={reset}
        type="button"
      >
        Intentar de nuevo
      </button>
    </main>
  );
}
