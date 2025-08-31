export const launchImageLibrary = jest.fn().mockImplementation((options) => {
  return Promise.resolve({
    assets: [
      {
        uri: 'file://mock-image.jpg',
        type: 'image/jpeg',
        fileName: 'mock-image.jpg',
        fileSize: 123456,
        width: 800,
        height: 600,
      },
    ],
    didCancel: false,
    errorCode: null,
    errorMessage: null,
  });
});