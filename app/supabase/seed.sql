-- Datos SIMULADOS de AgriMarket (no son personas ni fincas reales).
insert into productores (id, nombre, finca, municipio, telefono, descripcion) values
  ('hernando','Hernando Rodríguez','Finca El Rosal','Subachoque','3124567890','Cultivamos fresa y tomate desde hace 22 años. Cosechamos martes y viernes.'),
  ('gloria','Gloria Cárdenas','Finca La Esperanza','Facatativá','3105551290','Papa pastusa y criolla de tierra fría.'),
  ('luis','Luis Pinzón','Finca San José','Madrid','3207778811','Hortalizas de hoja y arveja.'),
  ('marta','Marta Suárez','Finca Santa Lucía','Funza','3154440099','Mora de Castilla sin químicos.'),
  ('jorge','Jorge Rincón','Finca Los Alpes','Mosquera','3001234455','Lácteos campesinos.'),
  ('rosa','Rosa Méndez','Finca Buenavista','Subachoque','3112223344','Uchuva de exportación para el mercado local.');

insert into productos (id, nombre, categoria, precio, unidad, disponible, municipio, descripcion, productor_id, creado) values
  ('fresa','Fresa fresca','Frutas',7000,'kg',40,'Subachoque','Fresa variedad Albión, cosechada esta semana. Se entrega en canastilla.','hernando','2026-11-27T08:00:00Z'),
  ('papa','Papa pastusa','Tubérculos',45000,'bulto',18,'Facatativá','Bulto de 50 kg, papa lavada y seleccionada.','gloria','2026-11-26T08:00:00Z'),
  ('arveja','Arveja verde','Verduras',5500,'libra',60,'Madrid','Arveja desgranada del día.','luis','2026-11-25T08:00:00Z'),
  ('mora','Mora de Castilla','Frutas',6000,'kg',25,'Funza','Mora madura, ideal para jugos y mermeladas.','marta','2026-11-24T08:00:00Z'),
  ('cuajada','Cuajada campesina','Lácteos',9000,'unidad',30,'Mosquera','Cuajada de 500 g envuelta en hoja de plátano.','jorge','2026-11-23T08:00:00Z'),
  ('tomate','Tomate chonto','Verduras',3800,'kg',50,'Subachoque','Tomate de invernadero, punto pintón.','hernando','2026-11-22T08:00:00Z'),
  ('uchuva','Uchuva','Frutas',8500,'kg',15,'Subachoque','Uchuva con capacho, dulce y firme.','rosa','2026-11-21T08:00:00Z'),
  ('lechuga','Lechuga crespa','Verduras',2500,'unidad',80,'Madrid','Lechuga hidropónica.','luis','2026-11-20T08:00:00Z');

insert into solicitudes (id, numero, producto_id, consumidor_id, consumidor_nombre, consumidor_telefono, cantidad, total, fecha_entrega, lugar_entrega, nota, estado, motivo_rechazo, creada) overriding system value values
  ('s-1040',1040,'tomate','pedro','Pedro Gómez','3105551290',20,76000,'2026-12-02','Plaza de mercado de Mosquera',null,'pendiente',null,'2026-11-27T14:10:00Z'),
  ('s-1038',1038,'fresa','ana','Ana Sofía Ruiz','3207778811',5,35000,'2026-12-03','Recoger en la finca','Llego en la tarde, después de las 3.','pendiente',null,'2026-11-27T10:00:00Z'),
  ('s-1031',1031,'mora','laura','Laura Martínez','3012223344',3,18000,'2026-11-30','Parque principal de Funza',null,'aceptada',null,'2026-11-25T09:00:00Z'),
  ('s-1029',1029,'tomate','camilo-t','Camilo Torres','3154440099',10,38000,'2026-11-29','Recoger en la finca',null,'aceptada',null,'2026-11-24T09:00:00Z'),
  ('s-1015',1015,'fresa','diana','Diana Peña','3001234455',8,56000,'2026-11-21','Parque principal de Funza',null,'entregada',null,'2026-11-18T09:00:00Z'),
  ('s-1007',1007,'papa','laura','Laura Martínez','3012223344',1,45000,'2026-11-14','Recoger en la finca',null,'entregada',null,'2026-11-10T09:00:00Z'),
  ('s-0998',998,'cuajada','laura','Laura Martínez','3012223344',4,36000,'2026-11-08','Parque principal de Funza',null,'rechazada','Sin disponibilidad para esa fecha','2026-11-05T09:00:00Z');

-- Las solicitudes nuevas continúan desde S-1042.
select setval(pg_get_serial_sequence('solicitudes','numero'), 1041);
