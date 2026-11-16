// mobile/src/api/imageRegistry.ts

export function getImageSource(imageKey: string) {
  switch (imageKey) {
    // Workout şəkilləri
    case 'work1': return require('../../assets/work1.jpg');
    case 'work2': return require('../../assets/work2.jpg');
    case 'work3': return require('../../assets/work3.jpg');
    case 'work4': return require('../../assets/work4.jpg');
    case 'work5': return require('../../assets/work5.jpg');

    // Mövcud digər şəkillər
    case 'img': return require('../../assets/img.png');
    case 'img-1': return require('../../assets/img-1.jpg');
    case 'img-2': return require('../../assets/img-2.jpg');
    case 'img-3': return require('../../assets/img-3.jpg');
    case 'img-4': return require('../../assets/img-4.jpg');
    case 'imgimg': return require('../../assets/imgimg.jpg');
    case 'voice': return require('../../assets/voice.png');
    case 'imgant': return require('../../assets/imgant.jpg');
    case 'eat-1': return require('../../assets/eat-1.jpg');
    case 'eat-2': return require('../../assets/eat-2.jpg');
    case 'eat-3': return require('../../assets/eat-3.jpg');
    case 'eat-4': return require('../../assets/eat-4.jpg');
    
    default: return require('../../assets/img.png');
  }
}