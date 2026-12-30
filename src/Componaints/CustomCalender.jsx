import React, { useState, useEffect } from 'react';
import { CalendarDays } from 'lucide-react';

const CustomCalender = ({ value, onChange, closeCalendar }) => {

  const [showCalendar, setShowCalendar] = useState(false);
  const [activeTab, setActiveTab] = useState('date');

  const today = new Date();

  const [day, setDay] = useState(today.getDate());
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  useEffect(() => {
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

  const selectDate = () => {
    const formattedDate = [
      String(day).padStart(2, '0'),
      String(month + 1).padStart(2, '0'),
      year
    ].join('-');

    onChange?.(formattedDate);

    setShowCalendar(false);
    closeCalendar?.();
  };

  return (
    <div className="relative inline-flex items-center justify-center w-[42px] sm:w-[50px] mr-[10px] shrink-0">

      {/* Calendar Button */}

      <button
        type="button"
        onClick={() => setShowCalendar(!showCalendar)}
        className="w-[42px] h-[42px] sm:w-[50px] sm:h-[50px] flex items-center justify-center bg-[#1B1E27] border border-[#334155] rounded-lg"
      >
        <CalendarDays size={22} className="text-white" />
      </button>

      {showCalendar && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 w-[240px] max-w-[calc(100vw-32px)] bg-[#1B1E27] border border-[#334155] rounded-xl p-3 shadow-xl">

          {/* Date Header */}

          <div className="flex justify-between gap-1.5 mb-3">

            <button
              type="button"
              onClick={() => setActiveTab('date')}
              className="text-white bg-[#334155] px-2 py-1.5 rounded-lg"
            >
              {String(day).padStart(2, '0')}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('month')}
              className="text-white bg-[#334155] px-2 py-1.5 rounded-lg"
            >
              {months[month]}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('year')}
              className="text-white bg-[#334155] px-2 py-1.5 rounded-lg"
            >
              {year}
            </button>

          </div>

          {/* Days */}

          {activeTab === 'date' && (
            <div className="grid grid-cols-7 gap-1.5">
              {days.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setDay(item)}
                  className={`p-1.5 rounded-lg text-xs ${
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
            <div className="grid grid-cols-3 gap-1.5">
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
                  className={`p-1.5 rounded-lg text-xs ${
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
            <div className="grid grid-cols-3 gap-1.5 max-h-48 overflow-y-auto">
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
                  className={`p-1.5 rounded-lg text-xs ${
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

          {/* Done Button */}

          <button
            type="button"
            onClick={selectDate}
            className="w-full mt-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-1.5 rounded-lg text-sm"
          >
            Done
          </button>

        </div>
      )}

    </div>
  );
};

export default CustomCalender;