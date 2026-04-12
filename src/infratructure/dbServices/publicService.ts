const Public = require("../domain/public")

exports.getPublic = async (publicId: 'UUID') => {
    return await Public.find({ publicId })
}

exports.createPublic = async (title: string, description: string) => {
    return await Public.create({
        title,
        description,
    })
}

exports.updatePublic = async (id: 'UUID', title: string, description: string) => {
    const publicRecord = await Public.findById(id)
    if (!publicRecord) throw new Error("Public not found");
    publicRecord.title = title;
    publicRecord.description = description;
    return await publicRecord.save();
}

exports.deletePublic = async (id: 'UUID') => {
    const publicRecord = await Public.findById(id);
    // const user = await 
    if (!publicRecord) throw new Error('Public not found');
    await publicRecord.deleteOne();
}