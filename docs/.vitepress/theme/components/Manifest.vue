<script setup lang="ts">
const sheets = [
  {
    label: 'Input',
    code: `[
  'name'  => 'Taylor',
  'email' => 'taylor@laravel.com',
  'age'   => '36',
]`,
  },
  {
    label: 'Rules and casts',
    code: `// rules()
'name'  => ['required', 'string'],
'email' => ['required', 'email'],
'age'   => ['required', 'integer'],

// casts()
'age'   => new IntegerCast(),`,
  },
  {
    label: 'DTO',
    code: `$dto = UserDTO::fromArray($input);

$dto->name;  // 'Taylor'
$dto->age;   // 36`,
  },
]
</script>

<template>
  <section class="mf-manifest" aria-label="From raw input to a validated DTO">
    <p class="mf-manifest-label">Shipping manifest</p>
    <ol>
      <li v-for="(sheet, index) in sheets" :key="sheet.label">
        <span class="mf-manifest-step">{{ String(index + 1).padStart(2, '0') }} / {{ sheet.label }}</span>
        <pre><code>{{ sheet.code }}</code></pre>
      </li>
    </ol>
    <span class="mf-stamp" aria-hidden="true">Validated</span>
  </section>
</template>
