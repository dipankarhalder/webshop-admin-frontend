let memoryAccessToken = "";

export function getAccessToken(): string {
	return memoryAccessToken;
}

export function setAccessToken(token: string): void {
	memoryAccessToken = token || "";
}

export function clearAccessToken(): void {
	memoryAccessToken = "";
}
