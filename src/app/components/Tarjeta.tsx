interface TarjetaProps {
  nombre: string;
  ocupacion: string;
  pais: string;
}

export default function Tarjeta({nombre, ocupacion, pais}: TarjetaProps) {
  return (
      <div className="border p-4 rounded shadow-sm mb-4 w-full">
        <h2 className="text-xl font-bold">{nombre}</h2>
        <p>{ocupacion}</p>
        <p>{pais}</p>
      </div>
  );
}
