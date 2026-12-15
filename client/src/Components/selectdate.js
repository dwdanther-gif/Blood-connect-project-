import { useState } from "react";
import { Container, Button } from "reactstrap";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

const SelectDate = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const donorData = location.state;

  const [calendarMonth, setCalendarMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  if (!donorData?.donorDetails || !donorData?.bloodType) {
    return <Navigate to="/bloodtype" replace />;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const formatDate = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const changeMonth = (amount) => {
    setCalendarMonth(new Date(year, month + amount, 1));
  };

  const chooseDate = (day) => {
    if (!day) {
      return;
    }
    const chosenDate = new Date(year, month, day);
    chosenDate.setHours(0, 0, 0, 0);
    if (chosenDate < today) {
      return;
    }
    setSelectedDate(formatDate(chosenDate));
  };

  const handleNext = () => {
    if (!selectedDate || !selectedTime) {
      alert("Please select an appointment date and time.");
      return;
    }

    navigate("/appointmentconfirm", {
      state: {
        ...donorData,
        appointment: {
          date: selectedDate,
          time: selectedTime,
        },
      },
    });
  };

  const monthName = calendarMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <Container className="donation-page">
      <div className="donation-panel">
        <div className="date-booking-layout">
          <div className="calendar-section">
            <div className="date-section-title">
              <span className="date-section-icon">▦</span>
              <h2>Select a date</h2>
            </div>

            <div className="calendar-month-row">
              <Button
                className="calendar-arrow"
                onClick={() => changeMonth(-1)}
                disabled={
                  year === today.getFullYear() &&
                  month === today.getMonth()
                }
              >
                ‹
              </Button>
              <strong>{monthName}</strong>
              <Button className="calendar-arrow" onClick={() => changeMonth(1)}>
                ›
              </Button>
            </div>

            <div className="calendar-grid">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <span className="calendar-weekday" key={day}>{day}</span>
              ))}
              {days.map((day, index) => {
                const dateValue = day
                  ? formatDate(new Date(year, month, day))
                  : "";
                const isPast = day
                  ? new Date(year, month, day).setHours(0, 0, 0, 0) < today.getTime()
                  : false;

                return (
                  <button
                    type="button"
                    key={`${year}-${month}-${index}`}
                    className={[
                      "calendar-day",
                      !day ? "calendar-empty" : "",
                      selectedDate === dateValue ? "calendar-day-selected" : "",
                    ].join(" ")}
                    disabled={!day || isPast}
                    onClick={() => chooseDate(day)}
                  >
                    {day || ""}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="time-section">
            <div className="date-section-title">
              <span className="date-section-icon">◷</span>
              <h2>Select a time</h2>
            </div>
            <p className="time-section-subtitle">Available time slots</p>
            {["9:00 AM", "11:00 AM", "1:00 PM"].map((time) => (
              <Button
                key={time}
                outline={selectedTime !== time}
                className={
                  selectedTime === time
                    ? "time-slot time-slot-selected"
                    : "time-slot"
                }
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </Button>
            ))}
          </div>
        </div>

        {selectedDate && (
          <p className="selected-date-label">
            Selected date: {new Date(`${selectedDate}T00:00:00`).toLocaleDateString()}
          </p>
        )}

        <Button className="donation-primary-button" onClick={handleNext}>
          Next
        </Button>
      </div>
    </Container>
  );
};

export default SelectDate;
