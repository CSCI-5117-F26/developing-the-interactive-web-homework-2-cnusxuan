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

<button onclick={logout}>Log out</button>

<h1>Done todos</h1>
{#each data.todos as todo}
	<div>
		<a href="/todo/{todo.id}"><s>{todo.text}</s></a>
	</div>
{/each}
<a href="/todos">Back to todo list page</a>