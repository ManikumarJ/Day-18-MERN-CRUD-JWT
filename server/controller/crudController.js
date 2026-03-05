import crudModel from "../model/crudModel.js"

export const addData = async (req, res) => {
    console.log(req.body);
    try {
    const addDataValues = await crudModel.create(req.body)
    console.log(`Successfullt Inserted ..`);
        
    } catch (error) {
        console.log(`SomeThing Error in Controller ${error}`);
        
    }
    
}
