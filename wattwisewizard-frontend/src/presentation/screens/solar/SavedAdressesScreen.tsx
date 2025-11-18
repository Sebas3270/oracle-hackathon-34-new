import SolarCard from '../../components/SolarCard'
import { Button, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Spinner, useDisclosure } from '@heroui/react'
import { MainLayout } from '../../layouts/MainLayout'
import { IoIosAdd } from 'react-icons/io'
import { useAddresses } from '../../hooks/useAdresses'
import { createAddressAction } from '../../actions/solar.actions'
import { useState } from 'react'
import { useAuthStore } from '../../context/auth.store'
import { useNavigate } from 'react-router'

export const SavedAdressesScreen = () => {

  const { data, isLoading } = useAddresses();
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const {user} = useAuthStore();

  const [kwHour, setKwHour] = useState('');
  const [address, setAddress] = useState('');
  const [ceilingArea, setCeilingArea] = useState('');
  const navigate = useNavigate();

  if(isLoading){
    return <MainLayout>
      <div className='w-screen h-screen flex flex-col justify-center items-center'>
        <Spinner size='lg'/>
      </div>
      
    </MainLayout>
  }

  return (
    <MainLayout>
      <div className='flex flex-row justify-between items-center pb-6 pt-2'>
        <h1 className='text-4xl font-bold'>Saved adresses</h1>
        <Button 
          endContent={<IoIosAdd size={25} />}
          onPress={onOpen}
        >Add address</Button>
      </div>
      
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

          {
            data?.map((solarResponse, index) => <SolarCard
            title={'Address #' + (index + 1)}
            date={solarResponse.creationDate}
            address={solarResponse.address}
            id={solarResponse.id}
            key={solarResponse.id}
          />)
          }
        </div>
        <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Calculate Savings on new address</ModalHeader>
              <ModalBody>
                <form
            className={'space-y-3'}
          >
            <div>
              <Input
                onValueChange={value => setAddress(value)}
                value={address}
                placeholder={'Address'}
                required
              />
            </div>
            <div>
              <Input
                onValueChange={value => setKwHour(value)}
                value={kwHour}
                placeholder={'Kw per hour'}
                required
              />
            </div>
            <div>
              <Input
                onValueChange={value => setCeilingArea(value)}
                value={ceilingArea}
                placeholder={'Ceiling Area (m2)'}
                required
              />
            </div>
          </form>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" 
                  onPress={async () => {
                    try {
                      const data = await createAddressAction(address, kwHour, ceilingArea, user!.id);
                      console.log(data);
                      navigate('/addresses/' + data.id);
                    } catch (error) {
                      
                    }
                    
                  }}
                >
                  Calculate Savings
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </MainLayout>
  )
}
