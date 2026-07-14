import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt";
import path from "path";
import XLSX from "xlsx";
import { Env } from "../src/config/env";
import {
  EstadoPaciente,
  Genero,
  Prioridad,
  PrismaClient,
  RolUsuario,
  TipoDocumento,
} from "../src/generated/client";

const SALT_ROUNDS = 10;

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: Env.DATABASE_URL }),
});

const TIPO_DOCUMENTO: Record<string, TipoDocumento> = {
  CC: "CC",
  TI: "TI",
  CE: "CE",
  PA: "PA",
};

const GENERO: Record<string, Genero> = {
  Masculino: "MASCULINO",
  Femenino: "FEMENINO",
  Otro: "OTRO",
  "Prefiere no informar": "PREFIERE_NO_INFORMAR",
};

const PRIORIDAD: Record<string, Prioridad> = {
  Alta: "ALTA",
  Media: "MEDIA",
  Baja: "BAJA",
};

const ESTADO: Record<string, EstadoPaciente> = {
  Pendiente: "PENDIENTE",
  "En atención": "EN_ATENCION",
  Atendido: "ATENDIDO",
};

const ROL: Record<string, RolUsuario> = {
  ADMIN: "ADMIN",
  OPERADOR: "OPERADOR",
};

// ──────────────────────────────────────────────
// Tipos de las filas en crudo del Excel
// ──────────────────────────────────────────────

interface RawPaciente {
  paciente_id: number;
  tipo_documento: string;
  documento: string | number;
  nombre_completo: string;
  fecha_nacimiento: Date;
  genero: string;
  telefono: string | number;
  correo?: string;
  eps_codigo: string;
  eps_nombre: string;
  ciudad?: string;
  prioridad: string;
  estado: string;
  fecha_creacion: Date;
  fecha_actualizacion: Date;
}

interface RawEps {
  eps_codigo: string;
  eps_nombre: string;
}

interface RawUsuario {
  usuario_id: number;
  usuario: string;
  nombre: string;
  rol: string;
  activo: boolean;
  password_demo: string;
}

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

function mapear<T>(valor: string, mapa: Record<string, T>, campo: string): T {
  const resultado = mapa[valor];
  if (resultado === undefined) {
    throw new Error(`Valor desconocido "${valor}" en campo "${campo}"`);
  }
  return resultado;
}

// ──────────────────────────────────────────────
// Main
// ──────────────────────────────────────────────

async function main() {
  const xlsxPath = path.resolve(import.meta.dirname, "./data.xlsx");

  const wb = XLSX.readFile(xlsxPath, { cellDates: true });

  // ── 1. Catálogo EPS ──────────────────────────
  const rawEps: RawEps[] = XLSX.utils
    .sheet_to_json<RawEps>(wb.Sheets["Catalogos"])
    .filter((r) => r.eps_codigo && r.eps_nombre);

  const epsData = rawEps.map((r) => ({
    codigo: r.eps_codigo.trim(),
    nombre: r.eps_nombre.trim(),
  }));

  console.log(`Insertando ${epsData.length} registros de EPS…`);
  await prisma.eps.createMany({ data: epsData, skipDuplicates: true });

  // ── 2. Pacientes ─────────────────────────────
  const rawPacientes = XLSX.utils.sheet_to_json<RawPaciente>(
    wb.Sheets["Pacientes"],
    { cellDates: true },
  );

  const pacientesData = rawPacientes.map((r) => ({
    tipoDocumento: mapear(r.tipo_documento, TIPO_DOCUMENTO, "tipo_documento"),
    documento: String(r.documento),
    nombreCompleto: r.nombre_completo,
    fechaNacimiento: r.fecha_nacimiento,
    genero: mapear(r.genero, GENERO, "genero"),
    telefono: String(r.telefono),
    correo: r.correo ?? null,
    epsCodigo: r.eps_codigo.trim(),
    ciudad: r.ciudad ?? null,
    prioridad: mapear(r.prioridad, PRIORIDAD, "prioridad"),
    estado: mapear(r.estado, ESTADO, "estado"),
    fechaCreacion: r.fecha_creacion,
    fechaActualizacion: r.fecha_actualizacion,
  }));

  console.log(`Insertando ${pacientesData.length} pacientes…`);
  await prisma.paciente.createMany({
    data: pacientesData,
    skipDuplicates: true,
  });

  // ── 3. Usuarios de login ──────────────────────
  const rawUsuarios = XLSX.utils
    .sheet_to_json<RawUsuario>(wb.Sheets["Usuarios_Login"])
    .filter((r) => r.usuario);

  const usuariosData = await Promise.all(
    rawUsuarios.map(async (r) => ({
      usuario: r.usuario,
      nombre: r.nombre,
      rol: mapear(r.rol, ROL, "rol"),
      activo: r.activo ?? true,
      passwordHash: await bcrypt.hash(r.password_demo, SALT_ROUNDS),
    })),
  );

  console.log(`Insertando ${usuariosData.length} usuarios…`);
  await prisma.usuario.createMany({ data: usuariosData, skipDuplicates: true });

  console.log("✓ Seed completado.");
}

main()
  .catch((e) => {
    console.error("Error en seed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
