type JoinData = {
	dataVersion: number
	name: string
	protocol: number
	version: string
	level: string
	players: number
	maxPlayers: number
	gameType: number
	editor: boolean
	hardcore: boolean
	onlineAuth: boolean
	selfSignedAuth: boolean
	nonce: string
	transportLayer: number
	connection: number
}

async function query(target: string){
	const url = new URL("/v1/join", `https://${target}`)
	const options = {
		cf: {cacheEverything: true, cacheTtl: 180},
		redirect: "manual" as const,
		signal: AbortSignal.timeout(3000)
	}
	const response = await fetch(url, options)
	if(!response.ok) throw Error("Failed to fetch")
	const data = await response.json() as JoinData
	for(const code of "0123456789abcdefklmnorABCDEFKLMNOR"){
		data.name = data.name.replaceAll("§" + code, "")
	}
	return data
}

function format(value: string, data: JoinData) : string{
	const parts = value.split("'")
	let result = parts[0]
	for(let i = 1; i < parts.length; i++){
		const key = parts[i]
		if(i + 1 < parts.length && key && [...key].every(char => "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_".includes(char))){
			result += String(Object.hasOwn(data, key) ? data[key as keyof JoinData] ?? "" : "") + parts[++i]
		}else{
			result += "'" + key
		}
	}
	return result
}

export async function onRequest({request}: {request: Request}){
	if(request.method !== "GET") return new Response("Not Found", {status: 404})

	const url = new URL(request.url)
	if(url.pathname.startsWith("/ping/")){
		try{
			return Response.json(await query(decodeURIComponent(url.pathname.slice(6))), {headers: {"Access-Control-Allow-Origin": "*"}})
		}catch{
			return new Response("Service Unavailable", {status: 503, headers: {"Access-Control-Allow-Origin": "*"}})
		}
	}

	const [target, color, label, status, offlineLabel, offlineStatus] = url.pathname.slice(1).split("-").map(decodeURIComponent)
	let data: JoinData
	try{
		data = await query(target)
	}catch{
		return Response.json({schemaVersion: 1, label: offlineLabel || target, message: offlineStatus || "offline", color: "red"})
	}
	return Response.json({
		schemaVersion: 1,
		label: format(label || "'name'", data),
		message: format(status || "v'version'", data),
		color: color || "brightgreen",
	})
}
