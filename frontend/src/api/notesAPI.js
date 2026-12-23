import api from "./axios";

export const getNotes = async (token) => {
    const response = await api.get(
        "api/notes/",
        {
            headers: {
                Authorization:
                    `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

export const createNote = async (
    token,
    noteData
) => {

    const response =
        await api.post(
            "api/notes/create/",
            noteData,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`,
                },
            }
        );

    return response.data;
};

export const deleteNote = async (
    token,
    noteId
) => {

    await api.delete(
        `api/notes/${noteId}/`,
        {
            headers: {
                Authorization:
                    `Bearer ${token}`,
            },
        }
    );

};

export const updateNote = async (
    token,
    noteId,
    noteData
) => {

    const response =
        await api.put(
            `api/notes/${noteId}/`,
            noteData,
            {
                headers: {
                    Authorization:
                        `Bearer ${token}`,
                },
            }
        );

    return response.data;
};

// export const updateNote = async (
//     token,
//     noteId,
//     noteData
// ) => {

//     const response =
//         await api.put(
//             `notes/${noteId}/`,
//             noteData,
//             {
//                 headers: {
//                     Authorization:
//                         `Bearer ${token}`,
//                 },
//             }
//         );

//     return response.data;
// };