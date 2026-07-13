<template>
  <div class="window stack-window rise-in">
    <div class="window-titlebar">
      <span class="traffic-lights">
        <span class="tl-red"></span><span class="tl-amber"></span><span class="tl-green"></span>
      </span>
      <span class="filename">stack.json</span>
      <span class="mono saved-badge">saved</span>
    </div>

    <div class="window-body code-body mono" dir="ltr">
      <p class="code-line"><span class="punc">{{'{'}}</span></p>

      <p class="code-line indent-1">
        <span class="key">"backend"</span><span class="punc">:</span> <span class="punc">[</span>
      </p>
      <p v-for="(item, i) in backend" :key="'b'+i" class="code-line indent-2">
        <span class="str">"{{ item }}"</span><span class="punc" v-if="i < backend.length - 1">,</span>
      </p>
      <p class="code-line indent-1"><span class="punc">],</span></p>

      <p class="code-line indent-1">
        <span class="key">"frontend"</span><span class="punc">:</span> <span class="punc">[</span>
      </p>
      <p v-for="(item, i) in frontend" :key="'f'+i" class="code-line indent-2">
        <span class="str">"{{ item }}"</span><span class="punc" v-if="i < frontend.length - 1">,</span>
      </p>
      <p class="code-line indent-1"><span class="punc">],</span></p>

      <p class="code-line indent-1">
        <span class="key">"availability"</span><span class="punc">:</span>
        <span class="bool">true</span><span class="comment"> // مستعد لمشروعك</span>
      </p>

      <p class="code-line"><span class="punc">{{'}'}}</span><span class="caret"></span></p>
    </div>
  </div>
</template>

<script setup>
const backend = ['PHP', 'Laravel', 'Livewire', 'MySQL', 'REST API']
const frontend = ['Vue.js', 'Nuxt.js', 'JavaScript', 'HTML5', 'CSS3']
</script>

<style scoped>
.stack-window { max-width: 560px; }
.saved-badge {
  margin-inline-start: auto;
  font-size: .68rem;
  color: var(--green-dim);
  background: color-mix(in srgb, var(--green) 14%, transparent);
  padding: .15rem .5rem;
  border-radius: 5px;
}
.code-body { font-size: .88rem; line-height: 2; background: var(--paper-raised); }
.code-line { margin: 0; }
.indent-1 { padding-inline-start: 1.5rem; }
.indent-2 { padding-inline-start: 3rem; }

.key   { color: var(--blue); }
.str   { color: var(--green-dim); }
.bool  { color: var(--red); }
.punc  { color: var(--ink-faint); }
.comment { color: var(--ink-faint); font-style: italic; direction: rtl; unicode-bidi: isolate; }
</style>