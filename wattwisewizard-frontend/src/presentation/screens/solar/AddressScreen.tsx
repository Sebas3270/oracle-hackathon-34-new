import { useParams } from 'react-router';
import { MainLayout } from '../../layouts/MainLayout'
import { useAddressById } from '../../hooks/useAdresses';

export const AddressScreen = () => {

  const { id } = useParams();
  const { data } = useAddressById(Number(id));

  console.log(data);

  return (
    <MainLayout>
      <div className="container mx-auto p-4">
  <h2 className="text-3xl font-bold mb-6 text-center">Address Saving Information</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
    
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300">
      {/* < src="https://source.unsplash.com/400x300/?nature,water" alt="Nature" className="w-full h-48 object-cover"> */}
      <div className="p-4">
        <p className="text-gray-600 text-sm mb-4">CO2 Reduction Tons per year</p>
        <h3 className="text-4xl font-semibold mb-2">{data?.co2ReductionTonsYear?.toFixed(3)}</h3>
      </div>
    </div>

    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300">
      {/* <img src="https://source.unsplash.com/400x300/?tech,gadgets" alt="Tech" className="w-full h-48 object-cover"> */}
      <div className="p-4">
        <p className="text-gray-600 text-sm mb-4">Estimated Saving USD per Year</p>
        <h3 className="text-4xl font-semibold mb-2">${Number(data && data.estimatedSavingsUsdYear / 10).toFixed(3)}</h3>
      </div>
    </div>

    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300">
      {/* <img src="https://source.unsplash.com/400x300/?food,cuisine" alt="Food" className="w-full h-48 object-cover"> */}
      <div className="p-4">
        <p className="text-gray-600 text-sm mb-4">Solar portential Kwh Per Yar</p>
        <h3 className="text-4xl font-semibold mb-2">${data?.solarPotentialKwhYear?.toFixed(2)}</h3>
      </div>
    </div>

    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300">
      {/* <img src="https://source.unsplash.com/400x300/?travel,adventure" alt="Travel" className="w-full h-48 object-cover"> */}
      <div className="p-4">
        <p className="text-gray-600 text-sm mb-4">Temperature</p>
        <h3 className="text-4xl font-semibold mb-2">{data?.temperature?.toFixed(2) + '°'}</h3>
      </div>
        
    </div>

  </div>
</div>
    </MainLayout>
  )
}
