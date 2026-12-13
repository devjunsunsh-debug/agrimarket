import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { InsigniaEstado } from '../components/InsigniaEstado';
import { LineaTiempo } from '../components/LineaTiempo';
import Catalogo from '../pages/consumidor/Catalogo';
import SolicitarCompra from '../pages/consumidor/SolicitarCompra';
import SolicitudesRecibidas from '../pages/productor/SolicitudesRecibidas';
import { iniciarComo, renderizar } from './utilidades';

describe('componentes del UI Kit', () => {
  it('la insignia muestra el texto y la clase del estado', () => {
    renderizar(<InsigniaEstado estado="pendiente" />);
    expect(screen.getByText('Pendiente')).toHaveClass('badge-pendiente');
  });
  it('la línea de tiempo marca el paso actual', () => {
    renderizar(<LineaTiempo estado="aceptada" />);
    expect(screen.getByText('Aceptada').closest('li')).toHaveAttribute('aria-current', 'step');
  });
});

describe('Catálogo (consumidor)', () => {
  it('filtra por categoría al pulsar un chip', async () => {
    renderizar(<Catalogo />);
    await screen.findByText('Fresa fresca');
    await userEvent.click(screen.getByRole('button', { name: 'Lácteos' }));
    expect(screen.getByText('Cuajada campesina')).toBeInTheDocument();
    expect(screen.queryByText('Fresa fresca')).not.toBeInTheDocument();
  });
  it('muestra un estado vacío útil cuando no hay resultados', async () => {
    renderizar(<Catalogo />);
    await screen.findByText('Fresa fresca');
    await userEvent.type(screen.getByLabelText('Buscar productos'), 'aguacate{enter}');
    expect(await screen.findByText(/No encontramos «aguacate»/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Ver todo el catálogo' }));
    expect(screen.getByText('Fresa fresca')).toBeInTheDocument();
  });
});

describe('Solicitar compra (HU-09)', () => {
  it('muestra errores junto a cada campo si faltan datos', async () => {
    iniciarComo('laura');
    renderizar(<SolicitarCompra />, { ruta: '/producto/fresa/solicitar', patron: '/producto/:id/solicitar' });
    await userEvent.click(await screen.findByRole('button', { name: /Enviar solicitud/ }));
    expect(screen.getByText(/Elige la fecha/)).toBeInTheDocument();
    expect(screen.getByText(/Elige dónde/)).toBeInTheDocument();
  });
  it('envía la solicitud y lleva a Mis solicitudes', async () => {
    iniciarComo('laura');
    renderizar(<SolicitarCompra />, { ruta: '/producto/fresa/solicitar', patron: '/producto/:id/solicitar' });
    const fecha = await screen.findByLabelText(/Fecha de entrega/);
    await userEvent.type(fecha, '2099-01-15');
    await userEvent.selectOptions(screen.getByLabelText(/Lugar de entrega/), 'Parque principal de Funza');
    expect(screen.getByRole('button', { name: /\$7\.000/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Enviar solicitud/ }));
    expect(await screen.findByText('otra página')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('agrimarket.solicitudes.v1')!)[0]).toMatchObject({ producto_id: 'fresa', estado: 'pendiente' });
  });
});

describe('Solicitudes recibidas (HU-10)', () => {
  it('el productor acepta una solicitud y pasa a Aceptadas', async () => {
    iniciarComo('u-hernando');
    renderizar(<SolicitudesRecibidas />);
    const tarjeta = (await screen.findByText(/Pedro Gómez/)).closest('article')!;
    await userEvent.click(within(tarjeta).getByRole('button', { name: /Aceptar/ }));
    expect(await screen.findByRole('status')).toHaveTextContent('Aceptaste la solicitud de Pedro Gómez');
    await userEvent.click(screen.getByRole('tab', { name: /Aceptadas/ }));
    expect(screen.getByRole('heading', { name: /Pedro Gómez/ })).toBeInTheDocument();
  });
  it('rechazar exige un motivo', async () => {
    iniciarComo('u-hernando');
    renderizar(<SolicitudesRecibidas />);
    const tarjeta = (await screen.findByText(/Ana Sofía Ruiz/)).closest('article')!;
    await userEvent.click(within(tarjeta).getByRole('button', { name: /Rechazar/ }));
    const dialogo = screen.getByRole('dialog');
    const confirmar = within(dialogo).getByRole('button', { name: 'Rechazar solicitud' });
    expect(confirmar).toBeDisabled();
    await userEvent.click(within(dialogo).getByRole('button', { name: 'No entrego en ese lugar' }));
    await userEvent.click(confirmar);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(JSON.parse(localStorage.getItem('agrimarket.solicitudes.v1')!).find((s: { id: string }) => s.id === 's-1038')).toMatchObject({ estado: 'rechazada', motivo_rechazo: 'No entrego en ese lugar' });
  });
});

describe('Mejoras de usabilidad (iteración 2)', () => {
  it('el error de un campo desaparece al corregirlo', async () => {
    iniciarComo('laura');
    renderizar(<SolicitarCompra />, { ruta: '/producto/fresa/solicitar', patron: '/producto/:id/solicitar' });
    await userEvent.click(await screen.findByRole('button', { name: /Enviar solicitud/ }));
    expect(screen.getByText(/Revisa los 2 campos/)).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByLabelText(/Lugar de entrega/), 'Recoger en la finca');
    expect(screen.queryByText(/Elige dónde/)).not.toBeInTheDocument();
    expect(screen.getByText(/Elige la fecha/)).toBeInTheDocument();
  });
});
