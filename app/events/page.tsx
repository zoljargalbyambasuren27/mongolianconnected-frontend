'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Event {
  id: string
  title: string
  imageUrl: string
  date: string // ISO string
  description: string
  location: string
  price: number
  currency: string
  joiningCount: number
  artists: string[]
  guests: string[]
}

const SAMPLE_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Mongolian Cultural Festival 2024',
    imageUrl: 'https://placehold.co/600x400/png?text=Festival',
    date: '2024-07-11T10:00:00',
    description: 'Join us for a day of celebration with traditional music, dance, and food. Experience the rich heritage of Mongolia right here in the US.',
    location: 'Central Park, New York, NY',
    price: 0,
    currency: 'USD',
    joiningCount: 342,
    artists: ['Altai Band', 'Khusugtun'],
    guests: ['Ambassador of Mongolia'],
  },
  {
    id: '2',
    title: 'Live Concert: The Hu',
    imageUrl: 'https://placehold.co/600x400/png?text=Concert',
    date: '2024-08-20T19:00:00',
    description: 'The Hu is back! Catch them live on their world tour.',
    location: 'The Wiltern, Los Angeles, CA',
    price: 55.00,
    currency: 'USD',
    joiningCount: 1250,
    artists: ['The Hu'],
    guests: [],
  },
  {
    id: '3',
    title: 'Community Networking Night',
    imageUrl: 'https://placehold.co/600x400/png?text=Networking',
    date: '2024-06-15T18:00:00',
    description: 'A great opportunity to meet fellow Mongolians and professionals in the area.',
    location: 'WeWork, San Francisco, CA',
    price: 15.00,
    currency: 'USD',
    joiningCount: 85,
    artists: [],
    guests: ['Local Business Leaders'],
  }
]

export default function EventsPage() {
  const [events] = useState<Event[]>(SAMPLE_EVENTS)
  const router = useRouter()

  return (
    <div className="min-h-screen py-10 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-900">Upcoming Events</h1>
        <div className="space-y-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} router={router} />
          ))}
        </div>
      </div>
    </div>
  )
}

function EventCard({ event, router }: { event: Event; router: any }) {
  const eventDate = new Date(event.date)
  const dateString = eventDate.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const timeString = eventDate.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col md:flex-row">
      <div className="md:w-1/3 relative h-48 md:h-auto bg-gray-200">
        <img 
          src={event.imageUrl} 
          alt={event.title} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6 md:w-2/3 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h2 className="text-2xl font-bold text-gray-800">{event.title}</h2>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${event.price === 0 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
              {event.price === 0 ? 'Free' : `${event.currency} ${event.price.toFixed(2)}`}
            </span>
          </div>
          
          <div className="text-sm text-blue-600 font-semibold mb-3">
            {dateString} at {timeString}
          </div>

          <div className="flex items-center text-gray-600 mb-3 text-sm">
            <span className="mr-2">📍</span>
            <span>{event.location}</span>
          </div>

          <p className="text-gray-600 mb-4 text-sm line-clamp-2">
            {event.description}
          </p>

          <div className="text-sm text-gray-700 mb-4 space-y-1">
            {event.artists.length > 0 && (
              <div>
                <span className="font-semibold">Artists: </span>
                {event.artists.join(', ')}
              </div>
            )}
            {event.guests.length > 0 && (
              <div>
                <span className="font-semibold">Guests: </span>
                {event.guests.join(', ')}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
          <div className="flex items-center space-x-2 text-gray-700" title={`${event.joiningCount} people are going`}>
            <span className="text-xl">🙋‍♂️</span>
            <span className="font-medium text-sm">{event.joiningCount} going</span>
          </div>
          <button 
            onClick={() => router.push(`/events/${event.id}`)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 text-sm"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}