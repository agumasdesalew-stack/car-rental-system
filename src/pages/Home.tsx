import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Car } from 'lucide-react';
import { TablerToyota } from '../components/icons/tabler/Toyota';
import { TablerHonda } from '../components/icons/tabler/Honda';

// Mock car data
const cars = [
  { id: '1', make: 'Toyota', model: 'Camry', year: 2023, pricePerDay: 50 },
  { id: '2', make: 'Honda', model: 'Civic', year: 2022, pricePerDay: 45 },
];

export function Home() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car) => (
        <Card key={car.id}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {car.make === 'Toyota' ? <TablerToyota className="h-6 w-6" /> : <TablerHonda className="h-6 w-6" />}
              <span>{`${car.make} ${car.model} ${car.year}`}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">${car.pricePerDay}/day</p>
            <Link to={`/car/${car.id}`} className="mt-4 inline-block">
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center space-x-2">
                <Car className="h-5 w-5" />
                <span>Rent Now</span>
              </button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}