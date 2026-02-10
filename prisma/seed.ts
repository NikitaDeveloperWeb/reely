import { hashSync } from 'bcrypt';
import prisma from './prisma-client.ts';
import { constants } from './constants.ts';
import 'dotenv/config';

async function up() {
  console.log('user - create');
  await prisma.user.createMany({
    data: [
      {
        id: constants.ids.users[0],
        username: 'admin',
        firstname: 'admin',
        lastName: 'admin',
        phone: '89518054459',
        password: hashSync('12345678', 10),
        email: 'admin@gmail.com',
        role: 'ADMIN',
      },
      {
        id: constants.ids.users[1],
        username: 'NikRus',
        firstname: 'Nikita',
        lastName: 'Rusakov',
        phone: '89518054443',
        password: hashSync('12345678', 10),
        email: 'rusakdeveloper@gmail.com',
        emailVerified: new Date(),
        role: 'USER',
      },
      {
        id: constants.ids.users[2],
        username: 'VladilenDev',
        firstname: 'Vladilen',
        lastName: 'Minin',
        phone: '89518054413',
        password: hashSync('12345678', 10),
        email: 'vladilen@gmail.com',
        emailVerified: new Date(),
        role: 'USER',
      },
      {
        id: constants.ids.users[3],
        username: 'Gorotoro',
        firstname: 'Vladimir',
        lastName: 'Kushakov',
        phone: '89513054443',
        password: hashSync('12345678', 10),
        email: 'vladimir@gmail.com',
        emailVerified: new Date(),
        role: 'USER',
      },
      {
        id: constants.ids.users[4],
        username: 'Svitik',
        firstname: 'Svetlana',
        lastName: 'Muratova',
        phone: '89513052433',
        password: hashSync('12345678', 10),
        email: 'muratova@gmail.com',
        emailVerified: new Date(),
        role: 'USER',
      },
      {
        id: constants.ids.users[5],
        username: 'Svitik',
        firstname: 'Svetlana',
        lastName: 'Muratova',
        phone: '89513052933',
        password: hashSync('12345678', 10),
        email: 'muratova2@gmail.com',
        emailVerified: new Date(),
        role: 'USER',
      },
      {
        id: constants.ids.users[6],
        username: 'Svitik',
        firstname: 'Svetlana',
        lastName: 'Muratova',
        phone: '89513057933',
        password: hashSync('12345678', 10),
        email: 'muratova32@gmail.com',
        emailVerified: new Date(),
        role: 'USER',
      },
      {
        id: constants.ids.users[7],
        username: 'Svitik',
        firstname: 'Svetlana',
        lastName: 'Muratova',
        phone: '89513057913',
        password: hashSync('12345678', 10),
        email: 'muratova322@gmail.com',
        emailVerified: new Date(),
        role: 'USER',
      },
      {
        id: constants.ids.users[8],
        username: 'Svitik',
        firstname: 'Svetlana',
        lastName: 'Muratova',
        phone: '895130579193',
        password: hashSync('12345678', 10),
        email: 'muratov2a322@gmail.com',
        emailVerified: new Date(),
        role: 'USER',
      },
      {
        id: constants.ids.users[9],
        username: 'Svitik',
        firstname: 'Svetlana',
        lastName: 'Muratova',
        phone: '88130579193',
        password: hashSync('12345678', 10),
        email: 'muratov22a322@gmail.com',
        emailVerified: new Date(),
        role: 'USER',
      },
    ],
  });

  console.log('category - create');
  await prisma.category.createMany({
    data: [
      {
        id: constants.ids.categories[0],
        name: 'Популярное',
      },
      {
        id: constants.ids.categories[1],
        name: 'Видеоигры',
      },
      {
        id: constants.ids.categories[2],
        name: 'Разработка',
      },
      {
        id: constants.ids.categories[3],
        name: 'Музыка',
      },
      {
        id: constants.ids.categories[4],
        name: 'Путешествия',
      },
      {
        id: constants.ids.categories[5],
        name: 'Кулинария',
      },
      {
        id: constants.ids.categories[6],
        name: 'Подкасты',
      },
    ],
  });
  console.log('channels - create');
  await prisma.channel.createMany({
    data: [
      {
        id: constants.ids.channels[0],
        name: 'FrontendForDev',
        description: constants.channels.description,
        userId: constants.ids.users[1],
      },
      {
        id: constants.ids.channels[1],
        name: 'Nikita Rusakov',
        userId: constants.ids.users[2],
        description: constants.channels.description,
      },
      {
        id: constants.ids.channels[2],
        name: 'Travel Map',
        userId: constants.ids.users[3],
        description: constants.channels.description,
      },
      {
        id: constants.ids.channels[3],
        name: 'Dota Plus',
        userId: constants.ids.users[4],
        description: constants.channels.description,
      },
      {
        id: constants.ids.channels[4],
        name: 'Cakes',
        userId: constants.ids.users[5],
        description: constants.channels.description,
      },
    ],
  });
  console.log('avatar - create');
  await prisma.avatar.createMany({
    data: [
      {
        userId: constants.ids.users[0],
        src: constants.avatars.users[0],
      },
      {
        userId: constants.ids.users[1],
        src: constants.avatars.users[1],
      },
      {
        userId: constants.ids.users[2],
        src: constants.avatars.users[2],
      },
      {
        userId: constants.ids.users[3],
        src: constants.avatars.users[3],
      },
      {
        userId: constants.ids.users[4],
        src: constants.avatars.users[4],
      },
      {
        channelId: constants.ids.channels[0],
        src: constants.avatars.channel[0],
      },
      {
        channelId: constants.ids.channels[1],
        src: constants.avatars.channel[1],
      },
      {
        channelId: constants.ids.channels[2],
        src: constants.avatars.channel[2],
      },
      {
        channelId: constants.ids.channels[3],
        src: constants.avatars.channel[3],
      },
      {
        channelId: constants.ids.channels[4],
        src: constants.avatars.channel[4],
      },
      {
        userId: constants.ids.users[5],
        src: constants.avatars.users[0],
      },
      {
        userId: constants.ids.users[6],
        src: constants.avatars.users[1],
      },
      {
        userId: constants.ids.users[7],
        src: constants.avatars.users[2],
      },
      {
        userId: constants.ids.users[8],
        src: constants.avatars.users[3],
      },
      {
        userId: constants.ids.users[9],
        src: constants.avatars.users[4],
      },
      {
        channelId: constants.ids.channels[5],
        src: constants.avatars.channel[0],
      },
      {
        channelId: constants.ids.channels[6],
        src: constants.avatars.channel[1],
      },
      {
        channelId: constants.ids.channels[7],
        src: constants.avatars.channel[2],
      },
      {
        channelId: constants.ids.channels[8],
        src: constants.avatars.channel[3],
      },
      {
        channelId: constants.ids.channels[9],
        src: constants.avatars.channel[4],
      },
    ],
  });
  console.log('video - create');
  await prisma.video.createMany({
    data: [
      {
        id: constants.ids.videos[0],
        title: constants.videos.title + '1',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper: constants.videos.wallpaper,
        channelId: constants.ids.channels[0],
        categoryId: constants.ids.categories[0],
      },
      {
        id: constants.ids.videos[1],

        title: constants.videos.title + '2',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper: constants.videos.wallpaper,
        channelId: constants.ids.channels[1],
        categoryId: constants.ids.categories[1],
      },
      {
        id: constants.ids.videos[2],
        title: constants.videos.title + '3',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper: constants.videos.wallpaper,
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[2],
      },
      {
        id: constants.ids.videos[3],
        title: constants.videos.title + '4',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper: constants.videos.wallpaper,
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[3],
      },
      {
        id: constants.ids.videos[4],
        title: constants.videos.title + '5',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper: constants.videos.wallpaper,
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[4],
      },
      {
        id: constants.ids.videos[5],
        title: constants.videos.title + '6',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper: constants.videos.wallpaper,
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[5],
      },
      {
        id: constants.ids.videos[6],
        title: constants.videos.title + '7',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper: constants.videos.wallpaper,
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[1],
      },
      {
        id: constants.ids.videos[7],
        title: constants.videos.title + '8',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper: constants.videos.wallpaper,
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[1],
      },
      {
        title: constants.videos.title + '9',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[1],
      },
      {
        title: constants.videos.title + '10',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[1],
      },
      {
        title: constants.videos.title + '12',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[1],
      },
      {
        title: constants.videos.title + '13',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[5],
      },
      {
        title: constants.videos.title + '14',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[5],
      },
      {
        title: constants.videos.title + '15',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[5],
      },
      {
        title: constants.videos.title + '16',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[5],
      },
      {
        title: constants.videos.title + '17',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[5],
      },
      {
        title: constants.videos.title + '18',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[3],
      },
      {
        title: constants.videos.title + '20',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[2],
      },
      {
        title: constants.videos.title + '21',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[2],
      },
      {
        title: constants.videos.title + '22',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[1],
      },
      {
        title: constants.videos.title + '122',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[1],
      },
      {
        title: constants.videos.title + '122',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[3],
      },
      {
        title: constants.videos.title + '1211',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[1],
      },
      {
        title: constants.videos.title + '1212',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[2],
      },
      {
        title: constants.videos.title + '1',
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[4],
      },
      {
        title: constants.videos.title,
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[2],
      },
      {
        title: constants.videos.title,
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[2],
      },
      {
        title: constants.videos.title,
        descriprion: constants.videos.description,
        src: constants.videos.src,
        wallpaper:
          'https://avatars.mds.yandex.net/i?id=502b3dabbec09dccde9a96216670124d0b37ec58-8174408-images-thumbs&n=13',
        channelId: constants.ids.channels[2],
        categoryId: constants.ids.categories[1],
      },
    ],
  });
  console.log('userBankCard - create');
  await prisma.userBankCard.createMany({
    data: [
      {
        nameBank: 'Ybank',
        numberCart: '1111222233334444',
        date: '11.12.2029',
        CVC: '212',
        userId: constants.ids.users[0],
      },
      {
        nameBank: 'Ybank',
        numberCart: '2111222233334444',
        date: '11.12.2029',
        CVC: '213',
        userId: constants.ids.users[1],
      },
    ],
  });
  console.log('payments - create');
  await prisma.payments.createMany({
    data: [
      {
        userId: constants.ids.users[0],
        amount: 1000,
      },
      {
        amount: 2000,
        userId: constants.ids.users[1],
      },
      {
        amount: 3000,
        userId: constants.ids.users[2],
      },
    ],
  });
  console.log('playlists - create');
  await prisma.playlists.createMany({
    data: [
      {
        id: constants.ids.playlists[0],
        userId: constants.ids.users[1],
        name: 'Плейлист про путешествия',
        descriprion:
          'Давно известно, что при просмотре макета страницы читатель отвлекается на читабельный контент. Смысл использования Lorem Ipsum в том, что в нём более или менее нормальное распределение букв, в отличие от использования Контент здесь, контент здесь, что делает его похожим на читабельный английский текст.',
      },
      {
        id: constants.ids.playlists[1],
        userId: constants.ids.users[1],

        name: 'Плейлист про программирование',
        descriprion:
          'Давно известно, что при просмотре макета страницы читатель отвлекается на читабельный контент. Смысл использования Lorem Ipsum в том, что в нём более или менее нормальное распределение букв, в отличие от использования Контент здесь, контент здесь, что делает его похожим на читабельный английский текст.',
      },
    ],
  });
  await prisma.playlistsItem.createMany({
    data: [
      {
        playlistId: constants.ids.playlists[0],
        videoId: constants.ids.videos[0],
      },
      {
        playlistId: constants.ids.playlists[0],
        videoId: constants.ids.videos[1],
      },
      {
        playlistId: constants.ids.playlists[0],
        videoId: constants.ids.videos[2],
      },
      {
        playlistId: constants.ids.playlists[1],
        videoId: constants.ids.videos[3],
      },
      {
        playlistId: constants.ids.playlists[1],
        videoId: constants.ids.videos[4],
      },
      {
        playlistId: constants.ids.playlists[1],
        videoId: constants.ids.videos[5],
      },
      {
        playlistId: constants.ids.playlists[1],
        videoId: constants.ids.videos[6],
      },
    ],
  });
  console.log('comments - create');
  await prisma.comments.createMany({
    data: [
      {
        id: constants.ids.comments[0],
        text: 'Good video',
        userId: constants.ids.users[1],
        videoId: constants.ids.videos[0],
      },
      {
        id: constants.ids.comments[1],
        text: 'Good video',
        userId: constants.ids.users[1],
        videoId: constants.ids.videos[0],
      },
      {
        id: constants.ids.comments[2],
        text: 'Bad video',
        userId: constants.ids.users[2],
        videoId: constants.ids.videos[0],
      },
    ],
  });
  console.log('answerForComments - create');
  await prisma.answerForComments.createMany({
    data: [
      {
        text: 'Ansewr for commment',
        userId: constants.ids.users[1],
        commentId: constants.ids.comments[2],
      },
      {
        text: 'Ansewr for commment',
        userId: constants.ids.users[1],
        commentId: constants.ids.comments[2],
      },
      {
        text: 'Ansewr for commment',
        userId: constants.ids.users[1],
        commentId: constants.ids.comments[2],
      },
      {
        text: 'Ansewr for commment',
        userId: constants.ids.users[1],
        commentId: constants.ids.comments[2],
      },
    ],
  });

  console.log('subscriptions - create');
  await prisma.subscriptions.createMany({
    data: [
      {
        subscriberId: constants.ids.users[1],
        subscribedToId: constants.ids.channels[2],
      },
      {
        subscriberId: constants.ids.users[1],
        subscribedToId: constants.ids.channels[3],
      },
      {
        subscriberId: constants.ids.users[1],
        subscribedToId: constants.ids.channels[4],
      },

      {
        subscriberId: constants.ids.users[2],
        subscribedToId: constants.ids.channels[3],
      },
      {
        subscriberId: constants.ids.users[2],
        subscribedToId: constants.ids.channels[4],
      },

      {
        subscriberId: constants.ids.users[3],
        subscribedToId: constants.ids.channels[4],
      },
      {
        subscriberId: constants.ids.users[3],
        subscribedToId: constants.ids.channels[1],
      },
      {
        subscriberId: constants.ids.users[3],
        subscribedToId: constants.ids.channels[2],
      },
      {
        subscriberId: constants.ids.users[3],
        subscribedToId: constants.ids.channels[0],
      },
    ],
  });

  console.log('deferred - create');
  await prisma.deferred.createMany({
    data: [
      {
        id: constants.ids.deferred[0],
        userId: constants.ids.users[1],
      },
      {
        id: constants.ids.deferred[1],
        userId: constants.ids.users[2],
      },
      {
        id: constants.ids.deferred[2],
        userId: constants.ids.users[3],
      },
    ],
  });
  console.log('deferredItems - create');

  await prisma.deferredItem.createMany({
    data: [
      {
        deferredId: constants.ids.deferred[0],
        videoId: constants.ids.videos[0],
      },
      {
        deferredId: constants.ids.deferred[0],
        videoId: constants.ids.videos[1],
      },
      {
        deferredId: constants.ids.deferred[0],
        videoId: constants.ids.videos[2],
      },
      {
        deferredId: constants.ids.deferred[0],
        videoId: constants.ids.videos[3],
      },
      {
        deferredId: constants.ids.deferred[0],
        videoId: constants.ids.videos[4],
      },
    ],
  });
  console.log('likes - create');
  await prisma.likes.createMany({
    data: [
      {
        userId: constants.ids.users[1],
        videoId: constants.ids.videos[0],
      },
      {
        userId: constants.ids.users[2],
        videoId: constants.ids.videos[0],
      },
    ],
  });

  console.log('views - create');
  await prisma.views.createMany({
    data: [
      { userId: constants.ids.users[1], videoId: constants.ids.videos[0] },
      { userId: constants.ids.users[2], videoId: constants.ids.videos[0] },
    ],
  });
}

async function down() {
  console.log('Очищаем базу данных');
  try {
    console.log('start...');
    await prisma.$executeRaw`TRUNCATE TABLE "User" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Category" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Channel" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Avatar" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Video" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "UserBankCard" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Payments" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Playlists" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "PlaylistsItem" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "PlaylistsItem" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Comments" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "AnswerForComments" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Likes" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Subscriptions" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Views" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "Deferred" RESTART IDENTITY CASCADE`;
    await prisma.$executeRaw`TRUNCATE TABLE "DeferredItem" RESTART IDENTITY CASCADE`;
  } catch (error) {
    console.log(error);
  }
}
async function main() {
  try {
    console.log('Запускаем сидинг...');
    await down();
    await up();
    console.log('Завершаем сидинг...');
  } catch (e) {
    console.error(e);
  }
}

main()
  .then(async () => {
    console.log('DISCONNECT');
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
