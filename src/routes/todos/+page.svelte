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

<h1>My todo list</h1>

<form method="POST" action="?/create">
	<input name="text" required />
	<button>Add</button>
</form>

{#each data.todos as todo}
    <div>
		<form method="POST" action="?/done">
			<input type="hidden" name="id" value={todo.id} />
			<button>Done</button>
		</form>
		<a href="/todo/{todo.id}">{todo.text}</a>
    </div>
{/each}
<a href="/done">View the done todos</a>