import api from './axios';

export async function getProgress() {
    const res = await api.get("/progress");
    return res.data;
}
