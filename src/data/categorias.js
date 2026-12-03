import {
  Utensils,
  Bus,
  GraduationCap,
  Gamepad2,
  Zap,
  HeartPulse,
  Shirt,
  Package,
  Award,
  Briefcase,
  Users,
  CircleDollarSign,
} from 'lucide-react';

export const CATEGORIAS_GASTO = [
  { nombre: 'Comida', color: '#F97316', icono: Utensils },
  { nombre: 'Transporte', color: '#3B82F6', icono: Bus },
  { nombre: 'Escuela', color: '#8B5CF6', icono: GraduationCap },
  { nombre: 'Entretenimiento', color: '#EC4899', icono: Gamepad2 },
  { nombre: 'Servicios', color: '#EAB308', icono: Zap },
  { nombre: 'Salud', color: '#EF4444', icono: HeartPulse },
  { nombre: 'Ropa', color: '#06B6D4', icono: Shirt },
  { nombre: 'Otros', color: '#64748B', icono: Package },
];

export const CATEGORIAS_INGRESO = [
  { nombre: 'Beca', color: '#10B981', icono: Award },
  { nombre: 'Trabajo', color: '#22C55E', icono: Briefcase },
  { nombre: 'Apoyo familiar', color: '#14B8A6', icono: Users },
  { nombre: 'Otros', color: '#64748B', icono: CircleDollarSign },
];

export const METODOS_PAGO = [
  'Efectivo',
  'Débito',
  'Crédito',
  'Transferencia',
];

export function obtenerCategoria(tipo, nombre) {
  const lista = tipo === 'ingreso' ? CATEGORIAS_INGRESO : CATEGORIAS_GASTO;
  return (
    lista.find((cat) => cat.nombre === nombre) ||
    lista[lista.length - 1]
  );
}
