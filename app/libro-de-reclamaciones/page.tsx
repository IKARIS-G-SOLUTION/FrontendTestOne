export default function LibroReclamacionesPage() {
  return (
    <div>
      {/* hero image */}
      <section className="w-full flex-1 py-40 bg-gray-950/50 text-center">
        <h1 className="text-5xl text-white font-bold ">
          Libro de Reclamaciones
        </h1>
      </section>

      <section className="mx-auto w-[calc(100%_-_48px)] max-w-[1520px] py-[36px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px] max-[720px]:py-14 flex flex-col gap-2 ">
        {/* titulo y descripcion */}
        <div className="flex flex-col gap-4 p-4  ">
          <div className="border-b border-gray-300 pb-2">
            <h2 className="text-4xl font-bold">Registro de Reclamaciones</h2>
          </div>
          <div>
            <p>
              Conforme a lo dispuesto en el Código de Protección y Defensa del
              Consumidor, nuestra institución pone a disposición de los usuarios
              un Libro de Reclamaciones. Este recurso está disponible para
              asegurar que todos los consumidores puedan expresar sus quejas,
              reclamos y sugerencias de manera formal y efectiva. Nos
              comprometemos a atender cada comentario con la seriedad y
              diligencia que merecen, en pos de mejorar continuamente nuestros
              servicios y garantizar la satisfacción de nuestros alumnos.
            </p>
          </div>
        </div>
        {/* formulario de registro */}
        <div className="flex flex-col gap-4 p-4  ">
          <form>
            {/* identificación del reclamante */}
            <div className="border-b border-gray-300 pb-2">
              <h2 className="text-4xl font-semibold">
                Identificación del Reclamante
              </h2>
            </div>
            {/* form del reclamante */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-5">
              {/* nombre */}
              <div className="  ">
                <label htmlFor="nombre" className="block mb-2 font-medium">
                  Nombre <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="text"
                  id="nombre"
                  placeholder="Nombre"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              {/* apellido paterno */}
              <div className="  ">
                <label
                  htmlFor="apellido-paterno"
                  className="block mb-2 font-medium"
                >
                  Apellido paterno{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="text"
                  id="apellido-paterno"
                  placeholder="Apellido paterno"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              {/* apellido materno */}
              <div className="  ">
                <label
                  htmlFor="apellido-materno"
                  className="block mb-2 font-medium"
                >
                  Apellido materno{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="text"
                  id="apellido-materno"
                  placeholder="Apellido materno"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              {/* tipo de documento */}
              <div className="  ">
                <label
                  htmlFor="tipo-documento"
                  className="block mb-2 font-medium"
                >
                  Tipo de documento{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <select
                  id="tipo-documento"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                >
                  <option value="">Seleccione un tipo de documento</option>
                  <option value="dni">DNI</option>
                  <option value="pasaporte">Pasaporte</option>
                  <option value="carnet-extranjeria">
                    Carnet de extranjería
                  </option>
                </select>
              </div>
              {/* Numero de documento */}
              <div className=" ">
                <label
                  htmlFor="numero-documento"
                  className="block mb-2 font-medium"
                >
                  Número de documento{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="text"
                  id="numero-documento"
                  placeholder="Número de documento"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              {/* correo electrónico */}
              <div className=" ">
                <label htmlFor="correo" className="block mb-2 font-medium">
                  Correo electrónico{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="email"
                  id="correo"
                  placeholder="Correo electrónico"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              {/* número de teléfono */}
              <div className=" ">
                <label htmlFor="telefono" className="block mb-2 font-medium">
                  Número de teléfono{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="text"
                  id="telefono"
                  placeholder="Número de teléfono"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              {/* Domicilio */}
              <div className=" ">
                <label htmlFor="domicilio" className="block mb-2 font-medium">
                  Domicilio <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="text"
                  id="domicilio"
                  placeholder="Domicilio"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
            </div>
            {/* Datos de la reclamación y pedido del consumidor*/}
            <div className="border-b border-gray-300 pb-2">
              <h2 className="text-4xl font-semibold">
                Detalles de la Reclamación y Pedido del Consumidor
              </h2>
            </div>
            {/* form de la reclamacion */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-5">
              <div>
                <label
                  htmlFor="tipo-reclamacion"
                  className="block mb-2 font-medium"
                >
                  Tipo de reclamación{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <select
                  name="tipo-reclamacion"
                  id="tipo-reclamacion"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                >
                  <option value="">Seleccionar tipo de reclamación</option>
                  <option value="producto">Reclamo</option>
                  <option value="servicio">Queja</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="tipo-consumo"
                  className="block mb-2 font-medium"
                >
                  Tipo de consumo{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <select
                  name="tipo-consumo"
                  id="tipo-consumo"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                >
                  <option value="">Seleccionar tipo de consumo</option>
                  <option value="individual">Producto</option>
                  <option value="colectivo">Servicio</option>
                </select>
              </div>
              <div>
                <label>
                  N° de pedido o factura{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="text"
                  id="numero-pedido"
                  placeholder="Número de pedido o factura"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              <div>
                <label>
                  Fecha de reclamación / queja{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>

                <input
                  type="date"
                  id="fecha-reclamacion"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              <div>
                <label htmlFor="tienda-sede" className="block mb-2 font-medium">
                  Tienda/sede <span className="text-red-500 text-xl">*</span>
                </label>
                <select
                  name="tienda-sede"
                  id="tienda-sede"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                >
                  <option value="">Seleccionar tienda/sede</option>
                  <option value="tienda1">Tienda 1</option>
                  <option value="tienda2">Tienda 2</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="monto-reclamado"
                  className="block mb-2 font-medium"
                >
                  Monto reclamado{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="number"
                  name="monto-reclamado"
                  id="monto-reclamado"
                  placeholder="Monto reclamado"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              <div>
                <label
                  htmlFor="fecha-compra"
                  className="block mb-2 font-medium"
                >
                  Fecha de compra{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="date"
                  name="fecha-compra"
                  id="fecha-compra"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              <div>
                <label
                  htmlFor="fecha-consumo"
                  className="block mb-2 font-medium"
                >
                  Fecha de consumo{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <input
                  type="date"
                  name="fecha-consumo"
                  id="fecha-consumo"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
              <div>
                <label
                  htmlFor="fecha-caducidad"
                  className="block mb-2 font-medium"
                >
                  Fecha de caducidad
                </label>
                <input
                  type="date"
                  name="fecha-caducidad"
                  id="fecha-caducidad"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                ></input>
              </div>
            </div>
            {/* Descripcion del reclamo */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 my-5">
              <div>
                <label htmlFor="descripcion" className="block mb-2 font-medium">
                  Descripción del reclamo{" "}
                  <span className="text-red-500 text-xl">*</span>
                </label>
                <textarea
                  name="descripcion"
                  id="descripcion"
                  placeholder="Descripción del reclamo"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                  rows={4}
                ></textarea>
              </div>
              <div>
                <label htmlFor="pedido" className="block mb-2 font-medium">
                  Pedido del reclamante <span className="text-red-500 text-xl">*</span>
                </label>
                <textarea
                  name="pedido"
                  id="pedido"
                  placeholder="Pedido del reclamante"
                  className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                  rows={4}
                ></textarea>
              </div>
            </div>
            <div className="mt-4">
              <button
                type="submit"
                className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
              >
                Enviar Reclamación
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
