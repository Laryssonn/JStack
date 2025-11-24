import { Button } from "./Button";
import ListVehicles from "./ListVehicles";

export default async function Home() {

  return (
    <div>
      Hello JStack!<br/>
      <Button>
        <ListVehicles />
      </Button>
    </div>
  );
}
