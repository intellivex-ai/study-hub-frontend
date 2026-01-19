import api from './axios';

export async function generatePlan(data) {
    const res = await api.post("/generate-plan", data);
    return res.data;
}
