export interface Post {
  id: string
  title: string
  location: string
  author: string
  createdAt: string
  description?: string
}

// Mock fetch — replace with real backend
export const fetchPosts = async (): Promise<Post[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        {
          id: '1',
          title: 'DMV Event',
          location: 'Chicago',
          author: 'Zoljargal',
          createdAt: new Date().toISOString(),
          description: 'Join us for a community DMV event with translation support and paperwork help.',
        },
        {
          id: '2',
          title: 'Car Registration Help',
          location: 'Arlington',
          author: 'Bat',
          createdAt: new Date().toISOString(),
          description: 'Need help registering your car? We will go through the steps together.',
        },
      ])
    }, 1000)
  })
}