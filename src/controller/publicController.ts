import publicService from "../infratructure/db/dbServices/publicService"

const getPublic = async (publicId: string) => {
    return await publicService.getPublic(publicId);
}

const getAllPublics = async () => {
    return await publicService.getAllPublics();
}

const createPublic = async (title: string, description: string) => {
    return await publicService.createPublic(title, description);
}



export default { getPublic, getAllPublics, createPublic, }