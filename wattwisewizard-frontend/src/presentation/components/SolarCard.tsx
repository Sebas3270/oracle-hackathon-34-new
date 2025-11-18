import { Card, CardHeader, Divider, CardBody, CardFooter, Image, Link } from '@heroui/react'
import { MdPlace } from 'react-icons/md';

interface Props {
  title: string;
  date: string;
  address: string;
  id: number;
}

const SolarCard = (props: Props) => {
  return (
   <Card className="hover:shadow-2xl transition-all">
      <CardHeader className="flex gap-3">
        {/* <Image
          alt="heroui logo"
          height={40}
          radius="sm"
          src="https://avatars.githubusercontent.com/u/86160567?s=200&v=4"
          width={40}
        /> */}
        <div className='flex flex-col justify-center items-center min-w-10 min-h-10 bg-black rounded-md'>
          <MdPlace size={25} color='#fff'/>
        </div>
        <div className="flex flex-col">
          <p className="text-md">{props.title}</p>
          <p className="text-small text-default-500">{props.date}</p>
        </div>
      </CardHeader>
      {/* <Divider /> */}
      <CardBody>
        <p className='font-bold'>{props.address}</p>
      </CardBody>
      <Divider />
      <CardFooter>
        <Link showAnchorIcon href={"/addresses/" + props.id.toString()}>
          See information
        </Link>
      </CardFooter>
    </Card>
  )
}

export default SolarCard