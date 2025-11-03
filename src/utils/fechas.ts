// utils/fechas.ts
export const obtenerFechasSemana = (): { label: string; fecha: string }[] => {
  const diasLabels = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
  const hoy = new Date();

  // Ajustamos al lunes de la semana actual
  const diaSemana = hoy.getDay(); // 0=Domingo, 1=Lun...
  const lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() - ((diaSemana + 6) % 7)); // Retrocedemos hasta lunes

  return diasLabels.map((label, i) => {
    const d = new Date(lunes);
    d.setDate(lunes.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return { label, fecha: `${yyyy}-${mm}-${dd}` };
  });
};
