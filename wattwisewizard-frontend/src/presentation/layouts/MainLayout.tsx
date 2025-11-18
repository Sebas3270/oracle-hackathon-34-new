import { Avatar, Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Image } from "@heroui/react"
import type { ReactNode } from "react"
import { useAuthStore } from "../context/auth.store"
import { useNavigate } from "react-router"

interface Props {
    children?: ReactNode;
    showBackground?: boolean;
}

export const MainLayout = ({ children, showBackground = true }: Props) => {

    const { isLoggedIn } = useAuthStore();

  return (
    <div className="">
        <div className="flex flex-row justify-between items-center px-6 py-2">
            <div>
                <Image
                    src="/logo_black.png"
                    width={50}
                    height={50}
                />
            </div>

            <div className="flex flex-row gap-2">
                {
                    isLoggedIn
                    ? <LoggedAvatar/>
                    : <UnLoggedButtons/>
                }
            </div>
        </div>
        <div className="px-6 pb-12">
            {children}
        </div>

        {showBackground && <div
            className="fixed inset-0 w-full h-auto object-cover -z-10 opacity-10"
        >
            <Image
                src="/solar_panels_transparent.png"
            />
        </div>}
    </div>
  )
}

const UnLoggedButtons = () => {

    const navigate = useNavigate();

    return (<>
        <Button
            variant="light"
            onPress={() => {
                navigate("/auth/login")
            }}
        >Log In</Button>
        <Button
            onPress={() => {
                navigate("/auth/register")
            }}
            className="bg-black text-white"
        >Register</Button>
    </>)
}

const LoggedAvatar = () => {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    return (<Dropdown>
      <DropdownTrigger>
        <Avatar name={user!.firstName + user!.lastName} />
      </DropdownTrigger>
      <DropdownMenu aria-label="Static Actions">
        <DropdownItem key="copy">{user!.firstName + ' ' + user!.lastName}</DropdownItem>
        <DropdownItem key="check"
            onPress={() => {
                navigate("/addresses")
            }}
        >My adresses</DropdownItem>
        <DropdownItem 
            key="delete" className="text-danger" color="danger"
            onClick={async () => {
                const result = await logout();
                if(result){
                    navigate("/");
                }
            }}
        >
          Sign out
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>);
}