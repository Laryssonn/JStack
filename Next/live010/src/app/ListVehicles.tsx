
async function getVehicles() {
  await new Promise(resolve => setTimeout(resolve, 1500));

  return ['RS5', 'M2', 'M3', 'RS6', 'Golf GTI', 'Civic Type R', 'Corolla GR', 'Sandero'];
}

export default async function ListVehicles() {
  const vehicles = await getVehicles();

  return (
    <div>
      <ul>
        {vehicles.map(vehicle => <li key={vehicle}>{vehicle}</li>)}
      </ul>
    </div>
  );
}