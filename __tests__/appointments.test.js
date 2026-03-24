const request = require('supertest');
const app = require('../src/app');

describe('API de Citas', () => {
  it('debería registrar una nueva cita', async () => {
    const response = await request(app)
      .post('/appointments')
      .send({
        date: '2024-07-31T10:00:00Z',
        patientName: 'John Doe',
        doctorName: 'Dr. Smith',
      });
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.patientName).toBe('John Doe');
  });

  it('debería cancelar una cita existente', async () => {
    // Primero, crea una cita para cancelar
    const newAppointmentRes = await request(app)
      .post('/appointments')
      .send({
        date: '2024-08-01T14:00:00Z',
        patientName: 'Jane Doe',
        doctorName: 'Dr. Jones',
      });
    
    const appointmentId = newAppointmentRes.body.id;

    // Ahora, la cancela
    const cancelResponse = await request(app).delete(`/appointments/${appointmentId}`);
    
    expect(cancelResponse.statusCode).toBe(204);
  });

  it('debería actualizar una cita existente', async () => {
    // Primero, crea una cita para actualizar
    const newAppointmentRes = await request(app)
      .post('/appointments')
      .send({
        date: '2024-08-15T11:00:00Z',
        patientName: 'Sam Smith',
        doctorName: 'Dr. Brown',
      });
    
    const appointmentId = newAppointmentRes.body.id;
    const updatedData = {
      date: '2024-08-15T11:30:00Z',
      patientName: 'Samuel Smith',
      doctorName: 'Dr. Brown',
    };

    // Ahora, la actualiza
    const updateResponse = await request(app)
      .put(`/appointments/${appointmentId}`)
      .send(updatedData);
    
    expect(updateResponse.statusCode).toBe(200);
    expect(updateResponse.body.patientName).toBe('Samuel Smith');
    expect(updateResponse.body.date).toBe('2024-08-15T11:30:00Z');
  });
});
