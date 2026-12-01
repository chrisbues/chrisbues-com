import type { APIRoute } from "astro";

// Apple account-driven User Enrollment service discovery for Microsoft Intune.
// Devices fetch https://<sign-in domain>/.well-known/com.apple.remotemanagement
// (sometimes with ?user-identifier=...&model-family=...) and require JSON with
// Content-Type: application/json, so this stays server-rendered rather than a
// static, extensionless asset.
// https://learn.microsoft.com/intune/device-enrollment/apple/setup-account-driven-user

// Microsoft Entra tenant ID (not a secret).
const TENANT_ID = "4490f43a-e97d-4a76-ad82-b68507dc6778";

const body = JSON.stringify({
	Servers: [
		{
			Version: "mdm-byod",
			BaseURL: `https://manage.microsoft.com/EnrollmentServer/PostReportDeviceInfoForUEV2?aadTenantId=${TENANT_ID}`,
		},
	],
});

export const GET: APIRoute = () =>
	new Response(body, {
		headers: {
			"Content-Type": "application/json",
			"Cache-Control": "public, max-age=3600",
		},
	});

// Same headers for `curl -I`, which Microsoft's validation steps use.
export const HEAD = GET;
