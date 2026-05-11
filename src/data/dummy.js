export const currentUser = {
  id: 'u1',
  username: 'parv_jain',
  fullName: 'Parv Jain',
  profilePic: 'https://randomuser.me/api/portraits/men/32.jpg',
  bio: 'Software Developer | Meme Enthusiast | Binge Watcher 🚀',
  followers: 1250,
  following: 840,
  posts: 42
};

export const usersData = [
  { id: 'u2', username: 'ankan', fullName: 'Ankan', profilePic: 'https://i.pravatar.cc/150?u=ankan', bio: 'Living life one frame at a time.', followers: 230, following: 150 },
  { id: 'u3', username: 'akshat', fullName: 'Akshat', profilePic: 'https://i.pravatar.cc/150?u=akshat', bio: 'Breaking Bad fanatic 🧪', followers: 450, following: 300 },
  { id: 'u4', username: 'dinesh', fullName: 'Dinesh', profilePic: 'https://i.pravatar.cc/150?u=dinesh', bio: 'Into the Upside Down 🚲', followers: 120, following: 80 },
  { id: 'u5', username: 'aarav', fullName: 'Aarav', profilePic: 'https://i.pravatar.cc/150?u=aarav', bio: 'The Boys are back in town.', followers: 890, following: 400 },
  { id: 'u6', username: 'shivraj', fullName: 'Shivraj', profilePic: 'https://i.pravatar.cc/150?u=shivraj', bio: 'From town resident 🌲', followers: 340, following: 210 },
  { id: 'u7', username: 'tanishq', fullName: 'Tanishq', profilePic: 'https://i.pravatar.cc/150?u=tanishq', bio: 'Just chilling here.', followers: 560, following: 430 },
  { id: 'u8', username: 'rohit_sharma', fullName: 'Rohit Sharma', profilePic: 'https://i.pravatar.cc/150?u=rohit', bio: 'Hitman 🏏 | 45', followers: '32M', following: 120 },
  { id: 'u9', username: 'homelander_fan', fullName: 'Homelander Fan', profilePic: 'https://i.pravatar.cc/150?u=homelander', bio: 'Vought Intl CEO.', followers: '2.1M', following: 12 },
  { id: 'u10', username: 'heisenberg', fullName: 'Walter White', profilePic: 'https://i.pravatar.cc/150?u=heisenberg', bio: 'I am the danger.', followers: '1.5M', following: 1 },
  { id: 'u11', username: 'eleven_eggos', fullName: 'Eleven', profilePic: 'https://i.pravatar.cc/150?u=eleven', bio: 'Friends don\'t lie.', followers: '3.4M', following: 50 },
  { id: 'u12', username: 'from_town', fullName: 'From TV Fan', profilePic: 'https://i.pravatar.cc/150?u=from', bio: 'Close the windows at night.', followers: '500K', following: 100 },
];

export const storiesData = [
  { id: 's1', user: usersData[0], viewed: false, image: 'https://picsum.photos/seed/ankan/400/800' },
  { id: 's2', user: usersData[1], viewed: false, image: 'https://picsum.photos/seed/akshat/400/800' },
  { id: 's3', user: usersData[6], viewed: false, image: 'https://picsum.photos/seed/rohit/400/800' },
  { id: 's4', user: usersData[7], viewed: true, image: 'https://picsum.photos/seed/boys/400/800' },
  { id: 's5', user: usersData[8], viewed: true, image: 'https://picsum.photos/seed/bb/400/800' },
  { id: 's6', user: usersData[9], viewed: true, image: 'https://picsum.photos/seed/st/400/800' },
];

export const postsData = [
  {
    id: 'p1', user: usersData[7], image: 'https://picsum.photos/seed/boyspost/800/600',
    caption: 'I can do whatever I want. #TheBoys #Vought', likes: 8543, comments: 420, timestamp: '2 hours ago', isLiked: false, isSaved: false
  },
  {
    id: 'p2', user: usersData[8], image: 'https://picsum.photos/seed/bbpost/800/600',
    caption: 'I am not in danger, Skyler. I am the danger. 🧪⚗️ #BreakingBad #Heisenberg', likes: 12054, comments: 890, timestamp: '5 hours ago', isLiked: true, isSaved: true
  },
  {
    id: 'p3', user: usersData[10], image: 'https://picsum.photos/seed/frompost/800/600',
    caption: 'Did anyone figure out where the electricity comes from yet? 🌲🏠 #FromTV #Monsters', likes: 3412, comments: 156, timestamp: '8 hours ago', isLiked: false, isSaved: false
  },
  {
    id: 'p4', user: usersData[9], image: 'https://picsum.photos/seed/stpost/800/600',
    caption: 'Friends don\'t lie. 🧇🚲 #StrangerThings #UpsideDown', likes: 9876, comments: 543, timestamp: '12 hours ago', isLiked: false, isSaved: false
  },
  {
    id: 'p5', user: usersData[6], image: 'https://picsum.photos/seed/cricket/800/600',
    caption: 'Training hard for the upcoming series. 🏏💪 #Cricket #Hitman', likes: 45000, comments: 1200, timestamp: '1 day ago', isLiked: true, isSaved: false
  },
  {
    id: 'p6', user: usersData[0], image: 'https://picsum.photos/seed/nature/800/600',
    caption: 'Nature is beautiful! 🍃 #photography', likes: 342, comments: 20, timestamp: '10 hours ago', isLiked: false, isSaved: false
  },
  {
    id: 'p7', user: usersData[1], image: 'https://picsum.photos/seed/setup/800/600',
    caption: 'Just rewatched Season 4 of #BreakingBad. Masterpiece.', likes: 512, comments: 45, timestamp: '14 hours ago', isLiked: false, isSaved: false
  },
];

export const notificationsData = [
  { id: 'n1', type: 'like', user: usersData[8], target: 'your post', time: '5m' },
  { id: 'n2', type: 'comment', user: usersData[3], target: 'your post: "Diabolical!"', time: '1h' },
  { id: 'n3', type: 'follow', user: usersData[6], target: 'you', time: '2h' },
];

export const messagesData = [
  { id: 'm1', user: usersData[8], lastMessage: 'We need to cook.', time: '10:30 AM', unread: true },
  { id: 'm2', user: usersData[1], lastMessage: 'Check out this new Breaking Bad theory.', time: 'Yesterday', unread: true },
  { id: 'm3', user: usersData[6], lastMessage: 'Good game yesterday.', time: 'Monday', unread: false },
];

export const getAllUsers = () => [currentUser, ...usersData];
