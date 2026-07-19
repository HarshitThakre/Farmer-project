// import React from 'react';
// import { Stack } from 'expo-router';

// export default function MainLayout() {
//   return (
//     <Stack>
      
//       {/* Login screen */}
//       <Stack.Screen
//         name="Login"
//         options={{
//           headerShown: false, // Hide the header for the login screen
//         }}
//       />

//       {/* Home screen */}
//       <Stack.Screen
//         name="home"
//         options={{
//           headerShown: false, // Hide the header for the home screen
//           title: 'Home',
//         }}
//       />

//       {/* Products screen */}
//       <Stack.Screen
//         name="products"
//         options={{
//           headerShown: true,
//           title: 'Available Products',
//         }}
//       />
//     </Stack>
//   );
// }

import React from 'react';
import { Stack } from 'expo-router';
import ProductPage from './products'; // Import the Product Page

export default function MainLayout() {
  return (
    <Stack>
      {/* Opening screen */}
      <Stack.Screen
        name="Opening"
        options={{
          headerShown: false, // Hide the header for the opening screen
        }}
      />

      {/* Login screen */}
      <Stack.Screen
        name="Login"
        options={{
          headerShown: false, // Hide the header for the login screen
        }}
      />

      {/* Home screen */}
      <Stack.Screen
        name="home"
        options={{
          headerShown: false, // Hide the header for the home screen
          title: 'Home',
        }}
      />

      {/* Main Page screen */}
      <Stack.Screen
        name="MainPage"
        options={{
          headerShown: true,
          title: 'Welcome!',
        }}
      />

      {/* Product Page screen */}
      <Stack.Screen
        name="Products"
        options={{
          headerShown: true,
          title: 'Manage Products',
        }}
      />

       <Stack.Screen
        name="Fertilizers"
        options={{
          headerShown: true,
          title: 'Fertilizers',
        }}
      />

        <Stack.Screen
        name="Machine"
        options={{
          headerShown: true,
          title: 'Machine',
        }}
      />
      <Stack.Screen
        name="Irrigation"
        options={{
          headerShown: true,
          title: 'Irrigation',
        }}
      />
    </Stack>
  );
}



