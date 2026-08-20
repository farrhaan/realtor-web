import "server-only"

type TokenCache = {
    token: string
    expiresAt: number
}

let tokenCache: TokenCache | null = null

const TOKEN_EXPIRY_BUFFER = 60 * 1000 // 1 minute buffer

export async function getAuthHeader(): Promise<string> {
    if (tokenCache && tokenCache.expiresAt > Date.now() + TOKEN_EXPIRY_BUFFER) {
        return `Bearer ${tokenCache.token}`
    }

    const clientId = process.env.CLIENT_ID
    const clientSecret = process.env.CLIENT_SECRET
    const tokenUrl = process.env.DDF_TOKEN_URL

    if (!clientId || !clientSecret || !tokenUrl) {
        throw new Error("Missing DDF API credentials in environment variables.")
    }

    const body = new URLSearchParams({
        grant_type: "client_credentials",
        client_id: clientId,
        client_secret: clientSecret,
        scope: "DDFApi_Read"
    });

    const response = await fetch(tokenUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body,
        cache: "no-store" // Ensure we don't cache the token response
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch DDF API token: ${response.statusText}`)
    }

    const data = await response.json()
    if (!data.access_token || !data.expires_in) {
        throw new Error("Invalid token response from DDF API.")
    }

    const expiresAt = Date.now() + data.expires_in * 1000
    tokenCache = {
        token: data.access_token,
        expiresAt
    }

    return `Bearer ${data.access_token}`
}