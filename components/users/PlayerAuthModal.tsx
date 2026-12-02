import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import AdminPopup from "@/shared/adminPopup";
import { Button, FormInput } from "@/ui";
import { user_signin, user_signup } from "@/actions/user";

export default function PlayerAuthModal({
	open,
	onClose,
}: {
	open: boolean;
	onClose: () => void;
}) {
	const queryClient = useQueryClient();
	const [mode, setMode] = useState<"signup" | "signin">("signup");
	const [email, setEmail] = useState("");
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [busy, setBusy] = useState(false);
	const [resultMsg, setResultMsg] = useState("");
	const [errorMsg, setErrorMsg] = useState("");

	if (!open) return null;

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setErrorMsg("");
		setResultMsg("");
		setBusy(true);
		try {
			if (mode === "signup") {
				const res = await user_signup({
					email: email.trim(),
					username: username.trim(),
					password,
				});
				if (res?.status === 201 || res?.status === 200) {
					void queryClient.invalidateQueries({ queryKey: ["users"] });
					setResultMsg(
						res.data?.message || `Player ${res.data?.data?.email || email} registered.`
					);
				} else {
					setErrorMsg(res?.data?.message || "Player signup failed.");
				}
			} else {
				const res = await user_signin({
					email: email.trim(),
					password,
				});
				if (res?.status === 200) {
					setResultMsg(
						`Sign-in succeeded for ${res.data?.data?.email || email} (user_id: ${res.data?.data?.user_id || "-"})`
					);
				} else {
					setErrorMsg(res?.data?.message || "Invalid player credentials.");
				}
			}
		} finally {
			setBusy(false);
		}
	};

	return (
		<AdminPopup
			width={"460px"}
			headingPop="Player Auth (Sign Up / Sign In)"
			closePopup={onClose}
			disableClose={busy}
			headingAlign="left"
		>
			<div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
				<Button
					variant={mode === "signup" ? "primary" : "secondary"}
					onClick={() => {
						setMode("signup");
						setErrorMsg("");
						setResultMsg("");
					}}
				>
					Sign Up
				</Button>
				<Button
					variant={mode === "signin" ? "primary" : "secondary"}
					onClick={() => {
						setMode("signin");
						setErrorMsg("");
						setResultMsg("");
					}}
				>
					Sign In
				</Button>
			</div>
			<form onSubmit={(e) => void handleSubmit(e)} className="crudModalForm">
				<FormInput
					label="Player Email"
					type="email"
					required
					value={email}
					placeholder="player@webshop.com"
					onChange={(e) => setEmail(e.target.value)}
				/>
				{mode === "signup" && (
					<FormInput
						label="Username"
						required
						value={username}
						placeholder="player1"
						onChange={(e) => setUsername(e.target.value)}
					/>
				)}
				<FormInput
					label="Password"
					type="password"
					required
					value={password}
					placeholder="Min 6 characters"
					onChange={(e) => setPassword(e.target.value)}
				/>
				{resultMsg && (
					<p style={{ margin: 0, fontSize: "13px", color: "#15803d", fontWeight: 500 }}>
						{resultMsg}
					</p>
				)}
				{errorMsg && <p className="crudFormError">{errorMsg}</p>}
				<div className="crudFormActions">
					<Button variant="secondary" onClick={onClose} disabled={busy}>
						Close
					</Button>
					<Button variant="primary" type="submit" disabled={busy}>
						{busy
							? "Processing..."
							: mode === "signup"
							? "Register Player"
							: "Verify Sign In"}
					</Button>
				</div>
			</form>
		</AdminPopup>
	);
}
