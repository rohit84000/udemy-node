const Tour = require('./../models/tourModel')

exports.getAllTours = async (req, res)=>{
    try {
        const tours = await Tour.find()
        res.status(201).json({
            status:'Success',
            data:{
                tours
            }
        })      
    } catch (error) {
        res.status(404).json({
            status:'Fail',
            message:"Unable to get the Tours"
        })
    }
} 

exports.store = async (req, res)=>{
    try {
        const result =await Tour.create(req.body)
        res.status(200).json({
            status:'Success',
            data:{
                result
            }
        })
    } catch (error) {
        res.status(404).json({
            status:'Fail',
            message:"Unable to store the Tour: "+ error 
        })
    }
}

exports.findById = async (req, res)=>{
    try {
        const result =await Tour.findById(req.params.id)
        res.status(200).json({
            status:'Success',
            data:{
                result
            }
        })
    } catch (error) {
         res.status(404).json({
            status:'Fail',
            message:"Unable to Find the Tour: "+ error 
        })
    }
}

exports.findAndUpdate = async (req, res)=>{
    try {
        console.log(req.body.name);
        
        const updatedData =await Tour.findByIdAndUpdate(
            req.params.id, 
            {   "name":req.body.name,
                price:req.body.price
            },
            {new:true}
        )
        res.status(200).json({
            status:'Success',
            data:{
                updatedData
            }
        })
    } catch (error) {
        res.status(404).json({
            status:'Fail',
            message:"Unable to Update the Tour: "+ error 
        })
    }
}