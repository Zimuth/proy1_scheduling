const express = require('express');
const app = express();

app.use(express.json());

// Usando un arreglo en memoria para almacenar las citas para este ejemplo
const appointments = [];
let nextId = 1;

app.post('/appointments', (req, res) => {
  const { date, patientName, doctorName } = req.body;

  // Validación básica
  if (!date || !patientName || !doctorName) {
    return res.status(400).json({ message: 'Faltan datos requeridos para la cita.' });
  }

  const newAppointment = {
    id: nextId++,
    date,
    patientName,
    doctorName,
  };

  appointments.push(newAppointment);
  res.status(201).json(newAppointment);
});

app.delete('/appointments/:id', (req, res) => {
  const appointmentId = parseInt(req.params.id, 10);
  const appointmentIndex = appointments.findIndex(a => a.id === appointmentId);

  if (appointmentIndex === -1) {
    return res.status(404).json({ message: 'Cita no encontrada.' });
  }

  appointments.splice(appointmentIndex, 1);
  res.status(204).send();
});

app.put('/appointments/:id', (req, res) => {
  const appointmentId = parseInt(req.params.id, 10);
  const appointmentIndex = appointments.findIndex(a => a.id === appointmentId);

  if (appointmentIndex === -1) {
    return res.status(404).json({ message: 'Cita no encontrada.' });
  }

  const { date, patientName, doctorName } = req.body;
  if (!date || !patientName || !doctorName) {
    return res.status(400).json({ message: 'Faltan datos requeridos para la cita.' });
  }

  const updatedAppointment = {
    ...appointments[appointmentIndex],
    date,
    patientName,
    doctorName,
  };

  appointments[appointmentIndex] = updatedAppointment;

  res.status(200).json(updatedAppointment);
});

module.exports = app;
