import prisma from "../DB/db.config.js";



//? Show all User Data 
export const fetchUsers = async (req, res)=>{
    const users = await prisma.user.findMany({

    })
    return res.json({status:200, data:users})
}

//? Show one perticular User
export const showUser = async(req, res)=>{
    const userId = req.params.id
    const user = await prisma.user.findFirst({
        where:{
            id: Number(userId)
        }
    })
   
    return res.json({status: 200, data:user})
}


// TODO  ===> Create The USER

export const createUser = async (req, res) => {
    const { name, email, password } = req.body;
    const findUser = await prisma.user.findUnique({
        where: {
            email: email
        }
    })

    if (findUser) {
        return res.status(400).json({
  message: "Email Already Taken"
});
    }


    const newUser = await prisma.user.create({
        data: {
            name: name,
            email: email,
            password: password
        }
    })
    console.log("BODY:", req.body);
    return res.json({ status: 200, data: newUser, msg: "New User Created Successfully" })
}

//**************************************************************** */
//TODO ===> Update the User 

export const updateUser = async (req, res) => {
    const userId = req.params.id;
    const { name, email, password } = req.body;

    await prisma.user.update({
        where: {
            id: Number(userId)
        },
        data: {
            name,
            email,
            password
        }
    })
    console.log("ID:", userId);
console.log("BODY:", req.body);
    return res.json({ status: 200, message: "User Update SuccessFully" })
}

//TODO DELETE user

export const deleteUser = async (req, res)=>{
    const userId = req.params.id;
    await prisma.user.delete({
        where:{
            id: Number(userId)
        }
    })
    return res.json({status:200, msg:"User Deleted Successfully"})
}