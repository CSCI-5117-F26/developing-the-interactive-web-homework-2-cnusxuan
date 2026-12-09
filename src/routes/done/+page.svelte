<script>
	import { authClient } from '#lib/auth-client.js';
	import { goto } from '$app/navigation';

	let { data } = $props();

	async function logout() {
		await authClient.signOut({
			fetchOptions: {
				onSuccess: () => {
					goto('/');
				}
			}
		});
	}
</script>

<main>
	<div class="top-bar">
		<h1>Done todos</h1>
		<button class="logout" onclick={logout}>
			<img src="/logout-icon.jpg" alt="Log out" />
		</button>
	</div>

	{#each data.todos as todo}
		<div class="todo-item done-item">
			<a href="/todo/{todo.id}">{todo.text}</a>
		</div>
	{/each}

	<p><a class="mid-button" href="/todos">Back to my todo</a></p>
</main>