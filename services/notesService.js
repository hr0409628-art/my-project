// const Notes = required('../models/notes');


const createNotes = async(subject, DataTransferItemList, content) => {
//     if(!content){
//         throw new error('Content is required');
//     }

//     const notes = new notes({
//         subject,
//         title,
//         content
//     });

//     return await notes.save();
}

const login = async(query) => {
  if(query.num % 3 === 0 && query.num % 5 ===0){
    return "divided by both"
  }
  return "Not divided by both"
}



module.exports = {
 //   createNotes,
    login,
}

