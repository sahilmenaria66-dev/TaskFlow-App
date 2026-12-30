
import React, { useState, useEffect } from 'react';

const CustomCalender = ({ value, onChange, closeCalendar }) => {

  const [showCalendar, setShowCalendar] = useState(false);
  const [activeTab, setActiveTab] = useState('date');

  const today = new Date();

  const [day, setDay] = useState(today.getDate());
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const [selectedValue, setSelectedValue] = useState(value || '');

  useEffect(() => {
    setSelectedValue(value || '');

    if (value) {
      const [d, m, y] = value.split('-').map(Number);

      if (d && m && y) {
        setDay(d);
        setMonth(m - 1);
        setYear(y);
      }
    }
  }, [value]);

  const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ];

  const days = Array.from(
    { length: new Date(year, month + 1, 0).getDate() },
    (_, index) => index + 1
  );

  const years = Array.from(
    { length: 101 },
    (_, index) => today.getFullYear() - 50 + index
  );

  const selectDate = (newDay, newMonth = month, newYear = year) => {

    const formattedDate = [
      String(newDay).padStart(2, '0'),
      String(newMonth + 1).padStart(2, '0'),
      newYear
    ].join('-');

    setDay(newDay);
    setMonth(newMonth);
    setYear(newYear);

    setSelectedValue(formattedDate);

    onChange?.(formattedDate);

    setShowCalendar(false);
    closeCalendar?.();
  };

  return (
     <div className="relative inline-block w-[220px] max-w-[calc(100vw-40px)] sm:w-[300px]">

      <input
        type="text"
        value={selectedValue}
        placeholder="DD-MM-YYYY"
        readOnly
        onClick={() => setShowCalendar(!showCalendar)}
        className="w-[140px] max-w-full bg-[#1B1E27] border border-[#334155] rounded-lg px-3 py-2 text-white outline-none cursor-pointer"
      />

      {showCalendar && (
        <div className="absolute top-full left-0 mt-2 z-50 w-[260px] max-w-[calc(100vw-32px)] bg-[#1B1E27] border border-[#334155] rounded-xl p-4 shadow-xl">

          {/* Date Header */}

          <div className="flex justify-between gap-2 mb-4">

            <button
              type="button"
              onClick={() => setActiveTab('date')}
              className="text-white bg-[#334155] px-3 py-2 rounded-lg"
            >
              {String(day).padStart(2, '0')}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('month')}
              className="text-white bg-[#334155] px-3 py-2 rounded-lg"
            >
              {months[month]}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('year')}
              className="text-white bg-[#334155] px-3 py-2 rounded-lg"
            >
              {year}
            </button>

          </div>

          {/* Days */}

          {activeTab === 'date' && (
            <div className="grid grid-cols-7 gap-2">

              {days.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => selectDate(item)}
                  className={`p-2 rounded-lg text-sm ${
                    day === item
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-white hover:bg-[#334155]'
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>
          )}

          {/* Months */}

          {activeTab === 'month' && (
            <div className="grid grid-cols-3 gap-2">

              {months.map((item, index) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    const newDay = Math.min(
                      day,
                      new Date(year, index + 1, 0).getDate()
                    );

                    setMonth(index);
                    setDay(newDay);
                    setActiveTab('date');
                  }}
                  className={`p-2 rounded-lg text-sm ${
                    month === index
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-white hover:bg-[#334155]'
                  }`}
                >
                  {item.slice(0, 3)}
                </button>
              ))}

            </div>
          )}

          {/* Years */}

          {activeTab === 'year' && (
            <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">

              {years.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    const newDay = Math.min(
                      day,
                      new Date(item, month + 1, 0).getDate()
                    );

                    setYear(item);
                    setDay(newDay);
                    setActiveTab('date');
                  }}
                  className={`p-2 rounded-lg text-sm ${
                    year === item
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-white hover:bg-[#334155]'
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default CustomCalender;
