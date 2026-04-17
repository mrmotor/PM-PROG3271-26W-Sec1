// const getPublic = require("../publicService");
// const PublicModel = require('../../domain/public');
// // import "jest"

// jest.mock('../../domain/public', () => ({
//     PublicModel: {
//         findById: jest.fn(),
//     },
// }));

// describe('getPublic', () => {
//     it('calls findById and returns result', async () => {
//         const mockResult = { _id: '123', name: 'Test' };

//         jest.spyOn(PublicModel, 'findById').mockResolvedValue(mockResult);

//         const result = await getPublic('123');

//         expect(PublicModel.findById).toHaveBeenCalledWith('123');
//         expect(result).toEqual(mockResult);
//     });
// });