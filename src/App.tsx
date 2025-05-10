import { Map } from '@/components/Map/Map';
import { POIList } from '@/components/POI/POIList';

const App = () => {
  return (
    <div className="relative w-full h-screen">
      <Map />
      <div className="absolute top-4 right-4 w-80">
        <POIList />
      </div>
    </div>
  );
};

export default App;