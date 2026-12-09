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

<h1>Todo</h1>

<form method="POST" action="?/save">
	<textarea name="text" required>{data.todo.text}</textarea>
	<button>Save</button>
</form>

{#if data.todo.done}
	<p>This is finished</p>
{:else}
	<form method="POST" action="?/done">
		<button>Mark as done</button>
	</form>
{/if}

<a href="/todos">Back to todo list page</a>