
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SchedulePage() {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const [viewMode, setViewMode] = useState('day'); // 'day' or 'week'

  const getNextWeekDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        }),
        fullLabel: date.toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric',
          month: 'long', 
          day: 'numeric' 
        })
      });
    }
    return dates;
  };

  const timeSlots = [
    { time: '06:00', price: 45, booked: false, period: 'Early Morning', bookedBy: null },
    { time: '07:00', price: 45, booked: false, period: 'Early Morning', bookedBy: null },
    { time: '08:00', price: 45, booked: true, period: 'Early Morning', bookedBy: 'Thunder FC' },
    { time: '09:00', price: 60, booked: false, period: 'Off-Peak', bookedBy: null },
    { time: '10:00', price: 60, booked: false, period: 'Off-Peak', bookedBy: null },
    { time: '11:00', price: 60, booked: false, period: 'Off-Peak', bookedBy: null },
    { time: '12:00', price: 60, booked: true, period: 'Off-Peak', bookedBy: 'City United' },
    { time: '13:00', price: 60, booked: false, period: 'Off-Peak', bookedBy: null },
    { time: '14:00', price: 60, booked: false, period: 'Off-Peak', bookedBy: null },
    { time: '15:00', price: 60, booked: false, period: 'Off-Peak', bookedBy: null },
    { time: '16:00', price: 60, booked: true, period: 'Off-Peak', bookedBy: 'Riverside Rangers' },
    { time: '17:00', price: 60, booked: false, period: 'Off-Peak', bookedBy: null },
    { time: '18:00', price: 80, booked: false, period: 'Peak Hours', bookedBy: null },
    { time: '19:00', price: 80, booked: true, period: 'Peak Hours', bookedBy: 'Elite Warriors' },
    { time: '20:00', price: 80, booked: false, period: 'Peak Hours', bookedBy: null },
    { time: '21:00', price: 80, booked: false, period: 'Peak Hours', bookedBy: null },
    { time: '22:00', price: 80, booked: true, period: 'Peak Hours', bookedBy: 'Night Hawks' }
  ];

  const upcomingBookings = [
    {
      date: 'Today',
      time: '08:00 - 09:00',
      team: 'Thunder FC',
      players: 12,
      status: 'Confirmed'
    },
    {
      date: 'Today',
      time: '12:00 - 13:00',
      team: 'City United',
      players: 16,
      status: 'Confirmed'
    },
    {
      date: 'Today',
      time: '16:00 - 17:00',
      team: 'Riverside Rangers',
      players: 14,
      status: 'Confirmed'
    },
    {
      date: 'Today',
      time: '19:00 - 20:00',
      team: 'Elite Warriors',
      players: 18,
      status: 'Confirmed'
    },
    {
      date: 'Today',
      time: '22:00 - 23:00',
      team: 'Night Hawks',
      players: 10,
      status: 'Confirmed'
    }
  ];

  const nextWeekDates = getNextWeekDates();
  const selectedDateInfo = nextWeekDates.find(d => d.value === selectedDate);

  const getAvailabilityStats = () => {
    const total = timeSlots.length;
    const booked = timeSlots.filter(slot => slot.booked).length;
    const available = total - booked;
    return { total, booked, available };
  };

  const stats = getAvailabilityStats();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2 cursor-pointer">
              <div className="w-10 h-10 flex items-center justify-center bg-green-600 rounded-lg">
                <i className="ri-football-line text-white text-xl"></i>
              </div>
              <span className="font-['Pacifico'] text-2xl text-gray-800">FieldBook</span>
            </Link>

            <div className="flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Home</Link>
              <Link href="/booking" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Book Now</Link>
              <Link href="/schedule" className="text-green-600 font-semibold cursor-pointer">Schedule</Link>
              <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Contact</Link>
              <Link href="/booking" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors whitespace-nowrap cursor-pointer">Book Field</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-green-600 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4">Field Schedule</h1>
              <p className="text-xl text-green-100">View real-time availability and book your slot</p>
            </div>
            <div className="mt-6 md:mt-0">
              <Link href="/booking" className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-lg">
                <i className="ri-check-line text-green-600 text-2xl"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.available}</p>
                <p className="text-gray-600">Available Slots</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 flex items-center justify-center bg-red-100 rounded-lg">
                <i className="ri-close-line text-red-600 text-2xl"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.booked}</p>
                <p className="text-gray-600">Booked Slots</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-lg">
                <i className="ri-calendar-line text-blue-600 text-2xl"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
                <p className="text-gray-600">Total Slots</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Schedule View */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              {/* Date Selection */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 sm:mb-0">
                  {selectedDateInfo?.fullLabel}
                </h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode('day')}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                      viewMode === 'day' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Day View
                  </button>
                  <button
                    onClick={() => setViewMode('week')}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                      viewMode === 'week' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Week View
                  </button>
                </div>
              </div>

              {/* Date Tabs */}
              <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
                {nextWeekDates.map((date) => (
                  <button
                    key={date.value}
                    onClick={() => setSelectedDate(date.value)}
                    className={`flex-shrink-0 px-4 py-3 rounded-lg text-center transition-colors whitespace-nowrap ${
                      selectedDate === date.value
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <div className="text-sm font-medium">{date.label}</div>
                  </button>
                ))}
              </div>

              {/* Time Slots Grid */}
              <div className="space-y-3">
                <div className="grid grid-cols-4 gap-4 text-sm font-medium text-gray-600 px-4">
                  <div>Time</div>
                  <div>Price</div>
                  <div>Status</div>
                  <div>Action</div>
                </div>
                
                {timeSlots.map((slot, index) => (
                  <div key={index} className={`grid grid-cols-4 gap-4 items-center p-4 rounded-lg border ${
                    slot.booked 
                      ? 'bg-red-50 border-red-200' 
                      : 'bg-green-50 border-green-200'
                  }`}>
                    <div className="font-medium text-gray-800">
                      {slot.time}
                      <div className="text-xs text-gray-600">{slot.period}</div>
                    </div>
                    <div className="font-semibold text-gray-800">
                      ${slot.price}/hr
                    </div>
                    <div>
                      {slot.booked ? (
                        <div>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Booked
                          </span>
                          <div className="text-xs text-gray-600 mt-1">{slot.bookedBy}</div>
                        </div>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Available
                        </span>
                      )}
                    </div>
                    <div>
                      {slot.booked ? (
                        <span className="text-gray-500 text-sm">Reserved</span>
                      ) : (
                        <Link 
                          href="/booking" 
                          className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Book Slot
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Book */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Book</h3>
              <p className="text-gray-600 mb-4">Find and book the next available slot</p>
              <Link href="/booking" className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors cursor-pointer block text-center whitespace-nowrap">
                Book Next Available
              </Link>
            </div>

            {/* Today's Bookings */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Today's Bookings</h3>
              <div className="space-y-4">
                {upcomingBookings.map((booking, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-800">{booking.team}</span>
                      <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                        {booking.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      <div>{booking.time}</div>
                      <div>{booking.players} players</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Pricing</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Early Morning (6-9am)</span>
                  <span className="font-semibold text-gray-800">$45/hr</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Off-Peak (9am-6pm)</span>
                  <span className="font-semibold text-gray-800">$60/hr</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Peak Hours (6-11pm)</span>
                  <span className="font-semibold text-gray-800">$80/hr</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Need Help?</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-phone-line text-green-600"></i>
                  </div>
                  <span className="text-gray-700">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-mail-line text-green-600"></i>
                  </div>
                  <span className="text-gray-700">info@fieldbook.com</span>
                </div>
              </div>
              <Link href="/contact" className="w-full mt-4 border border-green-600 text-green-600 py-2 rounded-lg font-semibold hover:bg-green-50 transition-colors cursor-pointer block text-center whitespace-nowrap">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
