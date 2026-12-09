<script>
	import { authClient } from '#lib/auth-client.js';

	async function login() {
		await authClient.signIn.social({
			provider: 'github',
			callbackURL: '/todos'
		});
	}
</script>
<main>
  <h1>Your personal to do list</h1>
  <p>Log in to view and manage your tasks</p>
  <button class=mid-button onclick={login}>Log in with GitHub</button>
</main>
