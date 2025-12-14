export interface PredictRequest {
	machine_id: string
	features: number[];

}

export interface PredictResponse {
	prediction: number
    model_version: string
}

const API_BASE = import.meta.env.VITE_API_BASE || ''

export async function postPredict(payload: PredictRequest): Promise<PredictResponse> {
    console.log("API_BASE:", API_BASE);
	const res = await fetch(`${API_BASE}/predict`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	})

	if (!res.ok) {
		const text = await res.text()
		throw new Error(`Prediction API error: ${res.status} ${text}`)
	}

	const data = await res.json()
	return data as PredictResponse
}

export async function getPredictions(): Promise<PredictResponse[]> {
	const res = await fetch(`${API_BASE}/predictions`)
	if (!res.ok) throw new Error(`GET /predictions failed: ${res.status}`)
    
	return (await res.json()) as PredictResponse[]
}

export default { postPredict, getPredictions }
