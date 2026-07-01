export const mockCars = [
  {
    id: "1",
    make: "Tesla",
    model: "Model S",
    year: 2024,
    price: 85000,
    condition: "New",
    mileage: 0,
    fuelType: "Electric",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=2000",
    description: "Experience the future of driving with the all-new Tesla Model S. Featuring dual motor all-wheel drive, autopilot capabilities, and a sleek aerodynamic design."
  },
  {
    id: "2",
    make: "Porsche",
    model: "911 Carrera",
    year: 2024,
    price: 114000,
    condition: "New",
    mileage: 12,
    fuelType: "Gasoline",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1503376713356-20f6266d4b9e?auto=format&fit=crop&q=80&w=2000",
    description: "The iconic Porsche 911 Carrera. Unmatched performance, timeless design, and an exhilarating driving experience."
  },
  {
    id: "3",
    make: "BMW",
    model: "M4 Competition",
    year: 2024,
    price: 82000,
    condition: "New",
    mileage: 5,
    fuelType: "Gasoline",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=2000",
    description: "Aggressive styling meets track-ready performance. The M4 Competition delivers thrilling power and precision handling."
  },
  {
    id: "4",
    make: "Audi",
    model: "RS e-tron GT",
    year: 2024,
    price: 147000,
    condition: "New",
    mileage: 20,
    fuelType: "Electric",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=2000",
    description: "Audi's flagship electric sports car. Stunning design, incredible acceleration, and luxurious comfort."
  },
  {
    id: "5",
    make: "Mercedes-Benz",
    model: "C-Class",
    year: 2021,
    price: 35000,
    condition: "Used",
    mileage: 32000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=2000",
    description: "Luxury and comfort in a compact executive sedan. Well-maintained with low mileage and premium features."
  },
  {
    id: "6",
    make: "Toyota",
    model: "Camry",
    year: 2020,
    price: 22000,
    condition: "Used",
    mileage: 45000,
    fuelType: "Hybrid",
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&q=80&w=2000",
    description: "Reliable, fuel-efficient, and practical. The perfect daily driver with a hybrid powertrain for maximum economy."
  },
  {
    id: "7",
    make: "Ford",
    model: "Mustang GT",
    year: 2019,
    price: 38000,
    condition: "Used",
    mileage: 28000,
    fuelType: "Gasoline",
    transmission: "Manual",
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42a5?auto=format&fit=crop&q=80&w=2000",
    description: "Classic American muscle. V8 power, manual transmission, and an unforgettable exhaust note."
  },
  {
    id: "8",
    make: "Honda",
    model: "Civic Type R",
    year: 2021,
    price: 42000,
    condition: "Used",
    mileage: 18000,
    fuelType: "Gasoline",
    transmission: "Manual",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=2000",
    description: "The ultimate hot hatch. Track-focused performance, aggressive styling, and everyday usability."
  }
];

export const getCars = async () => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockCars);
    }, 800);
  });
};

export const getCarById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const car = mockCars.find(c => c.id === id);
      if (car) {
        resolve(car);
      } else {
        reject(new Error("Car not found"));
      }
    }, 500);
  });
};
