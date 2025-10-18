import { useParams } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { TablerToyota } from '../components/icons/tabler/Toyota';
import { TablerHonda } from '../components/icons/tabler/Honda';

// Mock car data
const cars = [
  { id: '1', make: 'Toyota', model: 'Camry', year: 2023, pricePerDay: 50, description: 'Comfortable sedan with great fuel efficiency.' },
  { id: '2', make: 'Honda', model: 'Civic', year: 2022, pricePerDay: 45, description: 'Sporty compact car with modern features.' },
];

export function CarDetails() {
  const { carId } = useParams({ from: '/car/$carId' });
  const car = cars.find((c) => c.id === carId);

  if (!car) {
    return <div className="text-center text-red-600">Car not found</div>;
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          {car.make === 'Toyota' ? <TablerToyota className="h-8 w-8" /> : <TablerHonda className="h-8 w-8" />}
          <span>{`${car.make} ${car.model} ${car.year}`}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 mb-4">${car.pricePerDay}/day</p>
        <p className="text-gray-800 mb-4">{car.description}</p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Book Now
        </button>
      </CardContent>
    </Card>
  );
}