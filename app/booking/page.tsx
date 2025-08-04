
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BookingPage() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [duration, setDuration] = useState('1');
  const [playerName, setPlayerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [teamName, setTeamName] = useState('');
  const [players, setPlayers] = useState('10');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const timeSlots = [
    { time: '06:00', price: 45, available: true, period: 'Early Morning' },
    { time: '07:00', price: 45, available: true, period: 'Early Morning' },
    { time: '08:00', price: 45, available: false, period: 'Early Morning' },
    { time: '09:00', price: 60, available: true, period: 'Off-Peak' },
    { time: '10:00', price: 60, available: true, period: 'Off-Peak' },
    { time: '11:00', price: 60, available: true, period: 'Off-Peak' },
    { time: '12:00', price: 60, available: false, period: 'Off-Peak' },
    { time: '13:00', price: 60, available: true, period: 'Off-Peak' },
    { time: '14:00', price: 60, available: true, period: 'Off-Peak' },
    { time: '15:00', price: 60, available: true, period: 'Off-Peak' },
    { time: '16:00', price: 60, available: false, period: 'Off-Peak' },
    { time: '17:00', price: 60, available: true, period: 'Off-Peak' },
    { time: '18:00', price: 80, available: true, period: 'Peak Hours' },
    { time: '19:00', price: 80, available: false, period: 'Peak Hours' },
    { time: '20:00', price: 80, available: true, period: 'Peak Hours' },
    { time: '21:00', price: 80, available: true, period: 'Peak Hours' },
    { time: '22:00', price: 80, available: false, period: 'Peak Hours' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime || !playerName || !email || !phone) {
      alert('Please fill in all required fields');
      return;
    }
    setShowConfirmation(true);
  };

  const calculateTotal = () => {
    const slot = timeSlots.find(slot => slot.time === selectedTime);
    if (!slot) return 0;
    return slot.price * parseInt(duration);
  };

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
        })
      });
    }
    return dates;
  };

  const nextWeekDates = getNextWeekDates();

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
              <Link href="/booking" className="text-green-600 font-semibold cursor-pointer">Book Now</Link>
              <Link href="/schedule" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Schedule</Link>
              <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors cursor-pointer">Contact</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-green-600 text-white py-12">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Book Your Field</h1>
          <p className="text-xl text-green-100">Reserve your preferred time slot and get ready to play</p>
        </div>
      </div>

      {showConfirmation ? (
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
                <i className="ri-check-line text-green-600 text-3xl"></i>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
              <p className="text-gray-600">Your field reservation has been successfully booked</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-lg mb-4">Booking Details</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600">Date</p>
                  <p className="font-semibold">{nextWeekDates.find(d => d.value === selectedDate)?.label}</p>
                </div>
                <div>
                  <p className="text-gray-600">Time</p>
                  <p className="font-semibold">{selectedTime} ({duration} hour{parseInt(duration) > 1 ? 's' : ''})</p>
                </div>
                <div>
                  <p className="text-gray-600">Team</p>
                  <p className="font-semibold">{teamName || 'Individual Booking'}</p>
                </div>
                <div>
                  <p className="text-gray-600">Players</p>
                  <p className="font-semibold">{players} players</p>
                </div>
                <div>
                  <p className="text-gray-600">Contact</p>
                  <p className="font-semibold">{playerName}</p>
                </div>
                <div>
                  <p className="text-gray-600">Total Cost</p>
                  <p className="font-semibold text-green-600">${calculateTotal()}</p>
                </div>
              </div>
            </div>

            <div className="text-center space-y-4">
              <p className="text-gray-600 mb-6">
                A confirmation email has been sent to {email}. Please arrive 15 minutes before your scheduled time.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/schedule" className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors cursor-pointer text-center whitespace-nowrap">
                  View Schedule
                </Link>
                <button 
                  onClick={() => {
                    setShowConfirmation(false);
                    setSelectedDate('');
                    setSelectedTime('');
                    setPlayerName('');
                    setEmail('');
                    setPhone('');
                    setTeamName('');
                  }}
                  className="border border-green-600 text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors whitespace-nowrap"
                >
                  Book Another Slot
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="container mx-auto px-6 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-8">Reserve Your Slot</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Date Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Select Date *</label>
                    <div className="grid grid-cols-7 gap-2">
                      {nextWeekDates.map((date) => (
                        <button
                          key={date.value}
                          type="button"
                          onClick={() => setSelectedDate(date.value)}
                          className={`p-3 text-center rounded-lg border transition-colors whitespace-nowrap ${
                            selectedDate === date.value
                              ? 'bg-green-600 text-white border-green-600'
                              : 'bg-white text-gray-700 border-gray-300 hover:border-green-300'
                          }`}
                        >
                          <div className="text-xs">{date.label.split(' ')[0]}</div>
                          <div className="text-sm font-semibold">{date.label.split(' ')[2]}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Selection */}
                  {selectedDate && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Available Time Slots *</label>
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!slot.available}
                            onClick={() => setSelectedTime(slot.time)}
                            className={`p-3 rounded-lg border text-center transition-colors whitespace-nowrap ${
                              !slot.available
                                ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                                : selectedTime === slot.time
                                ? 'bg-green-600 text-white border-green-600'
                                : 'bg-white text-gray-700 border-gray-300 hover:border-green-300'
                            }`}
                          >
                            <div className="font-semibold">{slot.time}</div>
                            <div className="text-xs">${slot.price}/hr</div>
                            {!slot.available && <div className="text-xs text-red-500">Booked</div>}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Duration */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration (hours) *</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent pr-8"
                    >
                      <option value="1">1 hour</option>
                      <option value="2">2 hours</option>
                      <option value="3">3 hours</option>
                      <option value="4">4 hours</option>
                    </select>
                  </div>

                  {/* Player Details */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Your Name *</label>
                      <input
                        type="text"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="(555) 123-4567"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Team Name (Optional)</label>
                      <input
                        type="text"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Enter team name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number of Players</label>
                    <select
                      value={players}
                      onChange={(e) => setPlayers(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent pr-8"
                    >
                      <option value="6">6 players (3v3)</option>
                      <option value="8">8 players (4v4)</option>
                      <option value="10">10 players (5v5)</option>
                      <option value="12">12 players (6v6)</option>
                      <option value="14">14 players (7v7)</option>
                      <option value="16">16 players (8v8)</option>
                      <option value="18">18 players (9v9)</option>
                      <option value="20">20 players (10v10)</option>
                      <option value="22">22 players (11v11)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors whitespace-nowrap"
                  >
                    Confirm Booking - ${calculateTotal()}
                  </button>
                </form>
              </div>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-8 sticky top-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Booking Summary</h3>

                {selectedDate && selectedTime ? (
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-semibold">{nextWeekDates.find(d => d.value === selectedDate)?.label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-semibold">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-semibold">{duration} hour{parseInt(duration) > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Players:</span>
                      <span className="font-semibold">{players} players</span>
                    </div>
                    <hr className="my-4" />
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold">Total:</span>
                      <span className="font-bold text-green-600">${calculateTotal()}</span>
                    </div>

                    <div className="mt-6 p-4 bg-green-50 rounded-lg">
                      <div className="flex items-start space-x-3">
                        <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                          <i className="ri-information-line text-green-600"></i>
                        </div>
                        <div className="text-sm text-green-800">
                          <p className="font-semibold mb-1">What's Included:</p>
                          <ul className="space-y-1">
                            <li>• Full field access</li>
                            <li>• Basic equipment (goals, balls)</li>
                            <li>• Changing room facilities</li>
                            <li>• Parking space</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full mx-auto mb-4">
                      <i className="ri-calendar-line text-gray-400 text-xl"></i>
                    </div>
                    <p>Select date and time to see booking summary</p>
                  </div>
                )}
              </div>

              {/* Facility Info */}
              <div className="bg-white rounded-xl shadow-lg p-8 mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Facility Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <i className="ri-map-pin-line text-green-600"></i>
                    </div>
                    <span className="text-gray-700">123 Sports Avenue, City Center</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <i className="ri-phone-line text-green-600"></i>
                    </div>
                    <span className="text-gray-700">(555) 123-4567</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <i className="ri-time-line text-green-600"></i>
                    </div>
                    <span className="text-gray-700">6:00 AM - 11:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
