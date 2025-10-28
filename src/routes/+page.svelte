<script lang="ts">
  import { myForm } from '$lib/forms.remote';

  // `values` is typed as { someString: string } but is an empty object
  const values = myForm.fields.value();

  // `someString` is typed as string but is undefined
  const someString = myForm.fields.someString.value();
</script>

<p>values:</p>
<pre>{JSON.stringify(values, null, 2)}</pre>
<hr />
<p>typeof someString:</p>
<pre>{typeof someString}</pre>
