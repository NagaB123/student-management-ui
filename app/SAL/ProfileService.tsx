/**
 * Example function to connect to a service layer (API) using fetch.
 * Replace <YOUR_API_URL> and implement authentication/error handling as needed.
 */

import React, { useState } from 'react';

export async function getUserProfile(userId: string) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos/1`);
  if (!response.ok) {
    throw new Error('Failed to fetch user profile');
  }
  return await response.json();
}

// Example usage in a React component
export function ProfileFetcher({ userId }: { userId: string }) {
  const [profile, setProfile] = useState<any>(null);

  React.useEffect(() => {
    getUserProfile(userId)
      .then(setProfile)
      .catch(console.error);
  }, [userId]);

  if (!profile) return null;
  return <>{JSON.stringify(profile)}</>;
}