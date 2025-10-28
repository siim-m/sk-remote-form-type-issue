<script lang="ts">
  import { myForm } from '$lib/forms.remote';

  // Until the user enters anything in the input, TypeScript types don't reflect runtime reality:
  // - `values` is typed as `{ someString: string }` but is an empty object
  // - `someString` is typed as `string` but is `undefined` at runtime

  const values = $derived(myForm.fields.value());

  const someString = $derived(myForm.fields.someString.value());
</script>

<form {...myForm}>
  <input {...myForm.fields.someString.as('text')} />
</form>

<p>values:</p>
<pre>{JSON.stringify(values, null, 2)}</pre>
<hr />
<p>typeof someString:</p>
<pre>{typeof someString}</pre>
