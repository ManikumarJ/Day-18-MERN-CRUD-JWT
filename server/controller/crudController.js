import crudModel from "../model/crudModel.js"

export const addData = async (req, res) => {
    try {
        const addDataValues = await crudModel.create(req.body)

        return res.status(201).json({
            msg: "Inserted successfully",
            data: addDataValues
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"Internal error"})
    }
}

export const getdata = async (req, res) => {
    try {

        const data = await crudModel.find()

        res.status(200).json({
            msg:"Data fetched",
            data
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"Internal error"})
    }
}

export const updateData = async (req,res)=>{
    try {

        const id = req.params.id

        const updated = await crudModel.findByIdAndUpdate(
            id,
            req.body,
            {new:true}
        )

        res.status(200).json({
            msg:"Updated Successfully",
            data:updated
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"Internal error"})
    }
}

export const deleteData = async (req,res)=>{
    try {

        const id = req.params.id

        await crudModel.findByIdAndDelete(id)

        res.status(200).json({
            msg:"Deleted Successfully"
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"Internal error"})
    }
}