const payload = {
  slotId: 1235654,
  slotStartTime: "2025-12-15T10:00:00Z",
  slotEndTime: "2025-12-15T19:00:00Z",
  isSlotAllocated: false,
  assigneeName: "John Doe",
  assigneeMobile: "9876543210"
};

const response = http.post(
  'https://booking-service.qa.i2e1.in/v1/Booking/1111151524/slots/proposal',
  {
    headers: {
      'Content-Type': 'application/json',
      'x-app-version': '9999',
      'user-agent': 'MaestroScript'
    },
    body: JSON.stringify(payload)
  }
);

// Optional: Log status for debugging
console.log(`slot proposal status: ${response.status}`);