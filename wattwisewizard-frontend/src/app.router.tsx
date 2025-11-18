import { createBrowserRouter, Navigate } from "react-router";
import { LogInScreen } from "./presentation/screens/auth/LogInScreen";
import { RegisterScreen } from "./presentation/screens/auth/RegisterScreen";
import { SavedAdressesScreen } from "./presentation/screens/solar/SavedAdressesScreen";
import { InfoScreen } from "./presentation/screens/solar/InfoScreen";
import { AddressScreen } from "./presentation/screens/solar/AddressScreen";
import { AuthenticatedRoute, NotAuthenticatedRoute } from "./presentation/layouts/ProtectedRoutes";

export const appRouter = createBrowserRouter([
    {
        path: '/',
        children: [
            {
                index: true,
                element: <Navigate to="/auth/login"/>
            },
            {
                path: 'addresses',
                element: (<AuthenticatedRoute>
                    <SavedAdressesScreen/>
                </AuthenticatedRoute>)
            },
            {
                path: 'addresses/:id',
                element: (<AuthenticatedRoute>
                    <AddressScreen/>
                </AuthenticatedRoute>)
            },
        ]
    },
    {
        path: '/auth',
        children: [
            {
                index: true,
                element: <Navigate to="/auth/login"/>
            },
            {
                path: 'login',
                element: (<NotAuthenticatedRoute>
                    <LogInScreen/>
                </NotAuthenticatedRoute>)
            },
            {
                path: 'register',
                element: (<NotAuthenticatedRoute>
                    <RegisterScreen/>
                </NotAuthenticatedRoute>)
            },
        ]
    },
    {
        path: '*',
        element: <Navigate to="/"/>
    }
])