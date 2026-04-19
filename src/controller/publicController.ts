import publicService from "../infratructure/db/dbServices/publicService"

const getPublic = async (publicId: string) => {
    try {
        return await publicService.getPublic(publicId);

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const getAllPublics = async () => {
    try {
        return await publicService.getAllPublics();

    } catch (error) {
        console.log(error);
        throw error;
    }
}

const createPublic = async (title: string, description: string) => {
    try {
        return await publicService.createPublic(title, description);

    } catch (error) {
        console.log(error);
        throw error;
    }
}



export default { getPublic, getAllPublics, createPublic, }