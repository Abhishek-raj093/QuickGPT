import Chat from "../models/Chat.js";

// Text-based AT Chat Controller
export const textMessageController = async(req, res)=>{
    try {
        const userId = req.user.id
        const {chatId, prompt} = req.body

        const chat = await Chat.findOne({userId, _id: chatId})
        chat.messages.push({role: 'user', content: prompt, timestamp: Date.now(), isImage: false})
    } catch (error) {
        
    }
}