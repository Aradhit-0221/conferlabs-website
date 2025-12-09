import { useState } from 'react';
import RegionSelector, { Region } from '../RegionSelector';

export default function RegionSelectorExample() {
  const [region, setRegion] = useState<Region>("india");
  return <RegionSelector selectedRegion={region} onRegionChange={setRegion} />
}
